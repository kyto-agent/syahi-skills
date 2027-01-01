# Layout and space · vizi

A sharp, hairline product system with one chili-red accent and real ui on the page. Layout decides whether the style is recognisable before a single colour or font loads. This file gives the grid, container, spacing scale, breakpoint behaviour, page anatomy and the overflow rules every build must pass.

## 1. Canvas and grid

| property | value | token |
|---|---|---|
| container max-width | `72rem` | `--container` |
| grid columns | 12 | `--grid-cols` |
| grid gap | `24px` | `--grid-gap` |
| side gutter | 24px desktop, 16 to 20px phone | `--gutter-x` |
| nav height | `64px` | `--nav-h` |
| section rhythm | `104px` desktop, `64px` phone | `--space-section` |

Layout rules for this style:

- container 1152px, 12 columns, 24px gap, 24px side padding on phone down to 20px.
- hero max 760px of copy, centred or left, then a full-width artifact below the buttons.
- sections 104px apart, separated by hairlines; alternate white surfaces and #fafafa ground.
- bento uses 12 columns: span 8 + span 4, then spans 6 + 6, collapsing to one column under 900px.
- tables and terminals scroll inside their rounded frame, never the page.
- dark bands (vz-band) separate major chapters on long pages.
- phone: single column, artifact cards stack, marquee keeps fading edges, buttons go full width only in bands.

Grid usage:

- `.container` is the single max-width wrapper. Never nest a second `.container` inside one; use padding or a grid cell.
- `.grid` is the 12-column grid; `.grid--2`, `.grid--3`, `.grid--4` and `.grid--auto` are the sanctioned alternatives. Do not invent a 5-column layout.
- Columns are `minmax(0, 1fr)` so long content cannot blow the track out; combine with `min-width: 0` on flex children.
- Break layout at content pressure, not device names: the breakpoints below are the only ones allowed (640, 900, 1200).
- Never use absolute positioning for page structure or margins to fake grid columns.

## 2. Spacing scale

Use the token, never a raw pixel value. The 4px base keeps every gap on the same rhythm.

| token | px | typical use |
|---|---|---|
| `--sp-1` | 4px | icon gap, chip inner padding, tight carrying |
| `--sp-2` | 8px | inline gaps inside a button or chip |
| `--sp-3` | 12px | form label to input, small padding |
| `--sp-4` | 16px | grid gap, card padding on phones |
| `--sp-5` | 24px | card padding, paragraph groups |
| `--sp-6` | 32px | large padding, sub-section gap |
| `--sp-7` | 48px | space between blocks in a section |
| `--sp-8` | 64px | small section spacing in product UI |
| `--sp-9` | 96px | marketing section spacing (style dependent) |
| `--sp-10` | 128px | the largest pause on a page |

This style's section rhythm is `--space-section` `104px` on desktop and `--space-section-sm` `64px` on phones. Do not subtract a section's padding by hand; use `.section` and `.section--tight`.

### Rules of spacing

- Group by distance: things that belong together sit at `--sp-2` to `--sp-4`; separate groups with `--sp-7` or `--sp-8`.
- A heading sits 8 to 16px above its own paragraph and 24 to 48px below the group before it.
- Use space before reaching for a border; add a hairline only when space alone is not enough.
- One vertical rhythm per page; do not alternate tight and airy sections without a deliberate reason.
- Card padding is consistent in a group; the featured card may only differ by border weight, never by 16px of extra padding.

## 3. Breakpoints and responsive behaviour

| width | name | behaviour |
|---|---|---|
| 320px | small phone | single column, tightest padding, largest clamp floor, stacked buttons full width |
| 390px | design base | the reference phone width: one column, 16 to 20px side padding, 44px targets |
| 640px | large phone | gutter returns to 16 to 24px, two-up small cards allowed |
| 768px | tablet | two-column grids, sidebar may hide behind a menu until 900px/1024px |
| 900px | layout change | editorial two-column body, rail moves to the side, most grids go full |
| 1200px | desktop | container reaches its max-width, full grid and rails appear |

- Design at 390px first. Widen afterwards; never shrink a desktop layout down by scaling fonts only.
- Touch targets are at least 44x44px on phones; tighten gaps rather than targets.
- Text wraps rather than truncates on phones, except ids and codes where `truncate` is allowed with a `title`.
- Test 200% browser zoom at 1280px as a 640px layout: nothing clips and no function needs horizontal scroll.

## 4. Page anatomy

The skeleton of a marketing page in this style. Sections are optional; the order is the default that reads best.

1. Skip link (`a.skip-link` to `#main`), then `.nav` with wordmark, links and one action.
2. Hero: eyebrow/label only if this style uses one, one headline, short lede, primary plus secondary action.
3. Proof or product surface: a real artifact, spec strip, ledger or terminal within the first two screens.
4. Features: 3 to 4 items, each with a name and a sentence, in the style's structure.
5. Social proof or facts: real numbers with context, no invented logos.
6. Pricing: 2 to 3 plans, one recommended, a footnote row for conditions.
7. FAQ: 3 to 5 real questions in native `<details>` rows.
8. Closing call to action, then `.footer` with product name, links and legal line.

### grid-lit product hero

```text
+--------------------------------------------------------------+
|  wordmark         product  blocks  docs       [ Start free ] |
|--------------------------------------------------------------|
|   * INVOICING, AUTOMATED   (mono eyebrow, red dot)            |
|   Cabinet Grotesk headline, 15ch, slow shimmer on one phrase |
|   Satoshi lede, 48ch                                          |
|   ( ink primary )   ( hairline secondary )   pills with dots  |
|   +------------------------------------------------------+   |
|   | browser mock: bar with dots + three KPI cells in mono |   |
|   +------------------------------------------------------+   |
+--------------------------------------------------------------+
(grid mask + one red radial glow from the top edge)
```

### bento + terminal

```text
+------------------------------+  +--------------------------+
| span 8: pill, h3, tick list  |  | span 4: accent tint cell |
|                              |  | mono KPI + sentence      |
+------------------------------+  +--------------------------+
+------------------------------+  +--------------------------+
| span 6: vz-glow-card         |  | span 6: surface-2 cell   |
| pointer-tracked red rim      |  | label + mono KPI         |
+------------------------------+  +--------------------------+
+--------------------------------------------------------------+
| vz-terminal: dark window, mono prompt, red $, green sent     |
+--------------------------------------------------------------+
```

### always-dark closing band

```text
################ (always #0a0a0b) ################
        * START TONIGHT (mono eyebrow)
        Cabinet Grotesk h2
        one line of Satoshi lede
        [ white button ]   [ outlined button ]
        ~~~~~~ red glow from the bottom edge ~~~~~~
##################################################
```

## 5. Density and whitespace

- Marketing pages in this style are airy: one idea per section, generous section rhythm.
- Product UI compresses spacing by one step on the scale: sections move from `--space-section` to `--space-section-sm`.
- Dense tables keep 40px min row height and never go below 13px text.
- Empty space is content: do not fill it with a decorative illustration or a card grid.

## 6. Overflow, media and long content

```css
/* every block that can hold long unbroken content */
.prose, .card, .cell-maybe-long { min-width: 0; overflow-wrap: anywhere; }
.table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
img, video, canvas { display: block; max-width: 100%; height: auto; }
.media-frame { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

- Tables scroll inside `.table-wrap`; on phones use `.table--stack` with `data-label` on each cell so rows stack as label/value pairs.
- Grid and flex children need `min-width: 0`; without it a `<pre>` or long URL widens the whole page.
- Images always carry `alt`, explicit width/height or aspect-ratio to prevent layout shift.
- Decorative rotated elements must live in an `overflow: hidden` wrapper so they never create a scrollbar.

## 7. Layering

| layer | z-index token | members |
|---|---|---|
| base | `--z-base` 0 | page content, cards, tables |
| raised | `--z-raised` 1 | overlapping decorations inside a section |
| sticky | `--z-sticky` 20 | sticky section headers, table heads |
| nav | `--z-nav` 40 | top navigation, frosted pill nav |
| dropdown | `--z-dropdown` 50 | menus, popovers, tooltips |
| dialog | `--z-dialog` 60 | modal dialogs via native `<dialog>` |
| toast | `--z-toast` 70 | toasts and confetti overlay |

Never invent a z-index above 70; if a thing needs to be above a dialog, the layout is wrong.

## 8. Checklist

- [ ] One `.container` per page band; no nested max-widths.
- [ ] Every gap is a spacing token, not a raw value.
- [ ] Layout checked at 320, 390, 768, 1280 and 1440px with no horizontal scroll.
- [ ] Touch targets 44px minimum on phones.
- [ ] Tables scroll or stack without widening the page.
- [ ] Images have dimensions or aspect ratios and alt text.
- [ ] Section rhythm matches the tokens for marketing vs product UI.
- [ ] 200% zoom reflows cleanly.
- [ ] z-index values come only from the token scale.
- [ ] No absolute positioning used for page structure.
