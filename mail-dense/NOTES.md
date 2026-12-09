## Korrespond — mail-dense

Dense enterprise mail. 200px gray rail with an icon, label and count on every
row; 44px top bar with a 2px red hairline under it; 28px message rows;
12px base type, 10px caps labels; 3px radius. Red (`#c8102e`) only marks the
current rail row, unread edges, the Action tag and errors.

Data, identical on every screen (Tuesday 19 November 2024):

- Inbox: 8 messages, 2 unread (K. Voss 09:42, M. Sandoval 09:15), 3 flagged.
- Same senders everywhere: K. Voss (Facilities), M. Sandoval (Legal), A. Weber
  (Finance, invoice 2024-1187, €14,820.00, paid 21 Nov), T. Okonkwo
  (Engineering, deploy freeze 20 Nov–02 Dec), S. Lindqvist (People, 17 of 42),
  Monitoring, R. Delacroix (Sales), Service desk (ticket 44192).
- message.html opens the K. Voss access review: thread of 3, 15 recipients,
  delivery trail queued 09:42:03 → read 09:58:40 (3 of 15).
- search.html: query "indemnity", all three message hits from M. Sandoval,
  1 person, 2 attachments, 0 folders = 6 results in 4 groups.

States: empty folder group in search, validation error on the recipient
("procurement@nordwerk") and on the inverted date range, disabled Snooze,
Recall, Sign & encrypt, Delete saved search, and a disabled regex operator
in the advanced filter. Busy indicator: "Syncing Archive · 412 of 1,284".

Departures / notes:

- message.html adds a delivery-trail table (with `th scope`) so the app carries a
  real data table; compose.html adds a compact "Sending options" rail.
- Row checkboxes stay small (12px) because density is the point; each still has an
  `aria-label` and its row is the pointer target.
