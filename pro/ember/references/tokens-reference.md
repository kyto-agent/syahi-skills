# Token reference · ember

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a warm paper planner with razor grid lines, ember-orange marks and a calendar that shows the day · **Tier:** pro

## Layers

1. **Raw palette** (`--em-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--em-bg` | `#f7f4ef` | `none (single theme)` | via its semantic alias only |
| `--em-surface` | `#fffdf9` | `none (single theme)` | via its semantic alias only |
| `--em-surface-2` | `#efeae2` | `none (single theme)` | via its semantic alias only |
| `--em-ink` | `#1c1917` | `none (single theme)` | via its semantic alias only |
| `--em-ink-2` | `#44403c` | `none (single theme)` | via its semantic alias only |
| `--em-mute` | `#665f58` | `none (single theme)` | via its semantic alias only |
| `--em-line` | `#e5ded4` | `none (single theme)` | via its semantic alias only |
| `--em-line-strong` | `#cfc5b7` | `none (single theme)` | via its semantic alias only |
| `--em-ember` | `#d9541e` | `none (single theme)` | via its semantic alias only |
| `--em-ember-deep` | `#a83b0d` | `none (single theme)` | via its semantic alias only |
| `--em-on-ember` | `#fffdf9` | `none (single theme)` | via its semantic alias only |
| `--em-ok` | `#17703e` | `none (single theme)` | via its semantic alias only |
| `--em-warn` | `#8a5300` | `none (single theme)` | via its semantic alias only |
| `--em-danger` | `#b3261a` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--em-bg` | `#f7f4ef` | `same` | the page ground, body background |
| `--bg-2` | `--em-surface-2` | `#efeae2` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--em-surface` | `#fffdf9` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--em-ink` | `#1c1917` | `same` | headings and body text |
| `--fg-2` | `--em-ink-2` | `#44403c` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--em-mute` | `#665f58` | `same` | labels, hints, meta, timestamps |
| `--line` | `--em-line` | `#e5ded4` | `same` | hairline borders and separators |
| `--line-2` | `--em-line-strong` | `#cfc5b7` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--em-ember` | `#d9541e` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--em-on-ember` | `#fffdf9` | `same` | text and icons on an accent fill |
| `--link` | `--em-ember-deep` | `#a83b0d` | `same` | inline text links |
| `--ok` | `--em-ok` | `#17703e` | `same` | success text, dots, badges |
| `--warn` | `--em-warn` | `#8a5300` | `same` | warning text, dots, badges |
| `--danger` | `--em-danger` | `#b3261a` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Inter Tight", system-ui, sans-serif` | hero and section display type |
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
| radius (controls) | `8px` | buttons, inputs, selects |
| radius (panels) | `12px` | cards, dialogs, menus |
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

1. Pick the raw name with the prefix `--em-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

