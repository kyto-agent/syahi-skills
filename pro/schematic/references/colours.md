# Colour · schematic

An engineering manual you can click: graph paper, safety orange, schematic frames and mono spec rows. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the schematic skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is warm drafting paper #f2f0ea with a 24px graph grid in #d8d4ca; panels are #fbfaf6 with 1.5px ink borders.
- one accent: safety orange #ff4a00 for markers, bands and hover states; text on orange is ink #111110, never white.
- corners are nearly square: 2px controls, 4px panels; borders are 1.5px to 2px ink and shadows are absent.
- every product claim is drawn as a schematic box or a spec table with numbered mono rows.

Three layers, always in this order:

1. **Raw tokens** (`sc-*`) are the versioned palette. They are the only place a hex value lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, `--line`, ...) map roles onto the raw palette. Components and pages use only this layer.
3. **Component rules** in `components.css` read semantic aliases. Switching theme or rebranding is a raw-token edit; nothing else changes.

```css
/* the only way pages touch colour */
.page { background: var(--bg); color: var(--fg); }
.panel { background: var(--bg-2); border: 1px solid var(--line); }
```

## 2. Raw palette (light)

| token | value | role |
|---|---|---|
| `--sc-bg` | `#f2f0ea` | style constant |
| `--sc-paper` | `#fbfaf6` | page ground |
| `--sc-white` | `#ffffff` | style constant |
| `--sc-ink` | `#111110` | headlines and body |
| `--sc-ink-2` | `#3c3a35` | headlines and body |
| `--sc-mute` | `#605d56` | labels and captions |
| `--sc-line` | `#d8d4ca` | hairline |
| `--sc-line-strong` | `#b8b2a4` | hairline |
| `--sc-orange` | `#ff4a00` | style constant |
| `--sc-orange-deep` | `#b23200` | style constant |
| `--sc-on-orange` | `#111110` | style constant |
| `--sc-yellow` | `#ffd400` | style constant |
| `--sc-ok` | `#1b7a3e` | success status |
| `--sc-warn` | `#8a5200` | warning status |
| `--sc-danger` | `#b3261a` | error status |
| `--sc-radius` | `2px` | style constant |
| `--sc-radius-panel` | `4px` | quiet panel |
| `--sc-spring` | `cubic-bezier(.2,1,.3,1)` | style constant |

**No dark theme.** An engineering manual you can click: graph paper, safety orange, schematic frames and mono spec rows; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--sc-bg` | `#f2f0ea` | page background |
| `--bg-2` | `--sc-paper` | `#fbfaf6` | quiet panels, hover rows, code blocks |
| `--surface` | `--sc-paper` | `#fbfaf6` | raised surfaces, overlays, toasts |
| `--fg` | `--sc-ink` | `#111110` | headings and body text |
| `--fg-2` | `--sc-ink-2` | `#3c3a35` | secondary copy, ledes, captions |
| `--muted` | `--sc-mute` | `#605d56` | labels, hints, meta |
| `--line` | `--sc-line` | `#d8d4ca` | hairline separators |
| `--line-2` | `--sc-line-strong` | `#b8b2a4` | inputs, hover rows, strong rules |
| `--accent` | `--sc-orange` | `#ff4a00` | primary action, focus ring, highlight |
| `--accent-fg` | `--sc-on-orange` | `#111110` | text on accent fill |
| `--link` | `--sc-orange-deep` | `#b23200` | text links |
| `--ok` | `--sc-ok` | `#1b7a3e` | success status |
| `--warn` | `--sc-warn` | `#8a5200` | warning status |
| `--danger` | `--sc-danger` | `#b3261a` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#111110` | `#f2f0ea` | 16.58:1 | pass |
| secondary on ground | `#3c3a35` | `#f2f0ea` | 9.97:1 | pass |
| mute on ground | `#605d56` | `#f2f0ea` | 5.76:1 | pass |
| link on ground | `#b23200` | `#f2f0ea` | 5.50:1 | pass |
| ok on ground | `#1b7a3e` | `#f2f0ea` | 4.73:1 | pass |
| warn on ground | `#8a5200` | `#f2f0ea` | 5.61:1 | pass |
| danger on ground | `#b3261a` | `#f2f0ea` | 5.74:1 | pass |
| body on panel | `#111110` | `#fbfaf6` | 18.09:1 | pass |
| secondary on panel | `#3c3a35` | `#fbfaf6` | 10.88:1 | pass |
| mute on panel | `#605d56` | `#fbfaf6` | 6.29:1 | pass |
| ok on panel | `#1b7a3e` | `#fbfaf6` | 5.16:1 | pass |
| warn on panel | `#8a5200` | `#fbfaf6` | 6.12:1 | pass |
| danger on panel | `#b3261a` | `#fbfaf6` | 6.27:1 | pass |
| body on surface | `#111110` | `#fbfaf6` | 18.09:1 | pass |
| secondary on surface | `#3c3a35` | `#fbfaf6` | 10.88:1 | pass |
| mute on surface | `#605d56` | `#fbfaf6` | 6.29:1 | pass |
| ok on surface | `#1b7a3e` | `#fbfaf6` | 5.16:1 | pass |
| warn on surface | `#8a5200` | `#fbfaf6` | 6.12:1 | pass |
| danger on surface | `#b3261a` | `#fbfaf6` | 6.27:1 | pass |
| link on surface | `#b23200` | `#fbfaf6` | 6.00:1 | pass |
| label on accent fill | `#111110` | `#ff4a00` | 5.61:1 | pass |
| ink on accent | `#111110` | `#ff4a00` | 5.61:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#ff4a00` | `#f2f0ea` | 2.96:1 | below 3:1 | 2px outline, must be visible |
| ok dot on panel | `#1b7a3e` | `#fbfaf6` | 5.16:1 | pass | status dot plus word |
| danger border on panel | `#b3261a` | `#fbfaf6` | 6.27:1 | pass | error borders and text |

## 5. How the colour budget works

- Ground `sc` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
- One accent only. Status colours (`--ok`, `--warn`, `--danger`) exist for state, not decoration; a green button is a bug.
- Status is always a dot or icon plus a word. Never colour alone.
- Text on accent fills uses `--accent-fg`; never the ground colour by accident.
- Tonal layering: `--bg` -> `--bg-2` -> `--surface`. A fourth tone is not part of the style.
- Disabled controls use `opacity: .55` on top of the normal tokens; do not invent a grey.
- `::selection` uses accent fill and `--accent-fg` text; `::placeholder` uses `--muted` at full opacity.

### Status mapping

| state | dot | text | background | border |
|---|---|---|---|---|
| ok | `--ok` | `--ok` or `--fg-2` | none | `--line` |
| warn | `--warn` | `--warn` | `--bg-2` | `--warn` |
| danger | `--danger` | `--danger` | `--bg-2` | `--danger` |
| neutral | `--line-2` | `--fg-2` | none | `--line` |

```html
<span class="status"><i class="dot dot--ok"></i>Paid 2 days early</span>
<span class="status status--warn"><i class="dot dot--warn"></i>Overdue, reminder 2 of 3</span>
<span class="status status--danger"><i class="dot dot--danger"></i>Card declined</span>
```

## 6. Rules and common mistakes

**Do**

- use sc-btn mono uppercase buttons: primary ink, ghost paper, hover orange or yellow.
- close with an orange band with ink borders top and bottom.

**Don't**

- use rounded cards above 4px or soft drop shadows.
- use purple, blue or pastel tints.
- add emoji or mascots.
- let a gradient fill a button or headline.
- Do not lower opacity on body text to make it quieter: pick `--fg-2` or `--muted` instead, both measured.
- Do not use `currentColor` on a background that changes without re-checking contrast.
- Do not tint shadows with accent colour; overlays use the neutral shadow tokens.

## 7. Adding a value (rare)

1. Name it by role, not by hue: `--warn-strong`, not `--orange-2`.
2. Put it in the raw palette in both themes if the style has a dark theme.
3. Measure it against every background it will sit on with the formula above.
4. Alias it into the semantic layer only if a component needs it.
5. Add the measured pair to this document and to `scripts/contrast.mjs` inputs (`tokens.json`).

## 8. Checklist

- [ ] Every colour in the built page resolves through a semantic alias.
- [ ] No raw hex outside `tokens.css` (check with `node scripts/validate.mjs`).
- [ ] Every text pair is measured and passes 4.5:1, or is listed under forbidden pairs.
- [ ] Only one accent is visible in a viewport, and it stays under the budget.
- [ ] Status is dot plus word, never colour alone.
- [ ] Focus ring is visible on every background it lands on.
- [ ] Disabled state uses opacity on real tokens and keeps a written reason nearby.
- [ ] No dark theme, `prefers-color-scheme` rule or toggle was added.
