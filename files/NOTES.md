# files — Cellar Files

Tactile neumorphic board felt: page #eae4dc, panel #f4efe8, ink #33302c, accent
#7a6a58. Every raised surface uses `inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.12)`;
inputs, the storage meter and pressed toolbar buttons invert it to
`inset 0 2px 4px rgba(0,0,0,.16)`. 10px radius throughout, `ui-sans-serif` at
13.5px, sentence case everywhere, no uppercase labels. Folder icons are CSS
gradients with a darker tab and an inner highlight; file icons are sheets with a
folded corner and a per-type colour strip.

## Fixed data

Cellar Studio, 6 members. Current folder Autumn campaign holds 4 folders and 9
files, 77.8 MB. Storage is 42.8 GB of 50 GB (86%).

Files, owner and size, used on every screen:

| file | owner | size | date |
| --- | --- | --- | --- |
| Harvest-brief-v4.pdf | Ines Duarte | 2.4 MB | 12 Sep 2026 |
| Cellar-label-final.ai | Nika Aslanova | 18.7 MB | 11 Sep |
| Tasting-notes.docx | Kofi Mensah | 96 KB | 9 Sep |
| Barrel-room-04.jpg | Tomás Ferreira | 6.1 MB | 8 Sep |
| Price-list-Q4.xlsx | Rae Whitfield | 412 KB | 5 Sep |
| Cellar-map.svg | Tomás Ferreira | 38 KB | 3 Sep |
| Barrel-room-01.jpg | Tomás Ferreira | 5.8 MB | 2 Sep |
| Press-kit.zip | Ines Duarte | 44.2 MB | 1 Sep |
| Export-notes.txt | Kofi Mensah | 12 KB | 30 Aug |

Roles: Ines Duarte owner, Nika Aslanova and Tomás Ferreira editors, Kofi Mensah
and Rae Whitfield viewers. Link sharing is view-only until 30 Sep 2026.

## States

- Empty: Recently deleted, index.html ("Nothing here").
- Validation: the invite field on sharing.html holds `kofi@` and reports the
  missing domain; the owner role select is disabled with a reason.
- Error: Press-kit.zip failed at 88% on upload.html, with the server message and
  a Retry button.
- Disabled: Compress (index), View access log (sharing), Start all (upload),
  Undo delete (file), all with a `title` explaining why.

## Departures

- The sidebar carries two blocks: the real folder tree, and a four-item "Screens"
  block so every screen is reachable from every other one. The folder tree alone
  could not reach Upload or Sharing.
- Subfolder tiles link to `index.html?folder=…`, which reloads the same browse
  screen. The gate strips the query, so the link resolves.
- Below 1120px the right-hand cards move under the file pane rather than squeezing
  the grid to two columns.
- `app.js` only swaps the grid and list views; both are the same 13 items.
