# Colour · vizi

A sharp, hairline product system with one chili-red accent and real ui on the page. Colour is the first decision a reader reads, before a single word. This file is the full colour contract for the vizi skill: the raw palette, the semantic layer components use, every measured contrast pair, and the rules for status, themes and states.

Use this page with `tokens.css` open beside it. If a value you need is not in one of the tables below, it does not exist in this style: add a token first, measure it, then use it.

## 1. How colour works here

- ground #fafafa with pure white #ffffff surfaces and #f4f4f5 secondary panels; ink #0a0a0a, secondary #52525b, muted #71717a.
- one accent ramp, chili red: #cd1c18 for marks and badges, #b31613 for links on light, #a91512 for text on cream tints; nothing else competes.
- borders are hairlines at 8 percent ink, strong ones at 16 percent; shadows appear only on windows, menus and dialogs.
- the hero carries a grid mask and a single red radial glow from the top edge; sections below stay quiet and hairline-separated.
- dark mode is a first-class theme: #0a0a0b ground, #111113 surfaces, #ff8a73 accent text, toggled with data-theme on html.
- motion follows the spring cubic-bezier(.22,1,.36,1): 200ms state changes, 420ms entries, pointer-tracked glows, marquee paused on hover and reduced motion.

Three layers, always in this order:

1. **Raw tokens** (`vz-*`) are the versioned palette. They are the only place a hex value lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, `--line`, ...) map roles onto the raw palette. Components and pages use only this layer.
3. **Component rules** in `components.css` read semantic aliases. Switching theme or rebranding is a raw-token edit; nothing else changes.

```css
/* the only way pages touch colour */
.page { background: var(--bg); color: var(--fg); }
.panel { background: var(--bg-2); border: 1px solid var(--line); }
```

## 2. Raw palette (light and dark)

| token | value | role |
|---|---|---|
| `--vz-bg` | `#fafafa` | style constant |
| `--vz-surface` | `#ffffff` | raised surface |
| `--vz-surface-2` | `#f4f4f5` | raised surface |
| `--vz-ink` | `#0a0a0a` | headlines and body |
| `--vz-ink-2` | `#52525b` | headlines and body |
| `--vz-mute` | `#6b6b73` | labels and captions |
| `--vz-line` | `rgba(10,10,10,.08)` | hairline |
| `--vz-line-strong` | `rgba(10,10,10,.16)` | hairline |
| `--vz-chili-50` | `#fff1ef` | style constant |
| `--vz-chili-300` | `#ff8a73` | style constant |
| `--vz-chili-500` | `#cd1c18` | style constant |
| `--vz-chili-600` | `#a91512` | style constant |
| `--vz-chili-800` | `#6a0d0e` | style constant |
| `--vz-on-accent` | `#ffffff` | accent |
| `--vz-link` | `#b31613` | headlines and body |
| `--vz-ok` | `#15803d` | success status |
| `--vz-warn` | `#b45309` | warning status |
| `--vz-danger` | `#cd1c18` | error status |
| `--vz-pattern` | `rgba(10,10,10,.07)` | style constant |
| `--vz-radius` | `10px` | style constant |
| `--vz-radius-card` | `16px` | style constant |
| `--vz-spring` | `cubic-bezier(.22,1,.36,1)` | style constant |

### Dark theme values

Applied by `html[data-theme="dark"]` in `tokens.css`. These are not an automatic inversion; the accent and status colours are re-picked so text stays at 4.5:1 or better on the dark ground.

| token | value | role |
|---|---|---|
| `--vz-bg` | `#0a0a0b` | style constant |
| `--vz-surface` | `#111113` | raised surface |
| `--vz-surface-2` | `#18181b` | raised surface |
| `--vz-ink` | `#f5f5f6` | headlines and body |
| `--vz-ink-2` | `#a1a1aa` | headlines and body |
| `--vz-mute` | `#8f8f99` | labels and captions |
| `--vz-line` | `rgba(255,255,255,.08)` | hairline |
| `--vz-line-strong` | `rgba(255,255,255,.14)` | hairline |
| `--vz-chili-50` | `#2a1110` | style constant |
| `--vz-chili-300` | `#ff8a73` | style constant |
| `--vz-chili-500` | `#ff8a73` | style constant |
| `--vz-chili-600` | `#ffb4a6` | style constant |
| `--vz-chili-800` | `#ffd2c9` | style constant |
| `--vz-on-accent` | `#0a0a0b` | accent |
| `--vz-link` | `#ff8a73` | headlines and body |
| `--vz-ok` | `#4ade80` | success status |
| `--vz-warn` | `#fbbf24` | warning status |
| `--vz-danger` | `#ff6b6b` | error status |
| `--vz-pattern` | `rgba(255,255,255,.06)` | style constant |

Switch theme on the root element before first paint, wrapped so storage that throws in a sandbox cannot break the page:

```html
<script>
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

```css
html[data-theme="dark"] { color-scheme: dark; }
```

## 3. Semantic layer

Components read these names only. The middle column shows what each alias maps to in the light theme and the last column is the resolved value.

| alias | maps to | light value | used for |
|---|---|---|---|
| `--bg` | `--vz-bg` | `#fafafa` | page background |
| `--bg-2` | `--vz-surface-2` | `#f4f4f5` | quiet panels, hover rows, code blocks |
| `--surface` | `--vz-surface` | `#ffffff` | raised surfaces, overlays, toasts |
| `--fg` | `--vz-ink` | `#0a0a0a` | headings and body text |
| `--fg-2` | `--vz-ink-2` | `#52525b` | secondary copy, ledes, captions |
| `--muted` | `--vz-mute` | `#6b6b73` | labels, hints, meta |
| `--line` | `--vz-line` | `rgba(10,10,10,.08)` | hairline separators |
| `--line-2` | `--vz-line-strong` | `rgba(10,10,10,.16)` | inputs, hover rows, strong rules |
| `--accent` | `--vz-chili-500` | `#cd1c18` | primary action, focus ring, highlight |
| `--accent-fg` | `--vz-on-accent` | `#ffffff` | text on accent fill |
| `--link` | `--vz-link` | `#b31613` | text links |
| `--ok` | `--vz-ok` | `#15803d` | success status |
| `--warn` | `--vz-warn` | `#b45309` | warning status |
| `--danger` | `--vz-danger` | `#cd1c18` | error and destructive |

Every semantic alias is defined once at the top of `tokens.css`. Never write `#hex`, `rgb()` or `rgba()` inside your own page or component CSS: if you need a variation, use `color-mix(in srgb, var(--token) 12%, transparent)` or a new token that passes measurement.

## 4. Measured contrast

All ratios below use the WCAG 2.x relative-luminance formula (`(L1 + 0.05) / (L2 + 0.05)`) computed from the token values in `tokens.css`. Body text floor is 4.5:1; large text (24px+, or 19px bold) and UI boundaries floor is 3:1. Run `node scripts/contrast.mjs` at any time to recompute these from `tokens.json`.

### Text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on ground | `#0a0a0a` | `#fafafa` | 18.97:1 | pass |
| secondary on ground | `#52525b` | `#fafafa` | 7.41:1 | pass |
| mute on ground | `#6b6b73` | `#fafafa` | 5.06:1 | pass |
| link on ground | `#b31613` | `#fafafa` | 6.62:1 | pass |
| ok on ground | `#15803d` | `#fafafa` | 4.81:1 | pass |
| warn on ground | `#b45309` | `#fafafa` | 4.81:1 | pass |
| danger on ground | `#cd1c18` | `#fafafa` | 5.33:1 | pass |
| body on panel | `#0a0a0a` | `#f4f4f5` | 18.01:1 | pass |
| secondary on panel | `#52525b` | `#f4f4f5` | 7.03:1 | pass |
| mute on panel | `#6b6b73` | `#f4f4f5` | 4.81:1 | pass |
| ok on panel | `#15803d` | `#f4f4f5` | 4.56:1 | pass |
| warn on panel | `#b45309` | `#f4f4f5` | 4.57:1 | pass |
| danger on panel | `#cd1c18` | `#f4f4f5` | 5.06:1 | pass |
| body on surface | `#0a0a0a` | `#ffffff` | 19.80:1 | pass |
| secondary on surface | `#52525b` | `#ffffff` | 7.73:1 | pass |
| mute on surface | `#6b6b73` | `#ffffff` | 5.28:1 | pass |
| ok on surface | `#15803d` | `#ffffff` | 5.02:1 | pass |
| warn on surface | `#b45309` | `#ffffff` | 5.02:1 | pass |
| danger on surface | `#cd1c18` | `#ffffff` | 5.56:1 | pass |
| link on surface | `#b31613` | `#ffffff` | 6.91:1 | pass |
| label on accent fill | `#ffffff` | `#cd1c18` | 5.56:1 | pass |

### Dark theme text pairs (floor 4.5:1)

| pair | foreground | background | ratio | result |
|---|---|---|---|---|
| body on dark ground | `#f5f5f6` | `#0a0a0b` | 18.16:1 | pass |
| secondary on dark ground | `#a1a1aa` | `#0a0a0b` | 7.72:1 | pass |
| mute on dark ground | `#8f8f99` | `#0a0a0b` | 6.18:1 | pass |
| link on dark ground | `#ff8a73` | `#0a0a0b` | 8.61:1 | pass |
| ok on dark ground | `#4ade80` | `#0a0a0b` | 11.36:1 | pass |
| warn on dark ground | `#fbbf24` | `#0a0a0b` | 11.85:1 | pass |
| danger on dark ground | `#ff6b6b` | `#0a0a0b` | 7.13:1 | pass |
| body on dark panel | `#f5f5f6` | `#18181b` | 16.26:1 | pass |
| secondary on dark panel | `#a1a1aa` | `#18181b` | 6.91:1 | pass |
| mute on dark panel | `#8f8f99` | `#18181b` | 5.53:1 | pass |
| body on dark surface | `#f5f5f6` | `#111113` | 17.31:1 | pass |
| secondary on dark surface | `#a1a1aa` | `#111113` | 7.36:1 | pass |
| link on dark surface | `#ff8a73` | `#111113` | 8.20:1 | pass |
| ok on dark surface | `#4ade80` | `#111113` | 10.82:1 | pass |
| warn on dark surface | `#fbbf24` | `#111113` | 11.30:1 | pass |
| danger on dark surface | `#ff6b6b` | `#111113` | 6.80:1 | pass |
| label on dark accent fill | `#0a0a0b` | `#ff8a73` | 8.61:1 | pass |

### Non-text pairs (floor 3:1)

| pair | foreground | background | ratio | result | notes |
|---|---|---|---|---|---|
| focus ring on ground | `#cd1c18` | `#fafafa` | 5.33:1 | pass | 2px outline, must be visible |
| ok dot on panel | `#15803d` | `#f4f4f5` | 4.56:1 | pass | status dot plus word |
| danger border on panel | `#cd1c18` | `#f4f4f5` | 5.06:1 | pass | error borders and text |

### Pairs that are not allowed as text

These combinations exist in the palette but measure under 4.5:1. They are banned for body copy; if the style permits them at all, only at ornament or large-display sizes where the accompanying rule says so.

| combination | fg | bg | ratio | ruling |
|---|---|---|---|---|
| ink on accent | `#0a0a0a` | `#cd1c18` | 3.56:1 | label below floor: do not set text in this pair |

## 5. How the colour budget works

- Ground `vz` tokens cover most of the screen; accent should stay under about 5 to 10 percent of any viewport.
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

- open with a mono eyebrow with a red dot, a Cabinet Grotesk h1 capped at 15ch, a Satoshi lede and two buttons: ink fill primary and hairline secondary.
- use vz-pill with a red dot for small status and feature facts.
- close pages with vz-band, the always-dark section with a single red glow from the bottom.
- keep one primary button per screen and let links carry the red.

**Don't**

- use purple, indigo or blue gradients; the only hue is chili red.
- fill buttons with gradients or give cards 24px corners.
- use colour emoji, 3D blobs, stock photos or illustration characters.
- put glow cards in every section; one per page is the budget.
- use heavy drop shadows on ordinary cards; hairline borders do the work.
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
- [ ] Dark theme checked separately: all dark pairs pass and the accent is the dark accent.
