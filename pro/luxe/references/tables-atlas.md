# Tables atlas · every record, column rule and table recipe

> Part of the luxe skill. Read `SKILL.md`, `references/tokens.css`, `references/components.css` first.
> Tables are the atelier's record: the ledger, the rate card, the menu, the collection, the timetable.
> Classes: `.table-wrap`, `.table`, `.luxe-table`, `.table--compact`, `.table--flush`, `.table--ruled`,
> `.table--top`, `.num`, `.mono`, `.status`, `.dot`, `.badge`, `.cell-actions`, `.link-arrow`.

## Contents

| section | subject |
|---|---|
| 1 · the table inventory | which record takes which table |
| 2 · anatomy of a luxe table | caption, head, body, foot |
| 3 · the five-column rule | what a phone can hold |
| 4 · the `num` column | alignment, tabular figures, units |
| 5 · the row header | when the first cell is a `th` |
| 6 · the status and the dot | word first, dot second |
| 7 · the action column | one link per row |
| 8 · the four modifiers | compact, flush, ruled, top |
| 9 · the responsive wrapper | scrolling, keyboard, labels |
| 10 · the empty table | the empty state instead |
| 11 · sort, filter, page | the three controls a table may have |
| 12 · twelve table recipes | ledger to invoice lines |
| 13 · the accessibility checklist | twelve lines |
| 14 · the CSS a project adds | five rules, all from tokens |

---

## 1 · the table inventory

| record | table | columns | notes |
|---|---|---|---|
| invoices | ledger | client · status · amount · action | status = word and dot |
| room rates | rate card | room · sleeps · quiet · summer | two price columns |
| menu | menu | dish · price | two columns only |
| collection | collection | piece · metal · time · price · enquiry | five, max |
| availability | week grid | room · seven days | dots with `sr-only` words |
| wine list | cellar | producer · region · year · price | four columns |
| treatments | treatment table | treatment · time · sessions · price · decided by | five |
| work index | portfolio | project · type · place · year · page | five |
| timetable | schedule | time · length · place · book | four |
| spec sheet | notes | metal · face · weight · time | a `.dl`, not a table |
| comparison | plans | what · plan A · plan B | three columns |
| invoice lines | invoice | description · qty · rate · amount | four, with a `tfoot` |

### 1.1 the first decision is not the table

Before the markup: is the record a *table* (rows that share columns) or a *list of records* (each with its own
shape)? A room's four facts are a `.dl`; three rooms are a table. Nine projects are a table; one project's
drawings are not.

| shape | component |
|---|---|
| one record's attributes | `.dl` |
| many records, same attributes | `.table` |
| three summary numbers | `.atelier-grid` |
| one key idea each | `.card` |
| an existing record | `.card` + `.table` |

---

## 2 · anatomy of a luxe table

```html
<div class="table-wrap card">
  <div class="card__head">
    <div>
      <h2 class="card__title">Rates, 2027</h2>
      <p class="card__meta">per night · breakfast included · taxes shown separately</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="visit.html">Ask about a night</a>
  </div>
  <table class="table luxe-table">
    <caption>Quiet season is November to March. Two-night minimum in the summer.</caption>
    <thead>
      <tr>
        <th scope="col">Room</th>
        <th scope="col">Sleeps</th>
        <th scope="col" class="num">Quiet</th>
        <th scope="col" class="num">Summer</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>The river room</strong><br><span class="t-xs t-muted">south corner, 28m²</span></td>
        <td>2</td>
        <td class="num">$190</td>
        <td class="num">$240</td>
      </tr>
    </tbody>
    <tfoot>
      <tr><td>Every stay</td><td>2–16</td><td class="num">min 2</td><td class="num">min 2</td></tr>
    </tfoot>
  </table>
</div>
```

### 2.1 what each part does

| part | element | luxe rule |
|---|---|---|
| container | `.table-wrap.card` or `.section--band` | the table either rides in a card or sits on a tonal band |
| title | `.card__head` | a table inside a card has a title and a `.card__meta` carrying the unit |
| caption | `<caption>` | the unit and the exception; it sits visually *below* the table |
| head | `<thead>` | label font, uppercase, tracking .22em |
| body | `<tbody>` | 19px Cormorant rows, hairline between, hover a tonal tint |
| foot | `<tfoot>` | a gold hairline above, no border below |

### 2.2 the caption sits below the table

`components.css` sets `caption-side: bottom`. That is deliberate: the caption is the note you read *after*
scanning the numbers, and on a phone the top of the table is already tight against the card head.

### 2.3 the `card__meta` carries the unit

`per night · breakfast included · taxes shown separately`. If a table stands alone on a tonal band, the unit
goes in the caption instead.

---

## 3 · the five-column rule

At 358px of phone width a five-column table scrolls; four fits. Write tables for four columns and only allow a
fifth when it is an action or a year.

| columns | phone | tablet | laptop |
|---|---|---|---|
| 2 | fits | fits | airy |
| 3 | fits | fits | good |
| 4 | scrolls slightly unless compact | fits | good |
| 5 | scrolls | fits | good |
| 6 | scrolls twice | scrolls | dense |

### 3.1 how to lose a column

| drop | how |
|---|---|
| a description | move it to the second line of the name cell as `.t-xs.t-muted` |
| a unit | move it into the column header (`Price, $`) or the caption |
| a status | make it the second line of the name cell with a dot |
| an action | one link per row is enough; a second action is a detail page |
| a date | if all rows share a date, put it in the caption |

### 3.2 the two-line cell

The most useful trick in the style: a name on the first line, a qualifier on the second.

```html
<td><strong>The river room</strong><br><span class="t-xs t-muted">south corner, 28m²</span></td>
```

It reads as a record with a note, which is exactly what a rate card is.

---

## 4 · the `num` column

```css
.num{ text-align: right; font-variant-numeric: tabular-nums; }
.table .num{ text-align: right; font-variant-numeric: tabular-nums;
  font-family: var(--font-mono); font-size: .92em; }
```

`components.css` sets a `.table .num` in the mono face at `0.92em`; `tokens.css` sets `.num` in Cormorant with
tabular figures. Inside a table the component rule wins. Both are legal; a table's numbers in the UI face line
up better at small sizes, and an editorial price in Cormorant matches the headline.

### 4.1 what goes in a `num` cell

| value | cell | note |
|---|---|---|
| money | `$4,800.00` | two decimals in a ledger, none in a rate card |
| a count | `12` | plain digits |
| a duration | `50 min` | the unit inline |
| a date | `2027` | never `March` alone in a year column |
| an empty value | `—` | an em dash, not `N/A` and not blank |

### 4.2 the em dash, not a blank

A blank cell reads as a missing value or a rendering bug. An em dash reads as "not applicable".

### 4.3 the right-aligned header

```html
<th scope="col" class="num">Quiet</th>
…
<td class="num">$190</td>
```

### 4.4 the total row

```html
<tfoot>
  <tr>
    <td>Three invoices</td>
    <td></td>
    <td class="num">$9,650.00</td>
  </tr>
</tfoot>
```

`tfoot` rows take a gold rule above and no border below. The empty cells are empty, not dashed.

---

## 5 · the row header

The first cell of a row is a header when it *names* the row and the rest of the row describes it.

```html
<tr>
  <th scope="row">The river room</th>
  <td class="num">$190</td>
  <td class="num">$240</td>
</tr>
```

| use `th scope="row"` | use `td` |
|---|---|
| a room name in a rate card | a note under a room name |
| a date in a timetable | a time |
| a treatment in the clinic table | the description line |
| a client in a ledger | an invoice number |

In `luxe-table` a `th` in the body inherits the label styling (uppercase, 10.5px). That makes a row header read
as a small label, which is heavy for a room name. Two options, both legal:

```html
<!-- option one: keep the label look, accept the weight -->
<th scope="row">River</th>

<!-- option two: keep the row header semantics, restyle the cell -->
<th scope="row" style="font: 400 19px/1.4 var(--font-body); letter-spacing: 0; text-transform: none; color: var(--fg)">River</th>
```

---

## 6 · the status and the dot

```html
<td><span class="status status--warn"><i class="dot dot--warn" aria-hidden="true"></i>Reminder 2 of 3</span></td>
```

| rule | why |
|---|---|
| the word comes first in the reading | the dot is invisible to a screen reader and to a colourblind reader |
| the dot takes `aria-hidden="true"` | decoration |
| `.status--ok` / `--warn` / `--danger` colour the word | the colour is a second signal, not the first |
| the word is a phrase, not a code | `Overdue, reminder 2 of 3`, not `OVERDUE_2` |
| no badge inside a status | two chips for one fact |

### 6.1 the status vocabulary of the style

| status | word | class |
|---|---|---|
| paid | `Paid 2 days early` / `Paid on time` | `--ok` |
| due | `Due in 6 days` | plain |
| overdue | `Overdue, reminder 2 of 3` | `--warn` |
| draft | `Draft, not sent` | plain |
| held | `Held until Thursday` | `--warn` |
| failed | `Reminder failed. Check the address.` | `--danger` |
| closed | `Closed` | plain |

### 6.2 a whole-row status

When every row shares a status, put it in the table's caption or the card's meta, not in twenty cells.

---

## 7 · the action column

```html
<td class="cell-actions"><a class="link-arrow" href="invoice.html">View <span aria-hidden="true">→</span></a></td>
```

| rule | why |
|---|---|
| one action per row | two actions is a detail page with two buttons |
| the header carries an `.sr-only` word | `Enquiry`, `Page`, `Action` |
| the link is a real link | never a `div onclick` |
| the button, when it is a button, is `btn--sm` | a table's action is 32px, not 48 |
| the action column is `num` or `cell-actions` | right-aligned, `white-space: nowrap` |

### 7.1 the action header

```html
<th scope="col" class="num"><span class="sr-only">Enquiry</span></th>
```

### 7.2 the `cell-actions` class

```css
.table .cell-actions{ text-align: right; white-space: nowrap; }
.table .cell-actions .btn{ min-height: 32px; padding: 0 10px; font-size: var(--fs-xs); }
```

### 7.3 an action that changes the record

A button that sends a reminder belongs in the row, not on a detail page:

```html
<td class="cell-actions">
  <button class="btn btn--primary btn--sm" type="button" data-remind>Send reminder</button>
</td>
```

It carries `data-remind`; the script listens once on the `<tbody>` and reads the row from
`event.target.closest('tr')`. Event delegation means the button works for rows added later.

---

## 8 · the four modifiers

| modifier | CSS | use when |
|---|---|---|
| `.table--compact` | padding 8px 10px | five or more rows in a card |
| `.table--flush` | no border under the last row | the table ends a card |
| `.table--ruled` | a gold hairline above the head | the table is on a tonal band |
| `.table--top` | cells align to top | a row has a two-line note or a wrapped paragraph |

### 8.1 how they combine

```html
<table class="table luxe-table table--compact table--flush">
```

Two modifiers is the limit. Three is a table that wants a designer.

### 8.2 the vertical alignment question

`vertical-align: middle` is the default and it is right for a rate card. A row with a long note in one cell
wants `table--top`:

```html
<table class="table luxe-table table--top">
  <tbody>
    <tr>
      <td><strong>The yard room</strong></td>
      <td>A ground floor room with a door to the yard. The warmest room in the house in February and the
        noisiest on a Friday night.</td>
      <td class="num">$170</td>
    </tr>
  </tbody>
</table>
```

---

## 9 · the responsive wrapper

```html
<div class="table-wrap" role="region" aria-label="Rates by season" tabindex="0">
  <table class="table luxe-table">…</table>
</div>
```

| attribute | why |
|---|---|
| `overflow-x: auto` on the wrapper | the table scrolls, the page never does |
| `tabindex="0"` on the wrapper | a keyboard user can scroll it (2.1.1) |
| `role="region"` plus a label | the keyboard stop needs a name |
| `-webkit-overflow-scrolling: touch` | momentum scrolling on older iOS |
| never `display: block` on the `table` | it destroys the table semantics |

### 9.1 when the wrapper needs the keyboard stop

A wrapper that never scrolls does not need `tabindex` — an unreachable tab stop is a nuisance. Add it when the
table is expected to be wider than the phone: five columns, or a long note.

### 9.2 the 320 test

At 320px the inner width is 288px. A compact four-column table with `.num` columns is about 320px, so it
scrolls by a few pixels — acceptable with the wrapper. A three-column table fits with room.

---

## 10 · the empty table

A table with no rows is not an empty table; it is an empty state.

```html
<div class="empty">
  <h3>No invoices yet</h3>
  <p>The first one will appear here, with its reminder schedule beside it.</p>
  <button class="btn btn--primary btn--sm" type="button">Send the first invoice</button>
</div>
```

| rule | why |
|---|---|
| the empty state replaces the table | a header row over nothing is a bug |
| one sentence, one action | the empty state is the page's whole argument at that moment |
| the `<h3>` is the state, not the section | the section heading stays |
| a filter that empties the table says so | an empty state too |

### 10.1 the filter-empty state

```html
<div class="empty">
  <h3>No invoices match that name</h3>
  <p>Two invoices are on file for Hollis &amp; Grey. The search looks at the client name only.</p>
  <button class="btn btn--secondary btn--sm" type="button" data-clear-filter>Clear the filter</button>
</div>
```

---

## 11 · sort, filter, page

### 11.1 sorting

```html
<th scope="col" aria-sort="ascending">
  <button class="btn btn--quiet btn--sm" type="button" data-sort="amount">
    Amount <span aria-hidden="true">↑</span>
  </button>
</th>
```

| attribute | value |
|---|---|
| `aria-sort` on the `<th>` | `ascending`, `descending`, or absent |
| the button's label | the column name, unchanged |
| the arrow | `aria-hidden`, a character, never an emoji |
| the default | sorted by the column a reader came for: date or price |

### 11.2 filtering

```html
<div class="search" style="max-width:320px">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
  <label class="sr-only" for="q">Filter the ledger</label>
  <input class="input" type="search" id="q" name="q" placeholder="Client name">
</div>
<p class="t-xs t-muted" aria-live="polite" id="count">5 of 5 invoices</p>
```

The count is `aria-live="polite"` so a screen reader hears the result of the filter. A chip row is allowed once
and is a `nav` of links, not buttons:

```html
<nav class="cluster" aria-label="Filter the ledger">
  <a class="btn btn--secondary btn--sm" href="?status=paid" aria-current="true">Paid</a>
  <a class="btn btn--quiet btn--sm" href="?status=due">Due</a>
  <a class="btn btn--quiet btn--sm" href="?status=overdue">Overdue</a>
</nav>
```

### 11.3 paging

```html
<nav aria-label="Pages">
  <div class="pager">
    <a href="?page=1">1</a>
    <span aria-current="page">2</span>
    <a href="?page=3">3</a>
    <a href="?page=3">Next</a>
  </div>
</nav>
```

`.pager` uses 36px cells, which is under the 44px target — so on a phone prefer a row of `.btn--sm` links, or
keep the pager alone at the foot of a page where it is the only control.

---

## 12 · twelve table recipes

### 12.1 the ledger

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <thead>
      <tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="num"><span class="sr-only">Action</span></th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Studio Oak</strong><br><span class="t-xs t-muted mono">#0412</span></td>
        <td><span class="status status--ok"><i class="dot dot--ok" aria-hidden="true"></i>Paid 2 days early</span></td>
        <td class="num">$4,800.00</td>
        <td class="cell-actions"><span class="t-xs t-muted">Closed</span></td>
      </tr>
      <tr>
        <td><strong>Northline Coffee</strong><br><span class="t-xs t-muted mono">#0411</span></td>
        <td><span class="status status--warn"><i class="dot dot--warn" aria-hidden="true"></i>Overdue, reminder 2 of 3</span></td>
        <td class="num">$1,250.00</td>
        <td class="cell-actions"><button class="btn btn--primary btn--sm" type="button" data-remind>Send reminder</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 12.2 the rate card

```html
<table class="table luxe-table">
  <caption>Per night · breakfast included · taxes shown separately.</caption>
  <thead><tr><th scope="col">Room</th><th scope="col">Sleeps</th><th scope="col" class="num">Quiet</th><th scope="col" class="num">Summer</th></tr></thead>
  <tbody>
    <tr><td><strong>The river room</strong><br><span class="t-xs t-muted">south corner, 28m²</span></td><td>2</td><td class="num">$190</td><td class="num">$240</td></tr>
    <tr><td><strong>The yard room</strong><br><span class="t-xs t-muted">ground floor, a door to the yard</span></td><td>2</td><td class="num">$170</td><td class="num">$215</td></tr>
    <tr><td><strong>The attic</strong><br><span class="t-xs t-muted">two beds, a skylight</span></td><td>3</td><td class="num">$230</td><td class="num">$285</td></tr>
  </tbody>
</table>
```

### 12.3 the menu

```html
<table class="table luxe-table">
  <caption>Allergies are cooked around with notice. Prices include service.</caption>
  <tbody>
    <tr><td><strong>Oysters, buttermilk</strong><br><span class="t-xs t-muted">three, from the estuary</span></td><td class="num">$18</td></tr>
    <tr><td><strong>Roast turbot, green sauce</strong><br><span class="t-xs t-muted">a spoon of herbs, no cream</span></td><td class="num">$42</td></tr>
    <tr><td><strong>Milk ice, olive oil, honey</strong><br><span class="t-xs t-muted">the last course, always</span></td><td class="num">$12</td></tr>
  </tbody>
</table>
```

### 12.4 the collection

```html
<table class="table luxe-table">
  <caption>Ordered by price. A piece not on this list is often on the bench.</caption>
  <thead>
    <tr><th scope="col">Piece</th><th scope="col">Metal</th><th scope="col">Time</th><th scope="col" class="num">Price</th><th scope="col" class="num"><span class="sr-only">Enquiry</span></th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>The Signet</strong><br><span class="t-xs t-muted">hand engraved, flat oval</span></td>
      <td>18k</td><td>6 weeks</td><td class="num">$980</td>
      <td class="cell-actions"><a class="link-arrow" href="visit.html">Enquire <span aria-hidden="true">→</span></a></td>
    </tr>
  </tbody>
</table>
```

### 12.5 the availability week

```html
<table class="table luxe-table table--compact">
  <caption>Casa do Rio · the week of 14 to 20 June 2027.</caption>
  <thead>
    <tr><th scope="col">Room</th><th scope="col">14</th><th scope="col">15</th><th scope="col">16</th><th scope="col">17</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>River</td>
      <td><i class="dot"></i><span class="sr-only">taken</span></td>
      <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
      <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
      <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
    </tr>
  </tbody>
</table>
```

### 12.6 the cellar

```html
<table class="table luxe-table">
  <caption>Vintages are the current release unless a year is given.</caption>
  <thead>
    <tr><th scope="col">Producer · wine</th><th scope="col">Region</th><th scope="col">Year</th><th scope="col" class="num">Bottle</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Domaine Valette</strong><br><span class="t-xs t-muted">Les Blanches, white, chenin</span></td><td>Loire</td><td>2022</td><td class="num">$34</td></tr>
    <tr><td><strong>Bodegas Tradición</strong><br><span class="t-xs t-muted">amontillado, thirty years</span></td><td>Jerez</td><td>nv</td><td class="num">$72</td></tr>
  </tbody>
</table>
```

### 12.7 the treatment table

```html
<table class="table luxe-table">
  <caption>Prices include the review appointment. A first consultation is $180.</caption>
  <thead>
    <tr><th scope="col">Treatment</th><th scope="col">Time</th><th scope="col">Sessions</th><th scope="col" class="num">Price</th><th scope="col">Decided by</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Consultation</strong><br><span class="t-xs t-muted">a history, a look under the lamp</span></td><td>50 min</td><td>one</td><td class="num">$180</td><td>the practitioner</td></tr>
    <tr><td><strong>Laser, one area</strong><br><span class="t-xs t-muted">test patch first, always</span></td><td>30 min</td><td>four to six</td><td class="num">$210</td><td>the test patch</td></tr>
  </tbody>
</table>
```

### 12.8 the portfolio index

```html
<table class="table luxe-table">
  <caption>Ordered by completion. Older work is on the studio page.</caption>
  <thead>
    <tr><th scope="col">Project</th><th scope="col">Type</th><th scope="col">Place</th><th scope="col">Year</th><th scope="col" class="num"><span class="sr-only">Page</span></th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>House in Melres</strong><br><span class="t-xs t-muted">a granite shell, one room added</span></td>
      <td>house</td><td>Melres</td><td>2025</td>
      <td class="cell-actions"><a class="link-arrow" href="#melres">Read <span aria-hidden="true">→</span></a></td>
    </tr>
  </tbody>
</table>
```

### 12.9 the timetable

```html
<table class="table luxe-table table--compact">
  <caption>Saturday 14 June · each session is 40 minutes.</caption>
  <thead><tr><th scope="col">Time</th><th scope="col">Room</th><th scope="col">Teacher</th><th scope="col" class="num"><span class="sr-only">Take a place</span></th></tr></thead>
  <tbody>
    <tr><td>09:00</td><td>The long room</td><td>M. Okoye</td><td class="cell-actions"><a class="link-arrow" href="#book">Take a place <span aria-hidden="true">→</span></a></td></tr>
    <tr><td>10:00</td><td>The yard</td><td>L. Fenner</td><td class="cell-actions"><span class="t-xs t-muted">Full</span></td></tr>
  </tbody>
</table>
```

### 12.10 the comparison

```html
<table class="table luxe-table">
  <thead><tr><th scope="col">What</th><th scope="col">Homebuyer report</th><th scope="col">Building survey</th></tr></thead>
  <tbody>
    <tr><td>Time on site</td><td>two hours</td><td>four hours</td></tr>
    <tr><td>Report</td><td>a rating per element</td><td>a schedule of work for five years</td></tr>
    <tr><td>Fee</td><td class="num">$520</td><td class="num">from $780</td></tr>
  </tbody>
</table>
```

### 12.11 the allocation list

```html
<table class="table luxe-table">
  <caption>Allocated bottles, current release · one per customer unless the row says otherwise.</caption>
  <thead><tr><th scope="col">Bottle</th><th scope="col">Year</th><th scope="col">Per customer</th><th scope="col" class="num">Price</th></tr></thead>
  <tbody>
    <tr><td>Chambertin, Domaine Rousseau</td><td>2018</td><td>one bottle</td><td class="num">$420</td></tr>
    <tr><td>Riesling, Egon Müller</td><td>2020</td><td>one bottle</td><td class="num">$290</td></tr>
  </tbody>
</table>
```

### 12.12 the invoice lines

```html
<table class="table luxe-table">
  <caption>Invoice #0411 · Northline Coffee · due 14 March 2027.</caption>
  <thead>
    <tr><th scope="col">Description</th><th scope="col" class="num">Qty</th><th scope="col" class="num">Rate</th><th scope="col" class="num">Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Website rebuild, stage two</td><td class="num">1</td><td class="num">$900.00</td><td class="num">$900.00</td></tr>
    <tr><td>Copywriting, per page</td><td class="num">4</td><td class="num">$75.00</td><td class="num">$300.00</td></tr>
    <tr><td>Late fee, 2% a month</td><td class="num">7</td><td class="num">$1.43</td><td class="num">$10.00</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total due</td><td></td><td></td><td class="num">$1,250.00</td></tr>
  </tfoot>
</table>
```

---

## 13 · the accessibility checklist

1. a `<caption>` on every table; it names the table and its unit.
2. `<th scope="col">` on every column header, including the empty action header via `.sr-only`.
3. `<th scope="row">` when the first cell names the row.
4. every dot has a `.sr-only` word and the caption explains the rule.
5. no `display: block` on the table element.
6. a scrolling wrapper takes `role="region"` , an `aria-label` and `tabindex="0"`.
7. numbers carry `.num` so a screen reader hears them as numbers in one column.
8. an empty state replaces an empty table.
9. one link per row; no clickable `tr`.
10. sorting carries `aria-sort` on the `<th>`, not on the button.
11. a filter announces its result with `aria-live="polite"`.
12. the table reads top to bottom at 320px without the page scrolling sideways.

---

## 14 · the CSS a project adds

```css
/* 1 · the scrolling wrapper needs a visible focus ring when it is reachable */
.table-wrap:focus-visible{ outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset); }

/* 2 · a row that is a link, without a shadow or a transform */
.table tr[data-href]{ cursor: pointer; }
.table tr[data-href]:hover{ background: var(--bg-2); }

/* 3 · a numeric column with a fixed width so it never reflows */
.table .num-fixed{ width: 120px; }

/* 4 · the sort button keeps its column's alignment */
.table th .btn{ font-family: var(--font-label); font-size: var(--fs-label);
  letter-spacing: var(--label-tracking); text-transform: uppercase; }

/* 5 · a caption that carries an exception in a quieter ink */
.table caption em{ font-style: italic; color: var(--muted); }
```

### 14.1 what a table may never be

- a card grid wearing table markup
- a layout table for positioning
- a table with six columns on a marketing page
- a table whose rows are `div`s
- a table whose only separator is colour
