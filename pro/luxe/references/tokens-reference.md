# Token reference · luxe

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** an atelier page, not a storefront; things are scarce, so the page waits · **Tier:** free

## Layers

1. **Raw palette** (`--lx-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--lx-ivory` | `#f6f1e7` | `none (single theme)` | via its semantic alias only |
| `--lx-ivory-2` | `#efe7d8` | `none (single theme)` | via its semantic alias only |
| `--lx-ink` | `#14120f` | `none (single theme)` | via its semantic alias only |
| `--lx-ink-2` | `#4a463d` | `none (single theme)` | via its semantic alias only |
| `--lx-mute` | `#6d6657` | `none (single theme)` | via its semantic alias only |
| `--lx-gold` | `#b08d57` | `none (single theme)` | via its semantic alias only |
| `--lx-gold-ink` | `#7a5c31` | `none (single theme)` | via its semantic alias only |
| `--lx-rule` | `rgba(20,18,15,.18)` | `none (single theme)` | via its semantic alias only |
| `--lx-green` | `#14342b` | `none (single theme)` | via its semantic alias only |
| `--lx-on-green` | `#f6f1e7` | `none (single theme)` | via its semantic alias only |
| `--lx-gold-on-green` | `#c9a66b` | `none (single theme)` | via its semantic alias only |
| `--lx-ok` | `#2f6b4f` | `none (single theme)` | via its semantic alias only |
| `--lx-warn` | `#7d5f1a` | `none (single theme)` | via its semantic alias only |
| `--lx-danger` | `#8a2f23` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--lx-ivory` | `#f6f1e7` | `same` | the page ground, body background |
| `--bg-2` | `--lx-ivory-2` | `#efe7d8` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--lx-ivory-2` | `#efe7d8` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--lx-ink` | `#14120f` | `same` | headings and body text |
| `--fg-2` | `--lx-ink-2` | `#4a463d` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--lx-mute` | `#6d6657` | `same` | labels, hints, meta, timestamps |
| `--line` | `--lx-rule` | `rgba(20,18,15,.18)` | `same` | hairline borders and separators |
| `--line-2` | `--lx-gold` | `#b08d57` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--lx-gold-ink` | `#7a5c31` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--lx-ivory` | `#f6f1e7` | `same` | text and icons on an accent fill |
| `--link` | `--lx-gold-ink` | `#7a5c31` | `same` | inline text links |
| `--ok` | `--lx-ok` | `#2f6b4f` | `same` | success text, dots, badges |
| `--warn` | `--lx-warn` | `#7d5f1a` | `same` | warning text, dots, badges |
| `--danger` | `--lx-danger` | `#8a2f23` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Cormorant Garamond", Georgia, "Times New Roman", serif` | hero and section display type |
| `--font-body` | `"Cormorant Garamond", Georgia, "Times New Roman", serif` | paragraphs, most UI |
| `--font-label` | `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | labels, buttons, small meta |
| `--font-mono` | `"Inter", system-ui, sans-serif` | code, invoice numbers, amounts |
| `--font-serif` | `"Cormorant Garamond", Georgia, serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `70rem` | max page width |
| `--section-y` | `144px` | vertical padding per section on desktop |
| `--section-y-sm` | `84px` | vertical padding under 640px |
| `--grid-gap` | `32px` | grid gutter |
| `--nav-h` | `84px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `2px` | buttons, inputs, selects |
| radius (panels) | `2px` | cards, dialogs, menus |
| radius (pill) | `2px` | badges and pills |
| control height | `48px` | buttons and inputs |
| button height | `48px` | all buttons |
| button padding x | `28px` | horizontal padding |
| focus width | `2px` | :focus-visible outline thickness |
| focus offset | `3px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `240ms` | hover, focus, colour changes |
| `--dur-enter` | `650ms` | dialogs, menus, toasts entering |
| `--dur-press` | `160ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.22,1,.36,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--lx-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

