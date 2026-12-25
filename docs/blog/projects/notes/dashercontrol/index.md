# DasherControl: a home lab dashboard in Rust and Vue

> A self-hosted dashboard where you arrange web apps, shortcuts and a small Docker panel on a grid, for people who run a few services at home.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/dashercontrol/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/dashercontrol/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/DasherControl
- Created: 2021-03-10. Last activity: 2026-05-22
- Commits: 131. Stars: 8. License: MIT
- Languages: Rust 47%, Vue 44%, JavaScript 4%, Shell 3%, Dockerfile 2%



## Ten tabs, one page

A home server collects web apps quickly: a media server, a download manager, a container manager. Each one is another tab. The README puts the goal plainly: see them on one dashboard instead of opening ten tabs, and keep the daily chores one click away.

DasherControl is a page made of tiles, a bit like the desktop gadgets of Windows Vista. Each tile, called an applet, can be moved and resized, and the whole arrangement is saved in a database under your account.

![Four tiles side by side on the DasherControl grid: the game 2048, a text editor, a search tool and a download manager asking for its password](https://antoineboucher.info/CV/blog/projects/notes/dashercontrol/images/tiles.webp "Part of the project's screenshot. Every tile but the text editor is another web app, shown in its own frame.")

## What the tiles can do

| Applet | State in the code |
| --- | --- |
| IFrame | Shows another web app inside a tile. Some sites refuse to be framed, so their login fails |
| Shortcut | A card that links to a service |
| Editor | A text editing tile |
| DockerManager | Lists containers, refreshed every second, with stop and start buttons |
| Terminal | Unfinished. The server only echoes what you type, and the browser side points at a fixed home network address |
| Canvas | A file exists, but you cannot add it from the menu |

Saving, loading and switching workspaces work in the code, along with accounts and login. The README marks themes, logging, the canvas, the web terminal and tests as in progress.

## Opening a saved workspace

A workspace is a named layout. When you pick one, the browser asks the server for its tiles and rebuilds the grid from their positions and sizes.

**Log in, then open a workspace**

```text
actors: You | Vue app | Rocket server | PostgreSQL
You -> Vue app: Email and password
Vue app -> Rocket server: `POST /tenants/api/login`
Rocket server -> PostgreSQL: Find account, check bcrypt hash
Rocket server -> PostgreSQL: Store a new session id
Rocket server --> Vue app: Token kept in an encrypted cookie
You -> Vue app: Pick a workspace
Vue app -> Rocket server: Its number, with the token
Rocket server -> PostgreSQL: Who owns it? Which tiles?
Rocket server --> Vue app: Position, size and settings of each
```

## The pieces

*Diagram: Container actions go from the web server straight to the Docker daemon of the machine. Dotted lines are things the browser reaches on its own.*

The browser side is Vue with a grid layout library. The server is Rust with the Rocket framework, Diesel to talk to PostgreSQL and Shiplift to talk to Docker.

*Diagram: A tile is only a rectangle plus a text description, which is why a new applet type needs no new table.*

Here is the text for one tile, as the page sends it when you save. The address is invented:

```json
{
  "name": "0", "position_x": 0, "position_y": 0, "width": 4, "height": 10, "editable": true,
  "applet_data": { "appletName": "IFrame", "src": "http://media.example" }
}
```

The grid has 12 columns, so a width of 4 is a third of the page. Rows are 24 pixels high with 1 pixel between them, so ten rows make 249 pixels.

That third holds on a wide screen. The grid also has a responsive setting, turned on in the code, which uses fewer columns on a narrow page. Shrink the page and watch the tile.

Saving columns instead of pixels is what lets one layout fit several screens. The price is that a tile four columns wide can be a third of one screen and all of another.

## Checking who you are

The server gives you a JSON Web Token: a signed note saying who you are and what your role is. Rocket has a neat tool for checking it, the request guard. A route that lists `Claims` among its parameters can read them only if this function accepts the request.

[src/tenants/token.rs](https://github.com/antoinebou12/DasherControl/blob/d5e4b5af44ce8a19025fd41569978f9a3b1b910d/src/tenants/token.rs#L130-L148)

```rust
    if let Some(auth_header) = request.headers().get_one("Authorization") {
        let auth_str = auth_header.to_string();
        if auth_str.starts_with("Bearer") {
            let token = auth_str[6..auth_str.len()].trim();
            if let Ok(token_data) = decode_token(token) {
                if !token_data.is_expired() {
                    if Tenant::is_valid_login_session(&token_data, &conn) {
                        return Outcome::Success(token_data);
                    }
                }
            }
        }
    }

    Outcome::Failure((
        Status::Unauthorized,
        Status::Unauthorized,
    ))
}
```

- Lines 1-4: Looks for the `Authorization: Bearer` header and cuts off the word `Bearer`.
- Lines 5: Verifies the signature and reads the content.
- Lines 6: Tokens last 24 hours.
- Lines 7-9: The session id inside the token must match the one in the database. A new login replaces it, so older tokens stop working.
- Lines 15-18: Anything else ends as "unauthorized".

## Checking what is yours

Knowing who asks is half of the job. The other half is checking that the thing asked for belongs to them.

[src/workspaces/handler.rs](https://github.com/antoinebou12/DasherControl/blob/d5e4b5af44ce8a19025fd41569978f9a3b1b910d/src/workspaces/handler.rs#L10-L27)

```rust
#[get("/api/<workspace_id>")]
pub fn get_applets_in_workspace(conn: DbConn, workspace_id: i32, token: Result<Claims, Status>) -> Result<Json<Vec<Applet>>, Status> {
    let token = match token {
        Ok(token) => token,
        Err(e) => return Err(e)
    };
    let workspace = match Workspace::get(&conn, &workspace_id) {
        Ok(workspace) => workspace,
        Err(_) => return Err(Status::Conflict)
    };
    return if &token.sub == &workspace.tenant_id {
        Applet::all_applets_by_workspace(&conn, workspace_id)
            .map_err(|error| error_status(error))
            .map(|applets| Json(applets))
    } else {
        Err(Status::Conflict)
    }
}
```

- Lines 1: The address carries the workspace number.
- Lines 3-6: No valid token, no answer.
- Lines 7-10: Loads the workspace to learn who owns it.
- Lines 11-14: Sends the tiles only when the owner matches the caller.
- Lines 15-17: Otherwise the request is refused.

This is the pattern to copy, and not every route does. Deleting a workspace asks for a token but never compares the owner, and updating one has the same gap.

## Run it

The README was tested on Ubuntu 20.04. You need nightly Rust from that period, Node.js, PostgreSQL and the Diesel command line tool.

```bash
cd frontend && npm install && npm run build && cd ..
cargo install diesel_cli --no-default-features --features postgres
# set DATABASE_URL in .env
diesel migration run
cargo run --bin create_admin -- you@example.com admin 'choose-a-long-password'
cargo run
```

These commands come from the README and the source; I did not run them for this page. A Dockerfile and a Compose file are included, but from a fresh clone I expect the image build to stop: it copies a `Cargo.lock` that is not in the repository. It also pins a 2020 nightly image, and the code uses a language feature that newer Rust has removed. The Compose file does not give the container the Docker socket either, so the container list would stay empty there.

## Before you let anyone near it

Treat this as a learning project for a machine only you can reach.

| Access | Why | Risk |
| --- | --- | --- |
| Docker socket of the host | Listing, stopping and starting containers | Whoever controls the Docker daemon can usually take over the whole machine |
| Port 8080, on every network interface | The dashboard. Production settings turn on HTTPS | Reachable by anyone on your network |
| Port 9000 | The unfinished terminal server | No login at all |
| PostgreSQL account | Users, layouts, login history | The Compose file sets a trivial password |

The repository ships sample keys and a sample `.env` file. Generate your own before any use, and keep the dashboard on a network you trust: sign-up is open, and some routes still need an access check.

## What the README plans next

Login through GitHub, saving Compose information in the database, a generator for Caddy reverse proxy settings, export and import of workspaces, floating windows and documentation.


