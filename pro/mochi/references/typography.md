# Typography · mochi

Soft, warm and alive on a cream page, still a real product site. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `"DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `"Bricolage Grotesque", "DM Sans", system-ui, sans-serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `"DM Sans", system-ui, sans-serif` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `"Bricolage Grotesque", Georgia, serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.6rem, 7vw, 4.8rem)` | 1.02 | -.03em | 700 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2.1rem, 5vw, 3.2rem)` | 1.06 | -.03em | 700 | page title when it is not the hero display |
| h2 | `--fs-h2` | `clamp(1.75rem, 3.6vw, 2.4rem)` | 1.12 | -.025em | 700 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.25rem` | 1.25 | -.01em | 700 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.1875rem` | 1.55 | 0 | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `1.0625rem` | 1.6 | 0 | 400 | all prose and interface copy |
| sm | `--fs-sm` | `.9375rem` | 1.5 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.8125rem` | 1.45 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.75rem` | 1.4 | .08em | 600 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 42px | 54px | 77px |
| h1 | 34px | 38px | 51px |
| h2 | 28px | 28px | 38px |
| h3 | 1.25rem | 1.25rem | 1.25rem |
| lede | 1.1875rem | 1.1875rem | 1.1875rem |
| body | 1.0625rem | 1.0625rem | 1.0625rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### display

```html
<h1>chasing late invoices, <em>without the awkward bit.</em></h1>
<p class="t-lede">Reminders on the day you pick, from your own address.</p>
```

Rendered as `h1` with `.t-display`. The display role is the single loudest thing on a screen. Keep one per page.

### chip

```html
<span class="mc-chip mc-chip--yuzu"><b>3 clients</b> free</span>
```

Rendered as `span` with `.t-label`. Use the class as shown; do not restyle it inline.

### section head

```html
<h2 class="t-h2">every invoice, one happy line</h2>
```

Rendered as `h2` with `.t-h2`. Section headings introduce content; they never decorate a page with a label that says nothing.

### price

```html
<div class="plan__price">$12<small> / month</small></div>
```

Rendered as `div` with `.t-mono`. Prices use the display face with the small suffix in the body face and muted.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- display is Bricolage Grotesque 700 with -0.03em tracking; body is DM Sans 16 to 17px at 1.6.
- one highlighted keyword per headline: berry text with a yuzu bar under it, never a different font.
- prices, counts and invoice ids use JetBrains Mono 500 tabular.
- currency before the number, no space: $4,800.
- curly quotes and the ellipsis character in copy.
- text-wrap: balance on display lines; hero h1 capped at 15ch.
- labels are 12px DM Sans 600 uppercase .08em in muted plum; pills are sentence case in 13px.
- never justify; keep paragraphs under four lines on mobile.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 15ch | 1.06 | `text-wrap: balance`, no more than three lines on phones |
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

- open with a large rounded display headline on cream, one keyword in berry with a soft yuzu highlight bar behind its lower third.
- place two or three blurred tint auras behind the hero only, never behind body copy.
- use mc-card for features with one tinted card per three (yuzu, mint, blush) and mc-lift on hover.
- use mc-chip pills for small facts and metadata; tint them, keep them flat and straight.
- give the primary button berry fill, white label and a soft hover brighten; secondary is white with a hairline border that warms to yuzu tint.
- use mc-band for the closing call to action, with a yuzu button on the dark plum ground.
- keep one mc-aura field per page and one cooler mc-ticker strip if you need a logo or promise row.

**Do not**

- turn the product into a cartoon: no mascots, no clip art, no comic lettering, no emoji bullets.
- use ink outlines, hard offset shadows, tilted stickers, confetti or wiggle animations.
- use more than four tint hues on one screen or make pastel fills carry white text.
- use cold greys or a pure white page ground.
- use sharp 0 to 4px corners on buttons or cards.
- set body text in the display face or justify paragraphs.
- animate more than the hover lift and the hero aura; never animate on scroll.
- let any animation ignore prefers-reduced-motion.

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
