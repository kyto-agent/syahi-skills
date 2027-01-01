# Token reference · mochi

What every token in `tokens.css` means and when to reach for it. Values appear in the tables; if a value differs when you read the file, the file wins.

**Style:** colour and bounce on a warm cream page, still a real product site · **Tier:** pro

## Layers

1. **Raw palette** (`--mc-*`): hex values with names from the subject matter. Only place a colour literal lives.
2. **Semantic aliases** (`--bg`, `--fg`, `--accent`, ...): roles that components and pages read.
3. **Scale tokens**: type, space, radius, shadow, motion, layout, controls, z-index.

## Raw colour tokens

| token | light value | dark value | how to use it |
|---|---|---|---|
| `--mc-cream` | `#fff9f2` | `none (single theme)` | via its semantic alias only |
| `--mc-paper` | `#fff3e6` | `none (single theme)` | via its semantic alias only |
| `--mc-white` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--mc-ink` | `#241b2f` | `none (single theme)` | via its semantic alias only |
| `--mc-ink-2` | `#5b4b6b` | `none (single theme)` | via its semantic alias only |
| `--mc-mute` | `#75637f` | `none (single theme)` | via its semantic alias only |
| `--mc-line` | `#f0e2d4` | `none (single theme)` | via its semantic alias only |
| `--mc-line-strong` | `#e3cdb8` | `none (single theme)` | via its semantic alias only |
| `--mc-berry` | `#c41f45` | `none (single theme)` | via its semantic alias only |
| `--mc-berry-fill` | `#e11d48` | `none (single theme)` | via its semantic alias only |
| `--mc-on-berry` | `#ffffff` | `none (single theme)` | via its semantic alias only |
| `--mc-yuzu` | `#ffc93c` | `none (single theme)` | via its semantic alias only |
| `--mc-matcha` | `#2fb67a` | `none (single theme)` | via its semantic alias only |
| `--mc-sky` | `#3d8bff` | `none (single theme)` | via its semantic alias only |
| `--mc-grape` | `#8b5cf6` | `none (single theme)` | via its semantic alias only |
| `--mc-tangerine` | `#ff8a3d` | `none (single theme)` | via its semantic alias only |
| `--mc-mint` | `#8ee0c0` | `none (single theme)` | via its semantic alias only |
| `--mc-blush` | `#ffd6e0` | `none (single theme)` | via its semantic alias only |
| `--mc-ok` | `#17804f` | `none (single theme)` | via its semantic alias only |
| `--mc-warn` | `#a1550a` | `none (single theme)` | via its semantic alias only |
| `--mc-danger` | `#c9243f` | `none (single theme)` | via its semantic alias only |

## Semantic aliases

| alias | maps to | light value | dark value | use when |
|---|---|---|---|---|
| `--bg` | `--mc-cream` | `#fff9f2` | `same` | the page ground, body background |
| `--bg-2` | `--mc-paper` | `#fff3e6` | `same` | quiet panels, hover rows, code blocks, table heads |
| `--surface` | `--mc-white` | `#ffffff` | `same` | cards, dialogs, menus, toasts (raised) |
| `--fg` | `--mc-ink` | `#241b2f` | `same` | headings and body text |
| `--fg-2` | `--mc-ink-2` | `#5b4b6b` | `same` | ledes, secondary paragraphs, captions with emphasis |
| `--muted` | `--mc-mute` | `#75637f` | `same` | labels, hints, meta, timestamps |
| `--line` | `--mc-line` | `#f0e2d4` | `same` | hairline borders and separators |
| `--line-2` | `--mc-line-strong` | `#e3cdb8` | `same` | input borders, strong rules, hover borders |
| `--accent` | `--mc-berry` | `#c41f45` | `same` | primary button fill, focus ring, active indicator |
| `--accent-fg` | `--mc-on-berry` | `#ffffff` | `same` | text and icons on an accent fill |
| `--link` | `--mc-berry` | `#c41f45` | `same` | inline text links |
| `--ok` | `--mc-ok` | `#17804f` | `same` | success text, dots, badges |
| `--warn` | `--mc-warn` | `#a1550a` | `same` | warning text, dots, badges |
| `--danger` | `--mc-danger` | `#c9243f` | `same` | errors, destructive buttons, danger borders |

## Type tokens

| token | value | where |
|---|---|---|
| `--font-display` | `"Bricolage Grotesque", "DM Sans", system-ui, sans-serif` | hero and section display type |
| `--font-body` | `"DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | paragraphs, most UI |
| `--font-label` | `"DM Sans", system-ui, sans-serif` | labels, buttons, small meta |
| `--font-mono` | `"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace` | code, invoice numbers, amounts |
| `--font-serif` | `"Bricolage Grotesque", Georgia, serif` | pullquotes where the style uses a serif |

The size scale (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`) is listed with clamp resolution in `typography.md`. Use the `.t-*` utilities rather than composing sizes by hand.

## Space and layout tokens

| token | value | use |
|---|---|---|
| `--container` | `70rem` | max page width |
| `--section-y` | `112px` | vertical padding per section on desktop |
| `--section-y-sm` | `64px` | vertical padding under 640px |
| `--grid-gap` | `24px` | grid gutter |
| `--nav-h` | `72px` | navigation height |

## Controls, radii and elevation

| token | value | use |
|---|---|---|
| radius (controls) | `14px` | buttons, inputs, selects |
| radius (panels) | `24px` | cards, dialogs, menus |
| radius (pill) | `999px` | badges and pills |
| control height | `48px` | buttons and inputs |
| button height | `48px` | all buttons |
| button padding x | `24px` | horizontal padding |
| focus width | `3px` | :focus-visible outline thickness |
| focus offset | `3px` | space between element and ring |

Shadows, backdrop and z-index are defined in section 7 and 8 of `tokens.css`. Dialogs never exceed the dialog z-index; toasts sit above dialogs; menus sit between.

## Motion tokens

| token | value | use |
|---|---|---|
| `--dur-state` | `200ms` | hover, focus, colour changes |
| `--dur-enter` | `520ms` | dialogs, menus, toasts entering |
| `--dur-press` | `140ms` | active press scale or offset |
| `--ease-state` | `ease-out` | state transitions |
| `--ease-enter` | `cubic-bezier(.22,1.2,.36,1)` | entering elements |

## Adding a token

1. Pick the raw name with the prefix `--mc-` and add it in `:root` and, where the style has a dark theme, in the dark block.
2. Add a semantic alias in the same file if the token is a role rather than a one-off.
3. Measure the contrast of any new text or status colour against every surface it will touch; use `scripts/contrast.mjs` as the model.
4. Update `tokens.json`, this page and `colours.md`.
5. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs`.

## Tokens you should never invent

- A second accent colour for marketing banners.
- A shadow not in the token sheet.
- A font size between scale steps (pick the nearer step).
- A radius value not in the sheet, including 50% on non-circular elements.

