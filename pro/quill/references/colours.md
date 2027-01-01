# Colour · quill

A quiet literary page: paper ground, serif display, an index of hairlines and one deep green ink. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the quill skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is paper #fbfaf7 with white cards, 1px warm hairlines and almost no shadow.
- one ink accent: deep green #2d5a46 for links, kickers and the short rule under the title.
- whitespace and measure do the work: essays cap at 62ch with a drop cap on the first paragraph.
- motion is a quiet 160ms colour change; nothing moves, lifts or loops.

Three layers, always in this order:

1. **Raw tokens** (`ql-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--ql-bg` | `#fbfaf7` | style constant |
| `--ql-surface` | `#ffffff` | raised surface |
| `--ql-surface-2` | `#f3f0e9` | raised surface |
| `--ql-ink` | `#171717` | headlines and body |
| `--ql-ink-2` | `#404040` | headlines and body |
| `--ql-mute` | `#635f59` | labels and captions |
| `--ql-line` | `#e6e1d7` | hairline |
| `--ql-line-strong` | `#cbc4b5` | hairline |
| `--ql-green` | `#2d5a46` | deep green band |
| `--ql-green-deep` | `#204234` | deep green band |
| `--ql-on-green` | `#fbfaf7` | deep green band |
| `--ql-ok` | `#1a7a44` | success status |
| `--ql-warn` | `#8a5300` | warning status |
| `--ql-danger` | `#b3261a` | error status |
| `--ql-radius` | `6px` | style constant |
| `--ql-radius-panel` | `10px` | quiet panel |
| `--ql-spring` | `cubic-bezier(.22,1,.36,1)` | style constant |

**No dark theme.** A quiet literary page: paper ground, serif display, an index of hairlines and one deep green ink; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--ql-bg` | `#fbfaf7` | page background |
| `--bg-2` | `--ql-surface-2` | `#f3f0e9` | quiet panels, hover rows, code blocks |
| `--surface` | `--ql-surface` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--ql-ink` | `#171717` | headings and body text |
| `--fg-2` | `--ql-ink-2` | `#404040` | secondary copy, ledes, captions |
| `--muted` | `--ql-mute` | `#635f59` | labels, hints, meta |
| `--line` | `--ql-line` | `#e6e1d7` | hairline separators |
| `--line-2` | `--ql-line-strong` | `#cbc4b5` | inputs, hover rows, strong rules |
| `--accent` | `--ql-green` | `#2d5a46` | primary action, focus ring, highlight |
| `--accent-fg` | `--ql-on-green` | `#fbfaf7` | text on accent fill |
| `--link` | `--ql-green-deep` | `#204234` | text links |
| `--ok` | `--ql-ok` | `#1a7a44` | success status |
| `--warn` | `--ql-warn` | `#8a5300` | warning status |
| `--danger` | `--ql-danger` | `#b3261a` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#171717` | `#fbfaf7` | 17.18:1 | pass |
| secondary on ground | `#404040` | `#fbfaf7` | 9.93:1 | pass |
| mute on ground | `#635f59` | `#fbfaf7` | 6.08:1 | pass |
| link on ground | `#204234` | `#fbfaf7` | 10.64:1 | pass |
| ok on ground | `#1a7a44` | `#fbfaf7` | 5.14:1 | pass |
| warn on ground | `#8a5300` | `#fbfaf7` | 6.06:1 | pass |
| danger on ground | `#b3261a` | `#fbfaf7` | 6.27:1 | pass |
| body on panel | `#171717` | `#f3f0e9` | 15.75:1 | pass |
| secondary on panel | `#404040` | `#f3f0e9` | 9.11:1 | pass |
| mute on panel | `#635f59` | `#f3f0e9` | 5.57:1 | pass |
| ok on panel | `#1a7a44` | `#f3f0e9` | 4.72:1 | pass |
| warn on panel | `#8a5300` | `#f3f0e9` | 5.56:1 | pass |
| danger on panel | `#b3261a` | `#f3f0e9` | 5.75:1 | pass |
| body on surface | `#171717` | `#ffffff` | 17.93:1 | pass |
| secondary on surface | `#404040` | `#ffffff` | 10.37:1 | pass |
| mute on surface | `#635f59` | `#ffffff` | 6.34:1 | pass |
| ok on surface | `#1a7a44` | `#ffffff` | 5.37:1 | pass |
| warn on surface | `#8a5300` | `#ffffff` | 6.33:1 | pass |
| danger on surface | `#b3261a` | `#ffffff` | 6.54:1 | pass |
| link on surface | `#204234` | `#ffffff` | 11.11:1 | pass |
| label on accent fill | `#fbfaf7` | `#2d5a46` | 7.56:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#2d5a46` | `#fbfaf7` | 7.56:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#1a7a44` | `#f3f0e9` | 4.72:1 | pass | status dot plus word |
| danger border on panel | `#b3261a` | `#f3f0e9` | 5.75:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#171717` | `#2d5a46` | 2.27:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `ql` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a centred serif title, an italic word, a short green rule and a one-sentence lede.

**Don't**

- use drop shadows or thick borders.
- use bright saturated colours.
- crowd the page with cards.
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
