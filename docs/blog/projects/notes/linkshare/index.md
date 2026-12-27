# linkshare: a small social network for links

> A Ruby on Rails app from 2015 where members share links and files, preview them, vote and comment.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/linkshare/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/linkshare/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/linkshare
- Created: 2017-04-30. Last activity: 2022-09-29 (archived)
- Commits: 20. Stars: 2. License: -
- Languages: Ruby 55%, HTML 20%, CSS 13%, JavaScript 12%



## What it is for

A group of people wants one place to drop interesting pages and see what the others think. linkshare is that bulletin board: you post a link with a title and a description, others get a preview card, give it a thumb up or down and leave a comment.

The history shows it was built in July 2015, step by step: accounts, comments, votes, search, a list of who is online, then file upload. The README says it was inspired by an online tutorial, with a link previewer, an admin page and more interaction added.

![The linkshare feed, with a preview card open over one link](https://antoineboucher.info/CV/blog/projects/notes/linkshare/images/feed.webp)

## Posting and reading a link

**Sharing a link**

```text
actors: Member | Rails app | SQLite | Embedly
Member -> Rails app: Submits title, address and description
Rails app -> Rails app: Is this person signed in?
Rails app -> SQLite: Saves the link under that member
Rails app --> Member: The new link's page
Member -> Embedly: The browser asks for a preview
Embedly --> Member: A card with the page's picture and text
Member -> Rails app: Thumbs up, or a comment
Rails app -> SQLite: Records the vote or comment
```

## What is stored

Rails follows a pattern called MVC: models hold the data, controllers decide what happens, views draw the page. The models here are small, and libraries do much of the work: Devise for accounts, `acts_as_votable` for votes, CarrierWave for files, `impressionist` to count views.

*Diagram: A link belongs to one member and collects comments, votes and views.*

## Who may change a link

The interesting rule is that only the author may edit or delete a link. Hiding the buttons is not enough, since anyone can type the address. The check has to be on the server.

[app/controllers/links_controller.rb](https://github.com/antoinebou12/linkshare/blob/2e223f99a50c07f3e60377f6c3252051b815c468/app/controllers/links_controller.rb#L1-L22)

```ruby
class LinksController < ApplicationController
  before_action :set_link, only: [:show, :edit, :update, :destroy]
  before_action :authorized_user, only: [:edit, :update, :destroy]
  before_filter :authenticate_user!, :except => [:index, :show]
  impressionist actions: [:show], unique: [:session_hash]
  # GET /links
  # GET /links.json
  def index
    if params[:search]
    @links = Link.search(params[:search]).paginate(:page => params[:page], :per_page => 5)
    else
    @links = Link.paginate(:page => params[:page], :per_page => 5)
    end
  end

  # GET /links/1
  # GET /links/1.json
  def authorized_user
  @link = current_user.links.find_by(id: params[:id])
  redirect_to links_path, notice: "Not authorized to edit this link" if @link.nil?
  end

```

- Lines 2: Loads the link for the pages that need one.
- Lines 3: Before editing or deleting, run the ownership check.
- Lines 4: Everything except reading requires an account.
- Lines 5: Counts a view once per visitor session.
- Lines 18-20: The key idea: search only among the current member's own links. Someone else's link is simply not found, so the request is turned away.

Here is the difference with four links, two members and the same request, "edit link 3":

| Who asks | Their own links | Search for number 3 among them | Answer |
| --- | --- | --- | --- |
| Alice | 1 and 3 | Found | The edit form |
| Bob | 2 and 4 | Nothing | Back to the list, "Not authorized to edit this link" |

The code never compares two names, so there is no comparison to forget. On your own link, the page shows the Edit and delete buttons:

![A link page signed in as its author, with a preview card, Edit and delete buttons, votes and a comment box](https://antoineboucher.info/CV/blog/projects/notes/linkshare/images/link-page.webp "A test link from the repository's screenshots. The preview card in the middle is drawn by Embedly.")

The order of lines 3 and 4 matters. The ownership check runs first, so a visitor who is not signed in and opens an edit address gets an error page instead of the sign-in form. The comment controller has no ownership check at all: any signed-in member can delete any comment.

Play each visitor in turn. Change the number in the address, as someone curious would.

Hiding the delete button would not close the hole, because the number is in the address and anyone can type it. The fix is the line the links already have: look for the comment among those of the signed-in member.

## A new link goes to the last page {#order}

The feed shows five links per page, and the code never says in which order. The database then hands them over as it finds them: the oldest first. I ran the feed's query on a table with the same columns and twelve links:

| Page | Links as they come out | With the repair |
| --- | --- | --- |
| 1 | 1, 2, 3, 4, 5 | 12, 11, 10, 9, 8 |
| 2 | 6, 7, 8, 9, 10 | 7, 6, 5, 4, 3 |
| 3 | 11, 12 | 2, 1 |

You share a link, you go back to the feed, and it is not there. The more the site is used, the further away a new link lands.

Share one below, with the address already typed in. Then switch the order.

The repair is to ask for an order, in both branches of `index`:

```ruby
@links = Link.order(created_at: :desc).paginate(:page => params[:page], :per_page => 5)
```

The search has a similar surprise. It only looks at titles, so a word that is in the description finds nothing.

## An address is kept as typed {#address}

The model has no rule about the address, and the form uses a plain text field. Whatever a member types goes straight into the page as a link:

| Typed | Where a click leads, from the page of link 3 |
| --- | --- |
| `https://example.com/page` | The right page |
| `example.com` | `/links/example.com`, inside linkshare: an error |
| Nothing, and no file | The same page again |
| An address that starts with `javascript:` | It runs as code, with the account of the person who clicked |

**A link without https://**

```text
actors: Alice | Rails app | Bob
Alice -> Rails app: Shares `example.com`
Rails app -> Rails app: Saves it, with no check
Bob -> Rails app: Opens the link's page
Rails app --> Bob: A link to `example.com`
Bob -> Rails app: The browser asks for `/links/example.com`
Rails app --> Bob: No link has that number
```

One rule in the model answers all four rows. The address may stay empty, because a shared file has none:

```ruby
validates :url, format: { with: /\Ahttps?:\/\/\S+\z/i }, allow_blank: true
```

The queries above ran in SQLite, and the addresses follow the rules every browser uses. I did not run the two Ruby lines, which would need the 2015 setup below.

## Running it today

This is an archive of 2015 tools: Ruby 2.2.1, Rails 4.1.5, SQLite, and a Redis server for the online indicator. Expect to need an old Ruby in a container or a version manager. I did not run these commands.

```bash
redis-server &
bundle install
bundle exec rake db:migrate
bundle exec rails server -p 8080 -b 0.0.0.0
```

The admin area lives at `/admin` and is open to members whose `admin` field is set in the database. In production the app expects the environment variables `SECRET_KEY_BASE` and `REDISTOGO_URL`, which point to a hosting style popular at the time.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Port 8080 | The web app | As given in the README |
| Redis on port 6379 | Who is online | Local in development |
| Disk, `public/uploads` | Avatars and shared files | Publicly served, no file type limit in the file uploader |
| Embedly | Link previews | The visitor's browser contacts a third party |
| Members' email addresses | The signature under each comment | Shown to every visitor, even signed out. The `name` field is there and would do |

Do not put this on the internet as it is. These library versions have long been without security fixes.

## What it teaches

It is a compact example of how a social feature is assembled from parts: a relation between two models gives ownership, a library adds votes, a script from another company draws previews. The tests are mostly the empty ones Rails generates.


