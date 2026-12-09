# flags-console — Switchboard notes

Palette is `#0d1c2e` page with the 24px grid (`rgba(120,190,255,.09)`), ink
`#cfe6ff`, cyan `#6fd6ff`, warning `#f5a623`, muted `#6f8caa`. Zero radius
everywhere, dashed leaders, measurement lines, numbered sections, env label plates.

## Departures

1. **Callout leaders stop at the table edge.** A long dashed leader drawn from the
   gutter back over the row struck through the `updated` column. The callout now
   ends in a small square crosshair sitting on the target row's right edge with a
   22px dashed leader, so it points at row 2 (`new_hype_player`) and row 7
   (`ai_caption_beta`) without covering any text.

2. **No `Open` column.** Making room for the callout gutter meant the row verb had
   to go; the flag key itself is the link to `flag.html` instead.

3. **Diffs are amber and cyan, not red and green.** The palette has no green, and a
   blueprint marks a superseded value in warning and a new one in cyan.

4. **The environments page is three cards, not a table of three environments.**
   SPEC asks for cards, dashed arrows and one disabled promote; the register table
   below them carries the metadata (cluster, region, approvals, promote window).

## Data spine (identical on all four screens)

7 flags. Environment states: dev 7 of 7, staging 5 of 7, production 4 of 7 =
16 of 21. Production rollout: checkout_v2 100, new_hype_player 25 (guardrail held),
dark_mode_shell 0, search_rerank_v3 0, billing_dunning 100, onboarding_coach 100,
ai_caption_beta 0 (kill switch 05 Mar 09:48). Detail screen is `new_hype_player`:
3 variants 50/25/25, 4 targeting rules, guardrail 1.8% vs 1.0% ceiling.
