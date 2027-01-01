# Typography atlas · the serif face of the editorial style

Three typefaces carry the whole style: Playfair Display for headlines, decks of display type and pull quotes; Source Serif 4 for body, decks, captions and footnotes; Inter for labels, buttons, meta and every tracked uppercase line. This atlas covers the scale, the fallback stacks, the optical corrections and the rules that keep a serif page readable.

The tokens live in `tokens.css`. This file explains the numbers and says how to break them legitimately.

---

## 1. The three faces and their jobs

| face | token | weight range used | jobs | never |
|---|---|---|---|---|
| Playfair Display | `--font-display` | 700, 900, 700 italic | display headline, h1 to h3, pull quote, figure numerals, stat values | body paragraphs, labels, buttons |
| Source Serif 4 | `--font-body` | 400, 400 italic, 600 | body copy, decks, standfirsts, captions, epigraphs, table cells | headlines, buttons, uppercase labels |
| Inter | `--font-label` | 400, 500, 600 | rubrics, bylines, labels, buttons, h4 and below, table headers | headlines, body paragraphs, pull quotes |

The reason for two serif faces is optical: Playfair is a display face with high contrast and a small x-height relative to its caps; Source Serif is a text face built to be read at 18px. Using one for the other is the most common mistake in the style.

```css
:root{
  --font-display:"Playfair Display",Georgia,"Times New Roman",serif;
  --font-body:"Source Serif 4",Charter,Georgia,"Times New Roman",serif;
  --font-label:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
}
```

---

## 2. Loading: three faces, one request

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap">
```

| tag | why |
|---|---|
| `preconnect` ×2 | the CSS and the font files come from two hosts |
| `display=swap` | the fallback shows immediately; the serif arrives within a second |
| italic axes only where used | Playfair italic is used once (pull quote), Source Serif italic in decks and block quotes |
| no weight 400 for Playfair | display faces at 400 look thin at headline size; the style starts at 700 |
| no 300, no 800, no 950 | extra weights cost a request and are never used |

### 2.1 The fallback stack and the swap

| face | fallback chain | swap result |
|---|---|---|
| Playfair | Georgia (same high-ish contrast) → Times → serif | Georgia is 8% narrower; a headline set at `max-width:24ch` will fit either |
| Source Serif | Charter (Linux) → Georgia → Times → serif | Charter's x-height is closest |
| Inter | system-ui → Segoe UI → Roboto → sans | labels are short, so swap is invisible |

```css
/* metric-matched fallback for the body, optional */
@font-face{
  font-family:"Source Serif 4 Fallback";
  src:local("Charter"),local("Georgia");
  size-adjust:101%;
  ascent-override:90%;
  descent-override:22%;
  line-gap-override:0%;
}
```

---

## 3. The type scale and why these numbers

| token | value | clamp | used for | line-height |
|---|---|---|---|---|
| `--fs-display` | `clamp(2.6rem,6vw,4.6rem)` | 41.6 to 73.6px | display headline on front pages | .98 |
| `--fs-h1` | `clamp(2.4rem,5.2vw,3.6rem)` | 38.4 to 57.6px | article headline | 1.05 |
| `--fs-h2` | 2rem | 32px | section heading, crosshead in a landing page | 1.15 |
| `--fs-h3` | 1.125rem | 18px | card titles, review titles | 1.32 |
| `--fs-lede` | 1.25rem | 20px | deck, lede | 1.45 to 1.5 |
| `--fs-body` | 1.125rem | 18px | body copy, inputs | 1.6 |
| `--fs-sm` | 1rem | 16px | secondary text, card body | 1.5 |
| `--fs-xs` | .8125rem | 13px | captions, meta, hints | 1.45 |
| `--fs-label` | 12px | 12px | labels, buttons, table headers | 1.4 |

Scale ratios used: display to h1 is 1.2, h1 to h2 is 1.8 at the top end (a deliberate jump: section headings are not a size in the headline scale, they start a new block), body to sm is 1.125, sm to xs is 1.23.

```css
/* the whole scale in one place, for a stylesheet that does not load tokens.css */
:root{
  --fs-display:clamp(2.6rem,6vw,4.6rem);
  --fs-h1:clamp(2.4rem,5.2vw,3.6rem);
  --fs-h2:2rem;
  --fs-h3:1.125rem;
  --fs-lede:1.25rem;
  --fs-body:1.125rem;
  --fs-sm:1rem;
  --fs-xs:.8125rem;
  --fs-label:12px;
  --lh-body:1.6;
  --lh-head:1.05;
  --tracking-display:-.015em;
  --label-tracking:.14em;
}
```

### 3.1 Display sizes, per context

| context | size at 1280 | size at 768 | size at 390 | class |
|---|---|---|---|---|
| front page cover story | `clamp(2.4rem,5vw,4rem)` | 2.8rem | 2.2rem | inline clamp |
| feature headline | `--fs-h1` (3.6rem) | 2.9rem | 2.4rem | `.t-h1` |
| review headline | 2.4rem | 2rem | 1.8rem | `.t-h2` with clamp |
| obituary | `--fs-h1` | 2.6rem | 2.2rem | `.t-h1` |
| pull quote | 1.75rem | 1.5rem | 1.375rem | `.pullquote` |
| numeral in a stat | `clamp(2rem,4vw,3rem)` | 2.4rem | 2rem | `.stat__value` |

The rule: **a headline never exceeds the width of its own sentence**. A 5-word headline at 4rem in a 24ch measure is right; the same size at 40 characters is a wall.

---

## 4. Measure, line-height and tracking by size

| size | measure | line-height | tracking | hyphenation |
|---|---|---|---|---|
| display (57px+) | 14 to 22ch | .96 to 1.0 | -.02em | never |
| h1 (38 to 57px) | 16 to 24ch | 1.02 to 1.06 | -.015em | never |
| h2 (32px) | 20 to 28ch | 1.15 | -.015em | never |
| h3 (18px) | 24 to 32ch | 1.32 | -.01em | no |
| deck (20px) | 44 to 52ch | 1.45 | 0 | no |
| body (18px) | 58 to 68ch | 1.6 | 0 | only in `.two-col` or under 640 |
| sm (16px) | 60 to 70ch | 1.5 | 0 | no |
| xs (13px) | 60 to 66ch | 1.45 | .005em | no |
| label (12px) | any single line | 1.4 | .14em, uppercase | never |

```css
h1,h2,h3{font-family:var(--font-display);font-weight:var(--weight-heading);line-height:var(--lh-head);
  letter-spacing:var(--tracking-display);text-wrap:balance}
.t-display{font-weight:900;font-size:var(--fs-display);line-height:.98}
.deck{font-family:var(--font-body);font-style:italic;font-size:var(--fs-lede);line-height:1.45;
  color:var(--fg-2);max-width:52ch}
.pullquote{font-family:var(--font-display);font-style:italic;font-weight:700;font-size:1.75rem;
  line-height:1.25;letter-spacing:-.01em;max-width:34ch}
```

### 4.1 Why tracking goes negative above 32px and positive below 13px

- Large display type is drawn with the spacing of a book title; at 4rem those gaps look like holes, so the style pulls `-.015em` to `-.02em`.
- Small tracked labels at 12px in Inter uppercase need `+.14em` to separate the capitals, which are otherwise a grey slab.
- Body copy at 18px sits at 0: neither tightened nor spaced.

---

## 5. Numerals

| where | style | CSS | why |
|---|---|---|---|
| body copy | proportional, oldstyle if the face offers it | default | reads as text |
| tables, money columns | tabular, lining | `.num` in `components.css` | columns line up |
| folios, dates in tables | tabular | `.num` / `.t-mono` | digits align |
| stat values, fact numbers | Playfair, tabular | `.fact b` | display figures with aligned widths |
| prices | tabular in tables, proportional in prose | — | £36 in a sentence, £36.00 in a column |
| year ranges in captions | en dash | `1970–80` | typographic range |

```css
.num{text-align:right;font-variant-numeric:tabular-nums}
.t-mono{font-family:var(--font-mono);font-variant-numeric:tabular-nums;letter-spacing:.01em}
.fact b,.stat__value{font-variant-numeric:tabular-nums}
```

The one place to resist tabular figures: a paragraph that mentions one number every sentence. Tabular figures in running text look like a spreadsheet has leaked into the prose.

---

## 6. Drop caps, reinstated

`components.css` provides the 3.9em, .78 line-height, Playfair 900 cap. The typography of it:

```css
.dropcap::first-letter,
.ed-body p:first-of-type::first-letter{
  float:left;
  font:900 3.9em/.78 var(--ed-display);
  margin:.06em .08em 0 0;
  color:var(--fg);
}
```

| detail | value | reasoning |
|---|---|---|
| size | 3.9em | three body lines at 1.6 line-height is 2.88em of text; .78 line-height on 3.9em gives 3.04em of ink, close enough to align |
| line-height | .78 | tighter than .8 stops the cap's box pushing line one down |
| margin right | .08em | the cap's side bearing plus breathing room |
| margin top | .06em | brings the cap's cap-line up to the ascender line of line one |
| colour | ink | the accent is not spent here |
| weight | 900 | matches the display headline |

### 6.1 The raised cap

```css
.raised-cap::first-letter{float:none;font:700 1em/1 var(--ed-display);text-transform:uppercase;
  letter-spacing:.02em;margin-right:.04em}
```

Used on columns, data essays and any article whose first paragraph at 390 would be under four lines.

### 6.2 A rewritten opening for the cap

A drop cap works when the first letter is a wide, upright capital. R, M, W, H, D, B, O, C, G and the round vowels look right. The awkward ones are "I", "J", "T", "L" (narrow) and "Q". Editorial practice: rewrite the sentence so it opens with a better letter, or skip the cap.

| bad opening | rewrite |
|---|---|
| It was Tuesday when the notice arrived. | The notice arrived on a Tuesday. |
| I have never seen the works running. | Nobody under forty has seen the works running. |
| Queen Street was named for a mill. | The mill on Queen Street gave the street its name. |
| "We knew," she said. | She knew on the Tuesday; she said so in March. |

---

## 7. Italics, small caps, and emphasis

| use | face | example |
|---|---|---|
| titles of books, films, exhibitions | Source Serif italic | *Vers une architecture* |
| foreign phrases on first use | Source Serif italic | *in camera* |
| a single emphasised word | Source Serif italic | "not the roof, the *walls*" |
| quoted matter in a block quote | Source Serif italic, 2px left rule | `blockquote` in `.ed-body` |
| deck | italic | `.deck` |
| epigraph | italic | `blockquote p` in `.epigraph` |
| pull quote | Playfair italic 700 | `.pullquote` |
| crosshead | roman Playfair | `<h2>` in `.ed-body` |
| "continued", credits | small caps in Source Serif | `font-variant-caps:small-caps` |
| labels, rubrics | uppercase Inter, tracked | `.rubric`, `.t-label` |

```css
.sc{font-variant-caps:small-caps;letter-spacing:.04em}
.continued{font-variant-caps:small-caps;letter-spacing:.04em;color:var(--muted);
  border-top:1px solid var(--line);padding-top:var(--sp-2);margin-top:var(--sp-5)}
```

Rules: never italicise a whole paragraph except in a block quote; never bold body copy for emphasis (bold is for a speaker's name or a table foot); never combine bold and italic on one word.

---

## 8. Punctuation and the fine details

| mark | rule | CSS / character |
|---|---|---|
| apostrophe | curly in prose | ’ (U+2019) |
| quotation marks | curly double for speech, curly single within | “ ” ‘ ’ |
| quotes in code | straight | " ' |
| em dash | an aside, no spaces in this style | — (U+2014) |
| en dash | ranges, roll-up links | – (U+2013) |
| ellipsis | single character with a space before | … (U+2026) |
| non-breaking space | between a number and its unit | `&nbsp;` or a CSS `white-space:nowrap` span |
| hyphen | compounds only | - |
| prime marks | never for feet or minutes | write "ft" and "min" |

```css
/* keep numbers and units together without inserting nbsp by hand */
.nowrap{white-space:nowrap}
```

In HTML, write the curly characters directly as UTF-8; the `<meta charset="utf-8">` is already in every page. Do not use the `&ldquo;` entity family unless the file is served as Latin-1, which it is not.

---

## 9. Columns, hyphenation and the ragged edge

| setting | where | why |
|---|---|---|
| `hyphens:auto` | `.two-col`, and body copy under 640px | narrow measures need breaks; wide measures do not |
| `hyphenate-limit-chars:6 3 3` | a refinement on the above | words under six characters are not broken |
| `text-wrap:pretty` | paragraphs | kills orphans in supporting engines |
| `text-wrap:balance` | headings | evens the lines on short display headings |
| `orphans:2;widows:2` | paragraphs | in print and in multicol |
| `break-after:avoid` | headings | a heading never sits at a column foot |
| `text-align:left` | everything | the style never justifies |

```css
.two-col{column-count:2;column-gap:40px;column-rule:1px solid var(--line);hyphens:auto;hyphenate-limit-chars:6 3 3}
.two-col p{orphans:2;widows:2}
.two-col h2,.two-col h3{column-span:all;break-after:avoid}
```

The ragged right edge is a design feature: it keeps word spacing even. When the rag is very uneven, rewrite the sentence rather than justify the paragraph.

---

## 10. Type in components

### 10.1 Rubric

```css
.rubric{font:600 12px/1.4 var(--font-label);text-transform:uppercase;letter-spacing:.14em;color:var(--accent)}
```

One rubric per page; it sits above the headline and is never part of it.

### 10.2 Byline

```css
.byline{font:600 12px/1.5 var(--font-label);text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
```

Names in uppercase are hard to scan in a list; the byline's job is identification, not display. Keep names "as they are written" where a byline carries honourifics or non-Latin characters adding `text-transform:none` on a span.

### 10.3 Table header and cell

```css
.table th{font-family:var(--font-label);font-size:var(--fs-label);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.table td{font-family:var(--font-body);font-size:.9375rem;line-height:1.45}
.table .num{font-family:var(--font-mono);font-size:.92em}
```

A table's labels are Inter, its words are Source Serif, its numbers are mono. Three faces in one component, and it reads as a ledger.

### 10.4 Button

```css
.btn{font-family:var(--font-ui);font-size:var(--fs-sm);font-weight:500;line-height:1;letter-spacing:0;text-transform:none}
```

Buttons are sentence case, 500 weight, no tracking. A tracked uppercase button is a label, not an action.

### 10.5 Dialog and toast

```css
.dialog__title{font-family:var(--font-display);font-size:var(--fs-h3);font-weight:700;line-height:1.3}
.dialog__body{font-family:var(--font-body);font-size:var(--fs-sm);line-height:1.55;color:var(--fg-2)}
.toast{font-family:var(--font-body);font-size:var(--fs-sm)}
.toast__title{font-weight:600}
```

---

## 11. Fallback rendering: what happens without the fonts

| without | effect | mitigation |
|---|---|---|
| Playfair | Georgia headline about 8% narrower | measures are `ch` based, so the line count stays close |
| Source Serif | Charter or Georgia, slightly wider | `size-adjust:101%` fallback face |
| Inter | system sans, slightly wider labels | labels are short, single lines |
| all three | Times body at 18px | readable, not pretty; the page still works |

Check the fallback by blocking `fonts.googleapis.com` in dev tools at 1280. The page must not overflow or clip a button.

---

## 12. Typography review checklist

| check | pass |
|---|---|
| display and headline text in Playfair; body in Source Serif; labels in Inter | yes |
| no body paragraph in Inter or Playfair | yes |
| measure 58 to 68ch in the well; 34 to 40ch between columns | yes |
| letter-spacing negative above 32px, positive below 13px, zero in body | yes |
| line-height 1.6 body, 1.0 to 1.06 headlines, 1.25 pull quote | yes |
| one drop cap per article, three lines, Playfair 900, on a paragraph starting with a letter | yes |
| headline measure 14 to 24ch, never a one-line wall | yes |
| numbers: tabular only where they align in columns | yes |
| curly quotes and apostrophes in prose | yes |
| em dash, en dash and ellipsis used correctly | yes |
| no justified text anywhere | yes |
| hyphenation only in `.two-col` and under 640px | yes |
| italics used once per 200 words at most | yes |
| fallback fonts do not overflow at 1280 or 390 | yes |
| tracked uppercase never exceeds one line | yes |
