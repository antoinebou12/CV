# bloc: cloud storage in a Blender sidebar

> A Blender add-on to list, upload, download and import files from Amazon S3 or a MinIO server without leaving the 3D viewport.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/bloc/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/bloc/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/bloc
- Created: 2025-01-07. Last activity: 2025-01-09. Fork of MrKuros/Blender-Cloud-Storage
- Commits: 36. Stars: 1. License: GPL-3.0
- Languages: Python 100%



## Why it exists

Artists who share models often pass files around by hand: download from a web page, find the file, import it. *Object storage* is a simple kind of online drive. Files live in a named container, called a bucket, and programs reach them with a pair of keys. Amazon S3 is the best known service; MinIO is a server that speaks the same language and runs on your own machine.

bloc puts that bucket in Blender's sidebar.

## Who wrote what

The add-on started as [Blender-Cloud-Storage](https://github.com/MrKuros/Blender-Cloud-Storage) by MrKuros, for S3. My fork adds, in January 2025, MinIO beside S3, several saved connections, a folder tree with search, import of mesh files into the scene and a Blender manifest. The code still names MrKuros as author and maintainer.

## What you can do from the panel

The panel is in the 3D viewport sidebar, under the **Cloud** tab.

| Action | What happens |
| --- | --- |
| Refresh File List | Lists the bucket and draws it as folders you can open |
| Search | Keeps the names that contain what you typed |
| Upload Current File | Sends the saved `.blend` file, under its own name |
| Download | Saves a file to your temporary folder |
| Load to Scene | Downloads an STL, OBJ, PLY or USD file and imports it |
| Delete | Removes the object from the bucket |

## Listing a bucket

A bucket has no real folders. A name such as `props/chairs/oak.obj` is one long key, and the add-on splits it on `/` to build the tree you see.

Open `chairs/` below, delete its two files, and go back up one folder. Or add a line such as `lamps/desk/red.obj`.

A folder is only the beginning that several names share. When the last of those names goes, so does the folder.

**Refreshing and importing**

```text
actors: You | Panel | Storage client | Bucket
You -> Panel: Refresh File List
Panel -> Storage client: List the objects (in a thread)
Storage client -> Bucket: Request with your keys
Bucket --> Storage client: Object names
Storage client --> Panel: Folder tree
You -> Panel: Load to Scene on an OBJ
Panel -> Storage client: Download it
Storage client -> Bucket: Get the object
Bucket --> Panel: File saved in the temp folder
Panel -> Panel: Imports the mesh
```

[addon.py](https://github.com/antoinebou12/bloc/blob/6c83c217d541b632fdb0b8acc998c37e6f910075/addon.py#L304-L326)

```python
def execute(self, context):
    global is_refreshing
    is_refreshing = True

    def background_update():
        global cached_file_list, cached_tree
        files = list_files_in_bucket()
        cached_file_list = files

        tree = {}
        for file in files:
            parts = file.split("/")
            current_level = tree
            for part in parts:
                if part not in current_level:
                    current_level[part] = {}
                current_level = current_level[part]
        cached_tree = tree

        schedule_update_scene_collection(files)

    threading.Thread(target=background_update, daemon=True).start()
    return {"FINISHED"}
```

- Lines 2-3: Show "Refreshing..." right away.
- Lines 5-8: The network call can be slow, so it runs apart from the interface.
- Lines 10-18: Split each name on `/` and nest the pieces, which gives a tree of folders.
- Lines 20: A thread must not change Blender's data, so this hands the result to a timer on the main thread.
- Lines 22-23: Start the thread and return at once: Blender stays usable.

## A Delete that deletes nothing {#slash}

On Windows, that tree has a trap. The add-on cuts `chairs/model.obj` at the `/` to draw the folders, then glues the pieces back with `os.path.join`, a tool made for files on a disk. Windows disks use `\`, so the button asks for `chairs\model.obj`. The bucket holds no such name.

Download reports a failure. Delete does not, because S3 also answers "done" for a name it does not have.

**Delete on Windows, for a file inside a folder**

```text
actors: You | Panel | Bucket
You -> Panel: Delete `model.obj` in `chairs/`
Panel -> Panel: Glues the name back with `\`
Panel -> Bucket: Delete `chairs\model.obj`
Bucket --> Panel: Done, though nothing had that name
Panel --> You: "Deleted chairs\model.obj"
You -> Panel: Look at the list again
Panel --> You: `model.obj` is still there
```

One line repairs all three buttons:

```python
# in draw_file_tree, instead of os.path.join(path, key)
current_path = f"{path}/{key}" if path else key
```

I ran the add-on's code on Windows against a pretend bucket, before and after. Before, Delete said "Deleted" and the file stayed. After, it was gone. On macOS and Linux, the original line already gives the right name.

## Two files, one name {#names}

The tree gets one character wrong. Copies lose the whole folder, because they keep only the last part of the name.

| You do | You end up with |
| --- | --- |
| Download `chairs/model.obj`, then `lamps/model.obj` | One `model.obj` in the temporary folder: the lamp |
| Upload `one/scene.blend`, then `two/scene.blend` | One `scene.blend` at the top of the bucket: the second |

Nothing asks before replacing. Move a download out of the temporary folder before the next one, and give each scene its own name. S3 can also keep older versions of a file, if you turn on versioning for the bucket.

## One panel, two libraries

S3 and MinIO have different Python libraries. The add-on reads the active connection and builds the matching client; the rest of the code checks the same type.

[addon.py](https://github.com/antoinebou12/bloc/blob/6c83c217d541b632fdb0b8acc998c37e6f910075/addon.py#L118-L140)

```python
def initialize_cloud_client():
    global s3_client, minio_client
    conn = get_active_connection()
    if not conn:
        logger.error("No active cloud connection.")
        return

    if conn.cloud_type == "minio":
        from minio import Minio
        minio_client = Minio(
            conn.endpoint_url.replace("http://", "").replace("https://", ""),
            access_key=conn.access_key,
            secret_key=conn.secret_key,
            secure=conn.endpoint_url.startswith("https://")
        )
    elif conn.cloud_type == "s3":
        import boto3
        s3_client = boto3.client(
            "s3",
            aws_access_key_id=conn.access_key,
            aws_secret_access_key=conn.secret_key,
            region_name=conn.region_name
        )
```

- Lines 2-6: Without a saved connection there is nothing to do.
- Lines 8-15: MinIO wants a host name without `http://`; the prefix only decides whether the link is encrypted.
- Lines 16-23: S3 wants the keys and a region, and finds the address itself.

*Diagram: The panel asks one of two clients, depending on the active connection.*

## Install

You need Blender 4.3 or later. Download `addon.py` from [my fork](https://github.com/antoinebou12/bloc) (the README's clone command still points to the original), then use **Edit > Preferences > Add-ons > Install**. In the add-on's preferences, add a connection: type, address, keys, region and bucket name. You also need an S3 bucket or a running MinIO server. I did not run these steps for this page.

## What it needs, and the risks

| It uses | For | Be careful |
| --- | --- | --- |
| Access key and secret key | Every request | They are kept in Blender's preferences; the password field only hides them on screen |
| Network | Your storage, and `pip` | On start it installs `boto3`, `minio` and `rapidfuzz` if missing |
| Delete permission | The Delete button | One click removes the object, with no confirmation in the code |
| The temporary folder | Downloads | A file with the same name is overwritten |

Give the key access to one bucket only, and without delete rights if you just read from it. Use an `https` address for anything beyond your own computer.

## If something does not work

I saw each of these with the same pretend bucket, not in Blender with a real server. You can work around all of them without changing the add-on.

| What you see | Why | What to do |
| --- | --- | --- |
| Upload or Delete fails right after Blender starts | Both use a client that only listing, downloading or loading creates | Press Refresh File List first |
| You switched connection and still see the old bucket's server | Listing keeps the client it already has | Download any file once, or restart Blender |
| On Windows, Download fails and Delete does nothing for a file inside a folder | [The tree joins the name](#slash) with `\`, and the bucket knows it with `/` | Type part of the name in Search: those buttons use the original name |
| A big S3 bucket stops at 1,000 names | S3 answers one page at a time, and the code does not ask for the next | Keep a smaller bucket for Blender. MinIO connections list everything |

## Limits

- The README still lists uploading a file with its textures. The current `addon.py` sends only the `.blend` file.
- `.blend` files can be downloaded but not loaded into the scene.
- A fuzzy search class exists in the file, but the panel uses plain text matching.
- The licence file is GPL-3.0, while `pyproject.toml` says MIT.


