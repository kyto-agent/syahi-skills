# Colour · zox

A dark stage where the product is the only thing lit. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the zox skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- the ground is near-black #000000 and #0a0a0a; light comes from white type and hairlines of white at 10 to 18 percent.
- one product surface per screen: a terminal, a code block, a ledger card, with a lit top edge.
- one accent: white. The primary button is white fill with black label; blue #52a8ff is for links only.
- radius is 6px for controls, 12px for panels; pills are for badges and status only.
- hairlines at rgba(255,255,255,.10) separate everything; shadows are for dialogs and terminals only.
- a single subtle top glow and grid backdrop per page, never neon colour.

Three layers, always in this order:

1. **Raw tokens** (`zx-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--zx-black` | `#000000` | style constant |
| `--zx-raised` | `#0a0a0a` | style constant |
| `--zx-panel` | `#111111` | quiet panel |
| `--zx-overlay` | `#171717` | style constant |
| `--zx-ink` | `#fafafa` | headlines and body |
| `--zx-ink-2` | `#a1a1aa` | headlines and body |
| `--zx-mute` | `#8a8a93` | labels and captions |
| `--zx-line` | `rgba(255,255,255,.10)` | hairline |
| `--zx-line-strong` | `rgba(255,255,255,.18)` | hairline |
| `--zx-accent` | `#fafafa` | accent |
| `--zx-on-accent` | `#000000` | accent |
| `--zx-link` | `#52a8ff` | headlines and body |
| `--zx-ok` | `#3dd68c` | success status |
| `--zx-warn` | `#f5a623` | warning status |
| `--zx-danger` | `#ff6b6b` | error status |
| `--zx-radius` | `6px` | style constant |
| `--zx-radius-panel` | `12px` | quiet panel |
| `--zx-spring` | `cubic-bezier(.16,1,.3,1)` | style constant |

**No dark theme.** A dark stage where the product is the only thing lit; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--zx-black` | `#000000` | page background |
| `--bg-2` | `--zx-panel` | `#111111` | quiet panels, hover rows, code blocks |
| `--surface` | `--zx-raised` | `#0a0a0a` | raised surfaces, overlays, toasts |
| `--fg` | `--zx-ink` | `#fafafa` | headings and body text |
| `--fg-2` | `--zx-ink-2` | `#a1a1aa` | secondary copy, ledes, captions |
| `--muted` | `--zx-mute` | `#8a8a93` | labels, hints, meta |
| `--line` | `--zx-line` | `rgba(255,255,255,.10)` | hairline separators |
| `--line-2` | `--zx-line-strong` | `rgba(255,255,255,.18)` | inputs, hover rows, strong rules |
| `--accent` | `--zx-ink` | `#fafafa` | primary action, focus ring, highlight |
| `--accent-fg` | `--zx-on-accent` | `#000000` | text on accent fill |
| `--link` | `--zx-link` | `#52a8ff` | text links |
| `--ok` | `--zx-ok` | `#3dd68c` | success status |
| `--warn` | `--zx-warn` | `#f5a623` | warning status |
| `--danger` | `--zx-danger` | `#ff6b6b` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#fafafa` | `#000000` | 20.12:1 | pass |
| secondary on ground | `#a1a1aa` | `#000000` | 8.19:1 | pass |
| mute on ground | `#8a8a93` | `#000000` | 6.14:1 | pass |
| link on ground | `#52a8ff` | `#000000` | 8.40:1 | pass |
| ok on ground | `#3dd68c` | `#000000` | 11.20:1 | pass |
| warn on ground | `#f5a623` | `#000000` | 10.36:1 | pass |
| danger on ground | `#ff6b6b` | `#000000` | 7.57:1 | pass |
| body on panel | `#fafafa` | `#111111` | 18.09:1 | pass |
| secondary on panel | `#a1a1aa` | `#111111` | 7.37:1 | pass |
| mute on panel | `#8a8a93` | `#111111` | 5.52:1 | pass |
| ok on panel | `#3dd68c` | `#111111` | 10.07:1 | pass |
| warn on panel | `#f5a623` | `#111111` | 9.32:1 | pass |
| danger on panel | `#ff6b6b` | `#111111` | 6.80:1 | pass |
| body on surface | `#fafafa` | `#0a0a0a` | 18.97:1 | pass |
| secondary on surface | `#a1a1aa` | `#0a0a0a` | 7.72:1 | pass |
| mute on surface | `#8a8a93` | `#0a0a0a` | 5.79:1 | pass |
| ok on surface | `#3dd68c` | `#0a0a0a` | 10.55:1 | pass |
| warn on surface | `#f5a623` | `#0a0a0a` | 9.77:1 | pass |
| danger on surface | `#ff6b6b` | `#0a0a0a` | 7.13:1 | pass |
| link on surface | `#52a8ff` | `#0a0a0a` | 7.92:1 | pass |
| label on accent fill | `#000000` | `#fafafa` | 20.12:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#fafafa` | `#000000` | 20.12:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#3dd68c` | `#111111` | 10.07:1 | pass | status dot plus word |
| danger border on panel | `#ff6b6b` | `#111111` | 6.80:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#fafafa` | `#fafafa` | 1.00:1 | label below floor: do not set text in this pair |

### Style-specific measurements

| pair | ratio | ruling |
|---|---|---|
| ink `#fafafa` on black `#000000` | 20.12:1 | body and headings |
| secondary `#a1a1aa` on black | 8.19:1 | body secondary, ledes |
| mute `#8a8a93` on black | 6.14:1 | 12px mono labels pass |
| link `#52a8ff` on black | 8.40:1 | links on the dark ground |
| link `#52a8ff` on panel `#111111` | 7.56:1 | links inside panels |
| black `#000000` on ink `#fafafa` | 20.12:1 | primary button label |
| border `rgba(255,255,255,.18)` on black | ~1.6:1 | decorative hairline only; inputs pair it with a visible background and label |

## 5. How the colour budget works

- Ground `zx` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a mono badge, a short two-line headline capped at 16ch, one primary and one secondary button.
- put a terminal or product panel in the first screen with real output lines.
- use uppercase 12px Geist Mono for section labels and IDs.
- make the primary action white and every other action outlined or a text link.
- put status in a pill with a dot: Paid, Due, Open.
- use a hairline grid row between sections and a lit top border on cards.
- show install or first-run commands in a terminal with a copy button.

**Don't**

- use a light ground or white cards.
- use purple, indigo or a gradient text headline as the accent.
- round panels above 12px or make white pill buttons.
- add colour emoji, 3D blobs or stock photos.
- use heavy drop shadows on cards.
- use more than one coloured accent.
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
