# App gallery — build spec

A local collection of ten example applications. Each one is a **different visual
language** and a **different navigation model**, so the set reads as a range of
products rather than ten skins of one app.

Purpose: design reference. Point at a folder, read real markup and CSS, take the
layout skeleton and settle a direction. Not a component library, not a starter kit.

## Hard rules, every app

1. **Plain HTML + CSS + vanilla JS.** No build step, no framework, no package.json.
2. **Offline.** No `http://`, `https://`, no CDN fonts, no remote images. Icons and
   charts are inline SVG or CSS. Systems fonts only (`ui-sans-serif`, `ui-serif`,
   `ui-monospace`, `Georgia`, `Helvetica Neue`, …). The gate fails on any `//`.
3. **One folder per app**, containing `style.css` plus the screens listed in
   `apps.json`. Optional `app.js` for lightbox, tab state, drawer state. No shared
   base stylesheet: each app's CSS stands alone, because the difference between
   apps is the point.
4. **Every screen links to every other screen in its app.** A top nav, a sidebar or
   a util bar, whatever the app's navigation model is, but the full set is reachable
   from any screen and the current one is marked. `node verify.js` enforces this.
5. **Static data, consistent across screens.** Same customers, same amounts, same
   dates on every screen of one app. Plausible domain content: real-looking names,
   numbers that add up, dates inside one recent month. No lorem ipsum, no "Item 1".
6. **States a real screen has**: an empty state, a loading skeleton or a busy
   indicator somewhere, an error/validation message somewhere, a disabled control
   somewhere. Not every screen, but the app shows all three somewhere.
7. **Desktop first**, 1280–1440 wide, comfortable at 1024. One app (booking) may go
   wide. No responsive work beyond not breaking at 900px.
8. **Accessibility basics**: `<label for>`, `:focus-visible` rings, real `<button>`
   vs `<a>`, `aria-current` on the active nav item, `<th scope>` in tables,
   `alt`/`role="img"` with `aria-label` on decorative SVG.
9. **Density is part of the design.** Two apps here are dense (ops-console, crm) and
   two are airy (booking, media-gallery). Do not converge on one spacing scale.

## Screen budget

100 screens total (44 in wave one, 56 in wave two). Each screen carries enough content that it reads as a real
screen: a heading, real rows, real numbers, working controls.

---

## 1. ops-console — Sentinel Ops

Type: dashboard / monitoring. Design: **dense dark console**.

- Palette: `#0a0d12` page, `#111721` panel, `#1b2431` border, `#e6edf6` text,
  `#8b9bb0` muted, `#3ddc84` ok, `#ff5d5d` crit, `#f5b544` warn, `#5aa9ff` info.
- Type: `ui-monospace` for every number, metric and timestamp; `ui-sans-serif` for
  labels. 12px base, 11px table text. Tight leading. No rounded corners over 4px.
- Nav: 48px icon rail on the left, no labels, plus a command bar across the top
  holding environment selector, time range and a search field.
- Density: 8px rhythm, 32px rows, hairlines everywhere, no whitespace generosity.
- Screens: **index.html** fleet overview (4 KPI tiles, a CSS/SVG latency sparkline
  panel, a service table with status pills, a live-ish event ticker);
  **service.html** one service (health header, error-rate chart, instance table,
  recent deploys, dependency list); **incident.html** incident timeline (vertical
  timeline, severity header, responders, mitigation notes, action buttons);
  **alerts.html** alert rule table with thresholds, toggles, silence state and a
  rule editor panel.

## 2. crm — Meridian CRM

Type: CRM / table CRUD. Design: **Swiss modernist, hairline grid**.

- Palette: paper `#fbfbf9`, ink `#101010`, rule `#d8d8d2`, one accent `#1b3fd8`,
  muted `#6b6b66`. Colour is a single accent; no gradients, no shadows.
- Type: `Helvetica Neue, Arial, sans-serif` at 13px, 22px section headers,
  tabular numerals via `font-variant-numeric: tabular-nums`.
- Nav: top bar with wordmark, then a horizontal tab strip (Accounts · Pipeline ·
  Reports), then a filter row. Grid lines separate regions; 0 radius except 2px on
  inputs. Uppercase 10px letterspaced column headers.
- Density: medium-dense, aligned columns, everything flush to a visible rule.
- Screens: **index.html** account list (filter row, sortable-looking table,
  pagination, bulk action bar, empty-state note in the result count);
  **account.html** record detail (identity block, contact cards, deal history
  table, activity log, right-hand related list); **edit.html** edit form
  (two-column field grid, validation error on one field, save/cancel, dirty hint);
  **reports.html** pipeline report (stage funnel, win-rate table, quarterly bars in
  CSS, filters by owner).

## 3. checkout — Nordhem Studio

Type: e-commerce checkout. Design: **editorial retail, serif display**.

- Palette: cream `#f7f2e9`, ink `#1c1a17`, terracotta `#b3543a`, sage `#6f7a63`,
  line `#ddd4c5`. Product imagery is CSS gradients and geometric SVG only.
- Type: `Georgia, ui-serif, serif` for headings at 40–64px with tight leading;
  `ui-sans-serif` 14px for body; letterspaced 11px uppercase for labels.
- Nav: slim centred top bar (brand, "Shop", "Journal", cart count), a breadcrumb,
  and a checkout stepper (Bag → Shipping → Payment → Done) with the active step in
  ink and the rest struck through or muted.
- Density: airy, wide margins, asymmetric split (image left 58%, buy panel right).
- Screens: **index.html** product (image plane, title, price, variant chips,
  quantity, add-to-bag, spec table, editorial paragraph); **cart.html** cart
  (line items with CSS thumbnails, quantity steppers, remove, gift note, summary);
  **shipping.html** address form + delivery options radio list + order summary;
  **payment.html** card form, saved card, `aria-invalid` error on the expiry field;
  **done.html** confirmation (order number, items, delivery estimate, discreet
  detail).

## 4. booking — Terva Clinic

Type: booking / scheduler. Design: **soft Nordic, generous whitespace**.

- Palette: `#f4f6f4` page, `#ffffff` card, sage `#5f7d6d`, sand `#e5ded2`,
  ink `#253027`, muted `#7d8a80`. 16px radius on cards, 10px on buttons, one soft
  shadow only (`0 1px 2px`), no borders on cards.
- Type: `ui-sans-serif` 15px base, 32px light-weight headings, sentence case.
- Nav: minimal top bar (brand, "Book", "My bookings", account chip) plus a
  three-step segmented progress control under the heading.
- Density: very airy, 32px gutters, lots of white.
- Screens: **index.html** choose service (three service cards with duration and
  price, practitioner row with initials avatars, disabled card for a service with
  no availability); **slots.html** week grid (7 columns × time rows, available /
  taken / selected slot states, week switcher, timezone note, sticky summary);
  **confirm.html** confirm (summary card, who it is for, notes textarea, consent
  checkbox, confirm button); **bookings.html** my bookings (upcoming card with
  manage actions, past table, cancelled booking with muted styling).

## 5. chat — Loom Chat

Type: chat / messaging. Design: **playful pastel, rounded**.

- Palette: `#fff7fb` page, `#ffffff` panels, bubble-out `#b8a9ff`, bubble-in
  `#eef0f6`, mint `#a9e5c6`, accent text `#4a3aff`, ink `#241d33`. 18px radius on
  bubbles with a 4px tail corner, 12px on buttons.
- Type: `ui-sans-serif` 14px, 15px in messages, 700-weight display for the room name.
- Nav: three panes — 240px workspace rail, 280px thread list, flexible thread — with
  a persistent top bar and a bottom composer. Rounded pill search field.
- Density: friendly middle, 12–16px gaps, avatar circles with initials.
- Screens: **index.html** workspace (rail + thread list with unread badges + thread
  with grouped messages, day divider, reactions, typing indicator, composer with
  attachment buttons + a scheduled-send chip); **thread.html** thread with the
  members panel open (member roles, pinned files, thread settings); **search.html**
  search results (query chips, header with query, grouped result hits with
  highlighted terms, no-results block for a second query); **rooms.html** browse
  rooms (grid of room cards, join buttons, filter pills, a joined state).

## 6. kanban — Blockboard

Type: kanban / project board. Design: **neo-brutalist, hard shadows**.

- Palette: `#fffdf5` board, column `#ffffff`, ink `#111111`, yellow `#ffd93d`,
  blue `#4d7cff`, red `#ff5a5f`, green `#3ddc84`. 2px solid ink borders, 2px
  radius, hard offset shadows `4px 4px 0 #111`. Never a blur.
- Type: `ui-sans-serif` with 800-weight uppercase headings, 13px card text,
  letterspacing on labels.
- Nav: chunky left column of board links with a hard-shadow active state, plus a
  top strip of view tabs (Board · Filters · Backlog) and board switcher.
- Density: chunky, 12px gaps, big hit targets, cards with label chips and avatars.
- Screens: **index.html** board (4 columns with counts and WIP limits, cards with
  chips / assignee / comment count / blocking flag, one column over its limit
  styled red, empty column with an add card tile); **card.html** card detail
  (title, description, checklist with progress, attachments stub, comments,
  activity, right-hand meta panel with status/assignee/priority); **filters.html**
  filters and swimlanes (filter builder rows, saved filters, board re-rendered by
  swimlane with collapsed groups); **backlog.html** backlog (ordered list, sprint
  drop zone, bulk edit bar, estimate column).

## 7. auth-settings — Halo Account

Type: auth + settings. Design: **glassmorphic dark neon**.

- Palette: base `#070a16`, gradient wash from `#1a1040` to `#04121f`, panel
  `rgba(255,255,255,.06)` with `backdrop-filter: blur(18px)`, border
  `rgba(255,255,255,.14)`, text `#e8ecff`, muted `#8e97bd`, neon `#7cf9d8`
  and `#8f7cff`, glow shadows `0 0 0 1px` plus `0 0 32px rgba(...)`.
- Type: `ui-sans-serif` 14px, 26px headings, `ui-monospace` for codes.
- Nav: for auth screens a centred single card with a brand mark above it. For
  settings, a left vertical menu inside the glass panel plus a top breadcrumb.
- Density: airy, generous padding, one hero glow per screen.
- Screens: **signin.html** sign in (card, email + password, `aria-invalid` email
  error, remember me, SSO button, "use a passkey" affordance, footer link to
  verify); **verify.html** two-factor (six single-digit inputs, resend timer,
  "use recovery code" toggle, back link); **profile.html** settings: profile
  (avatar, fields, language select, save bar with unsaved-changes state);
  **security.html** settings: security (password form, 2FA state, active sessions
  table with revoke buttons, API keys with a reveal-once callout);
  **notifications.html** settings: notifications (channel × event matrix of
  toggles, digest cadence radio, quiet hours); **billing.html** settings: billing
  (plan card with usage meters, invoice table, payment method, cancel/downgrade,
  a past-due warning banner).

## 8. media-gallery — Kesa Archive

Type: media gallery. Design: **warm organic, masonry**.

- Palette: `#f3ece4` page, `#fffdfa` card, clay `#b1705a`, moss `#77855c`,
  ink `#2f2723`, muted `#8a7f76`. 20px card radius, 14px buttons, soft long
  shadows `0 12px 28px -18px rgba(80,50,30,.5)`.
- Type: `Georgia` for album titles, `ui-sans-serif` 14px body.
- Nav: top bar with wordmark, album strip as horizontally scrolling round pills,
  and a view toggle (grid / masonry / list). Left drawer for collections.
- Density: airy, masonry with varied tile heights, no hairlines.
- Screens: **index.html** library (masonry of ~14 tiles, each a CSS gradient or
  SVG scene with a caption, selection checkboxes, filter chips, empty collection
  state in a side panel); **asset.html** asset view (large preview plane, metadata
  table, tags, versions, download/share buttons, prev/next, filmstrip);
  **album.html** album (cover block, description, grid with a permission badge,
  share panel, activity list); **upload.html** upload (drop zone, queued files
  with progress bars in different states — done, running, failed with retry — and
  a metadata form).

## 9. form-wizard — Grant Application

Type: form wizard. Design: **utilitarian terminal**.

- Palette: `#0c0f0c` page, `#131a13` panel, `#2a3a2a` border, phosphor `#9dff8f`
  text, dim `#5f8a5f`, amber `#ffc857`, red `#ff6b6b`. 0 radius, 1px borders,
  no shadows. Everything left-aligned and boxed.
- Type: `ui-monospace` throughout, 13px, `line-height: 1.55`, uppercase headings
  with `[ ]` `>` `#` prefixes as decoration.
- Nav: a persistent step list rendered as `[x] 01 applicant` style rows with a
  `[..]` current marker, plus `next`/`back` text buttons and a `status:` footer
  bar showing step n/4 and a save state.
- Density: tight, monospaced blocks, ASCII rules made of `─` characters or borders.
- Screens: **index.html** step 1 applicant (org details, contact, eligibility
  radios, inline field error, `--help` aside); **step2.html** step 2 project
  (summary textarea with counter, category select, objectives list with add/remove
  rows, attachment rows); **step3.html** step 3 budget (line-item table with
  amounts and a total that adds up, funding sources, computed co-funding figure);
  **review.html** step 4 review (all entered values as read-only blocks, warnings
  list with severities, declarations checkboxes, `submit` disabled until the last
  declaration is ticked); **done.html** submitted (receipt block with reference
  number, next steps, what happens now, exit link).

## 10. data-explorer — Tessera Explorer

Type: data explorer. Design: **Material, elevation and chips**.

- Palette: primary `#3f51b5`, primary container `#e8eaf6`, surface `#ffffff`,
  background `#f5f5f7`, on-surface `#1c1b1f`, outline `#c9c8ce`, error `#b3261e`.
  12px radius on cards, 8px on chips, 28px pill buttons, elevation shadows
  `0 1px 3px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.24)`, one raised FAB.
- Type: `ui-sans-serif` 14px, 20px section titles, `ui-monospace` for cell values.
- Nav: persistent top app bar (48px title, icons), a left navigation drawer (rail
  on narrow), and a bottom status strip showing rows scanned and elapsed.
- Density: medium, 16px gutters, chips everywhere, hover states on rows.
- Screens: **index.html** datasets (cards with row counts, freshness, owner; search
  field; FAB to create a dataset; a stale dataset with a warning chip);
  **explore.html** table with filters (filter chips row, data table with sorted
  column, row hover, selection checkboxes, pagination, column visibility menu);
  **column.html** column detail (profile panel: type, nulls, distinct, min/max,
  top values as bars, quality warnings); **query.html** query builder
  (left-hand clause rows, SQL preview block, run button with timing, results
  preview table, error state for an invalid clause).

---

# Wave two — fourteen more

Same hard rules as above. Each of these gets a visual language that no other app
in the collection uses, so two dashboards never read as one product twice.

## 11. market-desk — Market Desk

Type: markets dashboard. Design: **trading terminal, deep slate with amber**.

- Palette: `#0f1115` page, `#171a21` panel, `#232833` rules, `#e8e4d9` text,
  `#ffb454` amber, `#2fd08a` up, `#ff5f6d` down, `#6b7688` muted.
- Type: `ui-monospace` for every price, spread and percentage; `ui-sans-serif`
  11px letterspaced caps for labels. 2px radius. Numbers right-aligned always.
- Nav: top bar with symbol search, account chip and clock; 220px watchlist column
  on the left; bottom status strip with connection state and latency.
- Screens: **index.html** market overview (index strip, movers table, breadth
  bars, volume sparkline, news list); **instrument.html** one symbol (SVG candle
  chart, order book ladder with depth bars, stats grid, trades tape);
  **watchlist.html** list manager (editable columns, alert badges, drag handles);
  **orders.html** open and filled tabs with an order ticket panel, cancel buttons
  and one rejected order with its reason; **positions.html** P&L table with
  exposure chart and risk notes.

## 12. energy-ledger — Vaasa Energy Ledger

Type: finance dashboard. Design: **green-bar printout ledger**.

- Palette: paper `#fdfdf6`, alternating row `#eef6e6`, ink `#1d2417`,
  accent `#2f6b3f`, rule `#c9d3bd`, debit red `#a33a2a`. Zero radius, zero shadow.
- Type: `ui-monospace` 12.5px for every figure, `ui-sans-serif` caps for column
  headers. Headings sit above a literal `====` rule made of a border.
- Nav: a tab strip of report names, a period selector, and a print button that
  looks like a physical control. No sidebar, no icons.
- Screens: **index.html** period summary (period totals block, account table
  with a running total column, a printed-looking sparkline, a note line);
  **monthly.html** monthly ledger (twelve rows, variance column in red and
  green, a totals row, footnotes); **invoices.html** invoice table with status
  stamps, filters and a totals row; **accounts.html** account list with balance
  and a drilldown panel.

## 13. admin-users — Helm Admin

Type: users and roles admin. Design: **clinical white, one blue, flat**.

- Palette: canvas `#f7f9fb`, surface `#ffffff`, border `#e3e8ef`, text
  `#121826`, blue `#1667e0`, muted `#67707f`, danger `#c0392b`. 6px radius, no
  shadows beyond a 1px border.
- Type: `ui-sans-serif` 13.5px, 11px caps table headers, tabular numerals.
- Nav: left tree nav with counts per section, top bar with breadcrumb and global
  search. Table-first: the table is the page.
- Screens: **index.html** users table (initials avatars, role pills, status,
  last active, filter row, bulk action bar, pagination, empty state for a saved
  filter with no matches); **user.html** user detail (profile card, role
  assignment, sessions list, activity timeline, danger zone with a disabled
  delete); **roles.html** permission matrix (rows are permissions, columns are
  roles, checkboxes, a sticky save bar, a locked column); **invites.html** invite
  form plus pending invites table with one expired invite offering resend.

## 14. moderation — Hype Moderation

Type: content moderation. Design: **cyberpunk HUD, clipped corners**.

- Palette: `#08070d` page, panel `#12101c`, edge `#2a2440`, text `#e4e0f5`,
  magenta `#ff2d95`, cyan `#22e0ff`, amber `#ffcc33`. Radius 0, but corners are
  cut with `clip-path` on panels and buttons. Thin scanline overlay on the header.
- Type: `ui-monospace` 12px with 0.06em tracking; caps headings with a leading
  `//` or `>>` glyph as decoration.
- Nav: angular top bar with tabs and a right-hand block of keyboard hints.
- Screens: **index.html** queue (reported items as cards with the offending
  excerpt, reason chips, severity, SLA counters, approve and remove actions, one
  item already actioned by someone else); **item.html** review (the full post,
  report history, policy links, decision buttons, notes field);
  **reports.html** reports table with statuses and an SVG trend chart;
  **policies.html** policy list with versions and a rule editor block.

## 15. flags-console — Switchboard

Type: feature flags and audit. Design: **blueprint technical drawing**.

- Palette: `#0d1c2e` page with a visible grid (`rgba(120,190,255,.09)` 1px lines
  every 24px), ink `#cfe6ff`, cyan `#6fd6ff`, warning `#f5a623`, muted
  `#6f8caa`. Zero radius. Dashed callout lines and small measurement labels.
- Type: `ui-monospace` 11.5px throughout, caps annotations. Section headings
  numbered `01`, `02`. Environment names sit in a bordered label plate.
- Nav: left rail with numbered sections, top bar with the environment plate.
- Screens: **index.html** flags table (key, an environment state matrix of dots,
  rollout percentage, owner, updated, dashed callouts pointing at two rows);
  **flag.html** flag detail (variants, targeting rules as ordered blocks,
  rollout slider, kill switch, recent changes); **audit.html** audit log (actor,
  action, before and after as small diff blocks);
  **environments.html** three environment cards with promote buttons, dashed
  arrows between them, and one promote disabled with its reason.

## 16. mail-focus — Broadsheet Mail

Type: email client. Design: **newspaper**.

- Palette: paper `#fcfbf7`, ink `#141414`, rule `#d9d6cc`, one accent `#8b1a1a`,
  muted `#6a675f`. Radius 0–1px. No fills except a pale selection tint.
- Type: Georgia for sender names and subject lines at 18–20px, `ui-sans-serif`
  13px for previews, 10px caps for column labels. Real editorial rhythm.
- Nav: 180px folder rail with counts, top bar with a dateline and a reading-mode
  toggle. Message list grouped under date headings like a paper's sections.
- Screens: **index.html** inbox (three-column list, date group headings, sender
  block, serif subject, unread marker, selection bar); **message.html** article
  view (headline, byline, body with a drop cap, attachments as a boxed notice,
  reply bar); **compose.html** form (to and subject as ruled lines, body area,
  text toolbar, send, schedule and attach); **folders.html** folder manager (tree,
  rules list, labels panel).

## 17. mail-postal — Airmail

Type: email client. Design: **postal, stamps and airmail stripes**.

- Palette: cream `#f6efe2`, ink `#2b2620`, red `#c2352b`, blue `#2b5fa8`,
  paper-rule `#cfc3ab`. Airmail stripes via `repeating-linear-gradient` on the
  edges of panels. 4px radius, one soft shadow.
- Type: `ui-monospace` for headers and addresses (typewriter), `ui-sans-serif` for
  body. Caps with letterspacing for postal labels.
- Nav: top bar with a stamp logo and folder chips; a postmarked date line.
- Screens: **index.html** inbox (messages as a stack of envelopes: sender,
  postmark circle, stamp corner, weight and date, unread stamped in red oval);
  **message.html** letter (sender block, ruled body, signature, attachments as
  clipped notes, received postmark); **compose.html** compose (address block,
  subject line, body, a stamp selector, send button shaped like a stamp);
  **rules.html** rules (`when / if / then` blocks, one disabled rule, a new-rule
  form).

## 18. mail-dense — Korrespond

Type: email client. Design: **dense enterprise gray with a red accent**.

- Palette: canvas `#f2f2f2`, surface `#ffffff`, border `#d8d8d8`, text
  `#1a1a1a`, accent `#c8102e`, muted `#7a7a7a`. 3px radius. 12px base type,
  28px rows, and a red hairline under the top bar.
- Type: `ui-sans-serif` 12px, 10px caps for labels. Highest information density
  of any app in the collection.
- Nav: 200px left rail with icon plus label and a count on every row, dense top
  bar, and a bottom action strip on list screens.
- Screens: **index.html** inbox (very dense rows: checkbox, flag, sender,
  subject, snippet, tag chips, time; filter bar above; batch bar below);
  **message.html** message (compact header block, a collapsed quoted chain,
  action bar); **compose.html** compose (compact form, attachment list, priority
  select); **search.html** search (query chips, grouped results, advanced filter
  panel with a disabled operator).

## 19. pos — Till

Type: point of sale. Design: **high-contrast accessible**.

- Palette: `#000000` and `#ffffff` only, plus yellow `#ffe600`. 2px borders
  everywhere, 6px radius, 56px minimum target height, thick `:focus-visible`
  rings, 18px base type and 26px headings at weight 700.
- Type: `ui-sans-serif` only. No muted greys for text: minimum contrast AAA.
- Nav: top strip with shift and till info, bottom action bar with the largest
  buttons in the collection.
- Screens: **index.html** till (large product tiles, order panel with big lines,
  total in huge numerals, pay button, one disabled out-of-stock tile);
  **catalog.html** catalog (category strip, product table with big rows, stock
  toggles, a bulk price action); **receipt.html** receipt (large receipt preview,
  discount line, print and email buttons, a void action that is disabled).

## 20. calendar — Afterglow Schedule

Type: team calendar. Design: **synthwave neon grid**.

- Palette: `#140b26` page, panel `#1e1236`, grid `#33204f`, pink `#ff5cf0`,
  cyan `#4de1ff`, gold `#ffd166`, text `#f0e9ff`. 8px radius. Glow shadows
  `0 0 18px rgba(255,92,240,.35)` on the today marker and the active view only.
- Type: `ui-sans-serif` with wide-letterspaced caps for headings, `ui-monospace`
  for times.
- Nav: top bar with month switcher and a segmented view control (Month · Day ·
  Agenda), plus a right-hand mini agenda panel on the month screen.
- Screens: **index.html** month (7×5 grid with event pills, a glowing today cell,
  mini agenda side panel, add-event button); **day.html** day timeline (hour
  rows, two overlapping events side by side, a now line);
  **event.html** event detail (title, time, attendees with RSVP states, location,
  agenda notes, edit and delete); **agenda.html** agenda (grouped by week, density
  toggle, empty state for next week).

## 21. files — Cellar Files

Type: file manager. Design: **tactile neumorphic felt**.

- Palette: felt `#eae4dc`, panel `#f4efe8`, ink `#33302c`, accent `#7a6a58`,
  muted `#8b8478`. 10px radius. Every panel uses an inset top highlight plus a
  soft outer shadow (`inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.12)`); folder
  icons are CSS gradients with a darker tab.
- Type: `ui-sans-serif` 13.5px, sentence case. No caps labels.
- Nav: left sidebar with a folder tree, a breadcrumb path above the content, and
  a tactile toolbar with pressed-state buttons.
- Screens: **index.html** browse (folder and file grid with icons, selection,
  breadcrumb, storage meter, view toggle); **file.html** detail (preview plane,
  metadata table with soft rows, version list, sharing summary);
  **sharing.html** permissions (people list with role selects, link-sharing card
  with expiry, activity list); **upload.html** upload (beveled drop zone, queued
  items with progress in three states — done, running, failed with retry — and a
  quota warning).

## 22. support-desk — Pomelo Support

Type: helpdesk tickets. Design: **neo-Memphis geometry**.

- Palette: `#fff4e6` page, `#ffffff` panel, ink `#1b1b1b`, shapes in `#ff6b6b`,
  `#4ecdc4` and `#ffd93d`. 2px outlines, dotted circles, triangle bullets,
  14px radius. Decorative shapes are purely presentational and `aria-hidden`.
- Type: `ui-sans-serif` 14px body, 800-weight uppercase small headings with wide
  tracking.
- Nav: left queue list with counts and a top bar with search and the agent chip.
- Screens: **index.html** queue (ticket rows with priority dot, tags, SLA
  countdown, assignee; a separate unassigned block); **ticket.html** ticket
  (conversation, internal note styled distinctly from customer replies, reply
  box, customer sidebar, status controls); **customers.html** customers (table
  with plan chips plus a detail card); **macros.html** macros (list, preview pane,
  builder form with a placeholder variable).

## 23. wiki — Wireframe Docs

Type: documentation wiki. Design: **mono-line wireframe**.

- Palette: `#ffffff` page, ink `#111111` at full strength for text and 1px lines
  in `#c8c8c8`, placeholder `#f4f4f4`, muted `#666666`. Zero radius, zero fills
  except placeholders. Dashed boxes mark unfinished content.
- Type: `ui-sans-serif` 15px body at 1.6 leading, `ui-monospace` 12px for meta and
  code. Generous line length, editorial spacing.
- Nav: left page tree with dash bullets, top breadcrumb using `>`, right-hand
  "on this page" list on the article screen.
- Screens: **index.html** home (page tree, recent edits table, search field, a
  dashed placeholder block explaining what will go here); **article.html**
  article (prose, dashed callout boxes, code block, an unfinished section marked
  as such); **search.html** search (results with highlighted terms, filters,
  no-results block); **edit.html** editor (title field, body area, toolbar,
  save and preview, a conflict warning).

## 24. streaming — Nocturne

Type: streaming catalog. Design: **cinema dark, warm brown and gold**.

- Palette: `#0b0908` page, panel `#141110`, border `#2a2320`, text `#f3ece1`,
  gold `#c9a24b`, muted `#a89c8b`. 3px radius. Poster tiles are CSS gradients.
  The hero is letterboxed to 2.39:1. Warm, not the cold slate of the console app.
- Type: Georgia caps with 0.12em tracking for section headings, `ui-sans-serif`
  14px body. No monospace anywhere.
- Nav: transparent top bar over the hero, then horizontal rails. No sidebar.
- Screens: **home.html** home (letterboxed hero with title and play and reserve
  actions, four horizontal rails of poster cards, continue-watching row with
  progress bars); **title.html** title (still, synopsis, cast row, episodes list,
  rating, play button); **search.html** search (result rows, a nothing-found
  state); **watchlist.html** watchlist (grid, sort control, remove buttons, a note
  about removal).

---

## Files at the root
- `index.html` — gallery, generated by `build-index.js` from `apps.json`.
- `apps.json` — the manifest. Source of truth for ids, screens and titles.
- `verify.js` — the gate. `node verify.js` or `node verify.js <id>`.
- `serve.sh` — serves the folder on a free port and opens the gallery.
