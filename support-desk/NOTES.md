# Pomelo Support — notes

Static data used on every screen:

- Agents: Rowan Hale (support lead), Priya Raman, Tobias Lindqvist, Mei Chen, Amara Osei.
- Queue: #4821 Checkout fails on Safari 17 (Meridian Labs, urgent, 22m SLA, Rowan);
  #4819 SSO login loop (Copperline, urgent, 48m); #4820 VAT number (Northline, high, 1h10);
  #4814 webhook double-fire (Blue Hive, high, 1h55); #4809 reset email spam (Northline,
  high, 2h30); #4817 CSV truncation (Kesa, normal, 3h05); #4812 clinic attachments
  (Terva, normal, 4h40, unassigned); #4806 1,200-contact import (Copperline, normal,
  5h05); #4815 second seat (Fjord & Pine, low, 6h20, unassigned); #4810 chart contrast
  (Meridian, low, 9h15).
- Customers: Enterprise $40/seat, Business $40, Studio $30, Starter $19. Seven accounts
  with 10 open tickets, $22,136 MRR. Meridian Labs: 240 seats, $9,600 MRR, $115,200 ARR,
  Julian Wei, health 88, open #4821 and #4810.
- SLA policy: first response due 4h Enterprise, 8h Business, 12h Studio/Starter.

Departures and choices:

- Tags, counts and the agent avatar are pills (999px radius) while panels, buttons and
  inputs use the specified 14px. Memphis pills read as tags, not as container corners.
- The queue keeps the specified left queue rail and top bar, and adds a right-hand
  column inside the content area for unassigned, needs-eyes and mentions panels. It is
  content, not navigation.
- The queue table is `table-layout: fixed` so SLA and assignee columns do not collide
  when subject lines wrap.
- The reply validation message is hidden while the draft box has text and reappears on
  an empty submit; the always-visible validation states live on macros.html (unknown
  variable) and customers.html (search needs two characters).
- app.js is loaded by index.html (bulk-assign enablement) and ticket.html (reply/note
  tabs, empty-reply check, send confirmation) only. Macros and customers need no state.
