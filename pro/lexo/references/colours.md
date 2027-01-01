# Colour · lexo

Linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the lexo skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground #08090a and panels #0b0c0e / #101113 / #16171a; ink #f7f8f8, secondary #b4b8c0, muted #8a8f98, never pure grey or blue-black.
- one accent ramp, indigo #5e6ad2 with highlight #7c85e6 and a soft glow; links use #8b93ff, status colours are tiny dots only.
- borders are hairlines at 8 percent white, strong at 14 percent; light comes from a lit top edge and soft radial beams, not drop shadows on cards.
- the hero is a dark stage: horizon glow, four rotated light beams, a tight Inter headline clipped from white to grey, and a working product window.

Three layers, always in this order:

1. **Raw tokens** (`le-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--le-bg` | `#08090a` | style constant |
| `--le-bg-2` | `#0b0c0e` | style constant |
| `--le-surface` | `#101113` | raised surface |
| `--le-surface-2` | `#16171a` | raised surface |
| `--le-overlay` | `#1c1d21` | style constant |
| `--le-ink` | `#f7f8f8` | headlines and body |
| `--le-ink-2` | `#b4b8c0` | headlines and body |
| `--le-mute` | `#8a8f98` | labels and captions |
| `--le-line` | `rgba(255,255,255,.08)` | hairline |
| `--le-line-strong` | `rgba(255,255,255,.14)` | hairline |
| `--le-indigo` | `#5e6ad2` | style constant |
| `--le-indigo-hi` | `#7c85e6` | style constant |
| `--le-indigo-lo` | `#3f49a8` | style constant |
| `--le-on-indigo` | `#ffffff` | style constant |
| `--le-link` | `#8b93ff` | headlines and body |
| `--le-ok` | `#4cb782` | success status |
| `--le-warn` | `#f2c94c` | warning status |
| `--le-danger` | `#eb5757` | error status |
| `--le-glow` | `rgba(94,106,210,.35)` | style constant |
| `--le-beam` | `rgba(124,133,230,.22)` | style constant |
| `--le-radius` | `8px` | style constant |
| `--le-radius-card` | `12px` | style constant |
| `--le-spring` | `cubic-bezier(.22,1,.36,1)` | style constant |

**No dark theme.** Linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--le-bg` | `#08090a` | page background |
| `--bg-2` | `--le-bg-2` | `#0b0c0e` | quiet panels, hover rows, code blocks |
| `--surface` | `--le-surface` | `#101113` | raised surfaces, overlays, toasts |
| `--fg` | `--le-ink` | `#f7f8f8` | headings and body text |
| `--fg-2` | `--le-ink-2` | `#b4b8c0` | secondary copy, ledes, captions |
| `--muted` | `--le-mute` | `#8a8f98` | labels, hints, meta |
| `--line` | `--le-line` | `rgba(255,255,255,.08)` | hairline separators |
| `--line-2` | `--le-line-strong` | `rgba(255,255,255,.14)` | inputs, hover rows, strong rules |
| `--accent` | `--le-indigo` | `#5e6ad2` | primary action, focus ring, highlight |
| `--accent-fg` | `--le-on-indigo` | `#ffffff` | text on accent fill |
| `--link` | `--le-link` | `#8b93ff` | text links |
| `--ok` | `--le-ok` | `#4cb782` | success status |
| `--warn` | `--le-warn` | `#f2c94c` | warning status |
| `--danger` | `--le-danger` | `#eb5757` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#f7f8f8` | `#08090a` | 18.73:1 | pass |
| secondary on ground | `#b4b8c0` | `#08090a` | 10.02:1 | pass |
| mute on ground | `#8a8f98` | `#08090a` | 6.13:1 | pass |
| link on ground | `#8b93ff` | `#08090a` | 7.32:1 | pass |
| ok on ground | `#4cb782` | `#08090a` | 7.97:1 | pass |
| warn on ground | `#f2c94c` | `#08090a` | 12.56:1 | pass |
| danger on ground | `#eb5757` | `#08090a` | 5.73:1 | pass |
| body on panel | `#f7f8f8` | `#0b0c0e` | 18.39:1 | pass |
| secondary on panel | `#b4b8c0` | `#0b0c0e` | 9.84:1 | pass |
| mute on panel | `#8a8f98` | `#0b0c0e` | 6.02:1 | pass |
| ok on panel | `#4cb782` | `#0b0c0e` | 7.83:1 | pass |
| warn on panel | `#f2c94c` | `#0b0c0e` | 12.33:1 | pass |
| danger on panel | `#eb5757` | `#0b0c0e` | 5.62:1 | pass |
| body on surface | `#f7f8f8` | `#101113` | 17.76:1 | pass |
| secondary on surface | `#b4b8c0` | `#101113` | 9.50:1 | pass |
| mute on surface | `#8a8f98` | `#101113` | 5.81:1 | pass |
| ok on surface | `#4cb782` | `#101113` | 7.56:1 | pass |
| warn on surface | `#f2c94c` | `#101113` | 11.91:1 | pass |
| danger on surface | `#eb5757` | `#101113` | 5.43:1 | pass |
| link on surface | `#8b93ff` | `#101113` | 6.94:1 | pass |
| label on accent fill | `#ffffff` | `#5e6ad2` | 4.70:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#5e6ad2` | `#08090a` | 4.24:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#4cb782` | `#0b0c0e` | 7.83:1 | pass | status dot plus word |
| danger border on panel | `#eb5757` | `#0b0c0e` | 5.62:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#f7f8f8` | `#5e6ad2` | 4.42:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `le` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a le-badge pill, a centred or left le-h1 clipped white to grey, a quiet lede and two actions: le-cta indigo and le-ghost.
- use le-glow-card for features, with the lit top hairline and hover border brighten.
- use le-pill with an indigo dot for status and le-kbd for shortcuts.

**Don't**

- use a light ground or white cards.
- use a second bright accent; no purple gradients, neon green or hot pink.
- round cards above 12px or make them 24px pill boxes.
- add big fuzzy black shadows or heavy 3D effects on cards.
- use colour emoji, illustrated characters or stock photography.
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
