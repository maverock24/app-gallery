# wiki — Wireframe Docs

Mono-line wireframe: white page, ink #111, 1px rules in #c8c8c8, muted #666 for
meta, #f4f4f4 only for placeholder blocks. No radius, no shadow, no gradient, no
coloured fill anywhere. Body is `ui-sans-serif` 15px at 1.6, all meta and code is
`ui-monospace` 12px. Dashed boxes mean unfinished: there are four of them and each
says what is missing and who owns it.

## Fixed data

Cellar Studio docs space: 9 pages, 4 of them drafts.

| page | editor | changed |
| --- | --- | --- |
| Release process | Ines Duarte | 11 Sep 2026 |
| Import pipeline | Kofi Mensah | 9 Sep 2026 |
| Architecture overview | Dev Raman | 8 Sep 2026 |
| Writing style | Nika Aslanova | 4 Sep 2026 |
| API reference | Dev Raman | 2 Sep 2026 |
| Onboarding | Rae Whitfield | 28 Aug 2026 |

Owner of Release process: Ines Duarte, review due 22 Sep 2026. Search is for
"release" and returns 4 results; the no-results block is for "cellar label sizes".
The editor holds draft v12, saved 2 minutes ago, with an unsaved change in 2
sections and a conflict against Ines's save 4 minutes ago.

## States

- Empty: the no-results block on search.html, dashed.
- Validation: edit.html, publishing into Product needs a page owner; the select is
  marked `aria-invalid` and described by the message.
- Disabled: Export as PDF (home), Previous and Next pagination (search, one page of
  results), Publish (edit, blocked by the same owner rule).

## Departures

- The screen links sit in the top bar as mono uppercase words (Home / Release
  process / Search / Edit page). The page tree below is real navigation between
  pages, not between screens, so it cannot carry the full set on its own.
- `mark` is styled with no fill: bold plus a 2px underline, because the palette
  forbids fills outside placeholders.
- `app.js` only renders the editor preview from the textarea (headings and
  paragraphs); Preview toggles `aria-expanded` and the `hidden` attribute.
