# Typography · editorial

A printed magazine spread that happens to be a website. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `"Source Serif 4", Charter, Georgia, "Times New Roman", serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `"Playfair Display", Georgia, "Times New Roman", serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `"Source Serif 4", Charter, Georgia, serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.6rem, 6vw, 4.6rem)` | .98 | -.015em | 900 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2.4rem, 5.2vw, 3.6rem)` | 1.02 | -.015em | 900 | page title when it is not the hero display |
| h2 | `--fs-h2` | `2rem` | 1.1 | -.01em | 700 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.125rem` | 1.35 | 0 | 600 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.25rem` | 1.45 | 0 | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `1.125rem` | 1.6 | 0 | 400 | all prose and interface copy |
| sm | `--fs-sm` | `1rem` | 1.55 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.8125rem` | 1.45 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.75rem` | 1.4 | .14em | 600 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 42px | 46px | 74px |
| h1 | 38px | 40px | 58px |
| h2 | 2rem | 2rem | 2rem |
| h3 | 1.125rem | 1.125rem | 1.125rem |
| lede | 1.25rem | 1.25rem | 1.25rem |
| body | 1.125rem | 1.125rem | 1.125rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### nameplate

```html
<div class="masthead"><div class="name">The Ledger</div><div class="issue"><span>Issue 04</span><span>March 2027</span></div></div>
```

Rendered as `div` with `.t-display`. The masthead is page furniture: nameplate plus issue line over a double rule.

### headline

```html
<h1 class="t-h1">How one freelancer stopped chasing late invoices</h1>
<p class="t-lede"><em>Three reminders, sent from your own address, and then the schedule stops.</em></p>
```

Rendered as `h1` with `.t-h1`. Headlines can run long in editorial, but never exceed three lines on a phone.

### rubric

```html
<p class="rubric">Cover story</p>
```

Rendered as `p` with `.t-label`. One rubric above a section is taxonomy; never stack two labels.

### body

```html
<p class="dropcap">The first reminder goes out on the day you choose. If the client pays before then, the schedule stops on its own.</p>
```

Rendered as `p` with `.t-body`. Body paragraphs are flush left with hyphenation and never justified.

### pull quote

```html
<p class="pullquote">Three reminders is the cap, so nobody gets chased forever.</p>
```

Rendered as `p` with `.t-display`. One pull quote per long article, breaking the column rule.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- drop cap is Playfair 900, three lines tall, only on a paragraph that starts with a letter.
- deck is Source Serif italic 20px, 45 characters to a line or wider only on phones.
- hyphens: auto on columns with lang set on html.
- oldstyle off: tabular lining numerals in tables and folios.
- curly quotes, apostrophes and ellipsis characters in all copy.
- rubrics are 12px Inter 600 uppercase with .14em tracking; never more than one line.
- pull quotes carry no giant quotation glyphs.
- folio numbers appear at the outer edge of every spread block and hide under 640px.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 22ch | 1.02 | `text-wrap: balance`, no more than three lines on phones |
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

- open the page with a masthead and a double rule (3px over 1px).
- set an 8/4 spread: a main well and a rail separated by a 1px rule.
- use two-column serif body at 900px and up with a three-line drop cap.
- set bylines, folios and rubrics in Inter uppercase with tracking.
- give every article a deck and a byline with date and read time.
- use one crimson pull quote and one crimson rubric per spread.
- close the footer with a small nameplate and a double rule.

**Do not**

- invent a dark theme for a print style.
- use rounded cards above 2px, shadows or gradients.
- set headlines or body paragraphs in Inter.
- justify paragraphs or centre a body column.
- add emoji, icon fonts, stock clip art or paper textures.
- put two labels above one heading.
- use pure black #000000; ink is #111111.
- use more than one crimson element competing in a viewport.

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
