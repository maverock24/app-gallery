## Airmail — mail-postal

Cream postal correspondence client. Airmail stripes (`repeating-linear-gradient`)
cap the masthead and every panel, letters sit in a stack as envelopes with a
postmark circle, a perforated-looking stamp corner and a red "UNOPENED" oval.

Type: `ui-monospace` for sender names, addresses, dates, postal labels; `ui-sans-serif`
for subjects and body. 4px radius, one soft shadow, paper-rule hairlines.

Data, identical on every screen:

- 6 letters, 96 g total (12 + 22 + 9 + 4 + 34 + 15), 2 unopened; postage €17.10.
- Senders: Margit Aalto (merikartta.fi), Julien Roux, Ottoline Fry, Hendrik Vos,
  Priya Raman, Tomás Ibarra. Margit's letter is the one opened in message.html.
- Rules: 4, one resting; the three active rules have fired 41 + 17 + 3 = 61 times.
- Compose is a reply to Julien, 18 g, air letter €4.60 (rate table: ≤20 g = €4.60).

States: empty drafts tray (index), attachment empty state (compose), validation
error on the recipient and on the new-rule name, disabled "Cancel delivery",
disabled "Send registered", disabled resting-rule toggle and "Run now".
Busy indicator: "Sorter checking the 11:30 collection" (index).

Departures / notes:

- Stamps are dashed 2px borders plus an inset frame, not real perforation; inline
  SVG line drawings supply the motif.
- The signature is mono italic, rotated 2.5°, to stay inside the spec's two-family
  stack rather than introducing a script face.
- Nav is labelled by screen title (Inbox · Letter · Compose · Rules).
