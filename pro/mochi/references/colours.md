# Colour · mochi

Colour and bounce on a warm cream page, still a real product site. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the mochi skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- warm cream ground #fff9f2 and white cards; ink is purple-brown #241b2f, never grey.
- a fruit palette: berry #c41f45 is the action, yuzu #ffc93c, matcha #2fb67a, sky #3d8bff, grape #8b5cf6 and mint are supporting colours.
- colour carries joy but not everything at once: one dominating fruit colour per section, ink for type.
- chunky geometry: 14px controls, 24px cards, 2px ink outlines and a hard offset shadow on hero/card elements.
- motion is always under the reduced-motion guard; nothing essential depends on it.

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
| `--mc-cream` | `#fff9f2` | style constant |
| `--mc-paper` | `#fff3e6` | page ground |
| `--mc-white` | `#ffffff` | style constant |
| `--mc-ink` | `#241b2f` | headlines and body |
| `--mc-ink-2` | `#5b4b6b` | headlines and body |
| `--mc-mute` | `#75637f` | labels and captions |
| `--mc-line` | `#f0e2d4` | hairline |
| `--mc-line-strong` | `#e3cdb8` | hairline |
| `--mc-berry` | `#c41f45` | style constant |
| `--mc-berry-fill` | `#e11d48` | style constant |
| `--mc-on-berry` | `#ffffff` | style constant |
| `--mc-yuzu` | `#ffc93c` | style constant |
| `--mc-matcha` | `#2fb67a` | style constant |
| `--mc-sky` | `#3d8bff` | style constant |
| `--mc-grape` | `#8b5cf6` | style constant |
| `--mc-tangerine` | `#ff8a3d` | style constant |
| `--mc-mint` | `#8ee0c0` | style constant |
| `--mc-blush` | `#ffd6e0` | style constant |
| `--mc-ok` | `#17804f` | success status |
| `--mc-warn` | `#a1550a` | warning status |
| `--mc-danger` | `#c9243f` | error status |
| `--mc-radius` | `14px` | style constant |
| `--mc-radius-panel` | `24px` | quiet panel |
| `--mc-spring` | `cubic-bezier(.34,1.56,.64,1)` | style constant |
| `--mc-spring-soft` | `cubic-bezier(.22,1.2,.36,1)` | style constant |

**No dark theme.** Colour and bounce on a warm cream page, still a real product site; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--mc-cream` | `#fff9f2` | page background |
| `--bg-2` | `--mc-paper` | `#fff3e6` | quiet panels, hover rows, code blocks |
| `--surface` | `--mc-white` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--mc-ink` | `#241b2f` | headings and body text |
| `--fg-2` | `--mc-ink-2` | `#5b4b6b` | secondary copy, ledes, captions |
| `--muted` | `--mc-mute` | `#75637f` | labels, hints, meta |
| `--line` | `--mc-line` | `#f0e2d4` | hairline separators |
| `--line-2` | `--mc-line-strong` | `#e3cdb8` | inputs, hover rows, strong rules |
| `--accent` | `--mc-berry` | `#c41f45` | primary action, focus ring, highlight |
| `--accent-fg` | `--mc-on-berry` | `#ffffff` | text on accent fill |
| `--link` | `--mc-berry` | `#c41f45` | text links |
| `--ok` | `--mc-ok` | `#17804f` | success status |
| `--warn` | `--mc-warn` | `#a1550a` | warning status |
| `--danger` | `--mc-danger` | `#c9243f` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#241b2f` | `#fff9f2` | 15.78:1 | pass |
| secondary on ground | `#5b4b6b` | `#fff9f2` | 7.54:1 | pass |
| mute on ground | `#75637f` | `#fff9f2` | 5.22:1 | pass |
| link on ground | `#c41f45` | `#fff9f2` | 5.53:1 | pass |
| ok on ground | `#17804f` | `#fff9f2` | 4.74:1 | pass |
| warn on ground | `#a1550a` | `#fff9f2` | 5.26:1 | pass |
| danger on ground | `#c9243f` | `#fff9f2` | 5.27:1 | pass |
| body on panel | `#241b2f` | `#fff3e6` | 15.10:1 | pass |
| secondary on panel | `#5b4b6b` | `#fff3e6` | 7.21:1 | pass |
| mute on panel | `#75637f` | `#fff3e6` | 4.99:1 | pass |
| ok on panel | `#17804f` | `#fff3e6` | 4.54:1 | pass |
| warn on panel | `#a1550a` | `#fff3e6` | 5.03:1 | pass |
| danger on panel | `#c9243f` | `#fff3e6` | 5.05:1 | pass |
| body on surface | `#241b2f` | `#ffffff` | 16.50:1 | pass |
| secondary on surface | `#5b4b6b` | `#ffffff` | 7.88:1 | pass |
| mute on surface | `#75637f` | `#ffffff` | 5.46:1 | pass |
| ok on surface | `#17804f` | `#ffffff` | 4.96:1 | pass |
| warn on surface | `#a1550a` | `#ffffff` | 5.50:1 | pass |
| danger on surface | `#c9243f` | `#ffffff` | 5.52:1 | pass |
| link on surface | `#c41f45` | `#ffffff` | 5.79:1 | pass |
| label on accent fill | `#ffffff` | `#c41f45` | 5.79:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#c41f45` | `#fff9f2` | 5.53:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#17804f` | `#fff3e6` | 4.54:1 | pass | status dot plus word |
| danger border on panel | `#c9243f` | `#fff3e6` | 5.05:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#241b2f` | `#c41f45` | 2.85:1 | label below floor: do not set text in this pair |

### Style-specific measurements

| pair | ratio | ruling |
|---|---|---|
| ink `#241b2f` on cream `#fff9f2` | 15.78:1 | body and headings |
| berry ink `#c41f45` on cream | 5.53:1 | link and accent text |
| berry ink `#c41f45` on panel `#fff3e6` | 5.29:1 | accent text inside panels |
| white on berry fill `#e11d48` | 4.70:1 | primary button label at 16px 600 |
| ink `#241b2f` on yuzu `#ffc93c` | 10.74:1 | text on the yuzu band |
| ink `#241b2f` on mint `#8ee0c0` | 10.66:1 | text on mint cards |
| white on matcha `#2fb67a` | 2.59:1 | fails: always use ink on matcha instead |
| white on sky `#3d8bff` | 3.31:1 | fails below 4.5 for small text: ink labels on pastel sky |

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

- use sticker badges and chunky cards with hard ink shadows for features and pricing.
- give the primary button berry fill and a squish on press.
- keep a consistent ink outline and rounded geometry on every surface.

**Don't**

- add emoji to headings, buttons or bullets.
- use cold greys or white page grounds.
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
