---
title: "TCH099: a small web app to learn how a team project fits together"
date: 2026-10-23T12:00:00-04:00
lastmod: 2026-12-25
description: "Teaching material for the TCH099 course: a PHP app with its own router, a login API, an Android client, Docker and an Azure deployment guide."
translationKey: repository-note-tch099
repository_note: "TCH099"
docs: true
mermaid: true
---

## A whole project small enough to read

A first team project has many moving parts: web pages, a server, a database, a phone app and somewhere to put it all online. Reading a large framework does not show how they connect. This demo is small on purpose. You can follow one login from the button to the database row and back.

I wrote it as material for the TCH099 course. The app has sign-up, login and logout, a "hello world" page that greets the signed-in user, a random picture page and an admin list of accounts. An Android app talks to the same API. A [documentation site](https://antoinebou12.github.io/TCH099/), in French, walks a student team through user stories, the API, the browser developer tools, Android Studio and the Azure portal steps.

{{< diagram "architecture" "Two clients, one router. Everything that needs data goes through the same few PHP files." >}}

## The pieces

| Folder or file | Role |
| --- | --- |
| `routes.php` | One line per route, such as `post('/api/login', 'api/login.php')` |
| `router.php` | Matches the request to a route |
| `frontend/pages/` | Static HTML pages that call the API with `fetch` |
| `api/` | One script per action; shared helpers in `api/utils/utils.php` |
| `db/` | SQL files that create the `Clients` table and a Python script that runs them |
| `MyMobileApp/` | Android Studio project, with OkHttp keeping the session cookie |

## One login, step by step

{{< sequence title="Signing in" >}}
actors: Browser | Router | login.php | Database
Browser -> Router: `POST /api/login` with name and password
Router -> login.php: First matching route includes it
login.php -> Database: Finds the user by name
Database --> login.php: Password hash and role
login.php -> login.php: `password_verify()`
login.php -> login.php: Stores name, email and role in the session
login.php --> Browser: JSON with status and redirect
Browser -> Router: `GET /admin`
Router --> Browser: Admin page, or 403 if not an admin
{{< /sequence >}}

The server remembers you with a session: it keeps a note on its side and gives the browser a cookie with the note's number. The Android app has to keep that cookie too, or it would be a stranger on every call.

## A router in twenty lines

A framework normally hides this. Here you can see it: cut the address at each `/` and compare the pieces.

{{< walk lang="php" file="router.php" url="https://github.com/antoinebou12/TCH099/blob/a7323c88b2ae6c12d89ef685c6a4cf4325218afc/router.php#L94-L115" >}}
    if (count($route_parts) != count($request_url_parts)) {
        return;
    }

    $parameters = [];
    for ($__i__ = 0; $__i__ < count($route_parts); $__i__++) {
        $route_part = $route_parts[$__i__];
        if (preg_match("/^[$]/", $route_part)) {
            $route_part = ltrim($route_part, '$');
            array_push($parameters, $request_url_parts[$__i__]);
            $$route_part = $request_url_parts[$__i__];
        } else if ($route_parts[$__i__] != $request_url_parts[$__i__]) {
            return;
        }
    }
    if (is_callable($callback)) {
        call_user_func_array($callback, $parameters);
        exit();
    }
    include_once __DIR__ . "/$path_to_include";
    exit();
}
===
1-3 | Different number of pieces: this route cannot match, so try the next one.
5-6 | Walk through the pieces one by one.
8-11 | A piece starting with `$` is a placeholder. `$$route_part` creates a PHP variable with that name, so `$langue` receives `es`.
12-13 | A fixed piece that differs ends the attempt.
16-19 | The route can point to a function, used for the admin check.
20-21 | Otherwise include the file and stop. The first match wins.
{{< /walk >}}

Follow one address through it. The browser asks for `/api/hello-world/es`, which is three pieces: `api`, `hello-world`, `es`. The routes are tried from top to bottom:

| Route in `routes.php` | Comparison | Result |
| --- | --- | --- |
| `/home` | 1 piece against 3 | Next route |
| `/api/clients` | 2 pieces against 3 | Next route |
| `/api/hello-world/$langue` | `api` = `api`, `hello-world` = `hello-world`, `$langue` takes `es` | Runs `api/hello-world.php` |

There is a small trap at the end, good for a first debugging session. When the page asks with `GET`, the script sets `$langue` again from `?langue=` in the address, and falls back to `fr` when it is missing. So `/api/hello-world/es` answers "Bonjour le monde". The router did its work, and the next file undid it.

Type an address and follow it. Start with the trap, then add `?langue=es` at the end.

{{< try "routes" >}}

Try `/login` as a `POST` too. The page exists, but only for `GET`, so the router ends on the 404 page. A larger framework would answer 405, "method not allowed", which tells you what to change.

## Checking a password without storing it

{{< walk lang="php" file="api/utils/utils.php" url="https://github.com/antoinebou12/TCH099/blob/a7323c88b2ae6c12d89ef685c6a4cf4325218afc/api/utils/utils.php#L4-L23" >}}
function loginUser($username, $password) {
    $pdo = $GLOBALS['pdo'];
    $stmt = $pdo->prepare('SELECT * FROM Clients WHERE username = ?');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        if (session_status() == PHP_SESSION_NONE) {
            session_start();
        }
        $_SESSION['user_loggedin'] = $user['id'];
        $_SESSION['user_details'] = [
            'username' => $user['username'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
        return true;
    }
    return false;
}
===
3-4 | A prepared statement: the name is sent apart from the SQL, so it cannot change the query.
7 | The database holds a hash, a one-way fingerprint. `password_verify` checks the typed password against it.
11-17 | What the server remembers for the next requests. The role decides who sees the admin page.
{{< /walk >}}

## Run it with Docker

These commands come from the README; I did not run them for this page. Create a `.env` with the variables the README lists, then:

```bash
docker compose up -d --build
cd db
python3 -m pip install mysql-connector-python python-dotenv
python3 db.py
```

Three containers start: the web app on port 8001, MariaDB on 3306 and phpMyAdmin on 8060. Open `http://localhost:8001`.

## Putting it online

{{< diagram "deploy" "A push to main publishes two things: the app to Azure and the guide to GitHub Pages." >}}

On Azure App Service, nginx serves real files and sends every other address to `routes.php`. In Docker, Apache does the same job with `.htaccess` and `router.php`. The portal's Deployment Center links the repository to the web app:

![Azure portal Deployment Center of the course Web App, linked to the GitHub repository's main branch with GitHub Actions as build provider and PHP 8.2](images/azure-deployment-center.png "From the repository's guide: source GitHub, branch main, build by GitHub Actions, PHP 8.2.")

## Access and care

| It uses | For | What to know |
| --- | --- | --- |
| Ports 8001, 3306, 8060 | Local containers | The sample passwords are for your own machine only |
| An Azure student account | Hosting | The workflow signs in with secrets stored in GitHub |
| A MariaDB or MySQL database | Accounts | One `Clients` table |
| An external cat picture API | The random image page | Needs Internet |

Do not expose this demo to the public as it is.

## Good exercises: what to fix

Reading the code turns up real mistakes, useful to discuss in class:

- `config.php` prints "Database connection successful." on every request, before the JSON. The pages call `response.json()`, which cannot read that.
- `config.php` has the local database settings written in and ignores environment variables.
- The server should decide roles by itself and never read them from a form.
- A list should select only the columns its page shows, never whole rows.
- PHP errors belong in a log, not on the page, and an API should name the sites that may call it.
- CSRF helpers, which block forged form submissions, exist but still have to be called.
- The README's "add a route" example uses an array format that the router does not have.

I found these by reading; I did not test them on a running server.

## Sources {#sources}

- [Documentation site](https://antoinebou12.github.io/TCH099/)
- [README](https://github.com/antoinebou12/TCH099/blob/main/README.md)
- [`router.php`](https://github.com/antoinebou12/TCH099/blob/main/router.php)
- [`api/utils/utils.php`](https://github.com/antoinebou12/TCH099/blob/main/api/utils/utils.php)
- [`docker-compose.yml`](https://github.com/antoinebou12/TCH099/blob/main/docker-compose.yml)
