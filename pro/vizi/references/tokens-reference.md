# Token reference · vizi

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** a sharp, hairline product system with one chili-red accent and real UI on the page · **Tier:** pro

## Layers

1. **Raw palette** (`--vz-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--vz-bg` | `#fafafa` | `#0a0a0b` | via its semantic alias only |
| `--vz-surface` | `#ffffff` | `#111113` | via its semantic alias only |
| `--vz-surface-2` | `#f4f4f5` | `#18181b` | via its semantic alias only |
| `--vz-ink` | `#0a0a0a` | `#f5f5f6` | via its semantic alias only |
| `--vz-ink-2` | `#52525b` | `#a1a1aa` | via its semantic alias only |
| `--vz-mute` | `#6b6b73` | `#8f8f99` | via its semantic alias only |
| `--vz-line` | `rgba(10,10,10,.08)` | `rgba(255,255,255,.08)` | via its semantic alias only |
| `--vz-line-strong` | `rgba(10,10,10,.16)` | `rgba(255,255,255,.14)` | via its semantic alias only |
| `--vz-chili-50` | `#fff1ef` | `#2a1110` | via its semantic alias only |
| `--vz-chili-300` | `#ff8a73` | `#ff8a73` | via its semantic alias only |
| `--vz-chili-500` | `#cd1c18` | `#ff8a73` | via its semantic alias only |
| `--vz-chili-600` | `#a91512` | `#ffb4a6` | via its semantic alias only |
| `--vz-chili-800` | `#6a0d0e` | `#ffd2c9` | via its semantic alias only |
| `--vz-on-accent` | `#ffffff` | `#0a0a0b` | via its semantic alias only |
| `--vz-link` | `#b31613` | `#ff8a73` | via its semantic alias only |
| `--vz-ok` | `#15803d` | `#4ade80` | via its semantic alias only |
| `--vz-warn` | `#b45309` | `#fbbf24` | via its semantic alias only |
| `--vz-danger` | `#cd1c18` | `#ff6b6b` | via its semantic alias only |
| `--vz-pattern` | `rgba(10,10,10,.07)` | `rgba(255,255,255,.06)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--vz-bg` | `#fafafa` | `#0a0a0b` | the page ground, body background |
| `--bg-2` | `--vz-surface-2` | `#f4f4f5` | `#18181b` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--vz-surface` | `#ffffff` | `#111113` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--vz-ink` | `#0a0a0a` | `#f5f5f6` | headings and body text |
| `--fg-2` | `--vz-ink-2` | `#52525b` | `#a1a1aa` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--vz-mute` | `#6b6b73` | `#8f8f99` | labels, hints, meta, timestamps |
| `--line` | `--vz-line` | `rgba(10,10,10,.08)` | `rgba(255,255,255,.08)` | hairline borders and separators |
| `--line-2` | `--vz-line-strong` | `rgba(10,10,10,.16)` | `rgba(255,255,255,.14)` | input borders, strong rules, hover borders |
| `--accent` | `--vz-chili-500` | `#cd1c18` | `#ff8a73` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--vz-on-accent` | `#ffffff` | `#0a0a0b` | text and icons on an accent fill |
| `--link` | `--vz-link` | `#b31613` | `#ff8a73` | inline text links |
| `--ok` | `--vz-ok` | `#15803d` | `#4ade80` | success text, dots, badges |
| `--warn` | `--vz-warn` | `#b45309` | `#fbbf24` | warning text, dots, badges |
| `--danger` | `--vz-danger` | `#cd1c18` | `#ff6b6b` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Cabinet Grotesk", "Satoshi", system-ui, sans-serif` | hero and section display type |
| `--font-body` | `"Satoshi", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | paragraphs, most UI |
| `--font-label` | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | labels, buttons, small meta |
| `--font-mono` | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `Georgia, "Times New Roman", serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `72rem` | max page width |
| `--section-y` | `104px` | vertical padding per section on desktop |
| `--section-y-sm` | `64px` | vertical padding under 640px |
| `--grid-gap` | `24px` | grid gutter |
| `--nav-h` | `64px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `10px` | buttons, inputs, selects |
| radius (panels) | `16px` | cards, dialogs, menus |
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
| `--dur-state` | `200ms` | hover, focus, colour changes |
| `--dur-enter` | `420ms` | dialogs, menus, toasts entering |
| `--dur-press` | `120ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.22,1,.36,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--vz-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

