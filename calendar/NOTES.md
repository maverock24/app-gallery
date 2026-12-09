# calendar — Afterglow Schedule

Synthwave month grid: near-black violet page (#140b26), panel #1e1236, hairline
grid #33204f, magenta #ff5cf0 and cyan #4de1ff. Wide-tracked caps headings,
`ui-monospace` for every time. Glow (`0 0 18px rgba(255,92,240,.35)`) is used
twice only: the 16 September today cell and the active segmented view. A fixed
perspective grid sits behind the bottom 190px of the viewport, `aria-hidden` by
being a CSS pseudo-element.

## Fixed data

Today is Wednesday 16 September 2026. Team of six: Nika Aslanova (design lead),
Tomás Ferreira, Ines Duarte, Dev Raman, Kofi Mensah, Rae Whitfield.

September holds 16 events, 15h 00m total. The 16th holds five: 09:30 Design crit,
11:00 Focus block, 13:00 Growth standup, 15:30 Customer call (45m), 15:45 Office
hours. The month cell shows three pills plus "+2 more". The week of 14–20 Sep is
8 events / 7h 00m, which is the 18% meeting load on the month screen.

The 21–27 Sep week is deliberately empty: that is the agenda empty state, and the
month grid has no pills there. Later September: 28 planning, 29 interview, 30
month close.

## Departures and choices

- The event screen is not one of the three segmented views (Month / Day /
  Agenda), so `aria-current` sits on a small breadcrumb at the top of the event
  panel instead: `September 2026 / Wed 16 Sep / Customer call · Halberd`.
- Every event pill links to `event.html`, which is a single fixed detail screen.
  Static gallery, so all pills land on the same sample event.
- Below 1150px the pill time moves onto its own line so titles wrap at word
  boundaries instead of mid-word.
- The now line on the day screen is a child of the 14:00 slot, not an absolutely
  positioned line at a pixel offset, so it stays correct if row heights change.
- `app.js` does one thing: the agenda density toggle (Comfortable / Compact).
