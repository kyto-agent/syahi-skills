# Colour · luxe

An atelier page, not a storefront; things are scarce, so the page waits. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the luxe skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ivory #f6f1e7 is the ground, never white; panels are #efe7d8 and the closing band is deep green #14342b.
- antique gold #b08d57 is a hairline and ornament colour: never a fill, never body text.
- centred and symmetrical: hero, section heads and closing are centred, body blocks sit centred inside a narrow measure.
- whitespace is the product: 120 to 160px between sections, one idea per screen.
- one italic word inside a display headline is the only emphasis allowed, never accent-coloured.
- radius is 2px at most; no shadows on panels; separation is hairlines and tonal ivory.
- one filled or outlined button visible per screen, plus one underlined text link.

Three layers, always in this order:

1. **Raw tokens** (`lx-*`) are the versioned palette. They are the only place a hex value lives.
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
| `--lx-ivory` | `#f6f1e7` | page ground |
| `--lx-ivory-2` | `#efe7d8` | page ground |
| `--lx-ink` | `#14120f` | headlines and body |
| `--lx-ink-2` | `#4a463d` | headlines and body |
| `--lx-mute` | `#6d6657` | labels and captions |
| `--lx-gold` | `#b08d57` | accent metal |
| `--lx-gold-ink` | `#7a5c31` | headlines and body |
| `--lx-rule` | `rgba(20,18,15,.18)` | hairline rules |
| `--lx-green` | `#14342b` | deep green band |
| `--lx-on-green` | `#f6f1e7` | deep green band |
| `--lx-gold-on-green` | `#c9a66b` | accent metal |
| `--lx-ok` | `#2f6b4f` | success status |
| `--lx-warn` | `#7d5f1a` | warning status |
| `--lx-serif` | `"Cormorant Garamond",Georgia,serif` | style constant |
| `--lx-ease` | `cubic-bezier(.22,1,.36,1)` | style constant |
| `--lx-danger` | `#8a2f23` | error status |

**No dark theme.** An atelier page, not a storefront; things are scarce, so the page waits; a dark version would be a different product, not a mode. Do not add `prefers-color-scheme: dark` rules or a `data-theme` toggle. The only dark surface allowed is the fixed style band described below.

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--lx-ivory` | `#f6f1e7` | page background |
| `--bg-2` | `--lx-ivory-2` | `#efe7d8` | quiet panels, hover rows, code blocks |
| `--surface` | `--lx-ivory-2` | `#efe7d8` | raised surfaces, overlays, toasts |
| `--fg` | `--lx-ink` | `#14120f` | headings and body text |
| `--fg-2` | `--lx-ink-2` | `#4a463d` | secondary copy, ledes, captions |
| `--muted` | `--lx-mute` | `#6d6657` | labels, hints, meta |
| `--line` | `--lx-rule` | `rgba(20,18,15,.18)` | hairline separators |
| `--line-2` | `--lx-gold` | `#b08d57` | inputs, hover rows, strong rules |
| `--accent` | `--lx-gold-ink` | `#7a5c31` | primary action, focus ring, highlight |
| `--accent-fg` | `--lx-ivory` | `#f6f1e7` | text on accent fill |
| `--link` | `--lx-gold-ink` | `#7a5c31` | text links |
| `--ok` | `--lx-ok` | `#2f6b4f` | success status |
| `--warn` | `--lx-warn` | `#7d5f1a` | warning status |
| `--danger` | `--lx-danger` | `#8a2f23` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#14120f` | `#f6f1e7` | 16.61:1 | pass |
| secondary on ground | `#4a463d` | `#f6f1e7` | 8.35:1 | pass |
| mute on ground | `#6d6657` | `#f6f1e7` | 5.06:1 | pass |
| link on ground | `#7a5c31` | `#f6f1e7` | 5.48:1 | pass |
| ok on ground | `#2f6b4f` | `#f6f1e7` | 5.59:1 | pass |
| warn on ground | `#7d5f1a` | `#f6f1e7` | 5.29:1 | pass |
| danger on ground | `#8a2f23` | `#f6f1e7` | 7.43:1 | pass |
| body on panel | `#14120f` | `#efe7d8` | 15.22:1 | pass |
| secondary on panel | `#4a463d` | `#efe7d8` | 7.65:1 | pass |
| mute on panel | `#6d6657` | `#efe7d8` | 4.63:1 | pass |
| ok on panel | `#2f6b4f` | `#efe7d8` | 5.12:1 | pass |
| warn on panel | `#7d5f1a` | `#efe7d8` | 4.85:1 | pass |
| danger on panel | `#8a2f23` | `#efe7d8` | 6.81:1 | pass |
| body on surface | `#14120f` | `#efe7d8` | 15.22:1 | pass |
| secondary on surface | `#4a463d` | `#efe7d8` | 7.65:1 | pass |
| mute on surface | `#6d6657` | `#efe7d8` | 4.63:1 | pass |
| ok on surface | `#2f6b4f` | `#efe7d8` | 5.12:1 | pass |
| warn on surface | `#7d5f1a` | `#efe7d8` | 4.85:1 | pass |
| danger on surface | `#8a2f23` | `#efe7d8` | 6.81:1 | pass |
| link on surface | `#7a5c31` | `#efe7d8` | 5.02:1 | pass |
| label on accent fill | `#f6f1e7` | `#7a5c31` | 5.48:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#7a5c31` | `#f6f1e7` | 5.48:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#2f6b4f` | `#efe7d8` | 5.12:1 | pass | status dot plus word |
| danger border on panel | `#8a2f23` | `#efe7d8` | 6.81:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#14120f` | `#7a5c31` | 3.03:1 | label below floor: do not set text in this pair |

### Style-specific measurements

| pair | ratio | ruling |
|---|---|---|
| antique gold `#b08d57` on ivory `#f6f1e7` | 2.75:1 | ornament and hairlines only, never text |
| antique gold `#b08d57` on deep green `#14342b` | 4.37:1 | large flourish only; small text uses gold-on-green `#c9a66b` |
| gold ink `#7a5c31` on ivory `#f6f1e7` | 5.48:1 | small gold text that passes |
| ivory `#f6f1e7` on deep green `#14342b` | 11.99:1 | all closing-band text |
| gold on green `#c9a66b` on `#14342b` | 5.88:1 | small gold text on the closing band |

## 5. How the colour budget works

- Ground `lx` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- centre the hero inside a 34rem column with a hairline ornament above the headline.
- use a deep green closing band with ivory serif type and one ivory button.
- set labels in Inter 10.5px uppercase with .28em tracking.
- use a 3-cell atelier grid divided by hairlines for key facts.

**Don't**

- use pure white as a ground or a card fill.
- fill any surface with gold or put gold text at small sizes.
- add rounded cards above 2px, shadows or gradients.
- invent a dark theme or a neon accent.
- use emoji, stock handshake photos or exclamation marks.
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
