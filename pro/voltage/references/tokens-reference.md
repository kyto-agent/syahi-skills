# Token reference · voltage

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Layers

1. **Raw palette** (`--vt-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--vt-bg` | `#ff90e8` | `none (single theme)` | via its semantic alias only |
| `--vt-surface` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--vt-surface-2` | `#fff4c2` | `none (single theme)` | via its semantic alias only |
| `--vt-ink` | `#111111` | `none (single theme)` | via its semantic alias only |
| `--vt-ink-2` | `#232323` | `none (single theme)` | via its semantic alias only |
| `--vt-mute` | `#3d3d3d` | `none (single theme)` | via its semantic alias only |
| `--vt-line` | `#111111` | `none (single theme)` | via its semantic alias only |
| `--vt-line-strong` | `#111111` | `none (single theme)` | via its semantic alias only |
| `--vt-yellow` | `#ffc900` | `none (single theme)` | via its semantic alias only |
| `--vt-on-yellow` | `#111111` | `none (single theme)` | via its semantic alias only |
| `--vt-pink` | `#ff90e8` | `none (single theme)` | via its semantic alias only |
| `--vt-on-ink` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--vt-ok` | `#0a4a23` | `none (single theme)` | via its semantic alias only |
| `--vt-warn` | `#593300` | `none (single theme)` | via its semantic alias only |
| `--vt-danger` | `#8a0c12` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--vt-pink` | `#ff90e8` | `same` | the page ground, body background |
| `--bg-2` | `--vt-surface-2` | `#fff4c2` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--vt-surface` | `#ffffff` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--vt-ink` | `#111111` | `same` | headings and body text |
| `--fg-2` | `--vt-ink-2` | `#232323` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--vt-mute` | `#3d3d3d` | `same` | labels, hints, meta, timestamps |
| `--line` | `--vt-line` | `#111111` | `same` | hairline borders and separators |
| `--line-2` | `--vt-line-strong` | `#111111` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--vt-yellow` | `#ffc900` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--vt-on-yellow` | `#111111` | `same` | text and icons on an accent fill |
| `--link` | `--vt-ink` | `#111111` | `same` | inline text links |
| `--ok` | `--vt-ok` | `#0a4a23` | `same` | success text, dots, badges |
| `--warn` | `--vt-warn` | `#593300` | `same` | warning text, dots, badges |
| `--danger` | `--vt-danger` | `#8a0c12` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Archivo Black", Impact, sans-serif` | hero and section display type |
| `--font-body` | `"Inter", system-ui, sans-serif` | paragraphs, most UI |
| `--font-label` | `"IBM Plex Mono", ui-monospace, monospace` | labels, buttons, small meta |
| `--font-mono` | `"IBM Plex Mono", ui-monospace, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `"Archivo Black", Impact, sans-serif` | pullquotes where the style uses a serif |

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
| radius (controls) | `4px` | buttons, inputs, selects |
| radius (panels) | `6px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `46px` | buttons and inputs |
| button height | `46px` | all buttons |
| button padding x | `18px` | horizontal padding |
| focus width | `3px` | :focus-visible outline thickness |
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

1. Pick the raw name with the prefix `--vt-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

