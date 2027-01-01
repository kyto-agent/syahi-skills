# Colour · apple-ui

A product page is a stage with one object on it. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the apple-ui skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- type is the hero: a tight centred headline on a soft grey ground is the whole visual.
- white surfaces lift off the grey ground with a wide soft shadow showing the product.
- one action blue: buttons fill #0071e3, text links use #0066cc on light, #2997ff on dark.
- green #1d7a34 and orange #b25000 exist only as live status, never decoration.
- no heavy borders: separation is ground tone, shadow and space.

Three layers, always in this order:

1. **Raw tokens** (`ap-*`) are the versioned palette. They are the only place a hex value lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, `--line`, ...) map roles onto the raw palette. Components and pages use only this layer.
3. **Component rules** in `components.css` read semantic aliases. Switching theme or rebranding is a raw-token edit; nothing else changes.

```css
/* the only way pages touch colour */
.page { background: var(--bg); color: var(--fg); }
.panel { background: var(--bg-2); border: 1px solid var(--line); }
```

## 2. Raw palette (light and dark)

| token | value | role |
|---|---|---|
| `--ap-ground` | `#f5f5f7` | page ground |
| `--ap-surface` | `#ffffff` | raised surface |
| `--ap-surface-2` | `#fbfbfd` | raised surface |
| `--ap-ink` | `#1d1d1f` | headlines and body |
| `--ap-ink-2` | `#6e6e73` | headlines and body |
| `--ap-blue` | `#0071e3` | action blue |
| `--ap-blue-hover` | `#0077ed` | action blue |
| `--ap-link` | `#0066cc` | headlines and body |
| `--ap-line` | `#d2d2d7` | hairline |
| `--ap-ok` | `#1d7a34` | success status |
| `--ap-warn` | `#b25000` | warning status |
| `--ap-r-card` | `18px` | style constant |
| `--ap-r-input` | `12px` | style constant |
| `--ap-r-pill` | `999px` | style constant |
| `--ap-shadow` | `0 20px 60px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.04)` | elevation |
| `--ap-ease` | `cubic-bezier(.28,.11,.32,1)` | style constant |
| `--ap-danger` | `#c4001a` | error status |
| `--ap-on-accent` | `#ffffff` | accent |

### Dark theme values

Applied by `html[data-theme="dark"]` in `tokens.css`. These are not an automatic inversion; the accent and status colours are re-picked so text stays at 4.5:1 or better on the dark ground.

| token | value | role |
|---|---|---|
| `--ap-ground` | `#000000` | page ground |
| `--ap-surface` | `#1d1d1f` | raised surface |
| `--ap-surface-2` | `#161617` | raised surface |
| `--ap-ink` | `#f5f5f7` | headlines and body |
| `--ap-ink-2` | `#a1a1a6` | headlines and body |
| `--ap-blue` | `#2997ff` | action blue |
| `--ap-link` | `#2997ff` | headlines and body |
| `--ap-line` | `#424245` | hairline |
| `--ap-danger` | `#ff6961` | error status |
| `--ap-ok` | `#30d158` | success status |
| `--ap-warn` | `#ff9f0a` | warning status |
| `--ap-blue-hover` | `#147ce5` | action blue |
| `--ap-on-accent` | `#000000` | accent |

Switch theme on the root element before first paint, wrapped so storage that throws in a sandbox cannot break the page:

```html
<script>
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

```css
html[data-theme="dark"] { color-scheme: dark; }
```

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--ap-ground` | `#f5f5f7` | page background |
| `--bg-2` | `--ap-surface-2` | `#fbfbfd` | quiet panels, hover rows, code blocks |
| `--surface` | `--ap-surface` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--ap-ink` | `#1d1d1f` | headings and body text |
| `--fg-2` | `--ap-ink-2` | `#6e6e73` | secondary copy, ledes, captions |
| `--muted` | `--ap-ink-2` | `#6e6e73` | labels, hints, meta |
| `--line` | `--ap-line` | `#d2d2d7` | hairline separators |
| `--line-2` | `--ap-line` | `#d2d2d7` | inputs, hover rows, strong rules |
| `--accent` | `--ap-blue` | `#0071e3` | primary action, focus ring, highlight |
| `--accent-fg` | `--ap-on-accent` | `#ffffff` | text on accent fill |
| `--link` | `--ap-link` | `#0066cc` | text links |
| `--ok` | `--ap-ok` | `#1d7a34` | success status |
| `--warn` | `--ap-warn` | `#b25000` | warning status |
| `--danger` | `--ap-danger` | `#c4001a` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#1d1d1f` | `#f5f5f7` | 15.46:1 | pass |
| secondary on ground | `#6e6e73` | `#f5f5f7` | 4.66:1 | pass |
| mute on ground | `#6e6e73` | `#f5f5f7` | 4.66:1 | pass |
| link on ground | `#0066cc` | `#f5f5f7` | 5.11:1 | pass |
| ok on ground | `#1d7a34` | `#f5f5f7` | 4.96:1 | pass |
| warn on ground | `#b25000` | `#f5f5f7` | 4.77:1 | pass |
| danger on ground | `#c4001a` | `#f5f5f7` | 5.74:1 | pass |
| body on panel | `#1d1d1f` | `#fbfbfd` | 16.28:1 | pass |
| secondary on panel | `#6e6e73` | `#fbfbfd` | 4.91:1 | pass |
| mute on panel | `#6e6e73` | `#fbfbfd` | 4.91:1 | pass |
| ok on panel | `#1d7a34` | `#fbfbfd` | 5.23:1 | pass |
| warn on panel | `#b25000` | `#fbfbfd` | 5.03:1 | pass |
| danger on panel | `#c4001a` | `#fbfbfd` | 6.04:1 | pass |
| body on surface | `#1d1d1f` | `#ffffff` | 16.83:1 | pass |
| secondary on surface | `#6e6e73` | `#ffffff` | 5.07:1 | pass |
| mute on surface | `#6e6e73` | `#ffffff` | 5.07:1 | pass |
| ok on surface | `#1d7a34` | `#ffffff` | 5.40:1 | pass |
| warn on surface | `#b25000` | `#ffffff` | 5.20:1 | pass |
| danger on surface | `#c4001a` | `#ffffff` | 6.25:1 | pass |
| link on surface | `#0066cc` | `#ffffff` | 5.57:1 | pass |
| label on accent fill | `#ffffff` | `#0071e3` | 4.70:1 | pass |

### Dark theme text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on dark ground | `#f5f5f7` | `#000000` | 19.29:1 | pass |
| secondary on dark ground | `#a1a1a6` | `#000000` | 8.16:1 | pass |
| mute on dark ground | `#a1a1a6` | `#000000` | 8.16:1 | pass |
| link on dark ground | `#2997ff` | `#000000` | 6.96:1 | pass |
| ok on dark ground | `#30d158` | `#000000` | 10.39:1 | pass |
| warn on dark ground | `#ff9f0a` | `#000000` | 10.22:1 | pass |
| danger on dark ground | `#ff6961` | `#000000` | 7.45:1 | pass |
| body on dark panel | `#f5f5f7` | `#161617` | 16.61:1 | pass |
| secondary on dark panel | `#a1a1a6` | `#161617` | 7.03:1 | pass |
| mute on dark panel | `#a1a1a6` | `#161617` | 7.03:1 | pass |
| body on dark surface | `#f5f5f7` | `#1d1d1f` | 15.46:1 | pass |
| secondary on dark surface | `#a1a1a6` | `#1d1d1f` | 6.54:1 | pass |
| link on dark surface | `#2997ff` | `#1d1d1f` | 5.58:1 | pass |
| ok on dark surface | `#30d158` | `#1d1d1f` | 8.32:1 | pass |
| warn on dark surface | `#ff9f0a` | `#1d1d1f` | 8.19:1 | pass |
| danger on dark surface | `#ff6961` | `#1d1d1f` | 5.97:1 | pass |
| label on dark accent fill | `#000000` | `#2997ff` | 6.96:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#0071e3` | `#f5f5f7` | 4.31:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#1d7a34` | `#fbfbfd` | 5.23:1 | pass | status dot plus word |
| danger border on panel | `#c4001a` | `#fbfbfd` | 6.04:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#1d1d1f` | `#0071e3` | 3.58:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `ap` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- use a pill primary and a link or outlined pill as secondary, never two fills.

**Don't**

- add hard 2px borders or sharp-cornered boxes.
- introduce a second blue or a purple gradient.
- decorate with emoji, clip art or stock icons.
- animate every card on hover with a spring.
- use pure black text in light mode; ink is #1d1d1f.
- use glass blur on cards; glass belongs to the sticky nav only.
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
- [ ] Dark theme checked separately: all dark pairs pass and the accent is the dark accent.
