# Table patterns · voltage

Tables carry most of the working screens in voltage: invoices, clients, plans, comparisons. These rules keep them readable at every width.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Structure

- Always wrap in `.table-wrap` so narrow screens scroll inside the card.
- Use `<thead>` with `<th scope="col">`; numeric columns get `.num` for right alignment and tabular figures.
- The first cell of a row may be a `<th scope="row">`; bold client names are fine inside a td.
- One status column at most. Amounts stand alone with a currency mark and two decimals.
- Actions in the last column, short and right-aligned; a link-arrow is preferable to a button on quiet rows.

## Column order that works

| screen | order | why |
|---|---|---|
| Invoices | Client, Status, Amount, Action | reading left to right answers who, what state, how much, what next |
| Clients | Client, Open invoices, Last payment, Avg. days | usage and history before names |
| Plans comparison | Feature, Starter, Pro, Studio | the feature name is the row label |
| Line items | Item, Qty, Rate, Amount | arithmetic order |
| Activity | Time, Event, State | chronological scan |

## Number formatting

- Money: `$4,800.00`, `$0.00`, `$1,250.00`; never drop decimals.
- Days: integer in cells (`9`), written with unit in captions (`9 days late`).
- Percent: `12%` with no decimals unless the value is under 10 (`6.2%`).
- Dates: short form in cells (`Mar 28`), full form in detail views.

## Filtering, sorting and paging

```html
<div class="row-between" style="margin-bottom:12px">
  <label class="search"><span class="sr-only">Search invoices</span><input class="input" type="search" placeholder="Search client or number"></label>
  <span class="t-xs t-muted" data-filter-status>5 of 5 invoices shown</span>
</div>
```

- Filtering happens on the visible rows with the script in `scripts.md`; announce the count in a status line, not live on the table.
- Sorting headers are buttons inside the th with `aria-sort` on the th; show the current direction with a word or icon, not colour.
- Paging states the range: `1–25 of 104`. Disabled ends keep their place.
- Bulk actions appear in a bar above the table only when at least one row is selected.

## Mobile behaviour

| width | behaviour |
|---|---|
| 900px+ | full table, all columns |
| 640-900px | table scrolls if needed; filters stack |
| under 640px | table scrolls inside `.table-wrap`; keep the status column visible by column order, not by hiding others |

Avoid turning rows into cards unless the data has more than six fields per row and is read one record at a time; invoices in a list are scanned, so a scrollable table beats stacked cards.

## Empty and error rows

- Empty table: show `.empty` inside the card body instead of an empty thead.
- No matches after a filter: show the filtered empty state with a Clear filters button.
- Load failure: show a card with badge danger, one line of what happened and a Try again button; keep the header visible so the page does not jump.
- Loading: skeleton rows sized like real rows, five of them, inside the same wrapper.

