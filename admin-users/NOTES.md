# admin-users — Helm Admin notes

Palette is kept to SPEC: canvas, surface, border, ink, one blue, muted, danger.
No greens, ambers or lavenders. Role pills are ranked within that set (ink owner,
blue admin, grey editor, outlined analyst and viewer), and the locked Owner column
is a plain canvas wash rather than a tinted one.

## Departures

1. **The empty state is a second panel, not a replacement table.** SPEC asks for
   "empty state for a saved filter with no matches" inside the users table screen.
   Emptying the table would make the header count ("10 users") contradict the rows
   below it, which the collection forbids. So the saved view *Access expiring in 7
   days* renders below the populated table as its own panel with its own count
   ("0 of 10 users match"), and the table keeps its truthful 10 rows.

2. **Nav carries two links into roles.html.** The tree has "Roles and permissions"
   and "Permission matrix"; both resolve to the same screen, the second with a
   `#matrix` anchor. A tree nav with a real sub-item was worth the duplicate
   destination.

3. **`···` row action.** Each row ends in a single labelled-by-`aria-label` button
   rather than three visible row verbs, to keep the table at 10 scannable columns.

## Data spine (identical on all four screens)

10 users, 6 active, 2 invited, 1 suspended, 1 deactivated.
Roles: 1 Owner, 1 Admin, 3 Editors, 2 Analysts, 3 Viewers.
Invites: Daniel Okonkwo and Jon Halvorsen pending, Nadia Petrov expired 04 Mar.
Roles matrix: 12 permissions, 5 roles. Priya Raman is the detail record
(last active 12 Mar 2025 13:41, joined 14 Aug 2024).
