# Editorial layout theory · playbook A

A printed magazine spread that happens to be a website. This playbook is the structural half of the style: grids, baselines, running heads, folios, columns, rules and furniture. Colour, type and copy come second until the page holds its shape.

Read with `layout.md` (the short version), `tokens.css` and `components.css` open. Every class named here already exists; the CSS blocks are for the rare extras a page needs, and they use semantic tokens only.

**Tier:** free · **Needs:** `references/tokens.css`, `references/components.css` · **Sibling playbooks:** B (section design), C (translation, audits, critique)

---

## 1. The eight laws

| # | law | passes when | fails when |
|---|---|---|---|
| 1 | one container | a single `.container` wraps the page | a nested `.container` shrinks the measure to 40ch |
| 2 | the grid is 12 columns | every column boundary lands on a 12-column line | a 5-column block exists for no reason |
| 3 | rules separate, never shadows | a 1px `--line` does the separating | a soft grey glow or blur sits behind a card |
| 4 | type runs flush left, ragged right | paragraphs end uneven on the right | a paragraph is justified and rivers appear |
| 5 | furniture is fixed | masthead, deck, byline, folio sit in the same slots on every page | the byline moves above the headline on one page only |
| 6 | the well carries the argument | the main column holds the text | the rail holds the only copy of the article |
| 7 | accents are budgeted | under five percent of the viewport is crimson | a crimson heading sits over a crimson link over a crimson rule |
| 8 | the page reads in order | headline, deck, byline, first paragraph | the deck arrives after the first paragraph |

A page that breaks two of these stops looking like a printed spread and starts looking like a blog with a serif face.

---

## 2. The 12-column grid, and how to place a spread

`.grid` is the 12-column grid with a 24px gap. `.spread` is the ratio variant: an 8-column well and a 4-column rail, divided by a 1px strong rule.

```
+---------------------------------------------------------------+
| masthead · nameplate, issue line, double rule (3px + 1px)     |
+----------------------------+  | +-----------------------------+
|                            |  | |                             |
|  WELL  8 cols              |1 | |  RAIL  4 cols               |
|  headline, deck, byline,   |p | |  facts, related links,      |
|  body, figures, pullquote  |x | |  folio, subscribe block     |
|                            |  | |                             |
|  padding-right 32px        |  | |  padding-left 24px          |
|                            |  | |                             |
+----------------------------+  | +-----------------------------+
| folio: issue number · date · page number · section            |
+---------------------------------------------------------------+
```

Ratios that are allowed, and what each one is for:

| layout | CSS | use | measure in the well |
|---|---|---|---|
| 8/4 spread | `.spread` | default article, feature, data essay | 58 to 68ch |
| 7/5 spread | `grid-template-columns:7fr 5fr` | feature with a long sidebar list | 52 to 60ch |
| 9/3 spread | `grid-template-columns:9fr 3fr` | transcript, interview with short notes | 66 to 74ch |
| 12 single | `.span-12` | letters, obituaries, short reviews | 60 to 66ch with `.measure` |
| 6/6 pair | `.grid--2` | two-up reviews, recipe cards | 40 to 46ch each |

```html
<div class="container">
  <div class="spread">
    <div class="well">…</div>
    <aside class="rail">…</aside>
  </div>
</div>
```

```css
/* a 7/5 spread: a feature with a list in the rail. tokens only. */
.spread--wide{grid-template-columns:7fr 5fr}
.spread--wide .well{padding-right:var(--sp-6)}
.spread--wide .rail{padding-left:var(--sp-5)}
@media(max-width:900px){
  .spread--wide{grid-template-columns:1fr}
  .spread--wide .well{padding-right:0}
  .spread--wide .rail{border-left:0;border-top:1px solid var(--line);padding-left:0;padding-top:var(--sp-5)}
}
```

Rules of placement:

- A block that spans the full width (a figure, a pullquote, a data table) sits in the well and asks the grid for `grid-column:1 / -1`; it never escapes the container to the viewport edge.
- The rail never starts above the byline. The reader meets the article before the apparatus.
- If the rail is empty, do not keep an empty border. Collapse the spread to a single column with `.measure`.
- Never place the subscribe block in the middle of the body on desktop. It belongs in the rail or after the last paragraph.

---

## 3. Baseline and vertical rhythm

Print sets text on a baseline grid; the web approximates it with `line-height` and spacing tokens. The editorial approximation is a 4px rhythm (`--sp-1` … `--sp-10`) with body line-height 1.6 on an 18px body (`--fs-body: 1.125rem`).

| element | font-size token | line-height | space above | space below |
|---|---|---|---|---|
| display headline | `--fs-display` | .98 | 12px | 14px |
| h1 | `--fs-h1` | 1.05 | 12px | 12px |
| h2 | `--fs-h2` | 1.15 | 32px | 12px |
| h3 | `--fs-h3` | 1.32 | 24px | 8px |
| deck | `--fs-lede` | 1.45 | 14px | 14px |
| body p | `--fs-body` | 1.6 | 0 | 16px |
| caption | `--fs-xs` | 1.45 | 8px | 16px |
| pullquote | 1.75rem | 1.25 | 28px | 28px |
| table | .9375rem | 1.45 | 24px | 24px |

```css
/* A baseline-aware article: fewer, larger gaps. Never a gap per element. */
.ed-body{max-width:65ch}
.ed-body > * + *{margin-top:var(--sp-4)}
.ed-body > h2{margin-top:var(--sp-6)}
.ed-body > h3{margin-top:var(--sp-5)}
.ed-body > figure,.ed-body > blockquote{margin-block:var(--sp-6)}
.ed-body > p + p{margin-top:var(--sp-4)}
```

Notes that hold at every width:

- Do not add `margin-top` to a paragraph that follows a heading; the heading's own bottom margin covers it.
- The first paragraph after a headline carries the drop cap and no top margin (`.ed-body p:first-of-type::first-letter` already does the drop cap).
- Line-height never drops below 1.5 in body copy, even on phones.
- Optical alignment beats mathematical alignment: a display headline set flush to the container's edge looks inset because of the letter's side bearing. Pull it left by 0.02em with `text-indent:-.02em` when the headline starts with a curve (C, O, G, S, or a round quote).

---

## 4. Running heads

A running head is the line above the article furniture that names the section and the issue. On the web it replaces the browser tab strip: a reader who lands mid-scroll should still know which department they are in.

Anatomy: section name in the rubric's voice (Inter, 12px, uppercase, tracked, crimson), optional issue identifier in `--muted`, right-aligned date. One rule beneath, 1px strong, before the headline.

```html
<header class="container" style="padding-top:var(--sp-5)">
  <div class="running-head">
    <span class="rubric">Features</span>
    <span class="running-head__issue">Issue 07 · Spring</span>
    <time class="running-head__date" datetime="2027-03-04">4 March 2027</time>
  </div>
  <h1 class="t-h1" style="margin-top:var(--sp-4)">the long way round to getting paid</h1>
</header>
```

```css
.running-head{display:flex;align-items:baseline;gap:var(--sp-4);flex-wrap:wrap;
  border-bottom:1px solid var(--line-2);padding-bottom:var(--sp-3)}
.running-head__issue{margin-left:auto;font:600 11px/1.4 var(--font-label);
  letter-spacing:var(--label-tracking);text-transform:uppercase;color:var(--muted)}
.running-head__date{font:600 11px/1.4 var(--font-label);letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--muted)}
@media(max-width:640px){.running-head__issue{margin-left:0}}
```

Running head variants used across the skill's publications:

| variant | left slot | right slot | where it is used |
|---|---|---|---|
| department | rubric | date | features, reviews, essays |
| issue | issue number | section name | magazine issues and quarterlies |
| dateline | city, date | edition | city newspapers |
| file | series name | part number | series of three or more |
| page | page anchor (`p. 14`) | folio total | print-to-web spreads |

Keep it one line at 1280 and two lines at 390. Never let the running head wrap into three lines: shorten the section name instead of shrinking the type.

---

## 5. Folios

A folio is the page-number furniture: the bottom line of a spread that tells the reader where they are in the issue. On the web it survives as an anchor line — current page, total pages, issue. Use it on long reads and multi-page features; skip it on landing pages.

```html
<nav class="folio container" aria-label="Issue position">
  <span>Even · Issue 07</span>
  <span aria-hidden="true">p. 14 of 96</span>
  <span class="folio__nav"><a href="issue-07-contents.html">Contents</a> · <a href="issue-08.html">Next issue</a></span>
</nav>
```

```css
.folio{display:flex;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;
  border-top:1px solid var(--line);padding-top:var(--sp-3);margin-top:var(--sp-7);
  font:600 11px/1.4 var(--font-label);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.folio a{color:var(--fg-2);text-decoration:none;border-bottom:1px solid var(--line)}
.folio a:hover{color:var(--fg);border-bottom-color:var(--accent)}
```

Folio accessibility: "p. 14 of 96" is real information, not decoration. Mark the purely decorative repeat with `aria-hidden="true"` and keep one textual statement of position. If the folio is a link target ("next page"), give it `aria-label="Page 15: The co-op that saved the steelworks"` so the link text is meaningful out of context.

A magazine spread in print has a left folio and a right folio. On the web the equivalent is a pair of anchors above and below the article:

- top: running head, which includes the issue and the date
- bottom: folio, which includes the page position and the next-page link

Do not duplicate the date in both. The running head owns the date; the folio owns position.

---

## 6. Columns and column rules

`.two-col` is the sanctioned two-column body: `column-count:2`, 40px gap, 1px rule, hyphens on. It lives inside the well and reflows to one column at 900px. Three columns are allowed only for short items — captions, a list of short reviews, a contents page — never for running prose.

| column count | class | measure per column | allowed content |
|---|---|---|---|
| 1 | `.measure` | 60 to 68ch | all prose |
| 2 | `.two-col` | 34 to 40ch | prose, spanned by headings and figures |
| 3 | `.cols-3` (custom) | 24 to 30ch | short reviews, index, contents, captions |
| 0 | inline | — | folio, masthead, section heads |

```css
.cols-3{column-count:3;column-gap:var(--sp-5);column-rule:1px solid var(--line);hyphens:auto}
.cols-3 > *{break-inside:avoid;margin-bottom:var(--sp-4)}
.cols-3 h3{margin-top:var(--sp-2)}
@media(max-width:900px){.cols-3{column-count:2}}
@media(max-width:640px){.cols-3{column-count:1;column-gap:0;column-rule:0}}
```

Column-rule rules:

- The rule is `--line`, not `--line-2`. A strong rule between columns competes with the well/rail divider.
- `column-rule` only draws when the gap is at least 24px; below that it touches the text.
- Elements inside a multicol container must not be `position:absolute` or `position:fixed`; the browser fragments them badly.
- A `.pullquote` inside `.two-col` should carry `column-span:all` so it breaks both columns, matching print.
- Widows and orphans: `orphans:2;widows:2` on the paragraphs; a heading at the foot of a column needs `break-after:avoid`.

---

## 7. Figures break the column, never the grid

A full-width figure inside `.two-col` spans all columns, then resumes the columns below it. In the well it runs edge to edge of the well, not the container.

```html
<figure class="figure" style="column-span:all">
  <div class="figure__frame">
    <svg viewBox="0 0 640 220" role="img" aria-labelledby="fig-steel-title" style="width:100%;height:auto">
      <title id="fig-steel-title">Steel output at the Consett works, 1970 to 1980</title>
      <rect x="40" y="30" width="38" height="150" fill="currentColor" opacity=".85"></rect>
      <rect x="100" y="52" width="38" height="128" fill="currentColor" opacity=".85"></rect>
      <rect x="160" y="76" width="38" height="104" fill="currentColor" opacity=".85"></rect>
      <rect x="220" y="112" width="38" height="68" fill="currentColor" opacity=".85"></rect>
      <rect x="280" y="150" width="38" height="30" fill="currentColor" opacity=".85"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 2</span> Output fell by two thirds in five years. Source: plant ledgers, 1970 to 1980.</figcaption>
</figure>
```

```css
.figure{margin-block:var(--sp-6)}
.figure__frame{border-top:1px solid var(--line-2);border-bottom:1px solid var(--line);padding:var(--sp-4) 0;color:var(--fg)}
.figure figcaption{margin-top:var(--sp-2);font-size:var(--fs-xs);line-height:1.45;color:var(--muted);max-width:62ch}
.figure__num{font-family:var(--font-label);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-right:6px}
```

Figure rules:

1. The caption goes below the figure, left aligned, capped at 62ch, with the number in crimson.
2. No rounded corners, no frames, no drop shadow — the top and bottom rules are the frame.
3. Charts use `currentColor` so they inherit ink; the accent is applied once, to the highlight series only.
4. Alt text or `<title>` is mandatory. If the chart carries a takeaway, put it in the caption text rather than the title.
5. A figure has one source line. If there are two sources, the figure is two figures.

---

## 8. Rules: five weights, five jobs

| weight | CSS | job | example |
|---|---|---|---|
| hairline | `1px solid var(--line)` | separates list rows inside a component | index rows, table rows, accordion |
| mid | `1px solid var(--line-2)` | separates blocks inside an article | above a figure, under a running head |
| strong | `2px solid var(--line-2)` | opens a section or a spread | section dividers |
| masthead double | `3px` plus a 1px `:after` | brand furniture only | `.masthead` |
| accent tick | `2px solid var(--accent)` | marks the current state | active tab, current step |

```css
.rule-set{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding-block:var(--sp-4)}
.rule-set > * + *{margin-top:var(--sp-3)}
.rule-set--top-only{border-bottom:0}
.rule-tick{border-top:2px solid var(--accent);padding-top:var(--sp-2)}
```

Never stack two rules with no content between them (the classic double-rule-with-4px-gap that looks like a rendering bug). When two rules meet — a running-head rule above a headline and a section rule above the running head — keep 24px between them.

---

## 9. Furniture hierarchy

Furniture is everything that is not the body: masthead, section head, running head, deck, byline, credits, folio, standfirst and pullquote. Each has exactly one slot and one voice.

| furniture | type | weight | voice | slot |
|---|---|---|---|---|
| masthead name | Playfair 900, clamp(2rem,5vw,3rem) | 900 | the publication's name only | top of issue pages |
| masthead issue | Inter 600 11px, tracked .14em | 600 | issue, date, price, url | under the nameplate |
| section head | Inter 12px uppercase `--accent` (`.rubric`) | 600 | department | above the headline |
| headline | Playfair 700, `--fs-h1` to `--fs-display` | 700 | the argument | first text block |
| deck | Source Serif italic 1.25rem | 400 | the second sentence | under the headline |
| byline | Inter 600 12px uppercase | 600 | who and when | under the deck |
| credits | Inter 12px `--muted` | 400 | who else helped | foot of article |
| folio | Inter 600 11px uppercase | 600 | position | foot of spread |
| pullquote | Playfair italic 700 1.75rem | 700 | the line you remember | once per long article |

Two rules that keep this hierarchy readable:

- One label above a heading. A rubric plus a category badge plus a date line above one headline is three labels; pick the rubric and move the date into the byline.
- The byline is not a link farm. Author name, publication, date. Tags go below the article.

---

## 10. White space is drawn by the grid, not by padding guesses

```html
<section class="section" style="border-top:1px solid var(--line-2)">
  <div class="container">
    <div class="section-head">
      <p class="rubric">The well</p>
      <h2 class="t-h2" style="margin-top:var(--sp-3)">sixty columns of type, set to breathe</h2>
      <p class="t-lede" style="margin-top:var(--sp-3);max-width:52ch">Section rhythm is the same on every page: 96px above, 96px below, a strong rule at the top.</p>
    </div>
  </div>
</section>
```

| gap | token | where it is correct | where it is wrong |
|---|---|---|---|
| 4px | `--sp-1` | icon to label | between paragraphs |
| 8px | `--sp-2` | caption to figure | between sections |
| 16px | `--sp-4` | paragraph to paragraph | inside a button |
| 24px | `--sp-5` | block to block inside an article | between a label and its heading |
| 32px | `--sp-6` | figure to paragraph | on phones at the top of a section |
| 48px | `--sp-7` | sub-section | between a heading and its deck |
| 56px / 96px | `--space-section-sm` / `--space-section` | section padding phone / desktop | anywhere inside a card |

Close spacing means relation. A label sits 8 to 12px above its heading; a heading sits 12 to 14px above its deck; the deck sits 14px above the byline; the byline sits 24px above the first paragraph. Every gap larger than that reads as a new section.

---

## 11. Optical alignment details that separate a print page from a web page

- **Hanging punctuation.** A headline that opens with a quote mark has an optical hole at the left edge. Set `text-indent:-.42em` on the block and `padding-left:.42em` to restore the flush edge. Use it only when the headline starts with a quote.
- **Drop caps and numerals.** The cap only works when the paragraph begins with a letter. If the article starts with a number or a quote, skip the drop cap and let the first line stand full — this is what print does.
- **Tabular figures in tables and folios.** `.num` and `.t-mono` already switch on `font-variant-numeric:tabular-nums`; use them for every column of money, dates or counts.
- **Small caps are not tracked uppercase.** Where a rubric is Inter uppercase with .14em tracking, the serif equivalent is a `font-variant-caps:small-caps` span in Source Serif — use it in credits and in the "continued" line, never for headings.
- **Ragged right is ragged on purpose.** Never fix the right edge by hyphenating the whole page; `hyphens:auto` belongs on `.two-col` and on narrow phone measures only.
- **One line of text is not a paragraph.** `text-wrap:pretty` on paragraphs and `balance` on headings already prevents orphan words in most engines; where it does not, rewrite the sentence rather than inserting a manual break.

---

## 12. Index and listing grids

Index pages are grids of rows, not cards. Each row is 48 to 56px tall with a serif title on the left and Inter meta flush right on a fixed column, separated by a hairline.

```html
<ol class="index-list" role="list">
  <li class="index-row">
    <a class="index-row__title" href="feature-steelworks.html">The co-op that saved the steelworks</a>
    <span class="index-row__meta">Features</span>
    <span class="index-row__meta index-row__meta--num">p. 14</span>
  </li>
  <li class="index-row">
    <a class="index-row__title" href="feature-nightbus.html">Six hours on the night bus</a>
    <span class="index-row__meta">Reportage</span>
    <span class="index-row__meta index-row__meta--num">p. 22</span>
  </li>
  <li class="index-row">
    <a class="index-row__title" href="review-harbour-canteen.html">Harbour Canteen, reviewed</a>
    <span class="index-row__meta">Reviews</span>
    <span class="index-row__meta index-row__meta--num">p. 38</span>
  </li>
</ol>
```

```css
.index-list{list-style:none;padding:0;margin:0;border-top:1px solid var(--line-2)}
.index-row{display:grid;grid-template-columns:1fr auto auto;align-items:baseline;gap:var(--sp-4);
  padding:12px 0;border-bottom:1px solid var(--line)}
.index-row__title{font-family:var(--font-display);font-size:var(--fs-body);font-weight:var(--weight-heading);
  color:var(--fg);text-decoration:none;line-height:1.35}
.index-row:hover .index-row__title{text-decoration:underline;text-underline-offset:.18em}
.index-row__meta{font:600 11px/1.4 var(--font-label);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.index-row__meta--num{font-variant-numeric:tabular-nums;min-width:4ch;text-align:right}
@media(max-width:640px){
  .index-row{grid-template-columns:1fr auto;gap:6px var(--sp-3)}
  .index-row__meta:not(.index-row__meta--num){grid-column:1 / -1;order:3}
}
```

The index grid has one rule that matters: the number column keeps a fixed width (`min-width:4ch`) so "p. 4" and "p. 114" line up. Without it, the right edge dances down the page.

---

## 13. Furnished page assembly order

A finished page is assembled in this order, top to bottom. Skips are allowed; reorders are not.

1. `.skip-link`
2. `.nav` (or the `.masthead` on an issue front page)
3. running head (department line)
4. headline, deck, byline
5. `.spread` with `.well` and `.rail`
6. figure or data block, spanning the well
7. one `.pullquote` (long pieces only)
8. `.facts` strip, closing the argument
9. subscribe or action band (`.panel` on `--bg-2`)
10. credits line
11. `.folio`
12. `.footer`

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Reportage</span>
    <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:22ch">Six hours on the night bus</h1>
  <p class="deck" style="margin-top:var(--sp-4)">The Route 19 runs from the hospital to the docks and back. The people who ride it are the city's third shift.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Marta Oyelaran · photographs by Idris Kamau</p>
  <div class="spread" style="margin-top:var(--sp-6)">
    <div class="well ed-body">…</div>
    <aside class="rail">…</aside>
  </div>
</article>
```

When the well contains an `.ed-body`, the first paragraph receives the drop cap automatically. If you use `.dropcap` explicitly on a paragraph that is not the first, only one of the two rules may apply per element — never add both classes to the same paragraph.

---

## 14. Layout review checklist

| check | how to test | pass |
|---|---|---|
| one container | search the file for `container` | one per landmark, none nested |
| grid honesty | resize to 1280 and count columns | every block lands on the 12-column grid |
| rail collapse | resize to 899px | rail stacks under the well, divider turns horizontal |
| column reflow | resize to 899px with `.two-col` | single column, no clipped rule |
| measure | count characters per line at 1280 | 58 to 68ch in the well |
| baseline gaps | inspect two adjacent paragraphs | 16px, not 14 or 18 |
| folio present | find the folio on a long read | position, issue, next link |
| no floating ornament | check for `position:absolute` | none outside components |
| print preview | Cmd+P at 1280 | nav and footer gone, rules remain, no clipped tables |
| zoom | 200% browser zoom at 1280 | no horizontal scroll, no overlapping furniture |

---

## 15. Worked example: a feature spread end to end

The point of the theory is a page that assembles in minutes. This is the skeleton of a 1,400-word feature, from masthead to footer, with each slot named.

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="masthead container">
  <p class="name">Even</p>
  <div class="issue">
    <span>Issue 07 · Spring</span>
    <span>Slow reporting on work, place and money</span>
    <span>£9 · four issues a year</span>
  </div>
</header>
<main id="main">
  <article class="container section-sm">
    <div class="running-head">
      <span class="rubric">Reportage</span>
      <span class="running-head__issue">Issue 07</span>
      <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
    </div>
    <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:20ch">Six hours on the night bus</h1>
    <p class="deck" style="margin-top:var(--sp-4)">The Route 19 runs from the hospital to the docks and back. The people who ride it are the city's third shift.</p>
    <p class="byline" style="margin-top:var(--sp-4)">Marta Oyelaran · photographs by Idris Kamau</p>
    <div class="spread" style="margin-top:var(--sp-7)">
      <div class="well ed-body">
        <p>The first bus leaves the hospital gate at 23:40 with four passengers and a driver who knows all of them by name.</p>
        <p style="margin-top:var(--sp-4)">By the time it reaches the docks the aisle is full of people who have finished work and people who are about to start it, sharing the same forty minutes of quiet.</p>
        <blockquote class="pullquote" style="column-span:all">Forty minutes of quiet, shared by the people leaving work and the people going to it.</blockquote>
        <p style="margin-top:var(--sp-4)">The route covers eleven miles and takes fifty-two minutes on a clear night. In the rain it takes an hour and a quarter, and nobody on board complains about that.</p>
        <div class="facts">
          <div class="fact"><b>11 miles</b><span>Hospital gate to the docks</span></div>
          <div class="fact"><b>52 min</b><span>Clear-night running time</span></div>
          <div class="fact"><b>1,340</b><span>Riders on an average weekday</span></div>
        </div>
      </div>
      <aside class="rail" aria-label="Sidebar">
        <p class="rubric">In this issue</p>
        <ul class="index-list" role="list" style="margin-top:var(--sp-3)">
          <li class="index-row"><a class="index-row__title" href="feature-steelworks.html">The co-op that saved the steelworks</a><span class="index-row__meta index-row__meta--num">p. 14</span></li>
          <li class="index-row"><a class="index-row__title" href="essay-waiting-rooms.html">Waiting rooms I have known</a><span class="index-row__meta index-row__meta--num">p. 30</span></li>
          <li class="index-row"><a class="index-row__title" href="review-harbour-canteen.html">Harbour Canteen, reviewed</a><span class="index-row__meta index-row__meta--num">p. 38</span></li>
        </ul>
        <div class="panel" style="margin-top:var(--sp-5)">
          <p class="t-label">Subscribe</p>
          <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Four issues a year, £36, posted flat so the spine does not crack.</p>
          <a class="btn btn--primary btn--sm btn--block" href="subscribe.html" style="margin-top:var(--sp-3)">Start a subscription</a>
        </div>
      </aside>
    </div>
    <nav class="folio" aria-label="Issue position">
      <span>Even · Issue 07</span>
      <span>p. 22 of 96</span>
      <span><a href="issue-07-contents.html">Contents</a></span>
    </nav>
  </article>
</main>
```

Every block in that skeleton is a token or an existing class except `.running-head` (defined in section 4), `.index-list/.index-row` (section 12) and `.folio` (section 5) — three small additions that a publication carries across all its pages.

---

## 16. Layout bugs seen in real builds, and the one-line fix

| symptom | cause | fix |
|---|---|---|
| page scrolls sideways on a 320px phone | a `min-width` on a table or an unbreakable URL | wrap tables in `.table-wrap`, add `overflow-wrap:anywhere` to long strings |
| the rail's border floats in mid-air on mobile | the 900px rule was written for `.well` only | collapse `.spread` to `1fr` and turn the border into a `border-top` |
| headline touches the deck | `.deck` has no top margin | set `margin-top:var(--sp-4)` on the deck |
| two headlines of different sizes in the same row | `--fs-h2` plus an inline override | use one `.t-h2` and let the grid do the emphasis |
| the first paragraph of every section gets a drop cap | the drop cap selector was `p:first-of-type` on the page, not on `.ed-body` | scope it: `.ed-body > p:first-of-type::first-letter` |
| columns split a figure in half | a figure inside `.two-col` without `column-span:all` | add the span or move the figure out of the columns |
| a card looks 2px wider than its neighbours | a border on two of three cards | give all three the same `.card` border, or use `.card--quiet` on all |
| the gri between the label and heading is 24px | gap token chosen by eye | use `--sp-2` (8px) for label-to-heading, `--sp-3` (12px) for heading-to-deck |
| mobile nav opens off-screen | menu panel aligned right with no `max-width` | `width:min(240px,calc(100vw - 32px))` |
| text runs under the sticky nav on anchor jump | missing `scroll-margin-top` | `[id]{scroll-margin-top:calc(var(--nav-h) + var(--sp-4))}` |

---

## 17. Measuring a layout without a design tool

You can verify the important numbers from the browser console or from the file itself.

```js
/* paste in the console at 1280: measure every long paragraph */
(() => {
  const p = document.querySelector('.ed-body p');
  if (!p) return 'no .ed-body on this page';
  const cs = getComputedStyle(p);
  const ch = parseFloat(cs.fontSize) * 0.5;           /* serif average glyph */
  const chars = Math.round(p.clientWidth / ch);
  return { width: p.clientWidth, approxChars: chars, lineHeight: cs.lineHeight, columnCount: cs.columnCount };
})();
```

| measurement | target at 1280 | target at 390 |
|---|---|---|
| body measure | 58 to 68ch | 34 to 42ch |
| headline measure | 18 to 24ch | 14 to 22ch |
| deck measure | 44 to 52ch | 32 to 40ch |
| rail width | 260 to 320px | full width, below the well |
| nav height | 72px | 64 to 72px |
| section padding | 96px | 56px |
| pullquote measure | 30 to 36ch | full phone width minus gutter |

If a number is outside its band, change the container, the grid ratio or the measure — not the font size. Shrinking type to fit is the one move this style never makes.

---

## 18. Grid recipes for eight page types

Each recipe is the smallest markup that holds the layout. Swap the copy; keep the grid.

### 18.1 Front page of an issue

```html
<div class="container">
  <div class="grid" style="gap:var(--sp-6)">
    <div class="span-8">
      <p class="rubric">Cover story</p>
      <h1 class="t-display" style="margin-top:var(--sp-3);font-size:clamp(2.4rem,5vw,4rem)">the co-op that saved the steelworks</h1>
      <p class="deck" style="margin-top:var(--sp-4)">Eleven years after the closure notice, 240 people own the plant that used to own the town.</p>
      <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · 18 min read</p>
    </div>
    <div class="span-4" style="border-left:1px solid var(--line-2);padding-left:var(--sp-5)">
      <p class="rubric">Also inside</p>
      <ul class="index-list" role="list" style="margin-top:var(--sp-3)">
        <li class="index-row"><a class="index-row__title" href="#">The men who count buses</a></li>
        <li class="index-row"><a class="index-row__title" href="#">A recipe for a winter tomato</a></li>
        <li class="index-row"><a class="index-row__title" href="#">Letters: on leaving London</a></li>
      </ul>
    </div>
  </div>
</div>
```

### 18.2 Contents page

```html
<div class="container">
  <h2 class="t-h2">Contents</h2>
  <div class="grid grid--3" style="margin-top:var(--sp-6)">
    <section>
      <p class="rubric">Features</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="#">The co-op that saved the steelworks</a><span class="index-row__meta index-row__meta--num">14</span></li>
        <li class="index-row"><a class="index-row__title" href="#">Six hours on the night bus</a><span class="index-row__meta index-row__meta--num">22</span></li>
      </ul>
    </section>
    <section>
      <p class="rubric">Reviews</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="#">Harbour Canteen</a><span class="index-row__meta index-row__meta--num">38</span></li>
        <li class="index-row"><a class="index-row__title" href="#">Three books about water</a><span class="index-row__meta index-row__meta--num">42</span></li>
      </ul>
    </section>
    <section>
      <p class="rubric">Opinion</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="#">Waiting rooms I have known</a><span class="index-row__meta index-row__meta--num">30</span></li>
        <li class="index-row"><a class="index-row__title" href="#">The case for a slower post</a><span class="index-row__meta index-row__meta--num">31</span></li>
      </ul>
    </section>
  </div>
</div>
```

### 18.3 Interview

```html
<div class="spread">
  <div class="well ed-body">
    <p class="rubric">Interview · Amara Nkemelu</p>
    <h1 class="t-h1" style="margin-top:var(--sp-3)">"We built the roof first and the walls last"</h1>
    <p style="margin-top:var(--sp-5)"><strong>Even:</strong> You started with the roof. Why?</p>
    <p style="margin-top:var(--sp-3)"><strong>AN:</strong> Because rain is the thing that stops work. Everything else can wait a week.</p>
    <p style="margin-top:var(--sp-3)"><strong>Even:</strong> And the walls?</p>
    <p style="margin-top:var(--sp-3)"><strong>AN:</strong> The walls came last because we did not know yet how many people would need them.</p>
  </div>
  <aside class="rail" aria-label="Contributor details">
    <p class="rubric">The interviewer</p>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Hana Suh works in Nairobi and Lagos. She has written on housing for the <em>East African Review</em>.</p>
    <dl class="dl" style="margin-top:var(--sp-4)">
      <dt>Photograph</dt><dd>Idris Kamau</dd>
      <dt>Held at</dt><dd>Nairobi, 12 January 2027</dd>
      <dt>Read time</dt><dd>11 minutes</dd>
    </dl>
  </aside>
</div>
```

### 18.4 Data essay

```html
<div class="spread">
  <div class="well">
    <h1 class="t-h1">the price of a waiting room</h1>
    <figure class="figure">
      <div class="figure__frame"><svg viewBox="0 0 600 200" role="img" aria-label="Median wait by clinic type" style="width:100%;height:auto">
        <line x1="60" y1="170" x2="560" y2="170" stroke="currentColor" stroke-width="1"></line>
        <rect x="90" y="60" width="60" height="110" fill="currentColor"></rect>
        <rect x="220" y="100" width="60" height="70" fill="currentColor"></rect>
        <rect x="350" y="130" width="60" height="40" fill="currentColor"></rect>
        <rect x="470" y="40" width="60" height="130" fill="var(--accent)"></rect>
      </svg></div>
      <figcaption><span class="figure__num">Fig. 1</span> Median minutes waited, by clinic type. The walk-in clinic (right) is the slowest, and the smallest.</figcaption>
    </figure>
  </div>
  <aside class="rail" aria-label="Method">
    <p class="rubric">Method</p>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Counts from 14 clinics, 4,820 arrivals, sampled over one week in February.</p>
  </aside>
</div>
```

### 18.5 Reviews index

```html
<div class="grid grid--3" style="gap:var(--sp-6)">
  <article class="stack">
    <p class="rubric">Restaurant</p>
    <h3 class="t-h3">Harbour Canteen, reviewed</h3>
    <p class="t-sm t-fg2">Six tables, one pot, no bookings. The fish is worth the walk down the hill.</p>
    <p class="byline">40 lines · 4 min</p>
  </article>
  <article class="stack">
    <p class="rubric">Books</p>
    <h3 class="t-h3">Three books about water</h3>
    <p class="t-sm t-fg2">Two rivers and a flooded valley, read in the same week.</p>
    <p class="byline">Ravi Sen · 6 min</p>
  </article>
  <article class="stack">
    <p class="rubric">Music</p>
    <h3 class="t-h3">A brass band at the end of the pier</h3>
    <p class="t-sm t-fg2">Forty minutes of wind, then the rain arrived and nobody moved.</p>
    <p class="byline">Marta Oyelaran · 3 min</p>
  </article>
</div>
```

### 18.6 Obituary

```html
<article class="container" style="max-width:64ch;margin-inline:auto">
  <p class="rubric">Obituary</p>
  <h1 class="t-h1" style="margin-top:var(--sp-3)">Lena Marsh, who ran a bakery for fifty-one years</h1>
  <p class="deck" style="margin-top:var(--sp-4)">She opened at four, closed when the bread ran out, and kept a list of who could not pay.</p>
  <hr style="margin:var(--sp-5) 0">
  <div class="ed-body">
    <p>Lena Marsh died on 2 February at the age of 84. The shop on Bridge Street stood empty for a single day.</p>
  </div>
</article>
```

### 18.7 Letters page

```html
<div class="two-col" style="margin-top:var(--sp-6)">
  <p class="rubric" style="column-span:all">Letters</p>
  <article style="margin-bottom:var(--sp-5)">
    <p class="t-h3" style="font-family:var(--font-display)">On the night bus</p>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Your correspondent caught the driver's patience exactly. I rode that route for six years.</p>
    <p class="byline" style="margin-top:var(--sp-2)">J. Fenn · Sheffield</p>
  </article>
  <article style="margin-bottom:var(--sp-5)">
    <p class="t-h3" style="font-family:var(--font-display)">On the price of a waiting room</p>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">The figures are right but the conclusion is careful. Say what you mean.</p>
    <p class="byline" style="margin-top:var(--sp-2)">D. Achebe · Deptford</p>
  </article>
</div>
```

### 18.8 Archive index

```html
<div class="grid grid--4" style="gap:var(--sp-5)">
  <div class="panel">
    <p class="rubric">Issue 06</p>
    <p class="t-h3" style="margin-top:var(--sp-2)">Winter</p>
    <p class="t-sm t-fg2">Nine pieces on cold work: ice rinks, night shifts, frozen docks.</p>
    <a class="btn btn--secondary btn--sm" href="issue-06.html" style="margin-top:var(--sp-4)">Read issue 06</a>
  </div>
  <div class="panel">
    <p class="rubric">Issue 05</p>
    <p class="t-h3" style="margin-top:var(--sp-2)">Autumn</p>
    <p class="t-sm t-fg2">Harvest, haulage, and a long argument about bus fares.</p>
    <a class="btn btn--secondary btn--sm" href="issue-05.html" style="margin-top:var(--sp-4)">Read issue 05</a>
  </div>
</div>
```

---

## 19. Layout under 900px and under 640px

| element | 1280 | 768 | 390 |
|---|---|---|---|
| `.spread` | 8fr 4fr | single column | single column |
| `.two-col` | two columns, rule | one column | one column |
| `.grid--3`, `.grid--4` | 3 / 4 tracks | 2 tracks | 1 track |
| `.facts` | 3 columns | 3 columns | 1 column |
| masthead name | clamp tops out at 3rem | 2.4rem | 2rem |
| running head | one line | one line | two lines |
| index row | title, section, page | title, section, page | two lines |
| folio | three items in a row | three items | wraps to two |
| pullquote | 1.75rem, 34ch | 1.5rem, 30ch | 1.375rem, full width |

```css
@media(max-width:640px){
  .pullquote{font-size:1.375rem;padding:var(--sp-4) 0;margin-block:var(--sp-5);max-width:none}
  .masthead{padding:var(--sp-4) 0 var(--sp-3)}
  .masthead .issue{flex-wrap:wrap;justify-content:center;gap:4px 12px}
  .folio{font-size:10px}
}
```

---

## 20. Print stylesheet: the page on paper

The style is meant to print. `components.css` already strips the nav, footer and actions; the rules below finish the job for an article.

```css
@media print{
  .running-head{border-bottom:1px solid #000}
  .pullquote,.figure{break-inside:avoid}
  .spread{display:block}
  .spread .rail{border:0;padding:0;margin-top:var(--sp-5);border-top:1px solid #000}
  .two-col{column-count:2;column-gap:24px}
  a[href^="http"]::after{content:" (" attr(href) ")";font-family:var(--font-label);font-size:10px;color:#3d3a34}
  .folio{border-top:1px solid #000}
  h1,h2,h3{break-after:avoid}
  p{orphans:3;widows:3}
}
```

Three notes on print:

- Links print their URL only when they leave the publication; internal links stay clean.
- Print has no `--bg-2`, so a `.panel` loses its tonal fill and reads as plain text — keep panels as secondary information only.
- A printed page cannot scroll a table; if a comparison table is wider than six columns, drop it from print with `@media print { .table--wide { display:none } }` and print a two-column summary instead.

---

## 21. The sixteen numbers to memorise

| number | value | what it controls |
|---|---|---|
| 12 | columns | every horizontal placement |
| 24px | gutter | grid gap and container padding |
| 75rem | container | maximum content width |
| 72px | nav | sticky offset, anchor scroll margin |
| 96px | section | desktop vertical rhythm |
| 56px | section sm | phone vertical rhythm |
| 65ch | measure | body line length |
| 34ch | pullquote | pullquote line length |
| 52ch | deck | deck line length |
| 18px | body size | `--fs-body`, 1.125rem |
| 1.6 | body line-height | paragraph rhythm |
| 1.05 | heading line-height | display headlines |
| 40 | column gap | `.two-col` gutter |
| 32px | well padding | space to the rail |
| 5% | accent budget | maximum crimson on screen |
| 2px | radius | the ceiling for every corner |
