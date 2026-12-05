# Your Photo Gallery

## Run it
1. In VS Code choose File > Open Folder and pick `khmer-gallery`.
2. Install the Live Server extension (Extensions panel, search "Live Server").
3. Right-click `index.html` and choose "Open with Live Server".

## Edit it
| What | Where |
| --- | --- |
| Built-in photos, names and eras | `js/artworks.js` |
| Welcome text and About | `index.html` |
| Colours and layout | `css/style.css` |
| Gallery walking and camera | `js/main.js` |

Photos work best at a portrait shape of about 17:22; other shapes are stretched. Add `image:'images/name.jpg'` to an entry in `js/artworks.js` to replace the drawn poster.

## Languages

The menu at the top right (also on the welcome screen) switches the whole site between ខ្មែរ, English, Français and 中文. The choice is remembered in this browser; the first visit follows the browser's language. Names stay as you typed them; era names are translated.

All the text is in `js/i18n.js`, one block per language (`km`, `en`, `fr`, `zh`). To change a wording, edit it there. A word missing in one language falls back to English. In `index.html`, elements marked `data-i18n="key"` get their text from that file.

## Search
**Search** (top bar) opens the List with a search box. Type part of an English or Khmer name, or an era (e.g. `golden`, `today`). Enter walks to the first match in the 3D gallery; Esc clears the box. If nothing matches, **+ Add this photo** opens the form with the name filled in.

## Add your photos in the page
- **+ Add photo** (top bar, or the first card in List): English name, Khmer name, era and a photo.
- **Edit / photo** (on each List card, or under a poster you are looking at): change the photo, names or era.
  **Delete** removes that photo. For entries from `js/artworks.js` you changed, **Reset** puts back the original name and photo.
- **+ Empty cards** (List view): choose how many (1–100) and add placeholder cards named **Picture 1, Picture 2, …** (Khmer រូបភាព ១, ២, …).
- **Upload many photos** (List view), drag photos onto the List, or pick several in the Add form: in the file window hold **Ctrl** (or Shift) to pick many, or **Ctrl+A** for all. Each is cropped to the card shape (re-crop later in Edit / photo).
  Photos fill the empty cards in order (files sorted by name, so photo2 comes before photo10); extra photos get new cards that continue the numbering. If browser storage fills up, the photos that fit are kept.
- **Save & add another** saves and opens a fresh Add form, to add many photos in a row.
- **Select to delete** (List view): tick the circle on one or more cards (or press **Select** and click cards), then **Delete selected**. **Select all** ticks every card shown (works with Search), **Delete all** empties the gallery.
  Delete buttons ask for a second click. Deleted entries from `js/artworks.js` come back with **Restore deleted photos**; photos you added are gone for good.
- A photo can come from your computer (**Choose a photo**) or from the internet: paste the image address (right-click a photo > "Copy image address") into the link box and press **Use link** or Enter.
  Websites that share their photos (Wikipedia/Wikimedia, Imgur and others) work everywhere. Others only show in the List, and the 3D wall keeps the drawn poster; save that photo to your computer and use Choose a photo instead.
- **Crop**: a chosen photo opens in a card-shaped frame. Drag to move it, zoom with the slider or mouse wheel (arrow keys and + / - also work), **Fit** resets. What the frame shows is what is saved. Editing a photo with a photo lets you re-crop it; it is only changed if you move or zoom.
- Photos are cropped to the poster shape and shrunk, then saved in this browser's storage (localStorage).
  They stay after closing the page, but only on this computer and browser. Clearing browsing data deletes them.
  To make a photo permanent for everyone, add it to `js/artworks.js` with `image:'images/...'`.
- The number of walls follows the number of photos; up to 66 hang in the 3D gallery, the rest are shown in List.
- **Empty gallery / empty cards**: the 3D room always opens, even with no cards (the walls are just empty). An empty card (no photo yet) is plain wall in 3D, with no card drawn, but you can still click that spot to see its name and use **Edit / photo** to fill it. In the List it shows a dashed placeholder.


## Videos (screen recording)
**Videos** (top bar) > **● Record screen**: the browser asks which screen, window or tab to share, then recording starts.
Only the screen picture is recorded: no camera, no microphone. Up to 10 minutes; you can keep using the site while it records.
**■ Stop** (red bar at the bottom, or the browser's own "Stop sharing") ends it and the video goes straight into Videos, with **Download** and **Delete**.
Videos are kept in this browser (IndexedDB) and never uploaded. Works in Chrome, Edge and Firefox on a computer, through Live Server or an https site
(phones and tablets cannot record the screen).
