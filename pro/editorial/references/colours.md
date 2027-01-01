# Colour · editorial

A printed magazine spread that happens to be a website. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the editorial skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- newsprint #f7f4ee and ink #111111 are the whole world; print has no dark mode.
- one crimson accent under about five percent: rubrics, links, folios and the single call to action.
- paper is not a texture: no grain, no torn edges, no fake newsprint photos.
- radius is 0 or 2px; shadows are banned; depth is rules and tonal panels.

Three layers, always in this order:

1. **Raw tokens** (`ed-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--ed-paper` | `#f7f4ee` | page ground |
| `--ed-paper-2` | `#efe9dd` | page ground |
| `--ed-ink` | `#111111` | headlines and body |
| `--ed-ink-2` | `#3d3a34` | headlines and body |
| `--ed-mute` | `#66615a` | labels and captions |
| `--ed-rule` | `#d8d0c4` | hairline rules |
| `--ed-rule-strong` | `#111111` | hairline rules |
| `--ed-accent` | `#b3261e` | accent |
| `--ed-ok` | `#2f6b4f` | success status |
| `--ed-warn` | `#7d5f1a` | warning status |
| `--ed-r` | `2px` | style constant |
| `--ed-ease` | `cubic-bezier(.22,1,.36,1)` | style constant |
| `--ed-serif` | `"Source Serif 4",Charter,Georgia,serif` | style constant |
| `--ed-display` | `"Playfair Display",Georgia,serif` | style constant |
| `--ed-danger` | `#8c1f17` | error status |

**No dark theme.** A printed magazine spread that happens to be a website; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--ed-paper` | `#f7f4ee` | page background |
| `--bg-2` | `--ed-paper-2` | `#efe9dd` | quiet panels, hover rows, code blocks |
| `--surface` | `--ed-paper-2` | `#efe9dd` | raised surfaces, overlays, toasts |
| `--fg` | `--ed-ink` | `#111111` | headings and body text |
| `--fg-2` | `--ed-ink-2` | `#3d3a34` | secondary copy, ledes, captions |
| `--muted` | `--ed-mute` | `#66615a` | labels, hints, meta |
| `--line` | `--ed-rule` | `#d8d0c4` | hairline separators |
| `--line-2` | `--ed-rule-strong` | `#111111` | inputs, hover rows, strong rules |
| `--accent` | `--ed-accent` | `#b3261e` | primary action, focus ring, highlight |
| `--accent-fg` | `--ed-paper` | `#f7f4ee` | text on accent fill |
| `--link` | `--ed-accent` | `#b3261e` | text links |
| `--ok` | `--ed-ok` | `#2f6b4f` | success status |
| `--warn` | `--ed-warn` | `#7d5f1a` | warning status |
| `--danger` | `--ed-danger` | `#8c1f17` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#111111` | `#f7f4ee` | 17.20:1 | pass |
| secondary on ground | `#3d3a34` | `#f7f4ee` | 10.32:1 | pass |
| mute on ground | `#66615a` | `#f7f4ee` | 5.59:1 | pass |
| link on ground | `#b3261e` | `#f7f4ee` | 5.95:1 | pass |
| ok on ground | `#2f6b4f` | `#f7f4ee` | 5.73:1 | pass |
| warn on ground | `#7d5f1a` | `#f7f4ee` | 5.43:1 | pass |
| danger on ground | `#8c1f17` | `#f7f4ee` | 8.23:1 | pass |
| body on panel | `#111111` | `#efe9dd` | 15.62:1 | pass |
| secondary on panel | `#3d3a34` | `#efe9dd` | 9.37:1 | pass |
| mute on panel | `#66615a` | `#efe9dd` | 5.08:1 | pass |
| ok on panel | `#2f6b4f` | `#efe9dd` | 5.21:1 | pass |
| warn on panel | `#7d5f1a` | `#efe9dd` | 4.93:1 | pass |
| danger on panel | `#8c1f17` | `#efe9dd` | 7.48:1 | pass |
| body on surface | `#111111` | `#efe9dd` | 15.62:1 | pass |
| secondary on surface | `#3d3a34` | `#efe9dd` | 9.37:1 | pass |
| mute on surface | `#66615a` | `#efe9dd` | 5.08:1 | pass |
| ok on surface | `#2f6b4f` | `#efe9dd` | 5.21:1 | pass |
| warn on surface | `#7d5f1a` | `#efe9dd` | 4.93:1 | pass |
| danger on surface | `#8c1f17` | `#efe9dd` | 7.48:1 | pass |
| link on surface | `#b3261e` | `#efe9dd` | 5.41:1 | pass |
| label on accent fill | `#f7f4ee` | `#b3261e` | 5.95:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#b3261e` | `#f7f4ee` | 5.95:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#2f6b4f` | `#efe9dd` | 5.21:1 | pass | status dot plus word |
| danger border on panel | `#8c1f17` | `#efe9dd` | 7.48:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#111111` | `#b3261e` | 2.89:1 | label below floor: do not set text in this pair |

### Style-specific measurements

| pair | ratio | ruling |
|---|---|---|
| ink `#111111` on newsprint `#f7f4ee` | 17.20:1 | body and headlines |
| crimson `#b3261e` on newsprint | 5.95:1 | rubrics, links, crimson text |
| crimson `#b3261e` on panel `#efe9dd` | 5.41:1 | rubrics inside tonal panels |
| newsprint on crimson | 5.95:1 | labels on a crimson fill |
| mute `#66615a` on newsprint | 5.59:1 | folios, meta, 16px+ only |

## 5. How the colour budget works

- Ground `ed` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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


**Don't**

- invent a dark theme for a print style.
- use rounded cards above 2px, shadows or gradients.
- add emoji, icon fonts, stock clip art or paper textures.
- use pure black #000000; ink is #111111.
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
