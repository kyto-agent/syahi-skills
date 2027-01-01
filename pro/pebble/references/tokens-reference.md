# Token reference · pebble

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a calm personal workspace with warm blush ground, floating pebbles, sticker chips and soft lifted cards · **Tier:** pro

## Layers

1. **Raw palette** (`--pb-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--pb-bg` | `#fff8f3` | `none (single theme)` | via its semantic alias only |
| `--pb-surface` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--pb-surface-2` | `#f6efe9` | `none (single theme)` | via its semantic alias only |
| `--pb-ink` | `#1e1b2e` | `none (single theme)` | via its semantic alias only |
| `--pb-ink-2` | `#4f4a63` | `none (single theme)` | via its semantic alias only |
| `--pb-mute` | `#686078` | `none (single theme)` | via its semantic alias only |
| `--pb-line` | `#ece2d9` | `none (single theme)` | via its semantic alias only |
| `--pb-line-strong` | `#d8c9bc` | `none (single theme)` | via its semantic alias only |
| `--pb-violet` | `#6c4cf1` | `none (single theme)` | via its semantic alias only |
| `--pb-violet-deep` | `#5334cc` | `none (single theme)` | via its semantic alias only |
| `--pb-on-violet` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--pb-peach` | `#ffd9c2` | `none (single theme)` | via its semantic alias only |
| `--pb-mint` | `#c9f2e2` | `none (single theme)` | via its semantic alias only |
| `--pb-sky` | `#d6e8ff` | `none (single theme)` | via its semantic alias only |
| `--pb-lemon` | `#fff0b8` | `none (single theme)` | via its semantic alias only |
| `--pb-ok` | `#157a45` | `none (single theme)` | via its semantic alias only |
| `--pb-warn` | `#8a5300` | `none (single theme)` | via its semantic alias only |
| `--pb-danger` | `#b3261a` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--pb-bg` | `#fff8f3` | `same` | the page ground, body background |
| `--bg-2` | `--pb-surface-2` | `#f6efe9` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--pb-surface` | `#ffffff` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--pb-ink` | `#1e1b2e` | `same` | headings and body text |
| `--fg-2` | `--pb-ink-2` | `#4f4a63` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--pb-mute` | `#686078` | `same` | labels, hints, meta, timestamps |
| `--line` | `--pb-line` | `#ece2d9` | `same` | hairline borders and separators |
| `--line-2` | `--pb-line-strong` | `#d8c9bc` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--pb-violet` | `#6c4cf1` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--pb-on-violet` | `#ffffff` | `same` | text and icons on an accent fill |
| `--link` | `--pb-violet-deep` | `#5334cc` | `same` | inline text links |
| `--ok` | `--pb-ok` | `#157a45` | `same` | success text, dots, badges |
| `--warn` | `--pb-warn` | `#8a5300` | `same` | warning text, dots, badges |
| `--danger` | `--pb-danger` | `#b3261a` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Figtree", system-ui, sans-serif` | hero and section display type |
| `--font-body` | `"Inter", system-ui, sans-serif` | paragraphs, most UI |
| `--font-label` | `"JetBrains Mono", ui-monospace, monospace` | labels, buttons, small meta |
| `--font-mono` | `"JetBrains Mono", ui-monospace, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `Georgia, serif` | pullquotes where the style uses a serif |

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
| radius (controls) | `14px` | buttons, inputs, selects |
| radius (panels) | `20px` | cards, dialogs, menus |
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

1. Pick the raw name with the prefix `--pb-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

