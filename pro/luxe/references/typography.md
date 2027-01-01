# Typography · luxe

An atelier page, not a storefront; things are scarce, so the page waits. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `"Cormorant Garamond", Georgia, "Times New Roman", serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `"Cormorant Garamond", Georgia, "Times New Roman", serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `"Inter", system-ui, sans-serif` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `"Cormorant Garamond", Georgia, serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.6rem, 6.5vw, 5rem)` | 1.02 | -.01em | 400 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2.2rem, 5vw, 3.6rem)` | 1.06 | -.01em | 400 | page title when it is not the hero display |
| h2 | `--fs-h2` | `clamp(1.8rem, 3.5vw, 2.6rem)` | 1.12 | 0 | 400 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.375rem` | 1.3 | 0 | 500 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.375rem` | 1.55 | 0 | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `1.1875rem` | 1.7 | 0 | 400 | all prose and interface copy |
| sm | `--fs-sm` | `1rem` | 1.6 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.9375rem` | 1.5 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.65625rem` | 1.4 | .28em | 500 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 42px | 50px | 80px |
| h1 | 35px | 38px | 58px |
| h2 | 29px | 29px | 42px |
| h3 | 1.375rem | 1.375rem | 1.375rem |
| lede | 1.375rem | 1.375rem | 1.375rem |
| body | 1.1875rem | 1.1875rem | 1.1875rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### display

```html
<h1 class="t-display">invoices that chase late payers, <em>quietly</em>.</h1>
<p class="t-lede">Three reminders. Then silence.</p>
```

Rendered as `h1` with `.t-display`. The display role is the single loudest thing on a screen. Keep one per page.

### label

```html
<p class="luxe-label">Maison Raseed</p>
```

Rendered as `p` with `.t-label`. Labels are the only uppercase text in this style.

### section head

```html
<h2 class="t-h2">attended to, not chased</h2>
```

Rendered as `h2` with `.t-h2`. Section headings introduce content; they never decorate a page with a label that says nothing.

### price

```html
<div class="plan__price">$12<small> per month</small></div>
```

Rendered as `div` with `.t-display`. Prices use the display face with the small suffix in the body face and muted.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- Cormorant italics are for one word in a display line or for the lede.
- oldstyle numerals in prose, lining tabular only in tables and prices.
- labels: 10.5px Inter 500 uppercase .28em tracking, never two lines.
- curly quotes, apostrophes and ellipsis characters in all copy.
- display lines max 16ch, text-wrap: balance, centred.
- body measure 28 to 32em, flush left inside the centred block.
- captions are 15px italic Cormorant in ink-2 or mute.
- never set display in all caps; letterspaced caps belong to labels.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 16ch centred | 1.06 | `text-wrap: balance`, no more than three lines on phones |
| lede | 46 to 52ch | 1.45 to 1.55 | one or two sentences, accent-free |
| body prose | 60 to 70ch | 1.7 | never wider than 75ch, never justified |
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

- centre the hero inside a 34rem column with a hairline ornament above the headline.
- use a deep green closing band with ivory serif type and one ivory button.
- set labels in Inter 10.5px uppercase with .28em tracking.
- use a 3-cell atelier grid divided by hairlines for key facts.
- use one italic word in the display headline at most.
- put prices in tabular lining figures and everything else in oldstyle.
- space sections 144px apart on desktop, 84px on phones.

**Do not**

- use pure white as a ground or a card fill.
- fill any surface with gold or put gold text at small sizes.
- use Inter or a system sans for headlines.
- centre body paragraphs; centre the block, keep text flush left.
- add rounded cards above 2px, shadows or gradients.
- invent a dark theme or a neon accent.
- use bold weights on Cormorant; stay at 400 and 500.
- use emoji, stock handshake photos or exclamation marks.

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
