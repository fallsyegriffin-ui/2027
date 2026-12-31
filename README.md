# Yerin & me

A little website for our first three months. It opens with a cartoon film,
then shows our story, our songs and our photos.

## Put it online (about 5 minutes, easiest on a computer)

1. Sign in at github.com (or make a free account).
2. Click **+** at the top right, then **New repository**.
   Name it something like `yerin`, leave it **Public**, and click **Create repository**.
3. On the next page click **uploading an existing file**.
   Unzip this folder and drag **everything inside it** onto the page:
   `index.html`, `style.css`, `app.js`, `scenes.js`, `galaxy.js`, `lily.js`, `data.js`, `README.md` and the `photos` folder.
   Click **Commit changes**.
4. Go to **Settings > Pages**. Under "Branch" choose **main** and **/(root)**, then **Save**.
5. Wait a minute or two and refresh that page. Your link appears at the top, like
   `https://YOUR-USERNAME.github.io/yerin/`. That's the link you send her.

## Adding more photos

- **Photos of us (the big wall):** open the `photos/gallery` folder on GitHub,
  click **Add file > Upload files**, drop your photos in, and commit. They show up by themselves.
- **Photos for a chapter:** upload them into the `photos` folder, then open `data.js`,
  click the pencil to edit, and add a line inside that chapter's `photos: [ ]`, like
  `{ src: "photos/booth.jpg", caption: "our strip" },`

Use JPG or PNG. iPhone photos sometimes save as HEIC, which won't show in most browsers.
If one doesn't appear, that's probably why. On iPhone, Settings > Camera > Formats > Most Compatible fixes it.

## Changing words, dates and songs

Everything is in `data.js`: the film captions, chapter titles and stories, dates, places,
the song list, your letter (look for `letter:`) and the last message. Edit it on GitHub with the pencil icon and commit.

To get the real Spotify players: in Spotify tap **··· > Share > Copy song link**
and paste it between the quotes after `spotify:` for that song.

## Little extras

- Add `?nointro` to the end of the link to skip the film while you're checking things.
- Changes take a minute or so to show after you commit.
