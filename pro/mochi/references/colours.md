# Colour · mochi

Soft, warm and alive on a cream page, still a real product site. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the mochi skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- warm cream ground #fffbf5, white cards and tinted #fff4d6 / #e7f9f2 / #ffe9ee / #e8f2ff panels; ink is warm plum #1f1633, never grey.
- one action colour: berry #e11d48 for primary buttons and #c21a3d for berry text on cream; yuzu #ffc53d is a highlight, never a button fill with white text.
- hapy is a tone, not a style: colour comes from soft tints and small accents, not from outlines, stickers or confetti.
- geometry is soft: 14px controls, 22px cards, 1px warm hairline borders, layered soft shadows; no 2px ink outlines, no hard offset shadows, no rotated elements.
- motion is a gentle spring: straight-up 3px lift on hover, soft press scale, slow drift on blurred tint auras; nothing bounces, wiggles or confetti-fires.
- tints code meaning: yuzu for highlight, mint for success and calm, blush for warm callouts, sky for neutral info; ink stays on every tinted fill.
- the palette is warm at every tier: cream page, light mode only; motion always sits behind the reduced-motion guard.

Three layers, always in this order:

1. **Raw tokens** (`mc-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--mc-cream` | `#fffbf5` | style constant |
| `--mc-paper` | `#fff5ea` | page ground |
| `--mc-white` | `#ffffff` | style constant |
| `--mc-ink` | `#1f1633` | headlines and body |
| `--mc-ink-2` | `#5b4d70` | headlines and body |
| `--mc-mute` | `#6f6482` | labels and captions |
| `--mc-line` | `#f1e5d8` | hairline |
| `--mc-line-strong` | `#e2d1bf` | hairline |
| `--mc-berry` | `#c21a3d` | style constant |
| `--mc-berry-fill` | `#e11d48` | style constant |
| `--mc-on-berry` | `#ffffff` | style constant |
| `--mc-yuzu` | `#ffc53d` | style constant |
| `--mc-tint-yuzu` | `#fff4d6` | style constant |
| `--mc-tint-mint` | `#e7f9f2` | style constant |
| `--mc-tint-blush` | `#ffe9ee` | style constant |
| `--mc-tint-sky` | `#e8f2ff` | style constant |
| `--mc-ok` | `#17804f` | success status |
| `--mc-warn` | `#a1550a` | warning status |
| `--mc-danger` | `#c9243f` | error status |
| `--mc-radius` | `14px` | style constant |
| `--mc-radius-panel` | `22px` | quiet panel |
| `--mc-spring` | `cubic-bezier(.34,1.56,.64,1)` | style constant |
| `--mc-spring-soft` | `cubic-bezier(.22,1.2,.36,1)` | style constant |

**No dark theme.** Soft, warm and alive on a cream page, still a real product site; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--mc-cream` | `#fffbf5` | page background |
| `--bg-2` | `--mc-paper` | `#fff5ea` | quiet panels, hover rows, code blocks |
| `--surface` | `--mc-white` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--mc-ink` | `#1f1633` | headings and body text |
| `--fg-2` | `--mc-ink-2` | `#5b4d70` | secondary copy, ledes, captions |
| `--muted` | `--mc-mute` | `#6f6482` | labels, hints, meta |
| `--line` | `--mc-line` | `#f1e5d8` | hairline separators |
| `--line-2` | `--mc-line-strong` | `#e2d1bf` | inputs, hover rows, strong rules |
| `--accent` | `--mc-berry` | `#c21a3d` | primary action, focus ring, highlight |
| `--accent-fg` | `--mc-on-berry` | `#ffffff` | text on accent fill |
| `--link` | `--mc-berry` | `#c21a3d` | text links |
| `--ok` | `--mc-ok` | `#17804f` | success status |
| `--warn` | `--mc-warn` | `#a1550a` | warning status |
| `--danger` | `--mc-danger` | `#c9243f` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#1f1633` | `#fffbf5` | 16.68:1 | pass |
| secondary on ground | `#5b4d70` | `#fffbf5` | 7.43:1 | pass |
| mute on ground | `#6f6482` | `#fffbf5` | 5.33:1 | pass |
| link on ground | `#c21a3d` | `#fffbf5` | 5.80:1 | pass |
| ok on ground | `#17804f` | `#fffbf5` | 4.81:1 | pass |
| warn on ground | `#a1550a` | `#fffbf5` | 5.33:1 | pass |
| danger on ground | `#c9243f` | `#fffbf5` | 5.35:1 | pass |
| body on panel | `#1f1633` | `#fff5ea` | 15.97:1 | pass |
| secondary on panel | `#5b4d70` | `#fff5ea` | 7.12:1 | pass |
| mute on panel | `#6f6482` | `#fff5ea` | 5.10:1 | pass |
| ok on panel | `#17804f` | `#fff5ea` | 4.60:1 | pass |
| warn on panel | `#a1550a` | `#fff5ea` | 5.11:1 | pass |
| danger on panel | `#c9243f` | `#fff5ea` | 5.12:1 | pass |
| body on surface | `#1f1633` | `#ffffff` | 17.20:1 | pass |
| secondary on surface | `#5b4d70` | `#ffffff` | 7.66:1 | pass |
| mute on surface | `#6f6482` | `#ffffff` | 5.50:1 | pass |
| ok on surface | `#17804f` | `#ffffff` | 4.96:1 | pass |
| warn on surface | `#a1550a` | `#ffffff` | 5.50:1 | pass |
| danger on surface | `#c9243f` | `#ffffff` | 5.52:1 | pass |
| link on surface | `#c21a3d` | `#ffffff` | 5.98:1 | pass |
| label on accent fill | `#ffffff` | `#c21a3d` | 5.98:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#c21a3d` | `#fffbf5` | 5.80:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#17804f` | `#fff5ea` | 4.60:1 | pass | status dot plus word |
| danger border on panel | `#c9243f` | `#fff5ea` | 5.12:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#1f1633` | `#c21a3d` | 2.87:1 | label below floor: do not set text in this pair |

### Style-specific measurements

| pair | ratio | ruling |
|---|---|---|
| ink `#1f1633` on cream `#fffbf5` | 16.68:1 | body and headings |
| ink-2 `#5b4d70` on cream | 7.43:1 | ledes and secondary copy |
| mute `#6f6482` on cream | 5.33:1 | labels and meta, 12px and up |
| berry `#c21a3d` on cream | 5.80:1 | link and accent text |
| white on berry fill `#e11d48` | 4.70:1 | primary button label at 16px 600 |
| ink `#1f1633` on tint yuzu `#fff4d6` | 15.70:1 | text on tinted cards |
| ink-2 `#5b4d70` on tint mint `#e7f9f2` | 7.02:1 | muted copy on mint |
| ok `#17804f` on tint mint | 4.54:1 | success text |
| white on yuzu `#ffc53d` | 1.58:1 | fails: always use ink on yuzu |

## 5. How the colour budget works

- Ground `mc` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- place two or three blurred tint auras behind the hero only, never behind body copy.
- give the primary button berry fill, white label and a soft hover brighten; secondary is white with a hairline border that warms to yuzu tint.
- use mc-band for the closing call to action, with a yuzu button on the dark plum ground.

**Don't**

- turn the product into a cartoon: no mascots, no clip art, no comic lettering, no emoji bullets.
- use ink outlines, hard offset shadows, tilted stickers, confetti or wiggle animations.
- use more than four tint hues on one screen or make pastel fills carry white text.
- use cold greys or a pure white page ground.
- use sharp 0 to 4px corners on buttons or cards.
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
