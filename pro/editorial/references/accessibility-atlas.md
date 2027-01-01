# Accessibility atlas · editorial

A serif magazine page has four accessibility costs: small tracked labels, hairlines that must carry structure, columns that reflow, and decorative typography (drop caps, folios, pull quotes) that repeats itself. This atlas names each cost and the exact fix, then gives the checklists to run before a page ships.

The floor (from `accessibility.md`): contrast measured, keyboard complete, zoom to 200%, reduced motion respected, focus always visible, target 44px.

---

## 1. Landmarks and page structure

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="nav">…</header>
  <main id="main" tabindex="-1">
    <article class="container section-sm">…</article>
  </main>
  <footer class="footer">…</footer>
</body>
```

| landmark | element | rule |
|---|---|---|
| banner | `<header class="nav">` | one per page, outside `<main>` |
| navigation | `<nav aria-label="Departments">` | every `<nav>` carries an `aria-label` when there is more than one |
| main | `<main id="main">` | exactly one; the skip link targets it |
| complementary | `<aside class="rail">` | the rail is an `<aside>` with an `aria-label` |
| contentinfo | `<footer class="footer">` | one per page |
| search | `<form role="search">` | names the search landmark |

`tabindex="-1"` on `<main>` lets the skip link move focus there without adding a tab stop.

---

## 2. Headings

| level | where | never |
|---|---|---|
| `<h1>` | exactly one per page, the article headline or masthead name | two h1s, or none |
| `<h2>` | crossheads inside an article; section headings on a landing page | an h2 used as a label above an h1 |
| `<h3>` | subheads under an h2, card titles inside a section | skipped levels (h1 to h3) |
| `<h4>` | rare; a card title inside an h3 section | styling with a heading element |

Headings never skip a level, and a heading's text is the heading's text: the rubric above it is a separate `<p class="rubric">`, not part of the `<h1>`. The rubric gives the department; the heading gives the argument.

```html
<main id="main">
  <p class="rubric">Feature</p>
  <h1 class="t-display">the co-op that saved the steelworks</h1>
  <div class="ed-body">
    <h2>What the audit found</h2>
    <h3>The figure nobody wanted to print</h3>
  </div>
</main>
```

Check: the heading outline of a finished article reads h1, h2, h2, h2, h2 — nothing deeper unless the piece has real sub-sections.

---

## 3. Focus

```css
:focus-visible{outline:var(--focus-w) solid var(--accent);outline-offset:var(--focus-offset)}
```

| component | focus treatment | note |
|---|---|---|
| links in body copy | 2px crimson outline, 2px offset | never `outline:none` |
| `.btn` | same outline | the button's own border is not a focus indicator |
| `.input` | `border-color:var(--accent)` plus the outline | both |
| `.tab` | outline on the tab, plus the accent underline | roving tabindex |
| `details summary` | outline on the summary | the summary is focusable |
| `.index-row a` | outline on the link title | the whole row is not a link |
| skip link | appears at top-left on focus | `top:8px` |
| dialog | focus moves to the first control, returns to the opener on close | see pattern 2 |
| archive search results | focus stays in the search field | count is announced |

Programmatic focus targets (a `<main>`, a summary element, a dialog) use `tabindex="-1"` and never a positive `tabindex`.

---

## 4. Keyboard map for the whole site

| key | where | does |
|---|---|---|
| Tab | everywhere | next focusable element, in DOM order |
| Shift+Tab | everywhere | previous focusable element |
| Enter | links, buttons, summary | activate |
| Space | buttons, checkboxes, radiogroup, summary | activate / toggle |
| Escape | dialog, details menu, mobile panel, popover | close and return focus |
| ArrowLeft / ArrowRight | tabs | move between tabs |
| ArrowUp / ArrowDown | tabs (vertical), radiogroup, select | move selection |
| Home / End | tabs, radiogroup, menus, lists | jump to first / last |
| `/` | article pages | focus the page search (optional, documented) |

No keyboard trap anywhere. No `accesskey`. No focus on `div` with an `onclick` — the validator flags that pattern (`div-onclick`).

---

## 5. Contrast, measured on this palette

| pair | ratio | passes | use |
|---|---|---|---|
| ink `#111111` on paper `#f7f4ee` | 16.4:1 | AAA body | headlines, body |
| ink on panel `#efe9dd` | 14.9:1 | AAA body | body inside a panel |
| ink-2 `#3d3a34` on paper | 9.8:1 | AAA body | decks, secondary text |
| ink-2 on panel | 8.9:1 | AAA body | decks on panels |
| mute `#66615a` on paper | 5.6:1 | AA body | captions, meta, bylines |
| mute on panel | 4.9:1 | AA large only | captions at 14px+, not 12px |
| accent `#b3261e` on paper | 5.95:1 | AA body | rubrics, links |
| accent on panel | 5.41:1 | AA body | rubrics on panels |
| paper on ink | 15.2:1 | AAA | primary button label |
| paper on accent | 5.95:1 | AA body | accent button label |
| ok `#2f6b4f` on paper | 6.3:1 | AA body | status text, dot |
| warn `#7d5f1a` on paper | 5.0:1 | AA body | status text at 14px+ |
| danger `#8c1f17` on paper | 8.7:1 | AAA body | errors, danger button text on paper |

Three consequences for how the style is written:

1. **A 12px muted caption on a panel is out of bounds** (4.9:1 at 12px is small text). Use `--fg-2`, or set it at `--fs-sm`.
2. **Crimson on ink is below 3:1** (3.7:1 in the inverted state), so an inverted banner never carries a crimson link.
3. **`--warn` at 12px** approaches the 4.5 limit; the status word is set at `--fs-xs` (13px) or larger, and never as the only signal.

Run `node scripts/contrast.mjs` after any token change; it enumerates the pairs and fails the run if a ratio drops below its floor.

---

## 6. Links

| rule | detail |
|---|---|
| purpose from the text | "Read the full report", not "Click here" |
| no bare URLs in body copy | link the phrase; print the URL only in a citation block |
| new windows | not used; no "opens in a new tab" text needed |
| underline | body links always underlined (1px, offset .18em) |
| colour alone | never: links are underlined and crimson |
| the whole row | never make an index row a link; the title is the link |
| file links | say the format and size: "The register (PDF, 1.2 MB)" |
| pagination | `aria-label="Page 4 of 6"` on the current page span |
| next / previous | `aria-label="Next page: The vote"` |

```html
<a href="register.pdf">The contract register (PDF, 1.2 MB)</a>
<a class="pager__next" href="feature-steelworks-5.html" aria-label="Next page: The vote">→</a>
```

---

## 7. Images, figures and charts

- `alt` is mandatory. Decorative images (a rule, a pattern) get `alt=""` and never appear as `<img>` in this style at all.
- The alt describes what matters to the piece, not the file: "Men walking out of a lit factory gate at night, coats over their arms".
- A chart's alt or `<title>` states the trend, not the data table: "Output falls by two thirds between 1970 and 1980."
- A long chart needs a text alternative: a short paragraph beneath the figure, or `<details>` with the numbers.
- Captions carry the credit; alt does not repeat the credit.
- `width` and `height` on every `<img>` to stop layout shift.
- `role="img"` plus `aria-label` on inline SVG charts, or `<title>` with `aria-labelledby`.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-labelledby="fig-out-title" style="width:100%;height:auto">
      <title id="fig-out-title">Output at the Consett works fell by two thirds between 1970 and 1980</title>
      <rect x="60" y="40" width="44" height="130" fill="currentColor"></rect>
      <rect x="140" y="58" width="44" height="112" fill="currentColor"></rect>
      <rect x="220" y="79" width="44" height="91" fill="currentColor"></rect>
      <rect x="300" y="104" width="44" height="66" fill="currentColor"></rect>
      <rect x="380" y="131" width="44" height="39" fill="currentColor"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 4</span> Thousands of tonnes by year. Output fell by two thirds between 1970 and 1980. Source: plant ledgers.</figcaption>
</figure>
```

---

## 8. Forms, revisited

The full guide is `forms-atlas.md`; the accessibility core:

1. Every control has a label wired by `for`/`id`. A `.sr-only` label counts; a placeholder does not.
2. `required` is a real attribute, and the visible mark is `aria-hidden` so it is read once.
3. Errors: `aria-invalid="true"` on the control, message text pointed at by `aria-describedby`, summary `role="alert"` focused on failure.
4. `fieldset` and `legend` for any group of checkboxes or radios.
5. Submit buttons say what happens. `type="button"` on every control that does not submit.
6. Never disable a field as feedback for an error.
7. Autofill tokens: `email`, `given-name`, `family-name`, `postal-code`, `address-line1`, `address-level2`, `cc-number`.
8. A word count is announced through `role="status"`, not by a colour change alone.

---

## 9. Tables and numbers

- `<caption>` first child of `<table>`.
- `<th scope="col">` for columns, `<th scope="row">` for row labels.
- `aria-sort` on the sorted header; the sort control is a `<button>` inside the `th`.
- Wide tables scroll inside a focusable `<div class="table-wrap" tabindex="0" role="region" aria-label="…">`.
- Stacked tables use `data-label` on every `td`; the CSS generates the visible label with `::before`.
- Right-aligned numeric cells via class, not inline style, so the screen reader still reads "24" and not "two four".

---

## 10. Motion and animation

| rule | check |
|---|---|
| every `@keyframes` inside a `prefers-reduced-motion: no-preference` block or guarded globally | grep the file |
| no parallax, no scroll-jacking | review |
| no animated reveals on body text | review |
| nothing moves more than 2px; scale ceiling 1.02 | review |
| no looping animation longer than three iterations | review |
| the reading-progress bar still updates under reduce | test with the OS setting |
| the dialog and toast appear under reduce | test |
| the focus ring is never animated | review |

`motion-atlas.md` holds the sanctioned patterns and their reduced-motion branch for each.

---

## 11. Zoom, reflow and text spacing

| test | how | pass |
|---|---|---|
| 200% zoom at 1280 | browser zoom | no horizontal scroll, no clipped furniture |
| 400% zoom at 1280 (320 CSS px) | browser zoom | single column, all content reachable |
| text spacing override | `line-height:1.5;letter-spacing:.12em;word-spacing:.16em` injected | nothing overlaps |
| 150% text size only | font settings | no truncated headlines or clipped buttons |
| landscape phone | rotate at 667×375 | sticky bar and nav do not cover text |

```css
/* nothing in the style may rely on a fixed height for text containers */
.card__title,.t-h2,.t-h3,.deck{max-height:none}
.pullquote{max-width:34ch}
```

The one known fragile point is the folio line: at 400% zoom it wraps to three lines, which is fine, as long as `.folio` uses `flex-wrap:wrap`.

---

## 12. Screen-reader handling of the style's furniture

| furniture | read aloud as | fix |
|---|---|---|
| drop cap (`::first-letter`) | part of the word, once | keep `::first-letter`; no span |
| manual drop cap span | "T", then "he first" | remove the span |
| rubric | "Feature", then the headline | intended; do not merge into the heading |
| folio "p. 14 of 96" | context-free number | `aria-label` on the link, or `aria-hidden` on the duplicate |
| reading bar percentage | "42 percent" mid-page | `aria-hidden="true"` on the percentage; the bar itself is visual progress |
| index row meta | "Features p. 14" after the link | keep outside the link text |
| pull quote | a quotation, repeated from the body | `<blockquote>`; repetition is expected |
| "· · ·" break | three dots | `aria-hidden="true"` |
| figure number "Fig. 2" | "Fig. two" | include in the caption sentence or `aria-hidden` |
| footnotes | "1" as a link | link text "1" plus `aria-label="Note 1"` |

```html
<span aria-hidden="true">p. 14 of 96</span>
<a href="#n1" id="n1-ref" aria-label="Note 1"><sup>1</sup></a>
<a class="readbar__pct" data-readpct aria-hidden="true">42%</a>
```

---

## 13. Testing protocol

Run this on every build, in this order, and write down what you did:

1. **Tab pass.** Start at the top of the page. Tab through everything and count the stops. Every stop must be visible and in reading order.
2. **Skip link.** Press Tab once; the skip link appears; Enter moves focus to `<main>`.
3. **Screen reader pass.** VoiceOver or NVDA: read the headline block, the first paragraph, one index row, one table header, the footer.
4. **Zoom pass.** 200% and 400% at 1280. No horizontal scroll.
5. **Reduced motion.** Toggle the OS setting, reload, check the dialog, toast and reading bar.
6. **Contrast.** `node scripts/contrast.mjs`, exit code 0.
7. **Validator.** `node scripts/validate.mjs <page>`, exit code 0.
8. **Keyboard only.** Complete the page's main action without a mouse: sign up, filter the archive, open the FAQ.

---

## 14. Component-by-component checklists

### Masthead
| check | pass |
|---|---|
| nameplate is a `<p>` or an `<a>` with the publication's name, not an image | yes |
| issue line uses `<time datetime>` for dates | yes |
| the double rule is CSS, not an image | yes |

### Department bar
| check | pass |
|---|---|
| one `<nav aria-label="Departments">` | yes |
| current page marked with `aria-current="page"` | yes |
| mobile panel is a `<details>` with a labelled `<summary>` | yes |
| summary has an accessible name ("Departments") | yes |

### Running head and article opening
| check | pass |
|---|---|
| one `<h1>` | yes |
| rubric outside the heading | yes |
| byline in a `<p>` or a `<footer>` of the article | yes |
| read time in text, not an icon | yes |

### Index list
| check | pass |
|---|---|
| `<ol role="list">` with `role="list"` to counter list-style removal in Safari | yes |
| the title is the link, meta is not | yes |
| page numbers right aligned with tabular figures | yes |

### Rail
| check | pass |
|---|---|
| `<aside aria-label="…">` | yes |
| sticky content does not cover focus when tabbing | yes |
| subscribe form has a label | yes |

### Folio
| check | pass |
|---|---|
| position text has `aria-label` or `aria-hidden` on the duplicate | yes |
| next-page link has a meaningful `aria-label` | yes |

### Footer
| check | pass |
|---|---|
| links are real `<a>` in a list | yes |
| footer headings are `<p class="t-label">`, not `<h3>` | yes |
| legal line is readable text, not an image | yes |

### Dialog
| check | pass |
|---|---|
| native `<dialog>` with `showModal()` | yes |
| `aria-labelledby` points at the title | yes |
| Escape closes, focus returns to the opener | yes |
| first focus goes to the least destructive control | yes |
| close button has `aria-label="Close"` | yes |

### Tabs
| check | pass |
|---|---|
| `role="tablist"`, `role="tab"`, `role="tabpanel"` | yes |
| `aria-selected`, `aria-controls`, `aria-labelledby` | yes |
| roving tabindex; arrows move; Home and End jump | yes |
| panel has `tabindex="0"` so its content is reachable | yes |

### Alert, toast, banner
| check | pass |
|---|---|
| alerts use `role="alert"`; confirmations `role="status"` | yes |
| toast auto-dismisses after 5 seconds or on user action, never sooner than 4 | yes |
| toast close button has an accessible name | yes |
| banner has no crimson small text on ink | yes |

---

## 15. What this style refuses to do, on accessibility grounds

| refusal | reason |
|---|---|
| text over a photograph | contrast cannot be guaranteed across crops |
| placeholder-only inputs | labels disappear as soon as typing starts |
| icon-only buttons without a label | the label is the accessible name |
| colour-coded status dots alone | colour is never the only signal |
| animated paragraph reveals | break find-in-page and reduced motion |
| a drop cap as a `<span>` | reads the first letter twice |
| justified text | produces rivers and uneven word spacing for dyslexic readers |
| three-column prose | measure falls to 26ch, below the readable floor |
| custom scrollbars hiding overflow | keyboard and touch users lose the content |
| a modal that is not a `<dialog>` | focus escapes, Escape does not close, no announcement |
