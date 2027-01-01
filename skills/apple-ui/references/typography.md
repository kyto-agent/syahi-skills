# Typography · apple-ui

A product page is a stage with one object on it. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Inter, Arial, sans-serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `New York, Georgia, serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.75rem, 7.5vw, 4.75rem)` | 1.05 | -.035em | 600 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2.25rem, 5.5vw, 3.5rem)` | 1.08 | -.03em | 600 | page title when it is not the hero display |
| h2 | `--fs-h2` | `clamp(1.75rem, 4vw, 2.5rem)` | 1.15 | -.02em | 600 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.25rem` | 1.3 | -.01em | 600 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.25rem` | 1.45 | -.01em | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `1.0625rem` | 1.47 | -.01em | 400 | all prose and interface copy |
| sm | `--fs-sm` | `.875rem` | 1.45 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.75rem` | 1.4 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.75rem` | 1.4 | 0 | 500 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 44px | 58px | 76px |
| h1 | 36px | 42px | 56px |
| h2 | 28px | 31px | 40px |
| h3 | 1.25rem | 1.25rem | 1.25rem |
| lede | 1.25rem | 1.25rem | 1.25rem |
| body | 1.0625rem | 1.0625rem | 1.0625rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### display

```html
<h1 class="t-display">invoices that collect themselves.</h1>
```

Rendered as `h1` with `.t-display`. The display role is the single loudest thing on a screen. Keep one per page.

### section head

```html
<h2 class="t-h2">Three reminders. Then it stops.</h2>
```

Rendered as `h2` with `.t-h2`. Section headings introduce content; they never decorate a page with a label that says nothing.

### lede

```html
<p class="t-lede">One reminder on the day you pick. It stops the moment the client pays.</p>
```

Rendered as `p` with `.t-lede`. Ledes stop at two sentences and never carry the accent colour on body text.

### footnote

```html
<p class="t-xs t-muted">1. Scheduled reminders are available on every plan.</p>
```

Rendered as `p` with `.t-xs`. Footnotes sit at the bottom of the block they qualify and use the smallest text size.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- 17px body at 1.47 line-height with -0.01em tracking.
- display sizes tighten to -0.035em; never space out lowercase body.
- curly quotes and the ellipsis character, including in loading copy.
- tabular figures for prices and spec numbers.
- text-wrap: balance on centred headlines to avoid orphans.
- superscript footnote markers with a matching numbered footnote list.
- short sentences, one idea per paragraph, no semicolon piles.
- never all-caps labels; sentence case everywhere.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 18ch centred | 1.08 | `text-wrap: balance`, no more than three lines on phones |
| lede | 46 to 52ch | 1.45 to 1.55 | one or two sentences, accent-free |
| body prose | 60 to 70ch | 1.47 | never wider than 75ch, never justified |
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

- centre the hero headline and keep it to two short lines.
- use the frosted sticky pill nav with 20px blur on marketing pages.
- float a white product card with the real invoice or calculator inside.
- use a pill primary and a link or outlined pill as secondary, never two fills.
- put the three strongest facts in a quiet spec strip under the product.
- reveal each section once with a 16px rise over 700ms.
- footnote every claim that needs a condition.

**Do not**

- mix two headlines in one section.
- add hard 2px borders or sharp-cornered boxes.
- introduce a second blue or a purple gradient.
- decorate with emoji, clip art or stock icons.
- animate every card on hover with a spring.
- put prices and long terms inside the opening three-second screen.
- use pure black text in light mode; ink is #1d1d1f.
- use glass blur on cards; glass belongs to the sticky nav only.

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
