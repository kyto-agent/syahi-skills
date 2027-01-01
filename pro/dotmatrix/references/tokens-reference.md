# Token reference · dotmatrix

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a monochrome hardware interface: dot-matrix display, red indicator, OS widget frames and barcode rules · **Tier:** pro

## Layers

1. **Raw palette** (`--dt-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--dt-bg` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--dt-surface` | `#f4f4f4` | `none (single theme)` | via its semantic alias only |
| `--dt-surface-2` | `#ebebeb` | `none (single theme)` | via its semantic alias only |
| `--dt-ink` | `#000000` | `none (single theme)` | via its semantic alias only |
| `--dt-ink-2` | `#2b2b2b` | `none (single theme)` | via its semantic alias only |
| `--dt-mute` | `#595959` | `none (single theme)` | via its semantic alias only |
| `--dt-line` | `#d6d6d6` | `none (single theme)` | via its semantic alias only |
| `--dt-line-strong` | `#9c9c9c` | `none (single theme)` | via its semantic alias only |
| `--dt-red` | `#d71921` | `none (single theme)` | via its semantic alias only |
| `--dt-on-red` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--dt-link` | `#b30f16` | `none (single theme)` | via its semantic alias only |
| `--dt-ok` | `#147a3c` | `none (single theme)` | via its semantic alias only |
| `--dt-warn` | `#8a5300` | `none (single theme)` | via its semantic alias only |
| `--dt-danger` | `#c4161d` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--dt-bg` | `#ffffff` | `same` | the page ground, body background |
| `--bg-2` | `--dt-surface-2` | `#ebebeb` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--dt-surface` | `#f4f4f4` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--dt-ink` | `#000000` | `same` | headings and body text |
| `--fg-2` | `--dt-ink-2` | `#2b2b2b` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--dt-mute` | `#595959` | `same` | labels, hints, meta, timestamps |
| `--line` | `--dt-line` | `#d6d6d6` | `same` | hairline borders and separators |
| `--line-2` | `--dt-line-strong` | `#9c9c9c` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--dt-red` | `#d71921` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--dt-on-red` | `#ffffff` | `same` | text and icons on an accent fill |
| `--link` | `--dt-link` | `#b30f16` | `same` | inline text links |
| `--ok` | `--dt-ok` | `#147a3c` | `same` | success text, dots, badges |
| `--warn` | `--dt-warn` | `#8a5300` | `same` | warning text, dots, badges |
| `--danger` | `--dt-danger` | `#c4161d` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Doto", "IBM Plex Mono", monospace` | hero and section display type |
| `--font-body` | `"Inter", system-ui, sans-serif` | paragraphs, most UI |
| `--font-label` | `"IBM Plex Mono", ui-monospace, monospace` | labels, buttons, small meta |
| `--font-mono` | `"IBM Plex Mono", ui-monospace, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `"Doto", "IBM Plex Mono", monospace` | pullquotes where the style uses a serif |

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
| radius (controls) | `0px` | buttons, inputs, selects |
| radius (panels) | `0px` | cards, dialogs, menus |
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

1. Pick the raw name with the prefix `--dt-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

