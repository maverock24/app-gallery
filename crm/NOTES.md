# crm — departures from SPEC

Two deliberate departures, both visible in `style.css`.

1. **Two tabs, not three.** SPEC asks for a tab strip of Accounts · Pipeline ·
   Reports, but the screen list has a single reporting screen (`reports.html`).
   A third tab would either duplicate a destination or point at a dead anchor,
   so the strip is Accounts (index, record, edit) and Pipeline (reports). A
   separate Reports tab is absent because no separate reports screen exists.

2. **The validation error is accent, not red.** The palette allows exactly one
   accent (`#1b3fd8`) and no other hue. The invalid field therefore uses the
   accent for its 3px left rule, label, border and message rather than a red,
   which would have introduced a sixth colour.
