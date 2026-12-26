# Browsing a storage bucket from Blender's sidebar

> I forked a Blender add-on for Amazon S3 and gave it MinIO support, several connections and one-click import of 3D files from a bucket.

- HTML page: https://antoineboucher.info/CV/blog/posts/bloc-blender-cloud-storage/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/bloc-blender-cloud-storage/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Tags: Blender, Python, S3, MinIO
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Getting a model out of cloud storage and into Blender usually goes through a web page, a download folder and an import menu. An existing add-on already put Amazon S3 in Blender's sidebar. In January 2025 I forked it so that it would also talk to MinIO, a storage server you can host yourself. The work took three days.

## Starting from someone else's add-on

[Blender Cloud Storage](https://github.com/MrKuros/Blender-Cloud-Storage) was written by MrKuros, and [my fork](https://github.com/antoinebou12/bloc) keeps that credit in the add-on itself. The original did its job for one S3 account. I wanted two more things: MinIO, which speaks the same language as S3, and the ability to keep several connections side by side.

A few words help from here on. A *bucket* is a named container on the storage server, and everything you upload goes into one. An *access key* is a pair of codes that tells the server who is asking, much like a user name and password made for programs. S3 is Amazon's service, and it became so common that other servers copied its way of answering requests. MinIO is one of them.

Supporting MinIO sounds like changing an address, and it nearly is. The operations are the same: list, download, upload. What differs is where the server lives and whether it uses HTTPS. The add-on now stores those settings per connection, and a list in the add-on's preferences picks the active one.

## Folders that do not exist

Object storage has no folders. A file called `props/chairs/stool.obj` is one long name that happens to contain slashes. People expect folders anyway, so the add-on splits each name on the slashes and draws the tree itself, with expandable rows.

Say the bucket holds three objects named `props/chairs/stool.obj`, `props/chairs/oak.obj` and `props/table.stl`. The server returns those three names as a flat list. The add-on cuts each one at the slashes, notices that they share `props`, then that two of them share `chairs`, and groups them.

*Diagram: Three long names on the server become this tree in the sidebar. The two folders exist only in the drawing.*

You can check that here. Open `chairs/`, delete both files, and go back up. Then cut the names at the hyphen instead of the slash.

The demo asks for one folder at a time, which S3 and MinIO both allow. My add-on does not do that. It asks for every name in the bucket and cuts them itself, and with S3 that has a cost I come back to at the end.

Beside each model sits a button that loads it into the scene. The add-on downloads the file to a temporary place, looks at the extension, and calls the matching Blender importer for STL, OBJ, PLY or USD. A search box filters the list. For the other direction, one button sends the current `.blend` file to the bucket. It sends that file alone, so textures have to be packed into it first.

## Keeping the window alive

Blender runs its interface and its Python on the same thread. A request to a slow server, made directly from a button, freezes the whole window until the answer arrives.

A *thread* is one line of work inside a program. With a single line, a slow job holds up everything queued behind it, including the redraw that shows your mouse click was heard.

So the listing happens on a background thread, which only talks to the network. Once it has the answer, it hands it over to Blender's main thread through a timer:

```python
def list_in_background(client, bucket, on_done):
    names = client.list_files(bucket)  # network only, no bpy here
    bpy.app.timers.register(lambda: on_done(names))
```

This is a shortened version of what the add-on does, and the rule behind it applies to every Blender tool that waits for something: the thread that waits must never touch the scene. I met the same rule again when [installing Python packages from an add-on](https://antoineboucher.info/CV/blog/posts/blender-python-packages/).

**Refreshing the list without freezing Blender**

```text
actors: You | Main thread | Background thread | Storage server
You -> Main thread: Click Refresh
Main thread -> Background thread: Go and get the list
Main thread --> You: The window still answers
Background thread -> Storage server: What is in this bucket?
Storage server --> Background thread: The object names
Background thread -> Main thread: Here they are, left with a timer
Main thread --> You: Draws the folders
```

## What to know before trying it

It has the edges of a three-day project. With S3, it asks the server for a single page of results, which means the first 1,000 objects of a bucket. Names come back in alphabetical order, so in a bucket of 2,500 files the `chairs` show up and the `windows` do not, with no message to say so. MinIO's own library keeps asking until the list is complete.

Switching between two S3 connections can keep listing the first one until you download a file or restart Blender. I also started a typo-tolerant search that the panel does not use yet; the box matches plain text.

The access keys are saved in Blender's preferences. Create a key that can reach one bucket and nothing else, and do not share a preferences folder that contains it.

The original project has kept moving and has since added Google Drive, so look at both before choosing. If I return to mine, large buckets come first: loading a folder only when someone opens it would fix the page limit and make the tree faster at once. The [project page](https://antoineboucher.info/CV/blog/projects/notes/bloc/) covers the installation.

