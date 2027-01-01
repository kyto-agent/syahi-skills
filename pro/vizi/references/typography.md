# Typography · vizi

A sharp, hairline product system with one chili-red accent and real ui on the page. Type does most of the work in this style, so this file defines the faces, the exact scale, the rules for text at every size, and the mistakes that make a page look generated.

## 1. The faces and their jobs

| role | stack | used for | never for |
|---|---|---|---|
| body face | `"Satoshi", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | paragraphs, table cells, labels that are not uppercase, buttons | headlines or data |
| display face | `"Cabinet Grotesk", "Satoshi", system-ui, sans-serif` | h1 to h3, big statements and price numerals | body paragraphs or form labels |
| label face | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | section labels, badges, table headers, nav meta | body copy or long sentences |
| mono face | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | amounts, ids, timestamps, code, keyboard keys | prose or headings |
| serif face | `Georgia, "Times New Roman", serif` | one pull quote or italic line where the style allows it | buttons, labels, data or more than one line |

### Loading

Load only the weights this style uses, with `display=swap` and a preconnect. Self-host if the project already self-hosts fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800&f[]=cabinet-grotesk@500,600,700,800&f[]=geist-mono@400,500&display=swap" rel="stylesheet">
```

Fallback stacks are already in `tokens.css` (`--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-serif`). Keep a fallback with a similar width so the swap does not jump. Do not load a fourth family for one word.

## 2. The scale

Every role is a token in `tokens.css`. Use the token, not an arbitrary px value.

| role | token | size | line-height | tracking | weight | used for |
|---|---|---|---|---|---|---|
| display | `--fs-display` | `clamp(2.8rem, 7.2vw, 5rem)` | .98 | -.04em | 700 | hero headline or a single big statement; one per screen |
| h1 | `--fs-h1` | `clamp(2.2rem, 5vw, 3.4rem)` | 1.04 | -.03em | 700 | page title when it is not the hero display |
| h2 | `--fs-h2` | `clamp(1.6rem, 3.2vw, 2.25rem)` | 1.12 | -.02em | 700 | section headings; the main scan points |
| h3 | `--fs-h3` | `1.125rem` | 1.3 | -.01em | 700 | card titles, subsections and group labels |
| lede | `--fs-lede` | `1.1875rem` | 1.55 | 0 | 400 | the first paragraph under a headline; one or two sentences |
| body | `--fs-body` | `1rem` | 1.6 | 0 | 400 | all prose and interface copy |
| sm | `--fs-sm` | `.875rem` | 1.5 | 0 | 400 | secondary copy, table cells, helper text |
| xs | `--fs-xs` | `.8125rem` | 1.45 | 0 | 400 | captions, meta, footnotes and dense UI text |
| label | `--fs-label` | `.75rem` | 1.4 | .08em | 500 | section labels, table headers, field labels, badges |

Use `clamp()` only for the display, h1 and h2 roles on marketing pages. Product UI uses the fixed rem sizes from the same tokens so tables and panels stay predictable. Never introduce a one-off font-size between two steps: if two sizes sit within 2px at the same weight, collapse them.

### Resolved sizes at three widths

Clamp values are shown as their minimum, a mid estimate and their maximum. Verify in DevTools rather than trusting an estimate.

| role | 390px phone | 768px tablet | 1280px desktop |
|---|---|---|---|
| display | 45px | 55px | 80px |
| h1 | 35px | 38px | 54px |
| h2 | 26px | 26px | 36px |
| h3 | 1.125rem | 1.125rem | 1.125rem |
| lede | 1.1875rem | 1.1875rem | 1.1875rem |
| body | 1rem | 1rem | 1rem |

## 3. Specimens

Copy these exact element and class combinations; they already carry the right token per role.

### display

```html
<h1 class="vz-h1">invoices that chase late payers for you.</h1>
<p class="t-lede">Scheduled reminders and a live ledger.</p>
```

Rendered as `h1` with `.t-display`. The display role is the single loudest thing on a screen. Keep one per page.

### eyebrow

```html
<p class="vz-eyebrow">Invoicing, automated</p>
```

Rendered as `p` with `.t-label`. Use the class as shown; do not restyle it inline.

### section head

```html
<h2 class="t-h2">hairline bento, one red accent</h2>
```

Rendered as `h2` with `.t-h2`. Section headings introduce content; they never decorate a page with a label that says nothing.

### kpi

```html
<p class="vz-kpi">$18,420</p>
```

Rendered as `p` with `.t-mono`. Use the class as shown; do not restyle it inline.

## 4. Micro-typography

These rules are small and they are the difference between a designed page and a generated one. Apply all of them on every page.

- display is Cabinet Grotesk 700 at -0.04em with line-height .98; body is Satoshi 16px at 1.6.
- eyebrows are Geist Mono 12px uppercase .08em with a 6px red dot before them.
- mono figures are tabular; prices, counts and ids never wrap.
- pill labels are Geist Mono 12px medium, sentence case facts inside.
- curly quotes in prose, straight quotes in code only.
- text-wrap: balance on headlines; body measure 60 to 70ch.
- dates read 14 Mar 2027 or 2027-03-14 in tables and logs, never both in one page.
- no italics for emphasis; use weight 600 or a mono pill.
- Use a real minus sign (U+2212) for negative numbers in tables, not a hyphen.
- Times are 24-hour with a colon; dates are one format per page, never mixed.
- Use `font-variant-numeric: tabular-nums` on every number that can change or align in a column; never on prose.
- Keep links underlined or otherwise distinguishable from body text; never rely on colour alone.
- Abbreviations with periods are rare: write `for example`, not `e.g.`. Units take a non-breaking space (`10&nbsp;MB`, `2&nbsp;hr`).
- Bold is for a short label or key number, never a full sentence or a paragraph.

## 5. Measure and rhythm

| content | max width | line-height | notes |
|---|---|---|---|
| hero headline | 15ch | 1.04 | `text-wrap: balance`, no more than three lines on phones |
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

- open with a mono eyebrow with a red dot, a Cabinet Grotesk h1 capped at 15ch, a Satoshi lede and two buttons: ink fill primary and hairline secondary.
- put one vz-glow-card or vz-terminal or vz-bento in the first or second screen, with real product rows and real numbers.
- use vz-pill with a red dot for small status and feature facts.
- use vz-bento with 12-column spans: one wide cell, one accent cell, two half cells.
- close pages with vz-band, the always-dark section with a single red glow from the bottom.
- run the logo strip as vz-marquee, 34s linear, edges fading, paused on hover.
- show numbers as vz-kpi in Geist Mono tabular, and code or commands in vz-terminal.
- keep one primary button per screen and let links carry the red.

**Do not**

- use purple, indigo or blue gradients; the only hue is chili red.
- fill buttons with gradients or give cards 24px corners.
- use colour emoji, 3D blobs, stock photos or illustration characters.
- put glow cards in every section; one per page is the budget.
- set body text in Cabinet Grotesk or Geist Mono.
- use heavy drop shadows on ordinary cards; hairline borders do the work.
- let the shimmer, marquee or glow ignore prefers-reduced-motion.
- stop at a single landing page when the brief is a product site: build the supporting pages from the same tokens.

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
