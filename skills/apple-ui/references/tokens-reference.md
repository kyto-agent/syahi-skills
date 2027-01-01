# Token reference · apple-ui

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a product page is a stage with one object on it · **Tier:** free

## Layers

1. **Raw palette** (`--ap-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--ap-ground` | `#f5f5f7` | `#000000` | via its semantic alias only |
| `--ap-surface` | `#ffffff` | `#1d1d1f` | via its semantic alias only |
| `--ap-surface-2` | `#fbfbfd` | `#161617` | via its semantic alias only |
| `--ap-ink` | `#1d1d1f` | `#f5f5f7` | via its semantic alias only |
| `--ap-ink-2` | `#6e6e73` | `#a1a1a6` | via its semantic alias only |
| `--ap-blue` | `#0071e3` | `#2997ff` | via its semantic alias only |
| `--ap-blue-hover` | `#0077ed` | `#147ce5` | via its semantic alias only |
| `--ap-link` | `#0066cc` | `#2997ff` | via its semantic alias only |
| `--ap-line` | `#d2d2d7` | `#424245` | via its semantic alias only |
| `--ap-ok` | `#1d7a34` | `#30d158` | via its semantic alias only |
| `--ap-warn` | `#b25000` | `#ff9f0a` | via its semantic alias only |
| `--ap-danger` | `#c4001a` | `#ff6961` | via its semantic alias only |
| `--ap-on-accent` | `#ffffff` | `#000000` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--ap-ground` | `#f5f5f7` | `#000000` | the page ground, body background |
| `--bg-2` | `--ap-surface-2` | `#fbfbfd` | `#161617` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--ap-surface` | `#ffffff` | `#1d1d1f` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--ap-ink` | `#1d1d1f` | `#f5f5f7` | headings and body text |
| `--fg-2` | `--ap-ink-2` | `#6e6e73` | `#a1a1a6` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--ap-ink-2` | `#6e6e73` | `#a1a1a6` | labels, hints, meta, timestamps |
| `--line` | `--ap-line` | `#d2d2d7` | `#424245` | hairline borders and separators |
| `--line-2` | `--ap-line` | `#d2d2d7` | `#424245` | input borders, strong rules, hover borders |
| `--accent` | `--ap-blue` | `#0071e3` | `#2997ff` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--ap-on-accent` | `#ffffff` | `#000000` | text and icons on an accent fill |
| `--link` | `--ap-link` | `#0066cc` | `#2997ff` | inline text links |
| `--ok` | `--ap-ok` | `#1d7a34` | `#30d158` | success text, dots, badges |
| `--warn` | `--ap-warn` | `#b25000` | `#ff9f0a` | warning text, dots, badges |
| `--danger` | `--ap-danger` | `#c4001a` | `#ff6961` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Inter, Arial, sans-serif` | hero and section display type |
| `--font-body` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif` | paragraphs, most UI |
| `--font-label` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif` | labels, buttons, small meta |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `New York, Georgia, serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `64rem` | max page width |
| `--section-y` | `104px` | vertical padding per section on desktop |
| `--section-y-sm` | `64px` | vertical padding under 640px |
| `--grid-gap` | `20px` | grid gutter |
| `--nav-h` | `52px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `999px` | buttons, inputs, selects |
| radius (panels) | `18px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `44px` | buttons and inputs |
| button height | `44px` | all buttons |
| button padding x | `22px` | horizontal padding |
| focus width | `2px` | :focus-visible outline thickness |
| focus offset | `2px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `200ms` | hover, focus, colour changes |
| `--dur-enter` | `700ms` | dialogs, menus, toasts entering |
| `--dur-press` | `100ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.28,.11,.32,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--ap-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

