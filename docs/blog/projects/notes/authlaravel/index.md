# AuthLaravel: a lab on logins, roles and sessions

> A Laravel and React lab for a security course: sign up, sign in with a limit on attempts, reset a password and show an admin page.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/authlaravel/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/authlaravel/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/AuthLaravel
- Created: 2023-04-08. Last activity: 2023-12-15
- Commits: 15. Stars: 1. License: -
- Languages: PHP 54%, TypeScript 35%, Blade 11%



## A security lab

This is lab 5 of the course GTI619. The assignment, copied in the README, asks for an application with three roles (administrator, residential customer representative, business customer representative), safe passwords, safe sessions and protection against mass guessing.

Think of a building. **Authentication** is the badge check at the door. **Authorization** is which rooms that badge opens. **A session** is the visitor sticker you wear so nobody asks for your badge at every door. The project is a place to practise all three.

## What works and what does not

It started from Laravel Breeze, the official sign-in starter, with React pages written in TypeScript and delivered through Inertia. On top of that, the code adds roles, a record of each connection and a usage limit.

| Feature | State in the code |
| --- | --- |
| Register, sign in, sign out, reset and change a password | Present |
| Email verification before the dashboard | Present |
| Admin page that lists the accounts | Present |
| Lock after 5 failed attempts for one email and address | Present |
| Residential and business customer lists | Not built; only the role names exist |
| Two-factor authentication | Database columns and a panel, no check of any code |
| Password rules (capitals, digits, symbols) | Written, but not applied |
| reCAPTCHA on the registration form | Shown in the page, not checked by the server |

## A rule that looks right and does nothing

The password line is worth a look. The settings are returned as a plain list, while Laravel expects a rule object there and ignores anything else. Only its default minimum of 8 characters applies. Try a few words and compare the two columns.

I then sent the same kind of words to the real registration form. It opened an account for `password`, `12345678` and `aaaaaaaa`. The repair is short. In `AppServiceProvider`, inside `boot`:

```php
Password::defaults(fn () => Password::min(8)
    ->letters()->mixedCase()->numbers()->symbols());
```

With this rule in place, those three words are refused and `Aa1!aaaa` still passes. That is worth thinking about too: the long phrase `correct horse battery staple` is refused for lacking a capital and a digit, although a long phrase is much harder to guess than eight characters. The lesson for any project is to keep a test that tries a weak password, so a rule that stops working gets noticed.

## Signing in

**One login request**

```text
actors: Browser | Login request | Laravel Auth | Database
Browser -> Login request: Email and password
Login request -> Login request: Too many tries for this email and IP?
Login request -> Database: Records attempt, browser, system, IP
Login request -> Laravel Auth: Checks the password
Laravel Auth -> Database: Compares with the stored bcrypt hash
Laravel Auth --> Login request: Right or wrong
Login request -> Database: Right: resets the attempt counter
Login request --> Browser: New session ID, then the dashboard
```

The new session ID matters. Without it, someone who planted a known session before you signed in could ride along after. That trick is called session fixation.

## How it is put together

Laravel decides who may see what, then hands React the data for one page. There is no separate public API between them.

*Diagram: Every request passes through routes and middleware before any controller or page.*

### Which door opens for whom

There are four role names in the code, counting the plain user. Here is what happened when I knocked on each door with each of them.

*Diagram: The question comes before the page. A visitor who has not signed in is refused, and a signed-in person without the role is sent back to the dashboard.*

| Signed in as | `/admin` | `/dashboard` |
| --- | --- | --- |
| Nobody | Refused (403) | Not tried |
| User, residential or business | Sent back to the dashboard | Their dashboard |
| Administrator | The list of accounts | The same list |

I also tried to register as an administrator by changing the role in the request. The server refuses it, because the form only accepts the three other names. Checking this on the server matters: hiding a choice in the page stops nobody.

## Slowing down guessing

A password can be guessed by trying many of them. This method runs before each check.

[AuthLaravel/app/Http/Requests/Auth/LoginRequest.php](https://github.com/antoinebou12/AuthLaravel/blob/2ec4e5d4367341fa789c0027d17ecd43ba80cf01/AuthLaravel/app/Http/Requests/Auth/LoginRequest.php#L71-L101)

```php
public function ensureIsNotRateLimited(): void
{

    $user = User::where("email", $this->input('email'))->first();
    if (! RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
        // $user = User::where("email", $this->input('email'))->orWhere("username", $this->input('username'))->first();
        if ($user) {
            $user->login_attempts++;
            $user->browser = $this->getBrowser( $this->header('User-Agent') );
            $user->os = $this->getOS( $this->header('User-Agent') );
            $user->ip = $this->ip();
            $user->last_login = now();
            $user->save();
        }
        return;
    }
    if ($user) {
        $user->login_attempts++;
    }

    event(new Lockout($this));

    $seconds = RateLimiter::availableIn($this->throttleKey());

    throw ValidationException::withMessages([
        'email' => trans('auth.throttle', [
            'seconds' => $seconds,
            'minutes' => ceil($seconds / 60),
        ]),
    ]);
}
```

- Lines 4: Finds the account by email, to keep a trace on it.
- Lines 5: The limiter counts failures per key: the typed email plus the visitor's address. Under five, the request continues.
- Lines 7-13: Every try on a known account records who knocked: browser, system, address and time.
- Lines 21: Announces a lockout, so other code could send an alert.
- Lines 23-30: Refuses with the number of seconds left to wait.

Try it below. Press the first button until the answer changes, then press the one with the right password. After that, change the place, or type the same email in capitals.

The counter belongs to a pair: one email and one address. So a stranger who gets locked out in a café does not lock Noah out at home. The same rule has a weak side: someone with many addresses gets five tries from each.

Here is what someone sees who mistypes the password again and again, from one computer:

| Try | Failures already counted | Answer |
| --- | --- | --- |
| 1 to 5 | 0 to 4 | Wrong password, and the counter goes up by one |
| 6, even with the right password | 5 | Refused before the password is checked: "wait 40 seconds" |
| 60 seconds after the first failure | 0 | The counter is empty, five new tries |
| Any success | back to 0 | Signed in |

Five tries a minute is generous for a person with a bad memory. For a program it is a wall: a list of 10,000 common passwords, which a computer could try in moments, now takes about 33 hours for a single account. The limit slows guessing down and does not stop it, which is why it works together with good password rules and a second factor.

One detail: the time is stored as `last_login` even when the password turns out to be wrong. It records the last attempt, which is a different thing.

Another happens before the limiter runs. An email with no account is refused at once, with a different answer and without touching a counter. A stranger can use that to learn which emails are registered, so a real site gives the same vague answer in both cases. The form also offers to sign in with a username, but that path does not work: the server always asks for a valid email, and my trial with a correct username and password was refused.

### What I tried

I ran the lab in a container with a small test database and sent it real requests:

| Request | Answer |
| --- | --- |
| Five wrong passwords, then a sixth try | The sixth is refused, with 59 seconds to wait |
| The right password while locked out | Refused as well |
| The right password from another address | Signed in at once |
| The right password 61 seconds later | Signed in, and the counter is back to 0 |
| Signing in | The session number changes, as it should |

## Run it

The repository has the application in the `AuthLaravel/` subfolder. You need PHP 8.1 or newer, Composer, Node and Docker. The commands below follow the README and the project files. For my trials I took a shorter road, with PHP and SQLite only, so I did not run this exact list.

```bash
cd AuthLaravel
composer install
npm install
cp .env.example .env
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --seed
npm run dev
```

The seeder creates one demo account per role with the same weak password. Keep it on your own machine.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Ports 80 and 5173 | Web app and Vite | Set by the Sail Compose file |
| MariaDB and Redis | Accounts and services | Their ports are published too, 3306 and 6379 |
| Mailpit, port 8025 | Reading the emails the app sends | A development mailbox, nothing leaves your machine |
| reCAPTCHA | Registration form | A Google service |

## Before anyone reuses it

This is coursework, not a base for a real site. Besides the gaps above, two things should change first. A debugging line left in the sign-in code writes the typed email and password into the server's answer. And the admin page receives nearly every field of every account, down to the last address and browser, when it should send only the fields it shows.


