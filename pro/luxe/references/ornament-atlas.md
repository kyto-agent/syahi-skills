# Ornament atlas · twenty-four hairlines and marks for the luxe style

> Part of the luxe skill. Read `SKILL.md` and `references/tokens.css` first.
> Gold is a hairline colour. Every ornament here is drawn in strokes only, in `currentColor` at `--line-2`
> (#b08d57) or `--lx-gold-on-green` (#c9a66b), never as a fill at scale. One ornament per screen; the
> signature `.ornament` goes in the head block and nowhere else.

## Rules for every mark

| rule | value |
|---|---|
| stroke | `currentColor`, weight 1 in a 240-unit viewBox, 1.4 for a diamond outline |
| fill | none, except a 7px diamond that may be solid |
| colour | `--line-2` on ivory, `--lx-gold-on-green` on the green band |
| size | 320px wide maximum, 22px tall for a horizontal mark |
| placement | above a head, between two sections, under a plate caption — never all three |
| name | `aria-hidden="true"` when decorative; `role="img"` with a label when it is the house mark |
| motion | nothing draws unless the page's one entrance is in the head block (`motion-atlas.md` #2) |

## Contents

| # | mark | use |
|---|---|---|
| 1 · the signature ornament | the head block |
| 2 · the long hairline | a section seam |
| 3 · the short rule with a diamond | between two paragraphs of a story |
| 4 · the double hairline | a page title |
| 5 · the three lozenges | a gallery section |
| 6 · the corner marks | a plate |
| 7 · the chapter mark | an article |
| 8 · the rule with initials | a letter or a menu cover |
| 9 · the vertical hairline | a two-column gutter |
| 10 · the bracketed label | a price table |
| 11 · the drop rule | under a section head |
| 12 · the leaf | a restaurant menu |
| 13 · the stair | a portfolio index |
| 14 · the arch | an architecture page |
| 15 · the circle and rule | a clinic |
| 16 · the bottle shoulder | a wine merchant |
| 17 · the ring circle | a jewellery page |
| 18 · the four-line star | a members' club |
| 19 · the water line | a hotel by a river |
| 20 · the stem | a florist |
| 21 · the compass | a travel page |
| 22 · the quote mark | an article's pull quote |
| 23 · the ledger tick | a table header |
| 24 · the closing diamond | the green band |

---

## 1 · the signature ornament

The component in `components.css`. Two hairlines and a rotated square. Use it once, in the head block.

```html
<div class="ornament" aria-hidden="true"><i></i></div>
```

---

## 2 · the long hairline

A single 1px rule at 60% opacity, 320px wide, centred. A seam between two sections of the same kind.

```html
<hr aria-hidden="true" style="border:0;border-top:1px solid var(--line-2);opacity:.6;max-width:320px;margin:64px auto">
```

---

## 3 · the short rule with a diamond

A rule and one 5px diamond, no mirror half. For a story page, between paragraphs.

```html
<div aria-hidden="true" style="display:flex;align-items:center;gap:12px;max-width:180px;margin:32px auto;color:var(--line-2)">
  <span style="flex:1;height:1px;background:currentColor;opacity:.7"></span>
  <svg viewBox="0 0 9 9" width="9" height="9" style="flex:none">
    <path d="M4.5 0L9 4.5L4.5 9L0 4.5Z" fill="none" stroke="currentColor" stroke-width="1"/>
  </svg>
</div>
```

---

## 4 · the double hairline

Two rules 6px apart, the inner one shorter. For a page title in an article or a menu cover.

```html
<div aria-hidden="true" style="max-width:320px;margin:22px auto;color:var(--line-2)">
  <div style="height:1px;background:currentColor;opacity:.7"></div>
  <div style="height:1px;background:currentColor;opacity:.35;max-width:220px;margin:6px auto 0"></div>
</div>
```

---

## 5 · the three lozenges

Three diamonds, the middle one larger. A gallery section head; never on a hero.

```html
<svg viewBox="0 0 60 10" width="60" height="10" role="img" aria-label="" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M6 5L10 1L14 5L10 9Z"/>
    <path d="M30 5L35 0L40 5L35 10Z"/>
    <path d="M46 5L50 1L54 5L50 9Z"/>
  </g>
</svg>
```

---

## 6 · the corner marks

Four L-shaped corner brackets around a plate, 8px long, 8px outside the frame. A plate in a portfolio.

```html
<div aria-hidden="true" style="position:relative;display:inline-block">
  <div class="plate plate--land" style="width:240px;height:160px"></div>
  <span style="position:absolute;left:-8px;top:-8px;width:12px;height:12px;border-left:1px solid var(--line-2);border-top:1px solid var(--line-2)"></span>
  <span style="position:absolute;right:-8px;top:-8px;width:12px;height:12px;border-right:1px solid var(--line-2);border-top:1px solid var(--line-2)"></span>
  <span style="position:absolute;left:-8px;bottom:-8px;width:12px;height:12px;border-left:1px solid var(--line-2);border-bottom:1px solid var(--line-2)"></span>
  <span style="position:absolute;right:-8px;bottom:-8px;width:12px;height:12px;border-right:1px solid var(--line-2);border-bottom:1px solid var(--line-2)"></span>
</div>
```

---

## 7 · the chapter mark

A roman numeral between two short rules. The article page's section marker.

```html
<div aria-hidden="true" style="display:flex;align-items:center;justify-content:center;gap:16px;margin:48px auto;color:var(--line-2)">
  <span style="width:48px;height:1px;background:currentColor;opacity:.7"></span>
  <span class="luxe-label" style="color:var(--muted)">II</span>
  <span style="width:48px;height:1px;background:currentColor;opacity:.7"></span>
</div>
```

---

## 8 · the rule with initials

Two rules and a monogram, for a letter, a menu cover, or a certificate.

```html
<div aria-hidden="true" style="display:flex;align-items:center;justify-content:center;gap:14px;margin:28px auto;color:var(--line-2)">
  <span style="width:56px;height:1px;background:currentColor;opacity:.7"></span>
  <span style="font-family:var(--font-display);font-size:15px;letter-spacing:.14em;color:var(--muted)">M O</span>
  <span style="width:56px;height:1px;background:currentColor;opacity:.7"></span>
</div>
```

---

## 9 · the vertical hairline

A single vertical rule between two columns, the same 1px as every other line.

```html
<div aria-hidden="true" style="width:1px;align-self:stretch;background:var(--line-2);opacity:.5"></div>
```

Use it inside a flex or grid row with `align-items: stretch`; never as a `border-left` on a column (it would
scroll with the text's height).

---

## 10 · the bracketed label

A label between two short vertical ticks, above a price table.

```html
<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:24px">
  <span aria-hidden="true" style="width:1px;height:12px;background:var(--line-2)"></span>
  <p class="luxe-label" style="margin:0">Rates, 2027</p>
  <span aria-hidden="true" style="width:1px;height:12px;background:var(--line-2)"></span>
</div>
```

---

## 11 · the drop rule

A rule with a 3px drop at its centre, under a section head.

```html
<div aria-hidden="true" style="position:relative;max-width:320px;margin:20px auto 0;color:var(--line-2)">
  <div style="height:1px;background:currentColor;opacity:.7"></div>
  <div style="position:absolute;left:50%;top:0;width:1px;height:7px;background:currentColor;opacity:.7"></div>
</div>
```

---

## 12 · the leaf

Two curved strokes and a midrib. For a restaurant's menu cover or a cookery page.

```html
<svg viewBox="0 0 40 24" width="40" height="24" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M20 2C12 4 6 10 6 20"/>
    <path d="M20 2C28 4 34 10 34 20"/>
    <path d="M20 6V20"/>
  </g>
</svg>
```

---

## 13 · the stair

Three rising rules. A portfolio index or a bespoke page's step list header.

```html
<svg viewBox="0 0 60 20" width="60" height="20" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M4 18H18V12H32V6H46"/>
  </g>
</svg>
```

---

## 14 · the arch

A single semicircular arch over a baseline. An architecture page's project header.

```html
<svg viewBox="0 0 80 40" width="80" height="40" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M16 36V22a24 24 0 0 1 48 0v14"/>
    <path d="M6 36h68"/>
  </g>
</svg>
```

---

## 15 · the circle and rule

A small circle crossing a rule. A clinic's section mark: restrained, not a medical symbol.

```html
<svg viewBox="0 0 80 12" width="80" height="12" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M0 6h28M52 6h28"/>
    <circle cx="40" cy="6" r="5"/>
  </g>
</svg>
```

---

## 16 · the bottle shoulder

A curve that reads as a bottle, drawn in two strokes. A wine merchant's section mark.

```html
<svg viewBox="0 0 24 40" width="24" height="40" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M9 4h6v7c0 4 4 7 4 12v13H5V23c0-5 4-8 4-12z"/>
  </g>
</svg>
```

---

## 17 · the ring circle

Two concentric circles, the inner one a hairline. A jewellery page's section mark.

```html
<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <circle cx="20" cy="20" r="12"/>
    <circle cx="20" cy="20" r="6" opacity=".6"/>
  </g>
</svg>
```

---

## 18 · the four-line star

Four strokes crossing at the centre, no fill. A members' club's event mark.

```html
<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M20 4v32M4 20h32"/>
    <path d="M10 10l20 20M30 10L10 30" opacity=".55"/>
  </g>
</svg>
```

---

## 19 · the water line

Three shallow curves, stacked. A hotel by a river; the only place a curve is allowed in a mark.

```html
<svg viewBox="0 0 80 24" width="80" height="24" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M4 8c6-4 12-4 18 0s12 4 18 0 12-4 18 0 12 4 18 0"/>
    <path d="M4 16c6-4 12-4 18 0s12 4 18 0 12-4 18 0 12 4 18 0" opacity=".35"/>
  </g>
</svg>
```

---

## 20 · the stem

A vertical stem with two pairs of leaves. A florist's page; used at most once.

```html
<svg viewBox="0 0 40 48" width="40" height="48" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <path d="M20 6v36"/>
    <path d="M20 16c-6 0-9-3-9-7 5 0 9 2 9 7zM20 26c6 0 9-3 9-7-5 0-9 2-9 7z"/>
  </g>
</svg>
```

---

## 21 · the compass

A circle and two needles. A travel or visitor page.

```html
<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" style="display:block;margin:18px auto;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1">
    <circle cx="20" cy="20" r="14"/>
    <path d="M20 8v24M8 20h24" opacity=".45"/>
    <path d="M20 13l4 7-4 7-4-7z"/>
  </g>
</svg>
```

---

## 22 · the quote mark

Two short strokes as an opening quote, drawn rather than typed. For an article's pull quote.

```html
<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" style="display:block;margin-bottom:14px;color:var(--line-2)">
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M2 18c0-8 3-13 8-16"/>
    <path d="M14 18c0-8 3-13 8-16"/>
  </g>
</svg>
```

---

## 23 · the ledger tick

A short rule with three marks, above a table's header. A ledger or an invoice.

```html
<svg viewBox="0 0 120 8" width="120" height="8" aria-hidden="true" style="display:block;margin:0 0 6px;color:var(--line-2)">
  <g stroke="currentColor" stroke-width="1">
    <line x1="0" y1="7" x2="120" y2="7"/>
    <line x1="20" y1="2" x2="20" y2="7"/>
    <line x1="60" y1="2" x2="60" y2="7"/>
    <line x1="100" y1="2" x2="100" y2="7"/>
  </g>
</svg>
```

---

## 24 · the closing diamond

One 7px diamond, centred, above the green band's label. The page's last mark.

```html
<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" style="display:block;margin:0 auto 18px;color:var(--lx-gold-on-green)">
  <path d="M6 0L12 6L6 12L0 6Z" fill="none" stroke="currentColor" stroke-width="1"/>
</svg>
```

---

## 25 · using marks without a mess

### 25.1 the one-mark rule

A page carries **one** mark. The head block has `.ornament` and nothing else. A section that already has a
`section-head` does not need a divider above it. If you find yourself placing two marks on one screen, the page
is decorated rather than designed.

### 25.2 placement table

| place | allowed mark | never |
|---|---|---|
| hero head | 1 · the signature ornament | three lozenges, a star |
| between two story sections | 2 · the long hairline, 3 · the short rule | both |
| under a plate caption | nothing | anything |
| a menu cover | 8 · initials, 12 · the leaf | a photo |
| an article section | 7 · the chapter mark | a hairline too |
| a table header | 23 · the ledger tick | a badge |
| the green band | 24 · the closing diamond | the signature ornament |

### 25.3 the mark at 320px

Every mark is at most 320px wide, and the hairline variants use `max-width` rather than a fixed `width`, so they
shrink with the container. A mark with a fixed `width: 320px` inside a 288px inner width overflows by 32px and
is the cause of a horizontal scroll nobody can find.

```html
<!-- right: shrinks -->
<div style="max-width:320px;height:1px;background:var(--line-2);margin:22px auto"></div>

<!-- wrong: overflows at 320 -->
<div style="width:320px;height:1px;background:var(--line-2);margin:22px auto"></div>
```

### 25.4 the colour rule, repeated

Every mark in this atlas is `currentColor`. On ivory the container sets `color: var(--line-2)`. On the green band
it sets `color: var(--lx-gold-on-green)`. A mark never sets its own gold hex, because the band's gold is a
different token and a hard-coded `#b08d57` on green is 4.0:1 at a size where it fails.
