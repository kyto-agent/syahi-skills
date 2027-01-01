# Tables atlas · editorial

A magazine sets its numbers on a baseline grid with one hairline under the header row and one under the foot. That is the whole visual language of a table in this style: no zebra stripes, no boxes around cells, no rounded corners, no shadow, no hover lift. The reader finds a row by the rule and by the column alignment.

`components.css` supplies `.table-wrap`, `.table`, `.table--ruled`, `.table--top`, `.table--compact`, `.table--flush`, `.table--stack`, `.num` and `caption` styling. This atlas covers when to use which, and the extra classes a data-heavy publication needs.

---

## 1. Anatomy of a table

| part | element | specification | built in |
|---|---|---|---|
| wrapper | `<div class="table-wrap">` | `overflow-x:auto`, `-webkit-overflow-scrolling:touch` | yes |
| caption | `<caption>` | below the table, Inter 13px, `--muted` | yes |
| header row | `<thead><tr><th scope="col">` | Inter 12px, tracked .14em, uppercase, `--muted` | yes |
| row header | `<th scope="row">` | Source Serif 1rem, ink, left | add `class="th-row"` |
| body cell | `<td>` | 12px padding, 1px `--line` bottom | yes |
| numeric cell | `<td class="num">` | right aligned, tabular mono at .92em | yes |
| foot | `<tfoot><td>` | top rule `--line-2`, weight 500 | yes |
| empty cell | `—` or `n/a` | en dash, `--muted`, never blank | note |

```html
<div class="table-wrap">
  <table class="table table--ruled">
    <caption>Issue 07 contents · 96 pages</caption>
    <thead>
      <tr><th scope="col">Piece</th><th scope="col">Section</th><th scope="col" class="num">Page</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row" class="th-row">The co-op that saved the steelworks</th><td>Features</td><td class="num">14</td></tr>
      <tr><th scope="row" class="th-row">Six hours on the night bus</th><td>Reportage</td><td class="num">22</td></tr>
      <tr><th scope="row" class="th-row">Harbour Canteen, reviewed</th><td>Reviews</td><td class="num">38</td></tr>
    </tbody>
    <tfoot>
      <tr><td>3 of 9 pieces</td><td>Contents</td><td class="num">14–38</td></tr>
    </tfoot>
  </table>
</div>
```

```css
.table .th-row{font-family:var(--font-body);font-size:1rem;font-weight:400;text-transform:none;
  letter-spacing:0;color:var(--fg);padding:12px;border-bottom:1px solid var(--line);white-space:normal;text-align:left}
.table td.is-empty{color:var(--muted);font-variant-numeric:normal}
```

---

## 2. Column types and their alignment

| column type | example | alignment | font | notes |
|---|---|---|---|---|
| row label | "Harbour Canteen" | left | serif 1rem | the row's name; `<th scope="row">` |
| category | "Reviews" | left | serif .9375rem | never a badge |
| date | "14 Mar 2027" | left | serif, tabular if a column | one format per table |
| count | "1,204" | right | mono, tabular | thousands separator always |
| money | "£36.00" | right | mono, tabular | no currency in every cell if the caption says £ |
| percentage | "6.2%" | right | mono | one decimal place at most |
| delta | "+4.1" | right | mono | sign explicit; colour only when it means good or bad |
| status | "Active" | left | `.status` + `.dot` | word carries the meaning |
| action | a button | right | `.cell-actions` | one action per row |

Two alignment rules: **numbers right, words left, never centre**, and **a column keeps one format from top to bottom**. A "6%" above a "6.2%" in the same column means the data was not rounded for the page.

```html
<div class="table-wrap">
  <table class="table table--ruled table--compact">
    <caption>Median wait by clinic type, February 2027</caption>
    <thead>
      <tr>
        <th scope="col">Clinic</th>
        <th scope="col">Type</th>
        <th scope="col" class="num">Arrivals</th>
        <th scope="col" class="num">Wait, min</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row" class="th-row">Bridge Street</th><td>Walk-in</td><td class="num">1,204</td><td class="num">94</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Under review</span></td></tr>
      <tr><th scope="row" class="th-row">St Aidan's</th><td>Pharmacy</td><td class="num">1,528</td><td class="num">28</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Open</span></td></tr>
      <tr><th scope="row" class="th-row">Hospital urgent care</th><td>Urgent</td><td class="num">2,088</td><td class="num">118</td><td><span class="status status--danger"><i class="dot dot--danger"></i>Closed to new</span></td></tr>
    </tbody>
    <tfoot>
      <tr><td>Total</td><td>3 sites</td><td class="num">4,820</td><td class="num">80</td><td>—</td></tr>
    </tfoot>
  </table>
</div>
```

---

## 3. Caption, units and source

Every table has three pieces of text outside its cells:

1. **A caption** naming what is counted, where, and when.
2. **A unit** in the column header ("Wait, min", "Price, £") rather than in every cell.
3. **A source line** in the caption or directly below the table.

```html
<div class="table-wrap">
  <table class="table table--ruled">
    <caption>Steel output at the Consett works, thousands of tonnes. Source: plant ledgers, 1970 to 1980.</caption>
    <thead><tr><th scope="col">Year</th><th scope="col" class="num">Output</th><th scope="col" class="num">Change</th></tr></thead>
    <tbody>
      <tr><th scope="row" class="th-row">1970</th><td class="num">100</td><td class="num">—</td></tr>
      <tr><th scope="row" class="th-row">1973</th><td class="num">86</td><td class="num">−14</td></tr>
      <tr><th scope="row" class="th-row">1976</th><td class="num">70</td><td class="num">−16</td></tr>
      <tr><th scope="row" class="th-row">1979</th><td class="num">51</td><td class="num">−19</td></tr>
      <tr><th scope="row" class="th-row">1980</th><td class="num">30</td><td class="num">−21</td></tr>
    </tbody>
  </table>
</div>
```

Rule: the caption goes **below** the table in this style (the `caption` rule already sets `caption-side:bottom`), because in print a table caption reads as a source note. If a reader needs the title before reading, put it in the surrounding `<h2>` or `<figure>` heading, not in the caption.

---

## 4. Wide tables: three escape routes

| table | route | class | phones |
|---|---|---|---|
| 3 to 5 columns | scrolls inside the wrapper | `.table-wrap` | scroll with a visible hint |
| 4 to 6 columns, short cells | stack into labelled rows | `.table--stack` | one labelled block per row |
| 7+ columns | move to a detail page, or split into two tables | — | never scroll 8 columns |

```html
<div class="table-wrap" tabindex="0" role="region" aria-label="Subscription comparison, scrollable">
  <table class="table table--ruled">
    <caption>What each plan includes</caption>
    <thead><tr><th scope="col">Included</th><th scope="col">Digital</th><th scope="col">Print and digital</th><th scope="col">Institution</th></tr></thead>
    <tbody>
      <tr><td>Everything on the site</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Four issues posted flat</td><td>—</td><td>Yes</td><td>Six copies</td></tr>
      <tr><td>Back catalogue</td><td>No</td><td>Issues 1 to 7</td><td>Yes</td></tr>
    </tbody>
  </table>
</div>
```

The `tabindex="0"` and `role="region"` matter: a scrolling region that cannot be focused by keyboard cannot be scrolled by keyboard.

```html
<div class="table-wrap">
  <table class="table table--stack">
    <thead><tr><th scope="col">Clinic</th><th scope="col">Wait</th><th scope="col">Arrivals</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="Clinic">St Aidan's pharmacy</td>
        <td data-label="Wait">28 min</td>
        <td data-label="Arrivals">1,528</td>
      </tr>
      <tr>
        <td data-label="Clinic">Hospital urgent care</td>
        <td data-label="Wait">118 min</td>
        <td data-label="Arrivals">2,088</td>
      </tr>
    </tbody>
  </table>
</div>
```

A stacked table needs `data-label` on every `<td>` and no `data-label` on the row header cell, or the label repeats the value.

---

## 5. Comparison tables, the editorial version

A comparison table in a magazine compares two things in prose, not features in ticks. Keep the ticks for the checkout page.

```html
<div class="table-wrap">
  <table class="table table--top table--ruled">
    <caption>The two plans, compared by what a reader does</caption>
    <thead>
      <tr><th scope="col">Question</th><th scope="col">Digital</th><th scope="col">Print and digital</th></tr>
    </thead>
    <tbody>
      <tr><td>Read every new piece on publication day</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Hold the issue</td><td>No</td><td>Four times a year</td></tr>
      <tr><td>Look up issue 02 from 2024</td><td>No</td><td>Yes</td></tr>
      <tr><td>Cost a year</td><td class="num">£48</td><td class="num">£36</td></tr>
    </tbody>
  </table>
</div>
```

Note the last row: **print is cheaper than digital** in this example, and the table says so plainly. A comparison table that always makes the expensive plan look cheaper is an advertisement with a rule above it.

---

## 6. Tables that are really lists

Three signals mean the "table" should be an index list or a definition list:

- fewer than three columns, and one of them is long prose;
- the rows are not comparable to one another;
- the only reason for the grid is alignment that a `gap` would do.

```html
<!-- a list, not a table -->
<dl class="dl">
  <dt>Established</dt><dd>May 1991</dd>
  <dt>Owners</dt><dd>240, all employees</dd>
  <dt>Turnover</dt><dd>£4.1m in the first year</dd>
</dl>
```

```html
<!-- a table, because six rows share five columns -->
<div class="table-wrap">
  <table class="table table--compact">
    <caption>Letter response times by month, 2027</caption>
    <thead><tr><th scope="col">Month</th><th scope="col" class="num">Letters</th><th scope="col" class="num">Published</th><th scope="col" class="num">Median reply, days</th></tr></thead>
    <tbody>
      <tr><th scope="row" class="th-row">January</th><td class="num">41</td><td class="num">9</td><td class="num">3</td></tr>
      <tr><th scope="row" class="th-row">February</th><td class="num">37</td><td class="num">8</td><td class="num">3</td></tr>
      <tr><th scope="row" class="th-row">March</th><td class="num">52</td><td class="num">11</td><td class="num">4</td></tr>
    </tbody>
  </table>
</div>
```

---

## 7. Responsive behaviour by width

| feature | 1280 | 768 | 390 | 320 |
|---|---|---|---|---|
| 3-column table | full | full | scrolls in wrapper | scrolls in wrapper |
| 5-column table | full | scrolls | `.table--stack` | `.table--stack` |
| caption | below, 13px | below | below | below |
| header row | sticky optional | sticky optional | hidden by stacking | hidden |
| padding | 12px | 12px | 8px | 8px |
| row hover | `--bg-2` | `--bg-2` | none (no hover) | none |
| numeric column | mono .92em | mono .92em | inherits on stack | inherits |

```css
@media(max-width:720px){
  .table--stack td::before{color:var(--muted)}
  .table-wrap{border-top:1px solid var(--line-2);border-bottom:1px solid var(--line)}
}
@media(max-width:420px){
  .table--stack td{padding:6px 0}
  .table--stack tr{padding:10px 0}
}
```

---

## 8. Sticky header for a long data table

```css
.table--sticky thead th{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--line-2)}
```

Sticky headers need the table to live in its own scrolling wrapper with a fixed `max-height`; otherwise the header sticks to the viewport and floats over the article.

```html
<div class="table-wrap" style="max-height:420px;overflow:auto" tabindex="0" role="region" aria-label="Waiting times by clinic, scrollable">
  <table class="table table--sticky table--compact">
    <thead><tr><th scope="col">Clinic</th><th scope="col" class="num">Wait</th><th scope="col" class="num">Arrivals</th></tr></thead>
    <tbody>
      <tr><td>Bridge Street</td><td class="num">94</td><td class="num">1,204</td></tr>
      <tr><td>St Aidan's</td><td class="num">28</td><td class="num">1,528</td></tr>
      <tr><td>Hospital urgent care</td><td class="num">118</td><td class="num">2,088</td></tr>
    </tbody>
  </table>
</div>
```

---

## 9. Sortable tables, the honest version

A sortable table needs three things beyond the markup: `aria-sort` on the sorted column header, a real `<button>` inside the header, and a live announcement of the new order.

```html
<div class="table-wrap">
  <table class="table table--ruled" data-sortable>
    <caption>Median wait by clinic, sortable. Default order: wait, longest first.</caption>
    <thead>
      <tr>
        <th scope="col" aria-sort="none"><button class="th-sort" type="button" data-sort="name">Clinic</button></th>
        <th scope="col" aria-sort="descending"><button class="th-sort" type="button" data-sort="wait">Wait, min</button></th>
        <th scope="col" aria-sort="none"><button class="th-sort" type="button" data-sort="arrivals">Arrivals</button></th>
      </tr>
    </thead>
    <tbody>
      <tr data-name="Bridge Street" data-wait="94" data-arrivals="1204"><td>Bridge Street</td><td class="num">94</td><td class="num">1,204</td></tr>
      <tr data-name="St Aidan's" data-wait="28" data-arrivals="1528"><td>St Aidan's</td><td class="num">28</td><td class="num">1,528</td></tr>
      <tr data-name="Hospital urgent care" data-wait="118" data-arrivals="2088"><td>Hospital urgent care</td><td class="num">118</td><td class="num">2,088</td></tr>
    </tbody>
  </table>
</div>
<p class="t-xs t-muted" role="status" data-sort-status>Sorted by wait, longest first.</p>
```

```css
.th-sort{font:inherit;color:inherit;text-transform:inherit;letter-spacing:inherit;text-align:inherit;
  display:inline-flex;align-items:center;gap:6px;min-height:32px}
.th-sort::after{content:"↕";font-family:var(--font-mono);font-size:10px;color:var(--muted)}
[aria-sort="ascending"] .th-sort::after{content:"↑";color:var(--accent)}
[aria-sort="descending"] .th-sort::after{content:"↓";color:var(--accent)}
```

The script is pattern 13 in `scripts-advanced.md`. Two editorial rules: sort on a numeric attribute, never on the formatted string ("1,204" sorts before "28"), and never sort by a column the reader cannot see.

---

## 10. Tables in print

```css
@media print{
  .table-wrap{overflow:visible}
  .table thead{display:table-header-group}
  .table tr{break-inside:avoid}
  .table--stack td::before{display:none}
  .table--sticky thead th{position:static}
  .table caption{font-size:9pt}
}
```

A printed table repeats its header row on each page (`table-header-group`), never breaks a row, and drops the scroll wrapper. If a table has more than six columns, it is not printed: the article prints a three-row summary and refers to the online table by name.

---

## 11. Accessibility, cell by cell

| requirement | markup | why |
|---|---|---|
| caption | `<caption>` as first child | names the table to screen readers |
| column headers | `<th scope="col">` | announces the column on cell focus |
| row headers | `<th scope="row">` | announces the row label |
| no merged cells where avoidable | avoid `colspan`/`rowspan` | merged cells break header association |
| sort state | `aria-sort` on the `th` | tells the reader how the rows are ordered |
| scroll region | `tabindex="0" role="region" aria-label` | keyboard scroll of a wide table |
| empty cells | `—` with a class | a silent cell is ambiguous |
| colour | never the only signal | a `status--danger` also says "Closed to new" |
| numbers | `<td class="num">` | right aligned, tabular figures |
| row actions | `.cell-actions` | button keeps its own accessible name |

---

## 12. Table review checklist

| check | pass |
|---|---|
| every table wrapped in `.table-wrap` | yes |
| caption names what is counted, where and when | yes |
| source named in the caption or directly below | yes |
| numeric columns right aligned with `.num` | yes |
| one format per column (decimals, currency, dates) | yes |
| units in the header, not in every cell | yes |
| at most 6 columns; wider tables split | yes |
| scrollable wrapper is focusable | yes |
| stacks cleanly at 390 with `data-label` on each cell | yes |
| no zebra stripes, no cell borders, no rounded corners | yes |
| prints with repeated header rows and no clipped columns | yes |
| empty cells carry an en dash, not a blank | yes |
