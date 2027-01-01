# Data viz · twelve inline SVG figures in the editorial style

Charts in this style are ink drawings on newsprint: one weight of stroke, `currentColor` for everything, one crimson accent for the series that carries the argument, hairline axis rules, no grid lines, no gradients, no rounded bar caps, no drop shadows, no legends where a direct label will do.

Everything is inline SVG. It prints, scales, inherits colour, weighs nothing and can be read by a screen reader when it carries a `<title>`.

---

## House rules for every figure

| rule | detail |
|---|---|
| colour | `fill="currentColor"` and `stroke="currentColor"`; one series may use `fill="var(--accent)"` |
| strokes | 1px axis, 1.5px line series; never 2px or more |
| gridlines | none; a baseline only |
| bars | square corners, 2px gap minimum, max 32 bars |
| labels | direct labels where possible; a legend only above three series |
| numbers | rounded to what the data supports; thousands separator |
| title | `<title>` inside the SVG, plus `role="img"` and `aria-labelledby` |
| caption | below the figure: figure number, takeaway, source |
| size | `viewBox` fixed, `width:100%;height:auto`, height 160 to 280 units |
| accent | exactly one emphasised series per figure |

The wrapper, same for all twelve:

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-labelledby="fig-1-title" style="width:100%;height:auto">
      <title id="fig-1-title">…the trend in one sentence…</title>
      …
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 1</span> …takeaway. Source: …</figcaption>
</figure>
```

```css
.figure__frame{color:var(--fg)}
.figure__frame svg text{font-family:var(--font-label);font-size:11px;fill:var(--muted)}
.figure__frame svg .lbl-accent{fill:var(--accent)}
.figure__frame svg .rule{stroke:var(--line);stroke-width:1}
.figure__frame svg .axis{stroke:var(--line-2);stroke-width:1}
```

---

## 1. Vertical bars with a baseline

Five years of a single measure. The last bar is the one the text is about, so it takes the accent.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 220" role="img" aria-labelledby="fig-bars-title" style="width:100%;height:auto">
      <title id="fig-bars-title">Output at the Consett works fell from 100 to 30 thousand tonnes between 1970 and 1980</title>
      <line class="axis" x1="40" y1="180" x2="500" y2="180"></line>
      <rect x="60" y="40" width="56" height="140" fill="currentColor"></rect>
      <rect x="140" y="58" width="56" height="122" fill="currentColor"></rect>
      <rect x="220" y="79" width="56" height="101" fill="currentColor"></rect>
      <rect x="300" y="104" width="56" height="76" fill="currentColor"></rect>
      <rect x="380" y="138" width="56" height="42" fill="var(--accent)"></rect>
      <text x="60" y="198">1970</text>
      <text x="140" y="198">1973</text>
      <text x="220" y="198">1976</text>
      <text x="300" y="198">1979</text>
      <text x="380" y="198" class="lbl-accent">1980</text>
      <text x="60" y="32">100</text>
      <text x="380" y="130" class="lbl-accent">30</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 1</span> Thousands of tonnes by year. The last bar is the year before closure. Source: plant ledgers.</figcaption>
</figure>
```

Notes: five bars, five labels. No y-axis: label the first and last bar and the scale is clear.

---

## 2. Ranked horizontal bars

When the categories have names and the ranking is the story, turn the chart on its side.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 220" role="img" aria-labelledby="fig-hbars-title" style="width:100%;height:auto">
      <title id="fig-hbars-title">Median wait at the hospital urgent care was 118 minutes, the longest of three sites</title>
      <text x="0" y="30">Hospital urgent care</text>
      <rect x="180" y="18" width="300" height="18" fill="var(--accent)"></rect>
      <text x="490" y="32" class="lbl-accent">118</text>
      <text x="0" y="80">Bridge Street, walk-in</text>
      <rect x="180" y="68" width="239" height="18" fill="currentColor"></rect>
      <text x="429" y="82">94</text>
      <text x="0" y="130">St Aidan's pharmacy</text>
      <rect x="180" y="118" width="71" height="18" fill="currentColor"></rect>
      <text x="261" y="132">28</text>
      <line class="axis" x1="180" y1="10" x2="180" y2="145"></line>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 2</span> Median minutes from arrival to being seen, February 2027. The walk-in clinic is the smallest and the slowest. Source: clinic logs.</figcaption>
</figure>
```

Notes: the longest bar takes the accent, not the shortest. Labels sit outside the bar ends, never inside a bar.

---

## 3. Line chart with points

A monthly series with one annotated point. No grid, one baseline, one accent.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-labelledby="fig-line-title" style="width:100%;height:auto">
      <title id="fig-line-title">Letters received rose from 22 a month in January to 52 in March 2027</title>
      <line class="axis" x1="40" y1="160" x2="500" y2="160"></line>
      <polyline fill="none" stroke="currentColor" stroke-width="1.5"
        points="60,132 160,140 260,118 360,92 460,60"></polyline>
      <circle cx="60" cy="132" r="3" fill="currentColor"></circle>
      <circle cx="160" cy="140" r="3" fill="currentColor"></circle>
      <circle cx="260" cy="118" r="3" fill="currentColor"></circle>
      <circle cx="360" cy="92" r="3" fill="currentColor"></circle>
      <circle cx="460" cy="60" r="4" fill="var(--accent)"></circle>
      <text x="440" y="48" class="lbl-accent">52</text>
      <text x="46" y="124">22</text>
      <text x="60" y="178">Nov</text>
      <text x="460" y="178">Mar</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 3</span> Letters received per month, November 2026 to March 2027. Source: editorial inbox.</figcaption>
</figure>
```

Notes: `polyline` points are data, not percentages; compute them. The accent dot marks the value the sentence quotes.

---

## 4. Sparkline inside a table cell

A sparkline is a figure that lives in a table. It has no axes, no labels and no accent; the number beside it is the value.

```html
<div class="table-wrap">
  <table class="table table--compact table--ruled">
    <caption>Subscription starts by month, with the six-month trend</caption>
    <thead><tr><th scope="col">Month</th><th scope="col" class="num">Starts</th><th scope="col">Trend</th></tr></thead>
    <tbody>
      <tr>
        <th scope="row" class="th-row">January</th>
        <td class="num">31</td>
        <td><svg viewBox="0 0 80 24" width="80" height="24" role="img" aria-label="Starts rose over the six months shown" style="color:var(--fg)">
          <polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2,20 18,18 34,15 50,16 66,10 78,4"></polyline>
        </svg></td>
      </tr>
      <tr>
        <th scope="row" class="th-row">February</th>
        <td class="num">27</td>
        <td><svg viewBox="0 0 80 24" width="80" height="24" role="img" aria-label="Starts fell over the six months shown" style="color:var(--fg)">
          <polyline fill="none" stroke="currentColor" stroke-width="1.5" points="2,6 18,9 34,8 50,13 66,16 78,20"></polyline>
        </svg></td>
      </tr>
    </tbody>
  </table>
</div>
```

Notes: a sparkline cell needs an `aria-label` that says the direction, because the shape is not announced.

---

## 5. Dot strip for a distribution

When 40 readings matter more than their average, plot every reading.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 160" role="img" aria-labelledby="fig-dots-title" style="width:100%;height:auto">
      <title id="fig-dots-title">Waits at the walk-in clinic ranged from 61 to 128 minutes, with most between 80 and 110</title>
      <line class="axis" x1="40" y1="100" x2="500" y2="100"></line>
      <circle cx="82" cy="86" r="4" fill="currentColor"></circle>
      <circle cx="118" cy="86" r="4" fill="currentColor"></circle>
      <circle cx="140" cy="70" r="4" fill="currentColor"></circle>
      <circle cx="166" cy="86" r="4" fill="currentColor"></circle>
      <circle cx="186" cy="54" r="4" fill="currentColor"></circle>
      <circle cx="210" cy="70" r="4" fill="currentColor"></circle>
      <circle cx="232" cy="86" r="4" fill="currentColor"></circle>
      <circle cx="262" cy="70" r="4" fill="currentColor"></circle>
      <circle cx="300" cy="54" r="4" fill="currentColor"></circle>
      <circle cx="338" cy="86" r="4" fill="currentColor"></circle>
      <circle cx="392" cy="70" r="4" fill="currentColor"></circle>
      <circle cx="452" cy="86" r="4" fill="var(--accent)"></circle>
      <text x="40" y="124">60 min</text>
      <text x="440" y="124" class="lbl-accent">128 min</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 5</span> One dot per arrival, a sample of 40 of 1,204. The accent dot is the longest wait recorded. Source: clinic logs.</figcaption>
</figure>
```

Notes: jitter vertically by hand (the `cy` values) to stop dots overlapping; never randomise on load.

---

## 6. Two-segment stacked bar

A single proportion, stated as one bar. No legend: labels sit on the segments.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 120" role="img" aria-labelledby="fig-stack-title" style="width:100%;height:auto">
      <title id="fig-stack-title">Of 1,900 copies printed, 1,410 were posted to subscribers and 490 sold in shops</title>
      <rect x="0" y="40" width="364" height="36" fill="currentColor"></rect>
      <rect x="364" y="40" width="126" height="36" fill="var(--accent)"></rect>
      <text x="8" y="62" style="fill:var(--bg)">1,410 posted</text>
      <text x="372" y="62" style="fill:var(--bg)">490 shops</text>
      <text x="0" y="100">1,900 copies printed, Issue 07</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 6</span> Where the print run went. Shop copies were returns after four weeks. Source: distributor statement.</figcaption>
</figure>
```

Notes: labels inside a dark fill use `var(--bg)`, not white. Two segments max; three is a table.

---

## 7. Slope chart for two years

Two points per category, joined. The steepest falls read instantly.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 220" role="img" aria-labelledby="fig-slope-title" style="width:100%;height:auto">
      <title id="fig-slope-title">Employment fell in all three towns between 1979 and 1981</title>
      <line class="rule" x1="60" y1="20" x2="60" y2="190"></line>
      <line class="rule" x1="460" y1="20" x2="460" y2="190"></line>
      <polyline fill="none" stroke="currentColor" stroke-width="1.5" points="60,40 460,120"></polyline>
      <polyline fill="none" stroke="currentColor" stroke-width="1.5" points="60,80 460,150"></polyline>
      <polyline fill="none" stroke="var(--accent)" stroke-width="1.5" points="60,110 460,180"></polyline>
      <circle cx="60" cy="40" r="3" fill="currentColor"></circle>
      <circle cx="460" cy="120" r="3" fill="currentColor"></circle>
      <circle cx="60" cy="80" r="3" fill="currentColor"></circle>
      <circle cx="460" cy="150" r="3" fill="currentColor"></circle>
      <circle cx="60" cy="110" r="3" fill="var(--accent)"></circle>
      <circle cx="460" cy="180" r="3" fill="var(--accent)"></circle>
      <text x="10" y="44">11,200</text>
      <text x="466" y="124">5,400</text>
      <text x="10" y="114">3,700</text>
      <text x="466" y="184" class="lbl-accent">1,100</text>
      <text x="40" y="210">1979</text>
      <text x="444" y="210">1981</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 7</span> Jobs in three towns, 1979 and 1981. The accent line is Consett. Source: census of employment.</figcaption>
</figure>
```

Notes: a slope chart needs exactly two x positions. Direct labels at both ends, no legend.

---

## 8. Histogram of a single series

Bins touch in a histogram; bars in pattern 1 do not. Keep the difference.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-labelledby="fig-hist-title" style="width:100%;height:auto">
      <title id="fig-hist-title">Most clinic waits fell between 70 and 100 minutes</title>
      <line class="axis" x1="40" y1="160" x2="500" y2="160"></line>
      <rect x="60" y="130" width="48" height="30" fill="currentColor"></rect>
      <rect x="108" y="90" width="48" height="70" fill="currentColor"></rect>
      <rect x="156" y="54" width="48" height="106" fill="var(--accent)"></rect>
      <rect x="204" y="78" width="48" height="82" fill="currentColor"></rect>
      <rect x="252" y="112" width="48" height="48" fill="currentColor"></rect>
      <rect x="300" y="138" width="48" height="22" fill="currentColor"></rect>
      <rect x="348" y="150" width="48" height="10" fill="currentColor"></rect>
      <text x="60" y="180">50</text>
      <text x="156" y="180" class="lbl-accent">70</text>
      <text x="300" y="180">90</text>
      <text x="396" y="180">110</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 8</span> Minutes waited, binned in tens, all 1,204 arrivals at the walk-in clinic. Source: clinic logs.</figcaption>
</figure>
```

Notes: bins are equal width; label the bin edges, not the bar centres. The tallest bin may take the accent if the text is about it.

---

## 9. Small multiples, four panels

The same measure in four places: one shared scale, four panels, no repeated axes.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 180" role="img" aria-labelledby="fig-small-title" style="width:100%;height:auto">
      <title id="fig-small-title">Bus passengers fell in three of four districts and rose in one</title>
      <g fill="currentColor">
        <rect x="20" y="42" width="16" height="38"></rect>
        <rect x="42" y="52" width="16" height="28"></rect>
        <rect x="64" y="60" width="16" height="20"></rect>
      </g>
      <text x="20" y="96">North</text>
      <g fill="currentColor">
        <rect x="140" y="50" width="16" height="30"></rect>
        <rect x="162" y="44" width="16" height="36"></rect>
        <rect x="184" y="56" width="16" height="24"></rect>
      </g>
      <text x="140" y="96">East</text>
      <g fill="currentColor">
        <rect x="260" y="58" width="16" height="22"></rect>
        <rect x="282" y="50" width="16" height="30"></rect>
        <rect x="304" y="62" width="16" height="18"></rect>
      </g>
      <text x="260" y="96">South</text>
      <g>
        <rect x="380" y="44" width="16" height="36" fill="var(--accent)"></rect>
        <rect x="402" y="56" width="16" height="24" fill="var(--accent)"></rect>
        <rect x="424" y="52" width="16" height="28" fill="var(--accent)"></rect>
      </g>
      <text x="380" y="96" class="lbl-accent">West</text>
      <line class="axis" x1="0" y1="80" x2="500" y2="80"></line>
      <text x="20" y="118">2019, 2021, 2023 in each panel</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 9</span> Bus boardings per district, three years each, one shared scale. The West is the only district to recover. Source: transport authority.</figcaption>
</figure>
```

Notes: small multiples share one scale and one baseline; the accent is applied to a whole panel, not to a single bar inside it.

---

## 10. Annotated index chart

A series indexed to 100 in the first year. The annotation is a short text block with a rule, placed inside the figure.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 220" role="img" aria-labelledby="fig-index-title" style="width:100%;height:auto">
      <title id="fig-index-title">Steel output and bus fares indexed to 1970: output fell to 46 while fares rose to 118 by 1979</title>
      <line class="rule" x1="40" y1="100" x2="500" y2="100"></line>
      <text x="444" y="94">1970 = 100</text>
      <polyline fill="none" stroke="currentColor" stroke-width="1.5" points="40,100 130,112 220,128 310,142 400,156 480,168"></polyline>
      <polyline fill="none" stroke="var(--accent)" stroke-width="1.5" points="40,100 130,96 220,90 310,84 400,78 480,72"></polyline>
      <line class="axis" x1="310" y1="70" x2="310" y2="146"></line>
      <text x="316" y="112" class="lbl-accent">fares +18</text>
      <text x="316" y="168">output −54</text>
      <text x="36" y="200">1970</text>
      <text x="460" y="200">1979</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 10</span> Steel output and bus fares, indexed to 1970. Both series are on the same base so the divergence is the point. Source: plant ledgers; transport authority.</figcaption>
</figure>
```

Notes: index charts need the base year stated on the figure, not only in the caption. The annotation rule is 1px `--line-2`.

---

## 11. A data table as a figure

Sometimes the numbers are the chart. Set the table inside a `.figure__frame` so it numbers and captions like every other figure.

```html
<figure class="figure">
  <div class="figure__frame">
    <div class="table-wrap">
      <table class="table table--compact table--ruled">
        <caption>Median wait by clinic, minutes. Source: clinic logs, February 2027.</caption>
        <thead><tr><th scope="col">Clinic</th><th scope="col" class="num">Arrivals</th><th scope="col" class="num">Median</th><th scope="col" class="num">Longest</th></tr></thead>
        <tbody>
          <tr><th scope="row" class="th-row">St Aidan's pharmacy</th><td class="num">1,528</td><td class="num">28</td><td class="num">54</td></tr>
          <tr><th scope="row" class="th-row">Bridge Street walk-in</th><td class="num">1,204</td><td class="num">94</td><td class="num">128</td></tr>
          <tr><th scope="row" class="th-row">Hospital urgent care</th><td class="num">2,088</td><td class="num">118</td><td class="num">190</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <figcaption><span class="figure__num">Fig. 11</span> The numbers behind figures 2 and 8. Source: clinic logs.</figcaption>
</figure>
```

Notes: table figures are referenced by number elsewhere in the piece; they are not decoration.

---

## 12. A single value, drawn as a proportion

One number with a reference band: a gauge without the dial.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 120" role="img" aria-labelledby="fig-gauge-title" style="width:100%;height:auto">
      <title id="fig-gauge-title">Thirty-six pounds of a thirty-six pound subscription: the whole amount</title>
      <rect x="0" y="40" width="500" height="22" fill="var(--bg-2)" class="rule"></rect>
      <rect x="0" y="40" width="500" height="22" fill="var(--accent)"></rect>
      <line class="axis" x1="250" y1="32" x2="250" y2="70"></line>
      <text x="238" y="26">half</text>
      <text x="0" y="90">£0</text>
      <text x="470" y="90">£36</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 12</span> Where the £36 goes: £18 printing and postage, £11 reporting, £7 the site. Source: publisher's accounts, 2027.</figcaption>
</figure>
```

Notes: a proportion bar needs a labelled maximum; when a reference line is meaningless (here, the half) remove it. This figure exists to show the component without a dial, needle or gradient.

---

## Figure text and captions

| part | rule | example |
|---|---|---|
| figure number | `Fig. n`, crimson, Inter 11px tracked | `Fig. 4` |
| takeaway | the sentence the figure proves | "Output fell by two thirds in five years." |
| source | who counted, when | "Source: plant ledgers, 1970 to 1980." |
| caveat | only when it changes the reading | "Sample of 40 of 1,204." |
| units | in the caption or the axis | "Thousands of tonnes" |

A caption without a takeaway is a label. A caption that repeats the title text verbatim is wasted: the `<title>` serves screen readers, the caption serves the reading eye.

---

## Accessibility for figures

| requirement | how |
|---|---|
| announce the figure | `role="img"` plus `aria-labelledby` pointing at `<title>` |
| state the trend, not the data | the `<title>` sentence carries the finding |
| give the numbers | a `<details>` under the figure with the table, or the caption names the extremes |
| colour is never the only cue | the accent series is also labelled in text (`lbl-accent`) |
| readable at 390 | text at 11 units in a 520-unit viewBox renders at ~8px on a 390 screen: bump to 12 and label fewer points |
| no hover-only values | no tooltips in inline SVG figures |
| print | inline SVG is vector; check the accent survives grayscale as a darker tone |

```html
<details class="acc" style="margin-top:var(--sp-3)">
  <summary>The numbers behind Fig. 1</summary>
  <div class="acc__body">
    <p>1970: 100 · 1973: 86 · 1976: 70 · 1979: 51 · 1980: 30, thousands of tonnes.</p>
  </div>
</details>
```

---

## Chart review checklist

| check | pass |
|---|---|
| every figure uses `currentColor`; at most one accent series | yes |
| no gradients, shadows, rounded bar caps, 3D or pie charts | yes |
| baseline present; no gridlines | yes |
| bars labelled directly; legend only above three series | yes |
| units stated; numbers rounded to the data | yes |
| `<title>` states the trend; caption states the takeaway and source | yes |
| every figure numbered and referenced in the text | yes |
| readable at 390 and at 200% zoom | yes |
| prints as vector with the accent visible in grayscale | yes |
| file weight under 12 KB per figure | yes |
