# Nocturne — notes

Static catalogue used on every screen:

- Nightjar (2025, film, 2h 06m, thriller) — the hero, premiere tonight 21:00.
- The Salt Road (2023, film, 2h 08m, Ingrid Halvorsen) — 62% watched, 48 min left.
- Harbour Lights (2019–2024, series, 3 seasons, 24 episodes, creator Marta Lindqvist,
  cast Nils Aaker, Ragna Solberg, Peder Moe, Elsa Vik) — season 2 episode 4 "The Ferry
  Timetable", 52m, 40% watched, 31 min left. Season 2 episode 5 "Northerly" unlocks
  12 December and its play button is disabled.
- Ten Winters (2022, 1h 41m) 86% watched, 14 min left. Copper & Smoke (2024, 1h 54m)
  12% watched, 1h 40m left.
- Watchlist: 8 of 50 titles, sortable and filterable. The Long Quiet is mid-download,
  so its remove control is disabled until 10:34.
- Search "harbour" returns 4 titles; the recent search "volcanic winter" returns nothing.

Departures and choices:

- The top nav is Home, Featured, Search, Watchlist. "Featured" points at title.html
  because the manifest has a single title screen; a real catalogue would swap it for
  the current spotlight. The bar is absolute over the hero rather than fixed, so the
  letterboxed still is not shaded while scrolling.
- Empty state: the "volcanic winter" nothing-found block on search.html and the
  "Nothing removed this week" panel on watchlist.html. Error state: the failed TV
  profile sync notice with its retry control on watchlist.html. Disabled controls:
  the locked episode 5 play button and the mid-download remove button.
- Poster art is one CSS gradient per title (`.p1` to `.p16`), each built from a sun or
  light source plus a hard horizon, with a fine diagonal texture and a bottom scrim so
  the poster title stays legible. No images, no `url()`, no external anything.
- Radii are 3px on panels, buttons, inputs and posters; avatars and the play badge are
  circular by nature, and small chips use 2px.
- app.js is loaded by watchlist.html only: sort, type filters, remove with an undo
  toast, and a live saved count.
