# Data-viz atlas · twelve inline SVG charts in mochi

Charts on a playful page do not have to be playful. The card around them is chunky; the chart itself is quiet, legible and built from tokens. This atlas gives twelve complete inline SVGs, each sized for a card, each with a text alternative and a fallback table.

**The rules that make a chart live in this style:**

- **Fill from tokens, never from hex.** `fill="var(--mc-berry)"`, `stroke="currentColor"`, `fill="var(--bg-2)"`. A chart written with `currentColor` inherits the theme automatically, which is what makes the night theme work without a second chart.
- **Two colours maximum per chart**, plus ink and the line tone. The accent is one series; everything else is `--line` or `--line-2`.
- **No gradients, no 3D, no shadows inside the SVG.** The `.card` around it supplies the shadow.
- **Label the values.** A chart a person cannot read is decoration. Numbers in `.mono` beside bars, or in a `<title>` per shape.
- **`role="img"` with a `<title>` and `<desc>`** on the whole SVG, and `aria-hidden` on the shapes inside if the description carries the meaning.
- **Every chart ships with its table.** Wrap the SVG in a `<figure>` and put a `<details>` table beside it. That is the accessible fallback and the copy-paste source.
- **Motion off by default.** Bars grow with a `transform:scaleX(0)` to `1` transition inside a `no-preference` query, or not at all.

---

## 1 · Sparkline in a stat card

The smallest chart there is: twelve values, no axes, a dot on the last point. It shows shape, and the number beside it gives the value.

```html
<figure class="card" style="max-width:18rem">
  <figcaption class="t-label">Collected, last 12 weeks</figcaption>
  <p class="t-display" style="font-size:2.2rem;margin-top:6px">$4,810</p>
  <svg viewBox="0 0 120 32" width="100%" height="32" role="img" aria-labelledby="sp-t">
    <title id="sp-t">Collected amount rose from about $2,100 to $4,810 over twelve weeks</title>
    <polyline points="0,24 10,22 20,25 30,19 40,20 50,15 60,17 70,12 80,13 90,9 100,10 110,5"
      fill="none" stroke="var(--mc-berry)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline>
    <circle cx="110" cy="5" r="3" fill="var(--mc-berry)" stroke="var(--surface)" stroke-width="1.5"></circle>
    <line x1="0" y1="30" x2="120" y2="30" stroke="var(--line)" stroke-width="1"></line>
  </svg>
  <p class="t-xs muted">Up $540 on the previous twelve weeks.</p>
</figure>
```

If the sparkline has no summary sentence beside it, delete it. A shape alone does not answer a question.

---

## 2 · Vertical bar chart, one series

Twelve bars, one colour, a top value labelled and the rest in the table. The baseline is a real line, not the edge of the box.

```html
<figure class="card">
  <figcaption class="t-label">Invoices sent per month, 2026</figcaption>
  <svg viewBox="0 0 320 140" width="100%" height="140" role="img" aria-labelledby="bar-t">
    <title id="bar-t">Invoices sent per month in 2026: 42 in January rising to 58 in November, then 51 in December</title>
    <line x1="0" y1="120" x2="320" y2="120" stroke="var(--line-2)" stroke-width="1"></line>
    <rect x="4" y="66" width="18" height="54" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="30" y="60" width="18" height="60" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="56" y="70" width="18" height="50" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="82" y="52" width="18" height="68" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="108" y="48" width="18" height="72" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="134" y="56" width="18" height="64" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="160" y="42" width="18" height="78" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="186" y="38" width="18" height="82" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="212" y="34" width="18" height="86" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="238" y="30" width="18" height="90" rx="6" fill="var(--mc-mint)"></rect>
    <rect x="264" y="22" width="18" height="98" rx="6" fill="var(--mc-berry)"></rect>
    <rect x="290" y="36" width="18" height="84" rx="6" fill="var(--mc-mint)"></rect>
    <text x="273" y="16" text-anchor="middle" font-size="10" fill="var(--fg)" font-family="var(--font-mono)">58</text>
    <text x="13" y="134" text-anchor="middle" font-size="9" fill="var(--muted)">J</text>
    <text x="299" y="134" text-anchor="middle" font-size="9" fill="var(--muted)">D</text>
  </svg>
  <details class="acc">
    <summary>Numbers</summary>
    <div class="acc__body">
      <div class="table-wrap"><table class="table table--compact">
        <thead><tr><th scope="col">Month</th><th scope="col" class="num">Invoices</th></tr></thead>
        <tbody>
          <tr><td>Jan</td><td class="num">42</td></tr><tr><td>Feb</td><td class="num">46</td></tr>
          <tr><td>Mar</td><td class="num">40</td></tr><tr><td>Apr</td><td class="num">50</td></tr>
          <tr><td>May</td><td class="num">52</td></tr><tr><td>Jun</td><td class="num">48</td></tr>
          <tr><td>Jul</td><td class="num">54</td></tr><tr><td>Aug</td><td class="num">56</td></tr>
          <tr><td>Sep</td><td class="num">57</td></tr><tr><td>Oct</td><td class="num">58</td></tr>
          <tr><td>Nov</td><td class="num">58</td></tr><tr><td>Dec</td><td class="num">51</td></tr>
        </tbody>
      </table></div>
    </div>
  </details>
</figure>
```

The one highlighted bar (November) is the value the caption talks about. Highlighting without a caption is a guess the reader has to make.

---

## 3 · Horizontal bar list (ranked)

For labelled categories with long names: clients, categories, channels. Text stays horizontal, so nothing is rotated.

```html
<figure class="card">
  <figcaption class="t-label">Collected by client, 2026</figcaption>
  <svg viewBox="0 0 320 132" width="100%" height="132" role="img" aria-labelledby="rank-t">
    <title id="rank-t">Studio Oak $48,200; Northline Coffee $31,400; Hollis and Grey $22,100; Mara Feld $18,600</title>
    <text x="0" y="14" font-size="11" fill="var(--fg)">Studio Oak</text>
    <rect x="0" y="20" width="300" height="10" rx="5" fill="var(--mc-berry)"></rect>
    <text x="0" y="46" font-size="11" fill="var(--fg)">Northline Coffee</text>
    <rect x="0" y="52" width="196" height="10" rx="5" fill="var(--mc-mint)"></rect>
    <text x="0" y="78" font-size="11" fill="var(--fg)">Hollis &amp; Grey</text>
    <rect x="0" y="84" width="138" height="10" rx="5" fill="var(--mc-mint)"></rect>
    <text x="0" y="110" font-size="11" fill="var(--fg)">Mara Feld</text>
    <rect x="0" y="116" width="116" height="10" rx="5" fill="var(--mc-mint)"></rect>
  </svg>
  <p class="t-xs muted">Studio Oak is 37% of the year's total. Bars are scaled to the largest, $48,200.</p>
</figure>
```

Four bars is the sweet spot; past seven, cut to the top six plus an "Others" row.

---

## 4 · Progress ring with a number inside

For a single percentage (a target, a quota, a completion). The ring is `stroke-dasharray` on a circle; the number is text, not an image of a number.

```html
<figure class="card" style="max-width:16rem;text-align:center">
  <figcaption class="t-label">June target</figcaption>
  <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-labelledby="ring-t" style="margin-inline:auto">
    <title id="ring-t">64% of the June target reached: $6,400 of $10,000</title>
    <circle cx="60" cy="60" r="48" fill="none" stroke="var(--line)" stroke-width="12"></circle>
    <circle cx="60" cy="60" r="48" fill="none" stroke="var(--mc-berry)" stroke-width="12"
      stroke-linecap="round" stroke-dasharray="193 302" transform="rotate(-90 60 60)"></circle>
    <text x="60" y="66" text-anchor="middle" font-size="26" fill="var(--fg)"
      font-family="var(--font-display)" font-weight="700">64%</text>
  </svg>
  <p class="t-sm mono">$6,400 of $10,000</p>
  <p class="t-xs muted">$3,600 to go, 9 days left</p>
</figure>
```

The circumference of an r=48 circle is 301.6. A value of 64% is 193. `stroke-dasharray="193 302"` draws 193 of the 302 available. No path maths, no library.

---

## 5 · Donut with a three-item legend

Only for two or three parts of a whole. More than three parts is a bar chart.

```html
<figure class="card">
  <figcaption class="t-label">Where reminders end up</figcaption>
  <div class="cluster" style="gap:24px;align-items:center">
    <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-labelledby="donut-t">
      <title id="donut-t">72% paid after the first reminder, 21% after the second, 7% remain unpaid</title>
      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--mc-mint)" stroke-width="18"></circle>
      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--mc-yuzu)" stroke-width="18"
        stroke-dasharray="58 219" transform="rotate(-90 60 60)"></circle>
      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--mc-blush)" stroke-width="18"
        stroke-dasharray="19 260" transform="rotate(169 60 60)"></circle>
    </svg>
    <dl class="dl">
      <dt><span class="dot" style="background:var(--mc-mint)"></span> After reminder 1</dt><dd class="mono">72%</dd>
      <dt><span class="dot" style="background:var(--mc-yuzu)"></span> After reminder 2</dt><dd class="mono">21%</dd>
      <dt><span class="dot" style="background:var(--mc-blush)"></span> Unpaid after 30 days</dt><dd class="mono">7%</dd>
    </dl>
  </div>
</figure>
```

The legend pairs a dot with a **word** — the label is the meaning, the colour is the reminder. That is the rule from the accessibility atlas applied to a chart.

---

## 6 · A single stacked bar

For one row of composition — the split of a month's revenue, or where a team's time went. It is a horizontal bar with segments, and a list under it.

```html
<figure class="card">
  <figcaption class="t-label">One week of a freelancer's hours · 38 total</figcaption>
  <svg viewBox="0 0 320 28" width="100%" height="28" role="img" aria-labelledby="stack-t">
    <title id="stack-t">Of 38 hours: 21 on client work, 9 on admin, 5 on pitches, 3 on learning</title>
    <rect x="0" y="6" width="177" height="16" rx="8" fill="var(--mc-berry)"></rect>
    <rect x="181" y="6" width="76" height="16" rx="8" fill="var(--mc-yuzu)"></rect>
    <rect x="261" y="6" width="42" height="16" rx="8" fill="var(--mc-mint)"></rect>
    <rect x="307" y="6" width="13" height="16" rx="6" fill="var(--mc-blush)"></rect>
  </svg>
  <ul class="cluster" role="list" style="gap:16px;margin-top:10px;list-style:none;padding:0">
    <li class="t-xs"><span class="dot" style="background:var(--mc-berry)"></span> Client work 21 h</li>
    <li class="t-xs"><span class="dot" style="background:var(--mc-yuzu)"></span> Admin 9 h</li>
    <li class="t-xs"><span class="dot" style="background:var(--mc-mint)"></span> Pitches 5 h</li>
    <li class="t-xs"><span class="dot" style="background:var(--mc-blush)"></span> Learning 3 h</li>
  </ul>
</figure>
```

Four segments is the ceiling. The 3px gaps between segments are what stop it looking like a single blob.

---

## 7 · Line chart with an area fill

Two series over time. The area under the main series is `fill-opacity:.18` of the same token, so it reads as the same thing.

```html
<figure class="card">
  <figcaption class="t-label">Average days to pay, last 8 months</figcaption>
  <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-labelledby="line-t">
    <title id="line-t">Average days to pay fell from 11.4 in June to 6.2 in January, while the previous year stayed near 12</title>
    <line x1="0" y1="20" x2="320" y2="20" stroke="var(--line)" stroke-width="1"></line>
    <line x1="0" y1="70" x2="320" y2="70" stroke="var(--line)" stroke-width="1"></line>
    <line x1="0" y1="120" x2="320" y2="120" stroke="var(--line-2)" stroke-width="1"></line>
    <path d="M0,96 L45,92 L90,88 L135,80 L180,74 L225,70 L270,64 L315,58" fill="none"
      stroke="var(--line-2)" stroke-width="2" stroke-dasharray="4 4"></path>
    <path d="M0,34 L45,38 L90,46 L135,52 L180,66 L225,74 L270,86 L315,98 L315,120 L0,120 Z"
      fill="var(--mc-berry)" fill-opacity=".18"></path>
    <path d="M0,34 L45,38 L90,46 L135,52 L180,66 L225,74 L270,86 L315,98" fill="none"
      stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
    <circle cx="315" cy="98" r="4" fill="var(--mc-berry)" stroke="var(--surface)" stroke-width="2"></circle>
    <text x="300" y="116" text-anchor="end" font-size="10" fill="var(--fg)" font-family="var(--font-mono)">6.2 days</text>
    <text x="4" y="30" font-size="10" fill="var(--muted)">2026</text>
    <text x="4" y="132" font-size="10" fill="var(--muted)">2025, dashed</text>
  </svg>
</figure>
```

A dashed line is a real encoding decision: the second series is the previous year, and the label says so. Never use dash patterns decoratively.

---

## 8 · Dot plot for a week of activity

Where a bar chart would be heavy: seven days, a dot per event, and a faint column per day. This is the "when do people actually open these" chart.

```html
<figure class="card">
  <figcaption class="t-label">Reminders opened, by day and time</figcaption>
  <svg viewBox="0 0 320 120" width="100%" height="120" role="img" aria-labelledby="dot-t">
    <title id="dot-t">Reminders are opened mostly between 8 and 10 in the morning and 1 to 2 in the afternoon, Monday to Thursday. Dot size shows how many.</title>
    <g fill="var(--line)">
      <rect x="8" y="10" width="28" height="90" rx="4"></rect>
      <rect x="52" y="10" width="28" height="90" rx="4"></rect>
      <rect x="96" y="10" width="28" height="90" rx="4"></rect>
      <rect x="140" y="10" width="28" height="90" rx="4"></rect>
      <rect x="184" y="10" width="28" height="90" rx="4"></rect>
      <rect x="228" y="10" width="28" height="90" rx="4"></rect>
      <rect x="272" y="10" width="28" height="90" rx="4"></rect>
    </g>
    <g fill="var(--mc-berry)">
      <circle cx="22" cy="24" r="4"></circle><circle cx="22" cy="34" r="5"></circle>
      <circle cx="66" cy="26" r="5"></circle><circle cx="66" cy="60" r="4"></circle>
      <circle cx="110" cy="28" r="4"></circle><circle cx="110" cy="62" r="5"></circle>
      <circle cx="154" cy="30" r="5"></circle><circle cx="154" cy="64" r="4"></circle>
      <circle cx="198" cy="32" r="4"></circle><circle cx="198" cy="66" r="3"></circle>
      <circle cx="242" cy="38" r="3"></circle><circle cx="286" cy="44" r="3"></circle>
    </g>
    <text x="22" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">M</text>
    <text x="66" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">T</text>
    <text x="110" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">W</text>
    <text x="154" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">T</text>
    <text x="198" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">F</text>
    <text x="242" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">S</text>
    <text x="286" y="112" text-anchor="middle" font-size="9" fill="var(--muted)">S</text>
  </svg>
</figure>
```

Dot radius encodes the count — 3px for one or two, 5px for five or more. State the scale in the caption so it is not a guess.

---

## 9 · A calendar heatmap

Twelve weeks of activity, one square per day. Four tones is the limit, and the tones come from `color-mix` on one token so a theme change carries through.

```html
<figure class="card">
  <figcaption class="t-label">Posts per day, last 12 weeks</figcaption>
  <div class="heat" role="img" aria-label="A grid of 42 days: 31 with no posts, 29 with one, 16 with two, 8 with three or more. Busiest in the last three weeks.">
    <i data-v="0"></i><i data-v="0"></i><i data-v="1"></i><i data-v="2"></i><i data-v="0"></i><i data-v="1"></i><i data-v="0"></i>
    <i data-v="1"></i><i data-v="2"></i><i data-v="2"></i><i data-v="1"></i><i data-v="0"></i><i data-v="0"></i><i data-v="1"></i>
    <i data-v="0"></i><i data-v="1"></i><i data-v="1"></i><i data-v="3"></i><i data-v="2"></i><i data-v="1"></i><i data-v="0"></i>
    <i data-v="2"></i><i data-v="3"></i><i data-v="2"></i><i data-v="1"></i><i data-v="1"></i><i data-v="0"></i><i data-v="0"></i>
    <i data-v="1"></i><i data-v="2"></i><i data-v="3"></i><i data-v="3"></i><i data-v="2"></i><i data-v="1"></i><i data-v="1"></i>
    <i data-v="2"></i><i data-v="2"></i><i data-v="3"></i><i data-v="2"></i><i data-v="1"></i><i data-v="0"></i><i data-v="1"></i>
  </div>
  <p class="t-xs muted" style="margin-top:8px">
    <span class="heat-key"><i data-v="0"></i> none</span>
    <span class="heat-key"><i data-v="1"></i> 1</span>
    <span class="heat-key"><i data-v="2"></i> 2</span>
    <span class="heat-key"><i data-v="3"></i> 3+</span>
  </p>
  <style>
    .heat{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:280px}
    .heat i,.heat-key i{display:block;aspect-ratio:1;border-radius:4px;border:1px solid var(--line)}
    .heat i[data-v="0"],.heat-key i[data-v="0"]{background:var(--bg-2)}
    .heat i[data-v="1"],.heat-key i[data-v="1"]{background:var(--mc-blush)}
    .heat i[data-v="2"],.heat-key i[data-v="2"]{background:var(--mc-berry-fill);opacity:.55}
    .heat i[data-v="3"],.heat-key i[data-v="3"]{background:var(--mc-berry)}
    .heat-key{display:inline-flex;align-items:center;gap:5px;margin-right:10px}
    .heat-key i{width:12px;aspect-ratio:1;display:inline-block}
  </style>
</figure>
```

`color-mix` is the honest way to make a ramp inside one hue; a plain `opacity` on a token fill is the fallback that works everywhere. Set the fallback first if you support older browsers.

---

## 10 · A funnel of four steps

For an onboarding or a checkout: how many people reach each step. The bars are horizontal, and the drop-off is the point.

```html
<figure class="card">
  <figcaption class="t-label">Sign-up funnel, February · 1,240 starts</figcaption>
  <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-labelledby="fun-t">
    <title id="fun-t">1240 people started setup, 880 finished three steps, 610 made a first invoice, 402 sent it</title>
    <rect x="0" y="6" width="300" height="22" rx="11" fill="var(--mc-berry)"></rect>
    <text x="310" y="21" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">1,240</text>
    <text x="14" y="21" font-size="11" fill="var(--accent-fg)">starter signups</text>
    <rect x="30" y="38" width="213" height="22" rx="11" fill="var(--mc-berry-fill)" fill-opacity=".8"></rect>
    <text x="310" y="53" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">880</text>
    <text x="44" y="53" font-size="11" fill="var(--accent-fg)">setup finished</text>
    <rect x="60" y="70" width="148" height="22" rx="11" fill="var(--mc-berry-fill)" fill-opacity=".6"></rect>
    <text x="310" y="85" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">610</text>
    <text x="74" y="85" font-size="11" fill="var(--fg)">first invoice</text>
    <rect x="90" y="102" width="97" height="22" rx="11" fill="var(--mc-berry-fill)" fill-opacity=".4"></rect>
    <text x="310" y="117" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">402</text>
    <text x="104" y="117" font-size="11" fill="var(--fg)">sent it</text>
    <line x1="0" y1="136" x2="320" y2="136" stroke="var(--line)"></line>
    <text x="0" y="148" font-size="10" fill="var(--muted)">Biggest drop: 880 to 610, the first invoice screen</text>
  </svg>
</figure>
```

The line at the bottom names the biggest drop. That sentence is the whole reason to draw a funnel.

---

## 11 · Two-bar comparison (before and after)

The simplest honest chart for a redesign: two bars, one label each, and the delta in words.

```html
<figure class="card" style="max-width:20rem">
  <figcaption class="t-label">Add-to-bag rate, before and after</figcaption>
  <svg viewBox="0 0 240 110" width="100%" height="110" role="img" aria-labelledby="cmp-t">
    <title id="cmp-t">Add-to-bag rate went from 2.1% before the redesign to 5.8% after</title>
    <text x="0" y="14" font-size="11" fill="var(--muted)">before</text>
    <rect x="0" y="20" width="50" height="22" rx="8" fill="var(--line-2)"></rect>
    <text x="58" y="36" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">2.1%</text>
    <text x="0" y="64" font-size="11" fill="var(--fg)">after</text>
    <rect x="0" y="70" width="138" height="22" rx="8" fill="var(--mc-berry)"></rect>
    <text x="146" y="86" font-size="11" fill="var(--fg)" font-family="var(--font-mono)">5.8%</text>
  </svg>
  <p class="t-sm" style="margin-top:8px">2.8× as many sessions added the cardigan to a bag, over eight weeks.</p>
</figure>
```

Two bars and a sentence beat a dashboard's worth of sparklines. If the delta is not at least 1.5×, say what the change actually was rather than implying it was big.

---

## 12 · A small multiple grid (four sparklines)

For comparing four clients or four weeks side by side. Same scale on every cell — otherwise the comparison lies.

```html
<figure class="card">
  <figcaption class="t-label">Monthly collections, four clients · same scale, $0 to $6,000</figcaption>
  <div class="grid grid-2" style="gap:16px">
    <div>
      <p class="t-sm" style="font-weight:600">Studio Oak</p>
      <svg viewBox="0 0 140 40" width="100%" height="40" role="img" aria-labelledby="sm1">
        <title id="sm1">Studio Oak rose steadily from $3,200 to $4,800</title>
        <line x1="0" y1="36" x2="140" y2="36" stroke="var(--line)"></line>
        <polyline points="4,28 30,26 56,22 82,18 108,14 132,8" fill="none" stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round"></polyline>
      </svg>
    </div>
    <div>
      <p class="t-sm" style="font-weight:600">Northline Coffee</p>
      <svg viewBox="0 0 140 40" width="100%" height="40" role="img" aria-labelledby="sm2">
        <title id="sm2">Northline Coffee stayed flat near $1,250</title>
        <line x1="0" y1="36" x2="140" y2="36" stroke="var(--line)"></line>
        <polyline points="4,28 30,29 56,27 82,30 108,28 132,29" fill="none" stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round"></polyline>
      </svg>
    </div>
    <div>
      <p class="t-sm" style="font-weight:600">Hollis &amp; Grey</p>
      <svg viewBox="0 0 140 40" width="100%" height="40" role="img" aria-labelledby="sm3">
        <title id="sm3">Hollis and Grey dipped from $2,600 to $2,140</title>
        <line x1="0" y1="36" x2="140" y2="36" stroke="var(--line)"></line>
        <polyline points="4,14 30,18 56,22 82,20 108,24 132,26" fill="none" stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round"></polyline>
      </svg>
    </div>
    <div>
      <p class="t-sm" style="font-weight:600">Juniper Press</p>
      <svg viewBox="0 0 140 40" width="100%" height="40" role="img" aria-labelledby="sm4">
        <title id="sm4">Juniper Press was small and steady near $900</title>
        <line x1="0" y1="36" x2="140" y2="36" stroke="var(--line)"></line>
        <polyline points="4,32 30,31 56,32 82,30 108,31 132,30" fill="none" stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round"></polyline>
      </svg>
    </div>
  </div>
  <p class="t-xs muted" style="margin-top:12px">Each cell uses the same y-scale. A $900 line looks small next to a $4,800 one — that is the point.</p>
</figure>
```

Small multiples are the honest alternative to a double-axis chart. You never need two y-scales if you can draw four small charts instead.

---

## 13 · The chart checklist

- [ ] Every fill and stroke is a token or `currentColor`; no hex inside the SVG.
- [ ] Two hues at most; the rest is ink and the line tone.
- [ ] `role="img"` plus a `<title>` that states the conclusion, not "chart".
- [ ] A number or a label is readable for every mark that matters.
- [ ] The scale is stated in the caption ("scaled to $48,200", "same y-scale").
- [ ] A `details` table carries every value for copy-paste and screen readers.
- [ ] No rotated axis labels; use a horizontal bar list instead.
- [ ] `text-anchor` set on every centred or right-aligned text.
- [ ] The chart survives greyscale (colour never the only distinction).
- [ ] Any animation is inside a `prefers-reduced-motion:no-preference` query.
- [ ] The card wraps the figure; the figure's caption is the `t-label`, not an `h2`.
- [ ] The chart is smaller than the sentence that explains it.

## 14 · A pattern for a chart inside a facts panel

The most common real need: three numbers and one small chart to show direction. This is the whole block.

```html
<section class="container" aria-labelledby="chart-panel-h">
  <div class="panel">
    <div class="row-between">
      <h2 id="chart-panel-h" class="t-h3">This month</h2>
      <span class="badge badge--ok">On track</span>
    </div>
    <div class="facts">
      <div class="fact"><b>$18,420</b><span>collected</span></div>
      <div class="fact"><b>6.2 days</b><span>average time to pay</span></div>
      <div class="fact"><b>2</b><span>invoices need a nudge</span></div>
    </div>
    <svg viewBox="0 0 320 40" width="100%" height="40" role="img" aria-labelledby="panel-spark" style="margin-top:12px">
      <title id="panel-spark">Collected rose across the last six weeks from $14,200 to $18,420</title>
      <polyline points="0,30 64,26 128,28 192,18 256,14 320,8" fill="none"
        stroke="var(--mc-berry)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></polyline>
      <circle cx="320" cy="8" r="4" fill="var(--mc-berry)" stroke="var(--surface)" stroke-width="2"></circle>
    </svg>
  </div>
</section>
```

The chart is the last thing in the panel and the smallest. The numbers come first, because a person reading a dashboard wants the value before the shape.
