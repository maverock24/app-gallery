# moderation — Hype Moderation notes

Palette is `#08070d` page, `#12101c` panel, `#2a2440` edge, `#e4e0f5` text, magenta
`#ff2d95`, cyan `#22e0ff`, amber `#ffcc33`. Errors use magenta, not a separate red.
Zero radius, corners cut with `clip-path` on panels, cards, chips and buttons.

## Departures

1. **The `//` heading glyph is written as `&#47;&#47;` in HTML and `\002F` in CSS.**
   `verify.js` fails any file that contains the literal two-character sequence,
   because it reads it as a protocol-relative URL. The rendered glyph is still `//`;
   only the source encoding differs.

2. **SLA counters are static strings, not ticking timers.** Everything else on the
   screens is consistent with 12 Mar 2025, 14:22 (opened times, report timestamps,
   the 13:47 removal by mira.k), and a JS clock would drift out of that frame.

3. **No `app.js`.** Filters and decision buttons are real form controls but the
   collection is static data, so nothing is wired. The disabled states (actioned
   item, restore, publish) are what make the states legible.

## Data spine (identical on all four screens)

Queue: 6 open items, 2 breaching SLA — HYPE-4821, 4804 (SEV-1), 4815 (SEV-2),
4819, 4812 (SEV-3) and 4808 already actioned by mira.k at 13:47.
Reports: 8 in view — 5 open, 2 upheld, 1 rejected. Trend 61 reports / 36 removed
over 06–12 Mar. Policies: 7 — 6 active, 1 draft (P7 v2.0).
Review screen is HYPE-4821, 14 reports, SLA 00:12:40, author @nova_vxl, 3 upheld.
