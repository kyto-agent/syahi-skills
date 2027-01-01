# Typography · lexo

Linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `Georgia, "Times New Roman", serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.6rem, 6.6vw, 4.4rem)` | 1.02 | -.03em | 600 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2rem, 4.8vw, 3rem)` | 1.06 | -.03em | 600 | page title when it is not the hero display |
| h2 | `--fs-h2` | `clamp(1.5rem, 3vw, 2rem)` | 1.15 | -.02em | 600 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.05rem` | 1.35 | -.01em | 600 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.1875rem` | 1.55 | 0 | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `.9375rem` | 1.6 | 0 | 400 | all prose and interface copy |
| sm | `--fs-sm` | `.875rem` | 1.5 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.8125rem` | 1.45 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.6875rem` | 1.4 | .06em | 500 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 42px | 51px | 70px |
| h1 | 32px | 37px | 48px |
| h2 | 24px | 24px | 32px |
| h3 | 1.05rem | 1.05rem | 1.05rem |
| lede | 1.1875rem | 1.1875rem | 1.1875rem |
| body | .9375rem | .9375rem | .9375rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### display

```html
<h1 class="le-h1">invoices that chase late payers for you.</h1>
<p class="le-lede">A workspace that schedules every reminder.</p>
```

Rendered as `h1` with `.t-display`. The display role is the single loudest thing on a screen. Keep one per page.

### badge

```html
<span class="le-badge"><i></i>v2.4 <b>late fee lines</b></span>
```

Rendered as `span` with `.t-label`. Use the class as shown; do not restyle it inline.

### section head

```html
<h2 class="t-h2">a live product window in the first screen</h2>
```

Rendered as `h2` with `.t-h2`. Section headings introduce content; they never decorate a page with a label that says nothing.

### pill

```html
<span class="le-pill"><i></i>due</span>
```

Rendered as `span` with `.t-mono`. Use the class as shown; do not restyle it inline.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6.
- the clipped display gradient runs white at the top to #a9aeb8 at the bottom, never a rainbow.
- ids, counts and shortcuts use JetBrains Mono 500 at 11 to 12px.
- currency before the number in tables, right aligned, tabular figures.
- labels are 11px uppercase .06em mono or Inter 500 in muted grey.
- curly quotes in prose; key names in straight text inside le-kbd.
- headline max 17ch centred; body measure 55 to 65ch.
- no italics; emphasise with weight 500 or a pill.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 17ch centred | 1.06 | `text-wrap: balance`, no more than three lines on phones |
| lede | 46 to 52ch | 1.45 to 1.55 | one or two sentences, accent-free |
| body prose | 60 to 70ch | 1.6 | never wider than 75ch, never justified |
| cards and panels | 36 to 50ch | 1.5 to 1.6 | short blocks, one idea each |
| table cells | no hard cap | 1.4 to 1.5 | truncate long ids with title tooltip, never wrap amounts |
| labels | single line | 1.4 | wrap with `nowrap` or shrink wording, never break mid-word |

Vertical rhythm: a heading sits 8 to 16px above its own text and 24 to 48px below the previous group. Do not use equal margins everywhere; spacing encodes grouping.

## 6. Long content and edge cases

- Long words and URLs: `overflow-wrap: anywhere` on prose containers that may hold emails or links; never let them force horizontal scroll at 320px.
- Empty headings: if a section has no heading, drop the heading slot; never leave a decorative empty label.
- Numbers in tables: right align, tabular figures, keep the currency symbol in the header or repeated per row consistently.
- Truncation: one line with `text-overflow: ellipsis` and a `title` attribute; never truncate an action label or an error message.
- Uppercase: only for labels; never set a paragraph in caps, and never add letter-spacing to lowercase body text.
- Mixed scripts and languages: set `lang` on the element when the language changes so hyphenation and screen readers behave.

## 7. Typography in states

| state | typography change |
|---|---|
| loading | same footprint as final text; skeletons replace lines, never shorten layout |
| empty | one sentence at `sm` or `body` size plus the action label |
| error | field error at `xs` under the field; form summary at `sm` with a bold title line |
| disabled | same size and weight, lowered contrast via the control's disabled opacity; never strike-through |
| success | same size, colour turns to `--ok` with a dot or check icon plus word |

## 8. Do and do not

**Do**

- open with a le-badge pill, a centred or left le-h1 clipped white to grey, a quiet lede and two actions: le-cta indigo and le-ghost.
- put a le-product window in the first screen with sidebar, rows and a detail pane that shows real invoice data.
- use le-glow-card for features, with the lit top hairline and hover border brighten.
- use le-grid with 1px gaps over a line backdrop for three-column feature sets.
- use le-pill with an indigo dot for status and le-kbd for shortcuts.
- use le-strip for a quiet logo row and le-band with the bottom indigo glow to close a page.
- keep density high: compact rows, 13 to 15px UI text, mono ids, tnum figures.

**Do not**

- use a light ground or white cards.
- use a second bright accent; no purple gradients, neon green or hot pink.
- round cards above 12px or make them 24px pill boxes.
- add big fuzzy black shadows or heavy 3D effects on cards.
- use colour emoji, illustrated characters or stock photography.
- use serif display faces or wide letter-spaced headlines.
- animate the hero on a loop; only the product window glow may breathe gently.
- let a hover state ignore prefers-reduced-motion or lose its keyboard equivalent.

## 9. Checklist

- [ ] Every heading and body block uses a scale token, not a raw size.
- [ ] Only the faces in section 1 are loaded; no fourth family slipped in.
- [ ] Curly quotes, ellipsis characters and non-breaking units are in place in visible copy.
- [ ] Tabular numerals are on every aligned amount, count or table column.
- [ ] Headlines have `text-wrap: balance`; short prose blocks use `text-wrap: pretty`.
- [ ] Body measure stays under 75ch and no paragraph is justified.
- [ ] At 320px and 200% zoom no heading clips and no long word causes horizontal scroll.
- [ ] Labels are single-line and use the label face and tracking exactly.
- [ ] No word inside a headline is arbitrarily italicised, coloured or capitalised.
- [ ] Loading and error states match the final text footprint.
