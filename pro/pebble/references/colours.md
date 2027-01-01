# Colour · pebble

A calm personal workspace with warm blush ground, floating pebbles, sticker chips and soft lifted cards. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the pebble skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground is warm blush #fff8f3 with white cards, 1px warm borders and two-layer soft shadows.
- violet #6c4cf1 is the action colour; peach, mint, sky and lemon tints carry stickers and small tiles.
- the artifact is a friendly task or invoice card with coloured initial tiles and status pills.
- asymmetric pebble blobs float behind the hero only, softly blurred, never behind body text.

Three layers, always in this order:

1. **Raw tokens** (`pb-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--pb-bg` | `#fff8f3` | style constant |
| `--pb-surface` | `#ffffff` | raised surface |
| `--pb-surface-2` | `#f6efe9` | raised surface |
| `--pb-ink` | `#1e1b2e` | headlines and body |
| `--pb-ink-2` | `#4f4a63` | headlines and body |
| `--pb-mute` | `#686078` | labels and captions |
| `--pb-line` | `#ece2d9` | hairline |
| `--pb-line-strong` | `#d8c9bc` | hairline |
| `--pb-violet` | `#6c4cf1` | style constant |
| `--pb-violet-deep` | `#5334cc` | style constant |
| `--pb-on-violet` | `#ffffff` | style constant |
| `--pb-peach` | `#ffd9c2` | style constant |
| `--pb-mint` | `#c9f2e2` | style constant |
| `--pb-sky` | `#d6e8ff` | style constant |
| `--pb-lemon` | `#fff0b8` | style constant |
| `--pb-ok` | `#157a45` | success status |
| `--pb-warn` | `#8a5300` | warning status |
| `--pb-danger` | `#b3261a` | error status |
| `--pb-radius` | `14px` | style constant |
| `--pb-radius-panel` | `20px` | quiet panel |
| `--pb-spring` | `cubic-bezier(.34,1.56,.64,1)` | style constant |

**No dark theme.** A calm personal workspace with warm blush ground, floating pebbles, sticker chips and soft lifted cards; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--pb-bg` | `#fff8f3` | page background |
| `--bg-2` | `--pb-surface-2` | `#f6efe9` | quiet panels, hover rows, code blocks |
| `--surface` | `--pb-surface` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--pb-ink` | `#1e1b2e` | headings and body text |
| `--fg-2` | `--pb-ink-2` | `#4f4a63` | secondary copy, ledes, captions |
| `--muted` | `--pb-mute` | `#686078` | labels, hints, meta |
| `--line` | `--pb-line` | `#ece2d9` | hairline separators |
| `--line-2` | `--pb-line-strong` | `#d8c9bc` | inputs, hover rows, strong rules |
| `--accent` | `--pb-violet` | `#6c4cf1` | primary action, focus ring, highlight |
| `--accent-fg` | `--pb-on-violet` | `#ffffff` | text on accent fill |
| `--link` | `--pb-violet-deep` | `#5334cc` | text links |
| `--ok` | `--pb-ok` | `#157a45` | success status |
| `--warn` | `--pb-warn` | `#8a5300` | warning status |
| `--danger` | `--pb-danger` | `#b3261a` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#1e1b2e` | `#fff8f3` | 15.96:1 | pass |
| secondary on ground | `#4f4a63` | `#fff8f3` | 8.01:1 | pass |
| mute on ground | `#686078` | `#fff8f3` | 5.65:1 | pass |
| link on ground | `#5334cc` | `#fff8f3` | 7.31:1 | pass |
| ok on ground | `#157a45` | `#fff8f3` | 5.12:1 | pass |
| warn on ground | `#8a5300` | `#fff8f3` | 6.02:1 | pass |
| danger on ground | `#b3261a` | `#fff8f3` | 6.22:1 | pass |
| body on panel | `#1e1b2e` | `#f6efe9` | 14.74:1 | pass |
| secondary on panel | `#4f4a63` | `#f6efe9` | 7.40:1 | pass |
| mute on panel | `#686078` | `#f6efe9` | 5.22:1 | pass |
| ok on panel | `#157a45` | `#f6efe9` | 4.73:1 | pass |
| warn on panel | `#8a5300` | `#f6efe9` | 5.56:1 | pass |
| danger on panel | `#b3261a` | `#f6efe9` | 5.75:1 | pass |
| body on surface | `#1e1b2e` | `#ffffff` | 16.78:1 | pass |
| secondary on surface | `#4f4a63` | `#ffffff` | 8.43:1 | pass |
| mute on surface | `#686078` | `#ffffff` | 5.94:1 | pass |
| ok on surface | `#157a45` | `#ffffff` | 5.38:1 | pass |
| warn on surface | `#8a5300` | `#ffffff` | 6.33:1 | pass |
| danger on surface | `#b3261a` | `#ffffff` | 6.54:1 | pass |
| link on surface | `#5334cc` | `#ffffff` | 7.69:1 | pass |
| label on accent fill | `#ffffff` | `#6c4cf1` | 5.33:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#6c4cf1` | `#fff8f3` | 5.07:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#157a45` | `#f6efe9` | 4.73:1 | pass | status dot plus word |
| danger border on panel | `#b3261a` | `#f6efe9` | 5.75:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#1e1b2e` | `#6c4cf1` | 3.15:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `pb` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a centred hero, pill kicker with violet dot, display headline with one violet word and a card below.
- use pb-tile rows with coloured initial dots.

**Don't**

- use hard ink outlines or offset shadows.
- rotate stickers or cards.
- add cartoon characters or emoji.
- make every card a different colour.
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
