# Data viz · twelve inline SVG charts in the luxe style

> Part of the luxe skill. Read `SKILL.md` and `references/tokens.css` first.
> Charts here are drawn with `currentColor`, hairlines, and the ivory palette. There is no charting library, no
> coloured series legend, and no gold fill. A chart is a plate with numbers on it, not a dashboard widget.

## Rules that apply to all twelve

| rule | value |
|---|---|
| stroke | `currentColor`, one weight, 1.4 in a 240-unit viewBox |
| fill | none, except a bar that takes `--bg-2` or `--fg` |
| text | set in the HTML beside the chart, not inside the SVG |
| gold | a hairline above the chart and nothing else; never a bar fill |
| axes | one baseline hairline, no ticks, no gridlines beyond one rule |
| labels | HTML, `.t-label` / `.t-xs`, outside the viewBox |
| number format | tabular figures, one unit, the same in the label and the caption |
| the table | every chart has a table beside or below it for exact values |
| reduced motion | no animation; if one is added, it lives in `no-preference` |
| contrast | `--fg-2` at 9.3:1 for the line, `--muted` at 5.2:1 for the axis |

## Contents

| # | chart | use |
|---|---|---|
| 1 · sparkline | a trend in a card |
| 2 · column chart | five periods, one measure |
| 3 · horizontal bars | three items compared |
| 4 · dot plot | a range per room or per person |
| 5 · line chart | one series over twelve months |
| 6 · step chart | a price that changes in steps |
| 7 · proportion bar | three parts of one whole |
| 8 · ring | a single percentage, drawn as a hairline arc |
| 9 · timeline | dates on a line with dots |
| 10 · calendar grid | a year of days in tonal ivory |
| 11 · slope pair | before and after, two dots and a line |
| 12 · small multiple | twelve sparklines in a grid |

---

## 1 · the sparkline

A single line in a card, no axes, no labels. The number above it carries the value.

```html
<div class="card">
  <p class="t-label">Collected this month</p>
  <p class="t-h2" style="margin-top:6px">$18,420</p>
  <svg viewBox="0 0 240 48" role="img" aria-label="Collected amounts rose through March, then levelled off." style="margin-top:16px;color:var(--fg-2)">
    <path d="M0 38 L20 34 L40 35 L60 28 L80 30 L100 22 L120 24 L140 16 L160 18 L180 12 L200 14 L220 9 L240 10"
          fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
  </svg>
  <p class="t-xs t-muted" style="margin-top:10px">Twelve weeks to 22 March.</p>
</div>
```

Note the `aria-label` is a sentence, not "sparkline": a chart with no name is an image with no name.

---

## 2 · the column chart

Five bars on one baseline. Bars take `--fg` at 85% and the current period takes `--accent`.

```html
<figure style="margin:0">
  <svg viewBox="0 0 240 120" role="img" aria-label="Invoices sent per month, January to May: 14, 18, 16, 22, 19." style="color:var(--fg-2)">
    <g fill="currentColor" opacity=".25">
      <rect x="12" y="62" width="32" height="48"/>
      <rect x="58" y="48" width="32" height="62"/>
      <rect x="104" y="55" width="32" height="55"/>
    </g>
    <rect x="150" y="34" width="32" height="76" fill="currentColor"/>
    <rect x="196" y="44" width="32" height="66" fill="currentColor" opacity=".25"/>
    <line x1="0" y1="110" x2="240" y2="110" stroke="currentColor" stroke-width="1"/>
  </svg>
  <figcaption class="luxe-label" style="margin-top:10px">Invoices sent · Jan to May</figcaption>
</figure>
```

The values are in the `aria-label` and in a table below. The bars carry no numbers: a number on a bar is a
label that will collide with its neighbour.

---

## 3 · the horizontal bars

Three items, a label on the left in HTML, a bar in the SVG.

```html
<div class="stack stack--sm">
  <div style="display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr) auto;gap:16px;align-items:center">
    <span class="t-sm">Jewellery</span>
    <svg viewBox="0 0 200 10" role="img" aria-label="Jewellery, 82 per cent of the total." style="color:var(--fg)">
      <rect x="0" y="3" width="164" height="4" fill="currentColor" opacity=".25"/>
      <rect x="0" y="3" width="164" height="4" fill="currentColor"/>
    </svg>
    <span class="t-sm mono">82%</span>
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr) auto;gap:16px;align-items:center">
    <span class="t-sm">Repairs</span>
    <svg viewBox="0 0 200 10" role="img" aria-label="Repairs, 12 per cent of the total." style="color:var(--fg)">
      <rect x="0" y="3" width="164" height="4" fill="currentColor" opacity=".25"/>
      <rect x="0" y="3" width="24" height="4" fill="currentColor"/>
    </svg>
    <span class="t-sm mono">12%</span>
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr) auto;gap:16px;align-items:center">
    <span class="t-sm">Commissions</span>
    <svg viewBox="0 0 200 10" role="img" aria-label="Commissions, 6 per cent of the total." style="color:var(--fg)">
      <rect x="0" y="3" width="164" height="4" fill="currentColor" opacity=".25"/>
      <rect x="0" y="3" width="12" height="4" fill="currentColor"/>
    </svg>
    <span class="t-sm mono">6%</span>
  </div>
</div>
```

The bar's track is `opacity: .25` of the same ink, never a grey token: it reads as the whole, not as a second
series.

---

## 4 · the dot plot

A range per room: a hairline from the low to the high price, a dot at the current one.

```html
<svg viewBox="0 0 240 120" role="img" aria-label="Nightly rates: the yard room 170 to 215, the river room 190 to 240, the attic 230 to 285." style="color:var(--fg-2)">
  <g stroke="currentColor" stroke-width="1.4">
    <line x1="24" y1="28" x2="88" y2="28"/>
    <line x1="52" y1="58" x2="104" y2="58"/>
    <line x1="89" y1="88" x2="150" y2="88"/>
  </g>
  <g fill="currentColor">
    <circle cx="56" cy="28" r="3"/>
    <circle cx="78" cy="58" r="3"/>
    <circle cx="120" cy="88" r="3"/>
  </g>
  <line x1="0" y1="110" x2="240" y2="110" stroke="currentColor" stroke-width="1" opacity=".5"/>
</svg>
```

Each dot carries its own `aria-label` in the sentence that describes the whole chart. For eight items or more,
the dot plot becomes a table.

---

## 5 · the line chart

One series, twelve months, one hairline baseline. No gridlines: the number in the label does the reading.

```html
<svg viewBox="0 0 240 120" role="img" aria-label="Average billings per month over twelve months, from 61 to 84, with a dip in October." style="color:var(--fg-2)">
  <line x1="0" y1="104" x2="240" y2="104" stroke="currentColor" stroke-width="1" opacity=".5"/>
  <path d="M8 78 L28 74 L48 66 L68 70 L88 58 L108 52 L128 60 L148 44 L168 72 L188 40 L208 34 L228 30"
        fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="228" cy="30" r="3" fill="currentColor"/>
</svg>
```

The last point is a dot and the rest are a line. That is the whole decoration: `currentColor`, 1.4, round joins.

---

## 6 · the step chart

A price that changes in steps: a ledger of increases, not a slope.

```html
<svg viewBox="0 0 240 120" role="img" aria-label="The consultation fee stayed at 150 until March 2026 and rose to 180 in that month." style="color:var(--fg-2)">
  <path d="M8 84 H120 V56 H232" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="0" y1="104" x2="240" y2="104" stroke="currentColor" stroke-width="1" opacity=".5"/>
  <line x1="120" y1="56" x2="120" y2="104" stroke="currentColor" stroke-width="1" opacity=".4" stroke-dasharray="2 3"/>
</svg>
```

A dashed vertical at the change date is the one dashed line this style allows: it marks an event, not a
threshold.

---

## 7 · the proportion bar

Three parts of one whole in one 240-unit hairline bar, separated by 2-unit gaps of ground.

```html
<svg viewBox="0 0 240 12" role="img" aria-label="Of a hundred enquiries, sixty became drawings, twenty-five became commissions, fifteen did not proceed." style="color:var(--fg)">
  <rect x="0" y="4" width="140" height="4" fill="currentColor"/>
  <rect x="142" y="4" width="58" height="4" fill="currentColor" opacity=".55"/>
  <rect x="202" y="4" width="38" height="4" fill="currentColor" opacity=".25"/>
</svg>
```

The legend is an HTML list under the bar, three items, each with its percentage — not three coloured squares.

---

## 8 · the ring

A single percentage as a hairline arc: `stroke-dasharray` on a circle, no gold fill, no gradient.

```html
<svg viewBox="0 0 120 120" role="img" aria-label="Seventy-two per cent of rooms let in June." style="color:var(--fg)">
  <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".2"/>
  <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.4"
          stroke-dasharray="208 289" stroke-linecap="butt"
          transform="rotate(-90 60 60)"/>
</svg>
```

The dash array is `(circumference × percentage) × (circumference)`; for r=46 the circumference is 289, so 72% is
208. Put the number in HTML beside the ring, at `--fs-h2`, so it is selectable and readable aloud.

---

## 9 · the timeline

Dates on a line, a dot for each event, labels below in HTML.

```html
<div style="position:relative;padding-bottom:36px">
  <svg viewBox="0 0 240 16" role="img" aria-label="Four dates on the timeline: January, March, June and October 2027." style="width:100%;color:var(--fg-2)">
    <line x1="0" y1="8" x2="240" y2="8" stroke="currentColor" stroke-width="1" opacity=".5"/>
    <circle cx="18" cy="8" r="3" fill="currentColor"/>
    <circle cx="78" cy="8" r="3" fill="currentColor"/>
    <circle cx="150" cy="8" r="3" fill="currentColor"/>
    <circle cx="222" cy="8" r="3" fill="currentColor"/>
  </svg>
</div>
```

The four labels are a `.dl` below the line: `January · the drawing`, `March · the stone`, and so on. A timeline
is a `.dl` with a line drawn above it.

---

## 10 · the calendar grid

A year of days in tonal ivory. Each cell is a square; three tones of the same ink, no colour ramp.

```html
<svg viewBox="0 0 240 120" role="img" aria-label="The house was occupied for 214 of 365 nights; summer was full and the quiet season was half empty." style="color:var(--fg)">
  <g fill="currentColor">
    <rect x="0"   y="0"  width="10" height="10" opacity=".15"/>
    <rect x="13"  y="0"  width="10" height="10" opacity=".25"/>
    <rect x="26"  y="0"  width="10" height="10" opacity=".15"/>
    <rect x="39"  y="0"  width="10" height="10" opacity=".55"/>
    <rect x="52"  y="0"  width="10" height="10" opacity=".25"/>
    <rect x="65"  y="0"  width="10" height="10" opacity=".15"/>
    <rect x="78"  y="0"  width="10" height="10" opacity=".25"/>
    <rect x="91"  y="0"  width="10" height="10" opacity=".55"/>
    <rect x="104" y="0"  width="10" height="10" opacity=".15"/>
    <rect x="117" y="0"  width="10" height="10" opacity=".55"/>
    <rect x="130" y="0"  width="10" height="10" opacity=".25"/>
    <rect x="143" y="0"  width="10" height="10" opacity=".15"/>
  </g>
</svg>
```

One row is one week, twelve weeks is a quarter. The legend is a sentence: `Dark is a night let, light is a
night empty.` No colour scale, no tooltip.

---

## 11 · the slope pair

Before and after as two dots and a line — the honest version of a before-and-after.

```html
<svg viewBox="0 0 240 120" role="img" aria-label="Median time to answer went from three days to fourteen hours." style="color:var(--fg-2)">
  <line x1="40" y1="34" x2="200" y2="86" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="40" cy="34" r="3.5" fill="currentColor"/>
  <circle cx="200" cy="86" r="3.5" fill="currentColor"/>
  <line x1="0" y1="104" x2="240" y2="104" stroke="currentColor" stroke-width="1" opacity=".5"/>
</svg>
```

Two labels in HTML, left and right: `3 days` and `14 hours`. The slope is the message; there is no axis.

---

## 12 · the small multiple

Twelve sparklines in a `.grid.grid--4`, one per month, the number above each. This is the one chart that
replaces a dashboard.

```html
<div class="grid grid--4" style="gap:24px">
  <div>
    <p class="t-label">Jan</p>
    <p class="t-sm mono">14</p>
    <svg viewBox="0 0 120 24" role="img" aria-label="January, 14 invoices, flat." style="color:var(--fg-2)">
      <path d="M0 12 L30 12 L60 12 L90 12 L120 12" fill="none" stroke="currentColor" stroke-width="1.4"/>
    </svg>
  </div>
  <div>
    <p class="t-label">Feb</p>
    <p class="t-sm mono">18</p>
    <svg viewBox="0 0 120 24" role="img" aria-label="February, 18 invoices, rising." style="color:var(--fg-2)">
      <path d="M0 16 L30 14 L60 11 L90 9 L120 7" fill="none" stroke="currentColor" stroke-width="1.4"/>
    </svg>
  </div>
  <div>
    <p class="t-label">Mar</p>
    <p class="t-sm mono">16</p>
    <svg viewBox="0 0 120 24" role="img" aria-label="March, 16 invoices, falling slightly." style="color:var(--fg-2)">
      <path d="M0 8 L30 10 L60 12 L90 13 L120 15" fill="none" stroke="currentColor" stroke-width="1.4"/>
    </svg>
  </div>
  <div>
    <p class="t-label">Apr</p>
    <p class="t-sm mono">22</p>
    <svg viewBox="0 0 120 24" role="img" aria-label="April, 22 invoices, rising to a peak." style="color:var(--fg-2)">
      <path d="M0 18 L30 15 L60 11 L90 6 L120 5" fill="none" stroke="currentColor" stroke-width="1.4"/>
    </svg>
  </div>
</div>
```

---

## 13 · the rules, collected

### 13.1 the ten rules of a luxe chart

1. One series per chart. Two series is two charts.
2. The chart has an `aria-label` in a sentence with the numbers in it.
3. The exact values live in a table beside or below the chart.
4. No numbers on marks; numbers in labels and captions.
5. One baseline hairline; no tick marks; no grid beyond one rule.
6. Bars and lines are `currentColor` at `--fg` or `--fg-2`; never gold, never a rainbow.
7. A track is the same ink at 25% opacity, never a grey.
8. Legend entries are HTML list items with the percentages spelled out.
9. No animation on a chart; a chart that draws itself is decoration.
10. No tooltips: the value is in the table, and a tooltip is unreadable on a phone.

### 13.2 the short table beside a chart

```html
<div class="table-wrap">
  <table class="table luxe-table table--compact">
    <caption>Invoices per month, 2027.</caption>
    <thead><tr><th scope="col">Month</th><th scope="col" class="num">Sent</th><th scope="col" class="num">Paid</th></tr></thead>
    <tbody>
      <tr><td>January</td><td class="num">14</td><td class="num">14</td></tr>
      <tr><td>February</td><td class="num">18</td><td class="num">17</td></tr>
      <tr><td>March</td><td class="num">16</td><td class="num">13</td></tr>
    </tbody>
  </table>
</div>
```

### 13.3 the labels around a chart

```html
<figure style="margin:0">
  <div class="row-between" style="border-bottom:1px solid var(--line-2);padding-bottom:10px;margin-bottom:16px">
    <p class="luxe-label">Invoices sent</p>
    <p class="t-xs t-muted">Jan to May 2027</p>
  </div>
  <svg viewBox="0 0 240 120" role="img" aria-label="Invoices sent per month, January to May: 14, 18, 16, 22, 19.">…</svg>
  <figcaption class="t-xs t-muted" style="margin-top:10px">Twenty-two in April is the highest month since July.</figcaption>
</figure>
```

A gold hairline above the chart is the only gold in the figure, and the label sits above it.

### 13.4 what a chart may never be

- a pie chart with five slices
- a donut with a gradient stroke
- a chart in a card with a shadow
- a chart that animates on scroll
- a chart with a coloured legend of squares
- a number so large it is the whole card, with no context
- a sparkline with no `aria-label`

### 13.5 the one-line test

> Could a reader who cannot see the chart get every number from the page?

If the answer is yes because the table is there and the `aria-label` names the values, the chart is a luxury that
costs nothing. If the answer is no, the chart is the only copy of the data and it is in the wrong place.
