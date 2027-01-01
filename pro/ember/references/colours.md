# Colour · ember

A warm paper planner with razor grid lines, ember-orange marks and a calendar that shows the day. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the ember skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is warm paper #f7f4ef, panels #fffdf9 with 1px warm hairlines and soft low shadows.
- one accent: ember orange #d9541e for time markers, active pills and small brand moments; deep #a83b0d for text.

Three layers, always in this order:

1. **Raw tokens** (`em-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--em-bg` | `#f7f4ef` | style constant |
| `--em-surface` | `#fffdf9` | raised surface |
| `--em-surface-2` | `#efeae2` | raised surface |
| `--em-ink` | `#1c1917` | headlines and body |
| `--em-ink-2` | `#44403c` | headlines and body |
| `--em-mute` | `#665f58` | labels and captions |
| `--em-line` | `#e5ded4` | hairline |
| `--em-line-strong` | `#cfc5b7` | hairline |
| `--em-ember` | `#d9541e` | style constant |
| `--em-ember-deep` | `#a83b0d` | style constant |
| `--em-on-ember` | `#fffdf9` | style constant |
| `--em-ok` | `#17703e` | success status |
| `--em-warn` | `#8a5300` | warning status |
| `--em-danger` | `#b3261a` | error status |
| `--em-radius` | `8px` | style constant |
| `--em-radius-panel` | `12px` | quiet panel |
| `--em-spring` | `cubic-bezier(.22,1,.36,1)` | style constant |

**No dark theme.** A warm paper planner with razor grid lines, ember-orange marks and a calendar that shows the day; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--em-bg` | `#f7f4ef` | page background |
| `--bg-2` | `--em-surface-2` | `#efeae2` | quiet panels, hover rows, code blocks |
| `--surface` | `--em-surface` | `#fffdf9` | raised surfaces, overlays, toasts |
| `--fg` | `--em-ink` | `#1c1917` | headings and body text |
| `--fg-2` | `--em-ink-2` | `#44403c` | secondary copy, ledes, captions |
| `--muted` | `--em-mute` | `#665f58` | labels, hints, meta |
| `--line` | `--em-line` | `#e5ded4` | hairline separators |
| `--line-2` | `--em-line-strong` | `#cfc5b7` | inputs, hover rows, strong rules |
| `--accent` | `--em-ember` | `#d9541e` | primary action, focus ring, highlight |
| `--accent-fg` | `--em-on-ember` | `#fffdf9` | text on accent fill |
| `--link` | `--em-ember-deep` | `#a83b0d` | text links |
| `--ok` | `--em-ok` | `#17703e` | success status |
| `--warn` | `--em-warn` | `#8a5300` | warning status |
| `--danger` | `--em-danger` | `#b3261a` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#1c1917` | `#f7f4ef` | 15.94:1 | pass |
| secondary on ground | `#44403c` | `#f7f4ef` | 9.36:1 | pass |
| mute on ground | `#665f58` | `#f7f4ef` | 5.73:1 | pass |
| link on ground | `#a83b0d` | `#f7f4ef` | 5.81:1 | pass |
| ok on ground | `#17703e` | `#f7f4ef` | 5.59:1 | pass |
| warn on ground | `#8a5300` | `#f7f4ef` | 5.77:1 | pass |
| danger on ground | `#b3261a` | `#f7f4ef` | 5.97:1 | pass |
| body on panel | `#1c1917` | `#efeae2` | 14.60:1 | pass |
| secondary on panel | `#44403c` | `#efeae2` | 8.58:1 | pass |
| mute on panel | `#665f58` | `#efeae2` | 5.25:1 | pass |
| ok on panel | `#17703e` | `#efeae2` | 5.12:1 | pass |
| warn on panel | `#8a5300` | `#efeae2` | 5.29:1 | pass |
| danger on panel | `#b3261a` | `#efeae2` | 5.47:1 | pass |
| body on surface | `#1c1917` | `#fffdf9` | 17.21:1 | pass |
| secondary on surface | `#44403c` | `#fffdf9` | 10.11:1 | pass |
| mute on surface | `#665f58` | `#fffdf9` | 6.18:1 | pass |
| ok on surface | `#17703e` | `#fffdf9` | 6.04:1 | pass |
| warn on surface | `#8a5300` | `#fffdf9` | 6.23:1 | pass |
| danger on surface | `#b3261a` | `#fffdf9` | 6.44:1 | pass |
| link on surface | `#a83b0d` | `#fffdf9` | 6.27:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#d9541e` | `#f7f4ef` | 3.65:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#17703e` | `#efeae2` | 5.12:1 | pass | status dot plus word |
| danger border on panel | `#b3261a` | `#efeae2` | 5.47:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| label on accent fill | `#fffdf9` | `#d9541e` | 3.95:1 | label below floor: do not set text in this pair |
| ink on accent | `#1c1917` | `#d9541e` | 4.36:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `em` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- keep one ember element per card; the rest stays stone and paper.

**Don't**

- use purple, blue or neon accents.
- use tilted cards or playful offsets.
- use heavy shadows or thick borders.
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
