## Till — pos

Point of sale in pure black, white and yellow (`#ffe600`), nothing else: the CSS
contains exactly those three colours. 18px is the floor for every text size,
26px headings at weight 700, 2px borders, 6px radius, 56px minimum control
height, 88px pay button, 112px product tiles. Focus is a 4px yellow ring with a
6px black outer band, so it is visible on white, black and yellow.

Navigation: black top strip with till, shift, operator and clock plus three
56px screen links; sticky bottom action bar carries the largest buttons.

Data, identical on every screen:

- Order 0118, till 3, operator Aino Virtanen, shift aamu 07:00–15:00, paid 10:24.
- 3 lines / 6 units: 2 × Sourdough loaf €6.50 = €13.00, 3 × Cinnamon bun €3.90 =
  €11.70, 1 × Flat white €4.20 = €4.20. Subtotal €28.90, discount −€2.00,
  total €26.90, VAT 14% included €3.30, net €23.60, cash €30.00, change €3.10.
  The receipt repeats all of these.
- Catalog: 12 products, 5 categories, same prices and stock counts as the till
  tiles and the stock alerts. 3 pastries are selected for the bulk edit.

States: card-terminal alert (role=alert), price validation error with
`aria-invalid`, empty Wholesale category, empty "no email address saved",
disabled Korvapuusti tile, Apply bulk price, Save changes and Void sale.
Busy indicator: "Loading today's sales · 41 of 116 receipts".

Departures / notes:

- Checkbox inputs render at 28–30px but every one sits inside a 56px label, so the
  clickable target meets the 56px claim.
- Below ~1000px viewport height the pages scroll; the total stays visible because
  the sticky action bar repeats it next to the pay button.
