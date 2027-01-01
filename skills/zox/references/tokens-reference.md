# Token reference · zox

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a dark stage where the product is the only thing lit · **Tier:** free

## Layers

1. **Raw palette** (`--zx-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--zx-black` | `#000000` | `none (single theme)` | via its semantic alias only |
| `--zx-raised` | `#0a0a0a` | `none (single theme)` | via its semantic alias only |
| `--zx-panel` | `#111111` | `none (single theme)` | via its semantic alias only |
| `--zx-overlay` | `#171717` | `none (single theme)` | via its semantic alias only |
| `--zx-ink` | `#fafafa` | `none (single theme)` | via its semantic alias only |
| `--zx-ink-2` | `#a1a1aa` | `none (single theme)` | via its semantic alias only |
| `--zx-mute` | `#8a8a93` | `none (single theme)` | via its semantic alias only |
| `--zx-line` | `rgba(255,255,255,.10)` | `none (single theme)` | via its semantic alias only |
| `--zx-line-strong` | `rgba(255,255,255,.18)` | `none (single theme)` | via its semantic alias only |
| `--zx-accent` | `#fafafa` | `none (single theme)` | via its semantic alias only |
| `--zx-on-accent` | `#000000` | `none (single theme)` | via its semantic alias only |
| `--zx-link` | `#52a8ff` | `none (single theme)` | via its semantic alias only |
| `--zx-ok` | `#3dd68c` | `none (single theme)` | via its semantic alias only |
| `--zx-warn` | `#f5a623` | `none (single theme)` | via its semantic alias only |
| `--zx-danger` | `#ff6b6b` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--zx-black` | `#000000` | `same` | the page ground, body background |
| `--bg-2` | `--zx-panel` | `#111111` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--zx-raised` | `#0a0a0a` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--zx-ink` | `#fafafa` | `same` | headings and body text |
| `--fg-2` | `--zx-ink-2` | `#a1a1aa` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--zx-mute` | `#8a8a93` | `same` | labels, hints, meta, timestamps |
| `--line` | `--zx-line` | `rgba(255,255,255,.10)` | `same` | hairline borders and separators |
| `--line-2` | `--zx-line-strong` | `rgba(255,255,255,.18)` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--zx-ink` | `#fafafa` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--zx-on-accent` | `#000000` | `same` | text and icons on an accent fill |
| `--link` | `--zx-link` | `#52a8ff` | `same` | inline text links |
| `--ok` | `--zx-ok` | `#3dd68c` | `same` | success text, dots, badges |
| `--warn` | `--zx-warn` | `#f5a623` | `same` | warning text, dots, badges |
| `--danger` | `--zx-danger` | `#ff6b6b` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Geist", Inter, system-ui, -apple-system, "Segoe UI", sans-serif` | hero and section display type |
| `--font-body` | `"Geist", Inter, system-ui, -apple-system, "Segoe UI", sans-serif` | paragraphs, most UI |
| `--font-label` | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | labels, buttons, small meta |
| `--font-mono` | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `Georgia, "Times New Roman", serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `64rem` | max page width |
| `--section-y` | `96px` | vertical padding per section on desktop |
| `--section-y-sm` | `56px` | vertical padding under 640px |
| `--grid-gap` | `24px` | grid gutter |
| `--nav-h` | `64px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `6px` | buttons, inputs, selects |
| radius (panels) | `12px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `40px` | buttons and inputs |
| button height | `40px` | all buttons |
| button padding x | `16px` | horizontal padding |
| focus width | `2px` | :focus-visible outline thickness |
| focus offset | `2px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `150ms` | hover, focus, colour changes |
| `--dur-enter` | `260ms` | dialogs, menus, toasts entering |
| `--dur-press` | `100ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.16,1,.3,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--zx-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

