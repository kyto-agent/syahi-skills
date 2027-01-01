# Token reference · schematic

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** an engineering manual you can click: graph paper, safety orange, schematic frames and mono spec rows · **Tier:** pro

## Layers

1. **Raw palette** (`--sc-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--sc-bg` | `#f2f0ea` | `none (single theme)` | via its semantic alias only |
| `--sc-paper` | `#fbfaf6` | `none (single theme)` | via its semantic alias only |
| `--sc-white` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--sc-ink` | `#111110` | `none (single theme)` | via its semantic alias only |
| `--sc-ink-2` | `#3c3a35` | `none (single theme)` | via its semantic alias only |
| `--sc-mute` | `#605d56` | `none (single theme)` | via its semantic alias only |
| `--sc-line` | `#d8d4ca` | `none (single theme)` | via its semantic alias only |
| `--sc-line-strong` | `#b8b2a4` | `none (single theme)` | via its semantic alias only |
| `--sc-orange` | `#ff4a00` | `none (single theme)` | via its semantic alias only |
| `--sc-orange-deep` | `#b23200` | `none (single theme)` | via its semantic alias only |
| `--sc-on-orange` | `#111110` | `none (single theme)` | via its semantic alias only |
| `--sc-yellow` | `#ffd400` | `none (single theme)` | via its semantic alias only |
| `--sc-ok` | `#1b7a3e` | `none (single theme)` | via its semantic alias only |
| `--sc-warn` | `#8a5200` | `none (single theme)` | via its semantic alias only |
| `--sc-danger` | `#b3261a` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--sc-bg` | `#f2f0ea` | `same` | the page ground, body background |
| `--bg-2` | `--sc-paper` | `#fbfaf6` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--sc-paper` | `#fbfaf6` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--sc-ink` | `#111110` | `same` | headings and body text |
| `--fg-2` | `--sc-ink-2` | `#3c3a35` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--sc-mute` | `#605d56` | `same` | labels, hints, meta, timestamps |
| `--line` | `--sc-line` | `#d8d4ca` | `same` | hairline borders and separators |
| `--line-2` | `--sc-line-strong` | `#b8b2a4` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--sc-orange` | `#ff4a00` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--sc-on-orange` | `#111110` | `same` | text and icons on an accent fill |
| `--link` | `--sc-orange-deep` | `#b23200` | `same` | inline text links |
| `--ok` | `--sc-ok` | `#1b7a3e` | `same` | success text, dots, badges |
| `--warn` | `--sc-warn` | `#8a5200` | `same` | warning text, dots, badges |
| `--danger` | `--sc-danger` | `#b3261a` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Space Grotesk", system-ui, sans-serif` | hero and section display type |
| `--font-body` | `"Inter", system-ui, sans-serif` | paragraphs, most UI |
| `--font-label` | `"IBM Plex Mono", ui-monospace, monospace` | labels, buttons, small meta |
| `--font-mono` | `"IBM Plex Mono", ui-monospace, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `"Space Grotesk", system-ui, sans-serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `70rem` | max page width |
| `--section-y` | `96px` | vertical padding per section on desktop |
| `--section-y-sm` | `56px` | vertical padding under 640px |
| `--grid-gap` | `24px` | grid gutter |
| `--nav-h` | `64px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `2px` | buttons, inputs, selects |
| radius (panels) | `4px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `44px` | buttons and inputs |
| button height | `44px` | all buttons |
| button padding x | `18px` | horizontal padding |
| focus width | `2px` | :focus-visible outline thickness |
| focus offset | `3px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `160ms` | hover, focus, colour changes |
| `--dur-enter` | `320ms` | dialogs, menus, toasts entering |
| `--dur-press` | `120ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.22,1,.36,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--sc-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

