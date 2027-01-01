# Tables atlas · dense data that still feels like mochi

Tables are the one place a playful style usually gives up and turns grey. Mochi keeps the table quiet — the creativity lives in the caption, the status words and the numbers — while the page around it stays warm.

**Read it with:** `references/tables.md` for the short rules, `references/swipe-file.md` §52–56 for copyable tables, and `references/scripts-advanced.md` for the sortable table script.

| part | covers | the rule |
|---|---|---|
| T1 | the table model | a caption, scoped headers, one number column per table |
| T2 | columns and alignment | text left, money right, dates never numeric |
| T3 | status inside a row | a word plus a dot, never a dot alone |
| T4 | row actions | one action per row, destructive ones in a menu |
| T5 | responsive tables | stack four columns, scroll five and up with a hint |
| T6 | selection and bulk actions | a header checkbox with a real label, a sticky action bar |
| T7 | loading, empty and error | headers stay; one row explains the state |
| T8 | footer totals | a `tfoot` row, on the same column, aligned right |
| T9 | tables vs cards | when a list of cards beats a table |
| T10 | accessibility | `scope`, `caption`, `aria-sort`, no `role="grid"` |

---

## T1 · The table model

Every data table has the same skeleton: a caption, a `thead` with `scope="col"` on every header, a `tbody`, and a `tfoot` when there are totals.

```html
<div class="table-wrap card">
  <table class="table">
    <caption>Invoices, February 2027 · 6 entries</caption>
    <thead>
      <tr>
        <th scope="col">Client</th>
        <th scope="col">Status</th>
        <th scope="col">Due</th>
        <th scope="col" class="num">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Studio Oak</strong><br><span class="t-xs t-muted mono">#0412</span></td>
        <td><span class="status status--ok"><i class="dot dot--ok"></i>Paid early</span></td>
        <td>20 Feb</td>
        <td class="num">$4,800.00</td>
      </tr>
      <tr>
        <td><strong>Northline Coffee</strong><br><span class="t-xs t-muted mono">#0411</span></td>
        <td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
        <td>14 Feb</td>
        <td class="num">$1,250.00</td>
      </tr>
    </tbody>
    <tfoot>
      <tr><td>2 invoices</td><td></td><td></td><td class="num">$6,050.00</td></tr>
    </tfoot>
  </table>
</div>
```

Three notes on that skeleton:

- **`caption` is not a substitute for a heading.** The page still needs an `h2`; the caption names the table itself, which is what a screen reader announces when the reader jumps between tables.
- **The `.table-wrap.card` wrapper** gives the table a surface and supplies horizontal scrolling on narrow screens without touching the `table` element.
- **`tfoot` comes last in the DOM** so the total stays in the same visual column as the numbers.

---

## T2 · Columns and alignment

| content | alignment | class | notes |
|---|---|---|---|
| name, title, client | left | — | one cell, with secondary line under it |
| id, reference | left | `.mono` | tabular figures, muted when secondary |
| status | left | `.status` | word first, dot second in the markup |
| count | right | `.num` | fewer than four digits, plain |
| money | right | `.num` | two decimals, mono, currency symbol once per column |
| percentage | right | `.num` | one decimal at most |
| date | left | — | `20 Feb` in a table, `20 February 2027` in prose |
| relative time | left | — | only with `title` holding the exact date |
| action | right | `.cell-actions` | one per row |

Money needs one rule beyond alignment: **the currency belongs in the header or the first cell, not on every row.** `Amount (USD)` in the header and `4,800.00` in the cells reads cleaner and sorts correctly. When you must show it in the cells, use the same format everywhere on the page.

```html
<div class="table-wrap card">
  <table class="table">
    <thead>
      <tr>
        <th scope="col">Client</th>
        <th scope="col" class="num">30-day rate</th>
        <th scope="col" class="num">Amount (USD)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Studio Oak</td><td class="num">98.2%</td><td class="num">4,800.00</td></tr>
      <tr><td>Northline Coffee</td><td class="num">71.4%</td><td class="num">1,250.00</td></tr>
      <tr><td>Mara Feld</td><td class="num">100.0%</td><td class="num">3,600.00</td></tr>
    </tbody>
  </table>
</div>
```

---

## T3 · Status inside a row

A status is a **word** with a dot beside it, in that order, so the word survives a screenshot, a colour-blind reader and a printed invoice.

```html
<td><span class="status status--ok"><i class="dot dot--ok"></i>Paid early</span></td>
<td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
<td><span class="status status--danger"><i class="dot dot--danger"></i>Address bounced</span></td>
<td><span class="status"><i class="dot"></i>Due in 6 days</span></td>
```

| status | what the word says | what it must not say |
|---|---|---|
| paid | "Paid 2 days early" | "Complete" |
| overdue | "Overdue, reminder 2 of 3" | "Late" alone |
| draft | "Draft, not sent" | "Pending" |
| bounced | "Address bounced" | "Failed" |
| scheduled | "Sends Friday 09:40" | "Queued" |

Each word answers *what happened* or *what happens next*. A status that only says "Pending" leaves the person to guess between five meanings.

---

## T4 · Row actions

**One action per row.** The most useful one, named, in `.cell-actions`. Everything else lives in a `details.menu` at the row's right edge.

```html
<td class="cell-actions">
  <button class="btn btn--primary btn--sm" type="button">Send reminder</button>
</td>
```

```html
<td class="cell-actions">
  <details class="menu">
    <summary class="icon-btn" aria-label="Actions for Northline Coffee">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
    </summary>
    <div class="menu__panel">
      <button class="menu__item" type="button">Send reminder now</button>
      <button class="menu__item" type="button">Pause for a week</button>
      <a class="menu__item" href="invoice.html">Open invoice</a>
      <div class="menu__sep"></div>
      <button class="menu__item menu__item--danger" type="button">Delete invoice</button>
    </div>
  </details>
</td>
```

The menu's `aria-label` carries the row's name. "Actions" on its own tells a screen reader nothing about which row it belongs to.

### T4.1 Actions that change status in place

If a row action changes the row's state, change the status cell in the same click and announce it. Never leave a row that says "Overdue" after the reminder was sent.

```html
<tr data-row="0411">
  <td><strong>Northline Coffee</strong></td>
  <td><span class="status status--warn" data-status><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
  <td class="num">$1,250.00</td>
  <td class="cell-actions"><button class="btn btn--primary btn--sm" type="button" data-send>Send reminder</button></td>
</tr>
```

The handler swaps the status cell to `<i class="dot dot--ok"></i>Reminder sent 09:40`, disables the button and writes "Reminder sent to Northline Coffee" into a live region.

---

## T5 · Responsive tables

| columns | strategy |
|---|---|
| 2–3 | let it reflow; no special handling |
| 4 | `.table--stack` under 720px with `data-label` on every cell |
| 5–7 | `.table-wrap` horizontal scroll plus a visible hint above the table |
| 8+ | not a table on a phone. Split into a master-detail or a card list |

### T5.1 The stacked table

```html
<div class="table-wrap card">
  <table class="table table--stack">
    <thead>
      <tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th></tr>
    </thead>
    <tbody>
      <tr>
        <td data-label="Client"><strong>Studio Oak</strong></td>
        <td data-label="Status"><span class="status status--ok"><i class="dot dot--ok"></i>Paid</span></td>
        <td data-label="Amount" class="num">$4,800.00</td>
      </tr>
      <tr>
        <td data-label="Client"><strong>Northline Coffee</strong></td>
        <td data-label="Status"><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
        <td data-label="Amount" class="num">$1,250.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

Each cell reads as a labelled line. The `data-label` text must match the header exactly — a mismatch ("Status" vs "State") is the most common stacking bug.

### T5.2 The scrolling table with a hint

```html
<p class="t-xs t-muted" id="scroll-hint" style="margin-bottom:8px">Scroll the table sideways for due dates and amounts.</p>
<div class="table-wrap card" role="region" aria-labelledby="scroll-hint" tabindex="0">
  <table class="table">…</table>
</div>
```

`tabindex="0"` on the scroll container is what lets a keyboard user scroll it at all. Without it, the extra columns are unreachable on a tablet with a keyboard.

---

## T6 · Selection and bulk actions

Bulk selection is table money: it turns ten clicks into two. But it adds two failure modes — a header checkbox with no label and a bulk bar that hides what is selected.

```html
<p class="t-sm" role="status" id="bulk-count">0 of 6 invoices selected</p>
<div class="table-wrap card">
  <table class="table">
    <thead>
      <tr>
        <th scope="col" style="width:44px">
          <label class="check" style="min-height:auto;padding:0">
            <input type="checkbox" id="bulk-all" aria-label="Select all six invoices">
          </label>
        </th>
        <th scope="col">Client</th>
        <th scope="col" class="num">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><label class="check" style="min-height:auto;padding:0">
          <input type="checkbox" name="inv" id="inv-0412" value="0412" aria-label="Select invoice 0412 for Studio Oak">
        </label></td>
        <td>Studio Oak</td>
        <td class="num">$4,800.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

| rule | why |
|---|---|
| the row checkbox's label names the row | "Select invoice 0412 for Studio Oak", not "Select" |
| the header checkbox says how many it selects | "Select all six invoices" |
| the count is a live region | "2 of 6 selected" is announced |
| bulk actions appear only when something is selected | a dead bar wastes space |
| destructive bulk actions ask first | "Delete 3 invoices?" with the count |
| selecting across pages is stated | "3 selected on this page" vs "3 selected overall" |

---

## T7 · Loading, empty and error

The header row stays in all three states. That is the whole trick: the shape of the table survives the failure, so the page never looks broken.

### T7.1 Loading rows

```html
<tbody aria-busy="true" aria-label="Loading invoices">
  <tr><td><div class="skeleton skeleton--text"></div></td><td><div class="skeleton skeleton--text"></div></td><td><div class="skeleton skeleton--text"></div></td></tr>
  <tr><td><div class="skeleton skeleton--text"></div></td><td><div class="skeleton skeleton--text"></div></td><td><div class="skeleton skeleton--text"></div></td></tr>
</tbody>
```

### T7.2 Empty

```html
<tbody>
  <tr>
    <td colspan="3" style="text-align:center;padding:30px 12px">
      <p class="t-sm" style="font-weight:600">No invoices this month</p>
      <p class="t-xs t-muted" style="margin-top:4px">Write one and it appears here with its reminder schedule.</p>
      <a class="btn btn--secondary btn--sm" href="invoice.html" style="margin-top:10px">Write the first invoice</a>
    </td>
  </tr>
</tbody>
```

### T7.3 Error

```html
<tbody>
  <tr>
    <td colspan="3" style="text-align:center;padding:30px 12px">
      <p class="t-sm" style="font-weight:600">The invoices didn't load</p>
      <p class="t-xs t-muted" style="margin-top:4px">Your connection dropped for a second. Nothing was lost.</p>
      <button class="btn btn--primary btn--sm" type="button" data-retry style="margin-top:10px">Try again</button>
    </td>
  </tr>
</tbody>
```

The `colspan` must equal the number of columns, or the message sits in the first cell and the rest of the row looks like missing data.

---

## T8 · Footer totals and sorting

### T8.1 Totals

```html
<tfoot>
  <tr>
    <td colspan="2">6 invoices · 2 overdue</td>
    <td class="num">$19,670.00</td>
  </tr>
</tfoot>
```

A total is always in the same column as the numbers it adds, and it is always right-aligned. Add the count so the reader can check the sum.

### T8.2 Sorting

Sorting belongs on a `<button>` inside the `th`, and the state belongs on the `th` via `aria-sort`.

```html
<th scope="col" aria-sort="descending">
  <button class="btn btn--quiet btn--sm" type="button" data-sort="amount">Amount</button>
</th>
```

| state | `aria-sort` | the arrow | what is announced |
|---|---|---|---|
| unsorted | `"none"` | none | "Amount, column, sort" |
| ascending | `"ascending"` | small up arrow | "Amount, sorted ascending" |
| descending | `"descending"` | small down arrow | "Amount, sorted descending" |

Rules:

- Sorting is per-column and never resets when a filter changes unless it must; if it resets, say so.
- A sort change is announced: "Sorted by amount, highest first. 6 invoices."
- Default sort is stated in the caption: "Invoices, newest first".
- Sorting by status uses a defined order (draft, scheduled, overdue, paid), not alphabetical.

---

## T9 · Tables vs cards

| use a table when | use cards when |
|---|---|
| the reader is comparing values across rows | the reader is browsing one item at a time |
| there are four or more columns | each item has an image or a long description |
| the same fields exist for every row | items have different shapes |
| numbers line up and totals matter | no totals and no comparison |
| 5–50 rows | fewer than 5 items, or more than 50 with pagination |

A card grid for a dashboard with twelve invoices is a table that got lost. A table for a gallery of loaves is a spreadsheet of sadness. Pick by the reader's job: compare (table) or browse (cards).

---

## T10 · Accessibility notes that catch people out

- **`scope="col"` on every header cell**, `scope="row"` on a row-name header. Without it a screen reader reads "4,800" with no idea what it measures.
- **Do not add `role="grid"`** unless you are implementing full spreadsheet keyboard behaviour. A plain table with buttons inside is more reliable.
- **Interactive cells need a target.** A row that is clickable should be a link inside the row's first cell, not an `onclick` on the `<tr>`.
- **`title` on truncated cells.** When `.truncate` cuts a company name, add `title` with the full text — and an `aria-label` if it is a link.
- **Caption is the table's own name.** Keep it short: "Invoices, February 2027".
- **No `tabindex` on the table itself.** One on the scroll wrapper (`role="region"`) only when the table scrolls.
- **Colour is never the only status.** `.status` always contains a word.
- **`aria-live` for counts.** "2 of 6 selected", "Sorted by amount", "6 invoices match" go in one visually hidden `role="status"`.

---

## T11 · Tables checklist

- [ ] Caption present and short; the page still has its own heading.
- [ ] `scope="col"` on every `th` in the head, `scope="row"` on row headers.
- [ ] Money and counts are right-aligned with `.num` and tabular figures.
- [ ] Dates are words, not `03/04`.
- [ ] Every status is a word plus a dot.
- [ ] One visible action per row; destructive actions in a menu with the row name in the label.
- [ ] Four-column tables stack with matching `data-label`; five-plus scroll with a hint and `tabindex="0"`.
- [ ] Loading, empty and error rows keep the header and span all columns.
- [ ] Totals live in `tfoot` under the right column.
- [ ] Sorting uses a button inside `th` and sets `aria-sort`.
- [ ] Selection checkboxes are labelled per row; the count is announced.
