# Token reference · stage

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a violet theatre: deep stage ground, floating gradient orbs, glass cards and a gradient closing band · **Tier:** pro

## Layers

1. **Raw palette** (`--st-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--st-bg` | `#140f2b` | `none (single theme)` | via its semantic alias only |
| `--st-surface` | `#1d1640` | `none (single theme)` | via its semantic alias only |
| `--st-surface-2` | `#261d52` | `none (single theme)` | via its semantic alias only |
| `--st-overlay` | `#2e2462` | `none (single theme)` | via its semantic alias only |
| `--st-ink` | `#f7f4ff` | `none (single theme)` | via its semantic alias only |
| `--st-ink-2` | `#c9c0ea` | `none (single theme)` | via its semantic alias only |
| `--st-mute` | `#9a8fc4` | `none (single theme)` | via its semantic alias only |
| `--st-line` | `rgba(255,255,255,.12)` | `none (single theme)` | via its semantic alias only |
| `--st-line-strong` | `rgba(255,255,255,.22)` | `none (single theme)` | via its semantic alias only |
| `--st-violet` | `#7c3aed` | `none (single theme)` | via its semantic alias only |
| `--st-violet-hi` | `#a78bfa` | `none (single theme)` | via its semantic alias only |
| `--st-on-violet` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--st-link` | `#c4b5fd` | `none (single theme)` | via its semantic alias only |
| `--st-lilac` | `#e9d5ff` | `none (single theme)` | via its semantic alias only |
| `--st-cyan` | `#67e8f9` | `none (single theme)` | via its semantic alias only |
| `--st-ok` | `#4ade80` | `none (single theme)` | via its semantic alias only |
| `--st-warn` | `#fbbf24` | `none (single theme)` | via its semantic alias only |
| `--st-danger` | `#fb7185` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--st-bg` | `#140f2b` | `same` | the page ground, body background |
| `--bg-2` | `--st-surface-2` | `#261d52` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--st-surface` | `#1d1640` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--st-ink` | `#f7f4ff` | `same` | headings and body text |
| `--fg-2` | `--st-ink-2` | `#c9c0ea` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--st-mute` | `#9a8fc4` | `same` | labels, hints, meta, timestamps |
| `--line` | `--st-line` | `rgba(255,255,255,.12)` | `same` | hairline borders and separators |
| `--line-2` | `--st-line-strong` | `rgba(255,255,255,.22)` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--st-violet` | `#7c3aed` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--st-on-violet` | `#ffffff` | `same` | text and icons on an accent fill |
| `--link` | `--st-link` | `#c4b5fd` | `same` | inline text links |
| `--ok` | `--st-ok` | `#4ade80` | `same` | success text, dots, badges |
| `--warn` | `--st-warn` | `#fbbf24` | `same` | warning text, dots, badges |
| `--danger` | `--st-danger` | `#fb7185` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Sora", system-ui, sans-serif` | hero and section display type |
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
| radius (controls) | `12px` | buttons, inputs, selects |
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

1. Pick the raw name with the prefix `--st-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

