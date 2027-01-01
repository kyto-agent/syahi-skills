# Responsive atlas · every component at 320, 390, 768 and 1280

One place that says what each component in the editorial style does at the four widths that matter. Use it while building, and again before shipping: resize the page, read down the column for your component, compare.

**Breakpoints used by the style:** `640px`, `720px`, `900px`, `1200px`. They are literal in media queries because custom properties do not work in `@media`. Nothing else is allowed: no 480, no 1024, no container queries in this tier.

| name | width | what it represents |
|---|---|---|
| 320 | 320px | smallest Android, 200% zoom on a 640px window, split-screen |
| 390 | 390px | the common phone in portrait |
| 768 | 768px | tablet portrait, and the awkward middle |
| 1280 | 1280px | laptop, the design width |

---

## 1. The page frame

| property | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `--gutter-x` | 14 to 16px | 16px | 24px | 24px |
| container max | 100% | 100% | 100% | 75rem (1200px) |
| `--space-section` | 44px | 56px | 56 to 96px | 96px |
| `--space-section-sm` | 42px | 56px | 56px | 56px |
| nav height | 64px | 72px | 72px | 72px |
| scroll margin on `[id]` | nav-h + 16 | nav-h + 16 | nav-h + 24 | nav-h + 24 |

```css
[id]{scroll-margin-top:calc(var(--nav-h) + var(--sp-4))}
@media(max-width:800px){.section{padding-block:var(--space-section-sm)}}
@media(max-width:420px){:root{--gutter-x:16px}}
```

The 768 row is the one that surprises people: the 640 query has already expired, so `--space-section` returns to 96px. The 800px query above keeps sections at 56px through the tablet range.

---

## 2. Masthead

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| name font | 1.9rem | 2rem | 2.4rem | 3rem (clamp max) |
| issue line | stacked, centred, gap 4px | stacked | two or three items in a row | three items, space-between |
| padding | 16px top, 12px bottom | 18 / 12 | 20 / 12 | 22 / 12 |
| rule | 3px + 1px hairline | same | same | same |

```css
.masthead{padding:var(--sp-4) 0 var(--sp-3)}
.masthead .issue{flex-wrap:wrap;justify-content:center;gap:4px 12px}
@media(min-width:641px){
  .masthead{padding:22px 0 12px}
  .masthead .issue{gap:12px}
}
```

At 320 the issue line may become three stacked lines. Shorten the strapline before shrinking the type.

---

## 3. Navigation

| element | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `.nav__links` | hidden | hidden | visible if 5 or fewer | visible |
| `.nav-mobile` details | visible | visible | visible | hidden |
| `.nav__cta .btn` (not icon) | hidden | hidden | visible | visible |
| brand font | 17px | 17px | 18px | 18px |
| panel width | `min(240px, 100vw - 32px)` | same | same | — |
| panel item height | 44px | 44px | — | — |

```css
@media(max-width:720px){
  .nav__links{display:none}
  .nav__cta .btn:not(.btn--icon){display:none}
  .nav-mobile{display:block}
  .nav-mobile__panel{width:min(240px,calc(100vw - 32px))}
}
@media(max-width:420px){.nav__brand{font-size:17px}}
```

The panel is right-aligned. At 320 with a long brand ("The Bellwether"), check that the summary button is not pushed off the right edge: the brand is allowed to truncate with `max-width:60%` and `.truncate`.

---

## 4. Running head and article opening

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| running head | 2 lines (rubric / date) | 2 lines | 1 line | 1 line |
| headline (`--fs-h1`) | 2.4rem cap | 2.4rem | 2.9rem | 3.6rem |
| display headline | 2rem | 2.2rem | 2.8rem | 3.6rem |
| deck | 1.0625rem | 1.125rem | 1.1875rem | 1.25rem |
| deck measure | full | full | 48ch | 52ch |
| byline | 11px, tracked .08em | 12px | 12px | 12px |
| headline measure | 16 to 22ch | 16 to 22ch | 18 to 24ch | 18 to 24ch |

```css
@media(max-width:640px){
  .deck{font-size:1.125rem;max-width:none}
  .byline{font-size:11px;letter-spacing:.1em}
  .running-head__issue{margin-left:0}
}
@media(max-width:360px){.t-display{font-size:1.9rem;line-height:1.02}}
```

---

## 5. The spread, the well and the rail

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `.spread` columns | 1 | 1 | 1 | `8fr 4fr` |
| well padding-right | 0 | 0 | 0 | 32px |
| rail border | top 1px `--line` | top | top | left 1px `--line-2` |
| rail padding | top 20px | top 20px | top 20px | left 24px |
| rail width | 100% | 100% | 100% | 280 to 320px |
| sticky rail contents | off | off | off | on |
| `.spread--wide` (7/5) | 1 | 1 | 1 | `7fr 5fr` |
| `.spread--narrow` (9/3) | 1 | 1 | 1 | `9fr 3fr` |

```css
@media(max-width:900px){
  .spread,.spread--wide,.spread--narrow{grid-template-columns:1fr}
  .spread .well{padding-right:0}
  .spread .rail{border-left:0;border-top:1px solid var(--line);padding-left:0;padding-top:var(--sp-5);margin-top:var(--sp-5)}
}
```

A sticky rail at 768 is a trap: the rail sits under the well at that width, so any `position:sticky` inside it sticks to the top of a full-width block. Wrap sticky rules in `@media(min-width:901px)`.

---

## 6. Body typography and columns

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| body size | 1.125rem | 1.125rem | 1.125rem | 1.125rem |
| line-height | 1.6 | 1.6 | 1.6 | 1.6 |
| measure | 32 to 36ch | 36 to 40ch | 56 to 62ch | 58 to 68ch |
| `.two-col` | 1 column | 1 column | 1 column | 2 columns, rule |
| `.cols-3` | 1 | 1 | 2 | 3 |
| drop cap | 3.2em, 3.2 line | 3.9em | 3.9em | 3.9em |
| pullquote | 1.25rem | 1.375rem | 1.5rem | 1.75rem |
| crosshead h2 | 1.3rem | 1.4rem | 1.5rem | 1.5rem |
| paragraph gap | 16px | 16px | 16px | 16px |
| hyphenation | auto | auto | off | off (on only in `.two-col`) |

```css
@media(max-width:900px){.two-col{column-count:1;column-gap:0;column-rule:0}}
@media(max-width:640px){
  .dropcap::first-letter{font-size:3.2em}
  .pullquote{font-size:1.375rem;padding:var(--sp-4) 0;margin-block:var(--sp-5);max-width:none}
}
@media(max-width:360px){.pullquote{font-size:1.25rem}}
```

If a paragraph at 320 is under four lines, switch that article to `.raised-cap`: a three-line drop cap in a three-line paragraph looks like a mistake.

---

## 7. Grids and card groups

| group | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `.grid--2` | 1 | 1 | 2 (`min-width:641`) | 2 |
| `.grid--3` | 1 | 1 | 2 | 3 |
| `.grid--4` | 1 | 1 | 2 | 4 |
| `.grid--auto` | 1 | 1 | 2 | auto-fit |
| `.span-4/6/8` on `.grid` | full width | full | full at 900 | spans |
| `.facts` | 1 column | 1 column | 3 columns | 3 columns |
| `.steps` | 1 column | 1 column | 3 columns | 3 columns |
| gap | 16px | 16px | 24px | 24px |

```css
@media(max-width:900px){
  .grid--3,.grid--4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .span-3,.span-4,.span-5,.span-6,.span-7,.span-8{grid-column:1 / -1}
}
@media(max-width:640px){.grid--2,.grid--3,.grid--4{grid-template-columns:1fr}}
```

The third item in a two-column grid at 768 stretches to full width unless it carries `grid-column:1 / -1` or a max-width. Either let it stretch and design for it, or cap it with `.measure`.

---

## 8. Index rows and contents lists

| cell | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| columns | title + page | title + section + page | 3 | 3 |
| title font | 1rem Playfair | 1.0625rem | 1.125rem | 1.125rem |
| meta | below title, full width | right | inline | inline |
| row height | auto, min 48px | 48px | 52px | 56px |
| page column | hidden or right | right, 4ch | right, 4ch | right, 4ch |
| hover | none | none | underline | underline + rule |

```css
@media(max-width:640px){
  .index-row{grid-template-columns:1fr auto;gap:6px var(--sp-3);padding:10px 0}
  .index-row__meta:not(.index-row__meta--num){grid-column:1 / -1;order:3}
}
```

Never hide the page number at 390: it is the reason the row exists on a contents page. Hide the department instead if the row will not fit.

---

## 9. Tables

| feature | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| 3-column | scrolls in wrapper | scrolls | full | full |
| 4 to 6 column | `.table--stack` | `.table--stack` | scrolls | full |
| 7+ column | split or link out | split | split | link out |
| header row | hidden in stack | hidden | visible | visible |
| cell padding | 8px in stack, 6px vertical | 8px | 10px | 12px |
| caption | below, 12px | below, 13px | below | below |
| sticky thead | no | no | yes | yes |
| scroll region | focusable | focusable | focusable | focusable |

```css
@media(max-width:720px){
  .table--stack thead{display:none}
  .table--stack td{display:flex;justify-content:space-between;gap:16px;border:0;padding:6px 0;text-align:right}
  .table--stack td::before{content:attr(data-label);flex:none;color:var(--muted);text-align:left}
}
```

The wrapper (`overflow-x:auto`) plus `.table--stack` covers everything up to six columns. Above six columns there is no acceptable phone layout; the table belongs on a detail page.

---

## 10. Forms

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| field width | 100% | 100% | 100% | 100% or 60ch |
| `.field-row` | 1 column | 1 column | 2 columns | 2 columns |
| `.field-row--3` | 1 | 1 | 2 | 3 |
| input height | 44px | 44px | 44px | 44px |
| input font | 1.0625rem | 1.125rem | 1.125rem | 1.125rem |
| submit button | full width | full or auto | auto | auto |
| check target | 44px row | 44px | 44px | 44px |
| dialog | `min(92vw, 520px)`, footer stacked | same | same | same |
| dialog footer | `column-reverse`, buttons full width | same | same | row, right aligned |

```css
@media(max-width:720px){
  .field-row,.field-row--3{grid-template-columns:1fr}
  .dialog__foot{flex-direction:column-reverse}
  .dialog__foot .btn{width:100%}
}
@media(max-width:420px){.btn-group{width:100%}.btn-group .btn:not(.btn--sm):not(.btn--icon){flex:1}}
```

Inputs below 16px trigger zoom on iOS. `--fs-body` at 1.125rem (18px) is already safe; never drop an input below 1rem.

---

## 11. Buttons and controls

| variant | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `.btn` | 44px tall, label may wrap | 44px | 44px | 44px |
| `.btn--sm` | 34px, padding 12px inline | 34px | 34px | 34px |
| `.btn--lg` | 52px | 52px | 52px | 52px |
| `.btn--icon` | 44 × 44 | 44 | 44 | 44 |
| `.btn--block` | 100% | 100% | 100% | 100% |
| `.btn-row` | wraps, gap 10 | wraps | row | row |
| tabs | horizontally scrollable | scroll | row | row |
| pager | wraps | wraps | row | row |

```css
@media(max-width:420px){
  .btn{white-space:normal;text-align:center;line-height:1.25;max-width:100%;padding-inline:18px}
  .btn--icon{padding-inline:0}
}
```

At 320 a two-word button label can wrap onto two lines. That is allowed; a clipped label is not.

---

## 12. Figures, charts and images

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| figure width | 100% of well | 100% | 100% | 100% of well |
| SVG text size | 12 units minimum in a 520 viewBox | 12 | 11 | 11 |
| labels per chart | 3 to 4 | 4 | 6 | 8 |
| caption | 12px, full width | 13px | 13px, 62ch | 13px, 62ch |
| caption position | below | below | below | below |
| image border | 1px `--line` | same | same | same |
| two-up figures | 1 up | 1 up | 1 up | 2 up in a 6/6 grid |

```css
@media(max-width:900px){.figure--pair{grid-template-columns:1fr}}
@media(max-width:640px){.figure figcaption{font-size:var(--fs-xs);max-width:none}}
```

A chart drawn for 1280 with 14 direct labels becomes a grey blur at 390. Reduce labels per breakpoint in the SVG itself (hide every other `<text>` with a class), or draw the chart with 5 labels from the start.

---

## 13. Footer and colophon

| part | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| `.footer__grid` | stacked | stacked | 2 columns | 4 columns |
| link list | vertical | vertical | vertical | vertical |
| legal line | stacked | stacked | one row | one row |
| padding | 24px top | 24px | 32px | 32 / 48px |
| colophon `dl` | 1 column | 1 column | 2 columns | 2 columns |

```css
@media(max-width:900px){.footer__grid{gap:var(--sp-5)}}
@media(max-width:640px){.footer__links{flex-direction:column;gap:10px}}
```

---

## 14. What changes at each breakpoint, in one list

### At 640px and below
- gutter 16px, section padding 56px
- grids collapse to one column
- `.field-row` collapses
- pullquote sets smaller, deck loses its measure
- index rows go to two lines
- `.cols-3` becomes one column
- footer stacks

### At 720px and below
- department links hidden, mobile panel shown
- `.table--stack` hides thead, adds `data-label`
- dialog footer stacks
- `.facts` becomes one column
- stat row gap tightens

### At 900px and below
- `.spread` collapses, rail border turns horizontal
- `.two-col` collapses to one column
- `.cols-3` becomes two columns
- `.grid--3` and `.grid--4` become two columns
- spans collapse to full width
- `.pricing` becomes one column, featured plan first
- `.steps` one column
- `.dl` one column
- `.field-row--3` two columns

### At 360px and below
- gutter 14px
- display headline 1.9rem
- pullquote 1.25rem
- folio stacks
- masthead name 1.9rem
- byline 11px tracked .08em

### At 1201px and above
- container capped at 75rem
- rail sticky enabled
- reading bar enabled (above 900px)

---

## 15. Testing routine

1. Open the page at 1280. Check the grid, the measure (58 to 68ch), the rail, the folio.
2. Resize to 900 exactly and to 899. The spread must have collapsed at 899 and not at 901.
3. Resize to 768. Check grids at two columns, tables scrolling, sections not 96px tall.
4. Resize to 390. Check reading rhythm: measure 36 to 40ch, no horizontal scroll, pullquote full width.
5. Resize to 320. Check the headline, the drop cap, the nav button, the footer.
6. At each width, run the console check:

```js
(() => {
  const over = document.documentElement.scrollWidth > window.innerWidth;
  const wide = [...document.querySelectorAll('body *')]
    .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
    .slice(0, 5)
    .map((el) => el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''));
  return { width: window.innerWidth, horizontalScroll: over, overflow: over ? wide : [] };
})();
```

7. Zoom to 200% at 1280 and repeat step 4. Zoom to 400% and repeat step 5.

A page passes when `horizontalScroll` is `false` at every width and the overflow list is empty at 320 and 390.

---

## 16. Overflow culprits and their fixes

| culprit | symptom at 320 | fix |
|---|---|---|
| long URL or email in body copy | page scrolls sideways | `overflow-wrap:anywhere` on the link |
| table with six columns | page scrolls | `.table-wrap` then `.table--stack` |
| `.btn` with a long label and `white-space:nowrap` | button overflows | the 420px rule that allows wrapping |
| SVG without `viewBox` | fixed pixel width | add `viewBox` and `width:100%;height:auto` |
| `<pre>` code block | fixed width | `overflow-x:auto` on `.code` |
| sticky rail at 768 | giant blank area | `@media(min-width:901px)` around sticky |
| negative margin used to "bleed" an image | horizontal scroll | none; images stay in the well |
| fixed `width:320px` on a panel | overflow at 300px | `max-width:100%` |

---

## 17. Responsive checklist

| check | pass |
|---|---|
| no horizontal scroll at 320, 390, 768, 1280 | yes |
| spread collapses at 900, not at 640 | yes |
| `.two-col` collapses at 900 | yes |
| every grid collapses by 640 | yes |
| tables either stack or scroll inside a focusable wrapper | yes |
| nav collapses to a details panel at 720 | yes |
| section padding 56px through the 640 to 800 range | yes |
| pullquote and deck set smaller at 640 and below | yes |
| drop cap still fits at 320 | yes |
| footer stacks by 640 | yes |
| 200% zoom at 1280 behaves like 640 | yes |
| 400% zoom at 1280 behaves like 320 | yes |
| nothing relies on hover on touch widths | yes |
