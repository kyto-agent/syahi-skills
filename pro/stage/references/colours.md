# Colour · stage

A violet theatre: deep stage ground, floating gradient orbs, glass cards and a gradient closing band. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the stage skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is deep violet #140f2b with #1d1640 surfaces, white-alpha hairlines and lilac text.
- accent is the violet ramp #7c3aed to #a78bfa with cyan and amber used only inside floating orbs.
- display is Sora 700 with a white-to-lilac clipped gradient; body is Inter; mono for tags and ids.
- cards are glass: a top white-alpha gradient over surface, 1px alpha border, soft lift on hover.

Three layers, always in this order:

1. **Raw tokens** (`st-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--st-bg` | `#140f2b` | style constant |
| `--st-surface` | `#1d1640` | raised surface |
| `--st-surface-2` | `#261d52` | raised surface |
| `--st-overlay` | `#2e2462` | style constant |
| `--st-ink` | `#f7f4ff` | headlines and body |
| `--st-ink-2` | `#c9c0ea` | headlines and body |
| `--st-mute` | `#9a8fc4` | labels and captions |
| `--st-line` | `rgba(255,255,255,.12)` | hairline |
| `--st-line-strong` | `rgba(255,255,255,.22)` | hairline |
| `--st-violet` | `#7c3aed` | style constant |
| `--st-violet-hi` | `#a78bfa` | style constant |
| `--st-on-violet` | `#ffffff` | style constant |
| `--st-link` | `#c4b5fd` | headlines and body |
| `--st-lilac` | `#e9d5ff` | style constant |
| `--st-cyan` | `#67e8f9` | style constant |
| `--st-ok` | `#4ade80` | success status |
| `--st-warn` | `#fbbf24` | warning status |
| `--st-danger` | `#fb7185` | error status |
| `--st-radius` | `12px` | style constant |
| `--st-radius-panel` | `20px` | quiet panel |
| `--st-spring` | `cubic-bezier(.34,1.56,.64,1)` | style constant |

**No dark theme.** A violet theatre: deep stage ground, floating gradient orbs, glass cards and a gradient closing band; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--st-bg` | `#140f2b` | page background |
| `--bg-2` | `--st-surface-2` | `#261d52` | quiet panels, hover rows, code blocks |
| `--surface` | `--st-surface` | `#1d1640` | raised surfaces, overlays, toasts |
| `--fg` | `--st-ink` | `#f7f4ff` | headings and body text |
| `--fg-2` | `--st-ink-2` | `#c9c0ea` | secondary copy, ledes, captions |
| `--muted` | `--st-mute` | `#9a8fc4` | labels, hints, meta |
| `--line` | `--st-line` | `rgba(255,255,255,.12)` | hairline separators |
| `--line-2` | `--st-line-strong` | `rgba(255,255,255,.22)` | inputs, hover rows, strong rules |
| `--accent` | `--st-violet` | `#7c3aed` | primary action, focus ring, highlight |
| `--accent-fg` | `--st-on-violet` | `#ffffff` | text on accent fill |
| `--link` | `--st-link` | `#c4b5fd` | text links |
| `--ok` | `--st-ok` | `#4ade80` | success status |
| `--warn` | `--st-warn` | `#fbbf24` | warning status |
| `--danger` | `--st-danger` | `#fb7185` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#f7f4ff` | `#140f2b` | 17.07:1 | pass |
| secondary on ground | `#c9c0ea` | `#140f2b` | 10.78:1 | pass |
| mute on ground | `#9a8fc4` | `#140f2b` | 6.27:1 | pass |
| link on ground | `#c4b5fd` | `#140f2b` | 10.04:1 | pass |
| ok on ground | `#4ade80` | `#140f2b` | 10.64:1 | pass |
| warn on ground | `#fbbf24` | `#140f2b` | 11.10:1 | pass |
| danger on ground | `#fb7185` | `#140f2b` | 6.89:1 | pass |
| body on panel | `#f7f4ff` | `#261d52` | 14.01:1 | pass |
| secondary on panel | `#c9c0ea` | `#261d52` | 8.85:1 | pass |
| mute on panel | `#9a8fc4` | `#261d52` | 5.14:1 | pass |
| ok on panel | `#4ade80` | `#261d52` | 8.73:1 | pass |
| warn on panel | `#fbbf24` | `#261d52` | 9.12:1 | pass |
| danger on panel | `#fb7185` | `#261d52` | 5.65:1 | pass |
| body on surface | `#f7f4ff` | `#1d1640` | 15.58:1 | pass |
| secondary on surface | `#c9c0ea` | `#1d1640` | 9.84:1 | pass |
| mute on surface | `#9a8fc4` | `#1d1640` | 5.72:1 | pass |
| ok on surface | `#4ade80` | `#1d1640` | 9.71:1 | pass |
| warn on surface | `#fbbf24` | `#1d1640` | 10.14:1 | pass |
| danger on surface | `#fb7185` | `#1d1640` | 6.29:1 | pass |
| link on surface | `#c4b5fd` | `#1d1640` | 9.17:1 | pass |
| label on accent fill | `#ffffff` | `#7c3aed` | 5.70:1 | pass |
| ink on accent | `#f7f4ff` | `#7c3aed` | 5.25:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#7c3aed` | `#140f2b` | 3.25:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#4ade80` | `#261d52` | 8.73:1 | pass | status dot plus word |
| danger border on panel | `#fb7185` | `#261d52` | 5.65:1 | pass | error borders and text |

## 5. How the colour budget works

- Ground `st` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- use st-tag mono pills for step labels.
- close with the violet gradient band and white button.

**Don't**

- add more than three orbs or bright saturated card fills.
- use hard borders or offset shadows.
- set headlines flat without the gradient.
- animate cards on scroll.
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
