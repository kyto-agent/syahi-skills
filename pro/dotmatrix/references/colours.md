# Colour · dotmatrix

A monochrome hardware interface: dot-matrix display, red indicator, os widget frames and barcode rules. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the dotmatrix skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- pure white ground with a faint dot grid; black 2px frames and 0px corners anywhere.
- one colour: indicator red #d71921 for squares, dots and single accents on a monochrome page.
- rules are hard: 2px solid ink borders, 1px dotted separators, black bands with white type.

Three layers, always in this order:

1. **Raw tokens** (`dt-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--dt-bg` | `#ffffff` | style constant |
| `--dt-surface` | `#f4f4f4` | raised surface |
| `--dt-surface-2` | `#ebebeb` | raised surface |
| `--dt-ink` | `#000000` | headlines and body |
| `--dt-ink-2` | `#2b2b2b` | headlines and body |
| `--dt-mute` | `#595959` | labels and captions |
| `--dt-line` | `#d6d6d6` | hairline |
| `--dt-line-strong` | `#9c9c9c` | hairline |
| `--dt-red` | `#d71921` | accent |
| `--dt-on-red` | `#ffffff` | accent |
| `--dt-link` | `#b30f16` | headlines and body |
| `--dt-ok` | `#147a3c` | success status |
| `--dt-warn` | `#8a5300` | warning status |
| `--dt-danger` | `#c4161d` | error status |
| `--dt-radius` | `0px` | style constant |
| `--dt-radius-panel` | `0px` | quiet panel |
| `--dt-spring` | `cubic-bezier(.2,1,.3,1)` | style constant |

**No dark theme.** A monochrome hardware interface: dot-matrix display, red indicator, os widget frames and barcode rules; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--dt-bg` | `#ffffff` | page background |
| `--bg-2` | `--dt-surface-2` | `#ebebeb` | quiet panels, hover rows, code blocks |
| `--surface` | `--dt-surface` | `#f4f4f4` | raised surfaces, overlays, toasts |
| `--fg` | `--dt-ink` | `#000000` | headings and body text |
| `--fg-2` | `--dt-ink-2` | `#2b2b2b` | secondary copy, ledes, captions |
| `--muted` | `--dt-mute` | `#595959` | labels, hints, meta |
| `--line` | `--dt-line` | `#d6d6d6` | hairline separators |
| `--line-2` | `--dt-line-strong` | `#9c9c9c` | inputs, hover rows, strong rules |
| `--accent` | `--dt-red` | `#d71921` | primary action, focus ring, highlight |
| `--accent-fg` | `--dt-on-red` | `#ffffff` | text on accent fill |
| `--link` | `--dt-link` | `#b30f16` | text links |
| `--ok` | `--dt-ok` | `#147a3c` | success status |
| `--warn` | `--dt-warn` | `#8a5300` | warning status |
| `--danger` | `--dt-danger` | `#c4161d` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#000000` | `#ffffff` | 21.00:1 | pass |
| secondary on ground | `#2b2b2b` | `#ffffff` | 14.16:1 | pass |
| mute on ground | `#595959` | `#ffffff` | 7.00:1 | pass |
| link on ground | `#b30f16` | `#ffffff` | 7.01:1 | pass |
| ok on ground | `#147a3c` | `#ffffff` | 5.41:1 | pass |
| warn on ground | `#8a5300` | `#ffffff` | 6.33:1 | pass |
| danger on ground | `#c4161d` | `#ffffff` | 6.04:1 | pass |
| body on panel | `#000000` | `#ebebeb` | 17.62:1 | pass |
| secondary on panel | `#2b2b2b` | `#ebebeb` | 11.88:1 | pass |
| mute on panel | `#595959` | `#ebebeb` | 5.88:1 | pass |
| ok on panel | `#147a3c` | `#ebebeb` | 4.54:1 | pass |
| warn on panel | `#8a5300` | `#ebebeb` | 5.31:1 | pass |
| danger on panel | `#c4161d` | `#ebebeb` | 5.06:1 | pass |
| body on surface | `#000000` | `#f4f4f4` | 19.09:1 | pass |
| secondary on surface | `#2b2b2b` | `#f4f4f4` | 12.87:1 | pass |
| mute on surface | `#595959` | `#f4f4f4` | 6.37:1 | pass |
| ok on surface | `#147a3c` | `#f4f4f4` | 4.92:1 | pass |
| warn on surface | `#8a5300` | `#f4f4f4` | 5.75:1 | pass |
| danger on surface | `#c4161d` | `#f4f4f4` | 5.49:1 | pass |
| link on surface | `#b30f16` | `#f4f4f4` | 6.37:1 | pass |
| label on accent fill | `#ffffff` | `#d71921` | 5.18:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#d71921` | `#ffffff` | 5.18:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#147a3c` | `#ebebeb` | 4.54:1 | pass | status dot plus word |
| danger border on panel | `#c4161d` | `#ebebeb` | 5.06:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#000000` | `#d71921` | 4.05:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `dt` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a dot-grid hero, a mono kicker with red square and a dot-matrix headline.
- use dt-frame for panels that hold lists or settings.
- close with a black band and white buttons.

**Don't**

- use gradients or a second colour.
- use soft shadows or glow effects.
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
