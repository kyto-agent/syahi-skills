# Token reference · lexo

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero · **Tier:** pro

## Layers

1. **Raw palette** (`--le-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--le-bg` | `#08090a` | `none (single theme)` | via its semantic alias only |
| `--le-bg-2` | `#0b0c0e` | `none (single theme)` | via its semantic alias only |
| `--le-surface` | `#101113` | `none (single theme)` | via its semantic alias only |
| `--le-surface-2` | `#16171a` | `none (single theme)` | via its semantic alias only |
| `--le-overlay` | `#1c1d21` | `none (single theme)` | via its semantic alias only |
| `--le-ink` | `#f7f8f8` | `none (single theme)` | via its semantic alias only |
| `--le-ink-2` | `#b4b8c0` | `none (single theme)` | via its semantic alias only |
| `--le-mute` | `#8a8f98` | `none (single theme)` | via its semantic alias only |
| `--le-line` | `rgba(255,255,255,.08)` | `none (single theme)` | via its semantic alias only |
| `--le-line-strong` | `rgba(255,255,255,.14)` | `none (single theme)` | via its semantic alias only |
| `--le-indigo` | `#5e6ad2` | `none (single theme)` | via its semantic alias only |
| `--le-indigo-hi` | `#7c85e6` | `none (single theme)` | via its semantic alias only |
| `--le-indigo-lo` | `#3f49a8` | `none (single theme)` | via its semantic alias only |
| `--le-on-indigo` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--le-link` | `#8b93ff` | `none (single theme)` | via its semantic alias only |
| `--le-ok` | `#4cb782` | `none (single theme)` | via its semantic alias only |
| `--le-warn` | `#f2c94c` | `none (single theme)` | via its semantic alias only |
| `--le-danger` | `#eb5757` | `none (single theme)` | via its semantic alias only |
| `--le-glow` | `rgba(94,106,210,.35)` | `none (single theme)` | via its semantic alias only |
| `--le-beam` | `rgba(124,133,230,.22)` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--le-bg` | `#08090a` | `same` | the page ground, body background |
| `--bg-2` | `--le-bg-2` | `#0b0c0e` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--le-surface` | `#101113` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--le-ink` | `#f7f8f8` | `same` | headings and body text |
| `--fg-2` | `--le-ink-2` | `#b4b8c0` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--le-mute` | `#8a8f98` | `same` | labels, hints, meta, timestamps |
| `--line` | `--le-line` | `rgba(255,255,255,.08)` | `same` | hairline borders and separators |
| `--line-2` | `--le-line-strong` | `rgba(255,255,255,.14)` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--le-indigo` | `#5e6ad2` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--le-on-indigo` | `#ffffff` | `same` | text and icons on an accent fill |
| `--link` | `--le-link` | `#8b93ff` | `same` | inline text links |
| `--ok` | `--le-ok` | `#4cb782` | `same` | success text, dots, badges |
| `--warn` | `--le-warn` | `#f2c94c` | `same` | warning text, dots, badges |
| `--danger` | `--le-danger` | `#eb5757` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | hero and section display type |
| `--font-body` | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | paragraphs, most UI |
| `--font-label` | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | labels, buttons, small meta |
| `--font-mono` | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `Georgia, "Times New Roman", serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `68rem` | max page width |
| `--section-y` | `96px` | vertical padding per section on desktop |
| `--section-y-sm` | `56px` | vertical padding under 640px |
| `--grid-gap` | `24px` | grid gutter |
| `--nav-h` | `56px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `8px` | buttons, inputs, selects |
| radius (panels) | `12px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `36px` | buttons and inputs |
| button height | `36px` | all buttons |
| button padding x | `14px` | horizontal padding |
| focus width | `2px` | :focus-visible outline thickness |
| focus offset | `2px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `160ms` | hover, focus, colour changes |
| `--dur-enter` | `320ms` | dialogs, menus, toasts entering |
| `--dur-press` | `90ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.22,1,.36,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--le-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

