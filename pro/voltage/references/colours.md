# Colour · voltage

Loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the voltage skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is loud pink #ff90e8 with pure white boxes, 3px black borders and 4 to 6px hard offset shadows.
- yellow #ffc900 is the button and highlight colour; black is ink and band; no other hues besides status.
- display is Archivo Black at -0.02em, often with a bordered inline highlight box around one phrase.
- every panel is a vt-box or vt-receipt: white paper, thick black rule, dotted mono rows.
- buttons physically press into the page: hover lifts 2px, active drops 3px with shadow shrinking.

Three layers, always in this order:

1. **Raw tokens** (`vt-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--vt-bg` | `#ff90e8` | style constant |
| `--vt-surface` | `#ffffff` | raised surface |
| `--vt-surface-2` | `#fff4c2` | raised surface |
| `--vt-ink` | `#111111` | headlines and body |
| `--vt-ink-2` | `#232323` | headlines and body |
| `--vt-mute` | `#3d3d3d` | labels and captions |
| `--vt-line` | `#111111` | hairline |
| `--vt-line-strong` | `#111111` | hairline |
| `--vt-yellow` | `#ffc900` | style constant |
| `--vt-on-yellow` | `#111111` | style constant |
| `--vt-pink` | `#ff90e8` | headlines and body |
| `--vt-on-ink` | `#ffffff` | headlines and body |
| `--vt-ok` | `#0a4a23` | success status |
| `--vt-warn` | `#593300` | warning status |
| `--vt-danger` | `#8a0c12` | error status |
| `--vt-radius` | `4px` | style constant |
| `--vt-radius-panel` | `6px` | quiet panel |
| `--vt-spring` | `cubic-bezier(.2,1,.3,1)` | style constant |

**No dark theme.** Loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--vt-pink` | `#ff90e8` | page background |
| `--bg-2` | `--vt-surface-2` | `#fff4c2` | quiet panels, hover rows, code blocks |
| `--surface` | `--vt-surface` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--vt-ink` | `#111111` | headings and body text |
| `--fg-2` | `--vt-ink-2` | `#232323` | secondary copy, ledes, captions |
| `--muted` | `--vt-mute` | `#3d3d3d` | labels, hints, meta |
| `--line` | `--vt-line` | `#111111` | hairline separators |
| `--line-2` | `--vt-line-strong` | `#111111` | inputs, hover rows, strong rules |
| `--accent` | `--vt-yellow` | `#ffc900` | primary action, focus ring, highlight |
| `--accent-fg` | `--vt-on-yellow` | `#111111` | text on accent fill |
| `--link` | `--vt-ink` | `#111111` | text links |
| `--ok` | `--vt-ok` | `#0a4a23` | success status |
| `--warn` | `--vt-warn` | `#593300` | warning status |
| `--danger` | `--vt-danger` | `#8a0c12` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#111111` | `#ff90e8` | 9.36:1 | pass |
| secondary on ground | `#232323` | `#ff90e8` | 7.79:1 | pass |
| mute on ground | `#3d3d3d` | `#ff90e8` | 5.38:1 | pass |
| link on ground | `#111111` | `#ff90e8` | 9.36:1 | pass |
| ok on ground | `#0a4a23` | `#ff90e8` | 5.16:1 | pass |
| warn on ground | `#593300` | `#ff90e8` | 5.48:1 | pass |
| danger on ground | `#8a0c12` | `#ff90e8` | 4.86:1 | pass |
| body on panel | `#111111` | `#fff4c2` | 17.06:1 | pass |
| secondary on panel | `#232323` | `#fff4c2` | 14.20:1 | pass |
| mute on panel | `#3d3d3d` | `#fff4c2` | 9.81:1 | pass |
| ok on panel | `#0a4a23` | `#fff4c2` | 9.41:1 | pass |
| warn on panel | `#593300` | `#fff4c2` | 9.99:1 | pass |
| danger on panel | `#8a0c12` | `#fff4c2` | 8.86:1 | pass |
| body on surface | `#111111` | `#ffffff` | 18.88:1 | pass |
| secondary on surface | `#232323` | `#ffffff` | 15.72:1 | pass |
| mute on surface | `#3d3d3d` | `#ffffff` | 10.86:1 | pass |
| ok on surface | `#0a4a23` | `#ffffff` | 10.41:1 | pass |
| warn on surface | `#593300` | `#ffffff` | 11.06:1 | pass |
| danger on surface | `#8a0c12` | `#ffffff` | 9.80:1 | pass |
| link on surface | `#111111` | `#ffffff` | 18.88:1 | pass |
| label on accent fill | `#111111` | `#ffc900` | 12.24:1 | pass |
| ink on accent | `#111111` | `#ffc900` | 12.24:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#ffc900` | `#ff90e8` | 1.31:1 | below 3:1 | 2px outline, must be visible |
| ok dot on panel | `#0a4a23` | `#fff4c2` | 9.41:1 | pass | status dot plus word |
| danger border on panel | `#8a0c12` | `#fff4c2` | 8.86:1 | pass | error borders and text |

## 5. How the colour budget works

- Ground `vt` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a yellow kicker pill, a huge headline with one boxed phrase and two chunky buttons.
- close with a black band and yellow button.

**Don't**

- soften the borders or remove the offset shadow from boxes and buttons.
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
