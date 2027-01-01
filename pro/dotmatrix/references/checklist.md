# Ship checklist · dotmatrix

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** a monochrome hardware interface: dot-matrix display, red indicator, OS widget frames and barcode rules · **Tier:** pro

## Tokens and colour

| check | pass | evidence |
|---|---|---|
| No raw hex, rgb() or hsl() outside tokens.css | [ ] | |
| Ground, panel and surface roles used as mapped in colours.md | [ ] | |
| Accent used only for primary action, focus and active state | [ ] | |
| Status colours reserved for real status | [ ] | |
| Dark values (where the style has them) pass contrast | [ ] | |
| node scripts/contrast.mjs exits 0 | [ ] | |

## Typography

| check | pass | evidence |
|---|---|---|
| One h1 on the page | [ ] | |
| Heading levels never skip | [ ] | |
| Display and body faces only from this style | [ ] | |
| No text under 12px, body at least 16px on mobile | [ ] | |
| Measure between 45 and 75 characters | [ ] | |
| Tabular figures in tables and totals | [ ] | |
| Balance headings and pretty paragraphs | [ ] | |

## Layout

| check | pass | evidence |
|---|---|---|
| Page inside .container | [ ] | |
| No horizontal scroll at 320px | [ ] | |
| Sections use rhythm tokens | [ ] | |
| Touch targets at least 44px | [ ] | |
| Cards in a row align their actions | [ ] | |
| Grid collapses cleanly under 640px | [ ] | |

## Components

| check | pass | evidence |
|---|---|---|
| One primary button per view | [ ] | |
| Every button has type | [ ] | |
| Every input has a label and an error pattern | [ ] | |
| Tables wrapped and headers scoped | [ ] | |
| Dialogs use native dialog and return focus | [ ] | |
| Toasts announce and auto-dismiss | [ ] | |

## Motion

| check | pass | evidence |
|---|---|---|
| Reduced motion disables all motion | [ ] | |
| Durations from tokens only | [ ] | |
| No looping animation unguarded | [ ] | |
| Hover transitions under 200ms | [ ] | |

## Content

| check | pass | evidence |
|---|---|---|
| No lorem, invented names or fake logos | [ ] | |
| Buttons are verb + object | [ ] | |
| Errors say what to do next | [ ] | |
| Prices show number and period | [ ] | |
| Curly quotes and real dashes | [ ] | |

## Verification

| check | pass | evidence |
|---|---|---|
| Screenshot 1280, 768, 390, 320 viewed | [ ] | |
| Keyboard tab pass completed | [ ] | |
| 200% zoom checked | [ ] | |
| Console clean | [ ] | |
| validate.mjs clean on each page | [ ] | |

## Style do's

- [ ] open with a dot-grid hero, a mono kicker with red square and a dot-matrix headline
- [ ] place three dt-widget tiles below the actions with real numbers
- [ ] use dt-frame for panels that hold lists or settings
- [ ] close with a black band and white buttons

## Style don'ts

- [ ] avoided: round any corner
- [ ] avoided: use gradients or a second colour
- [ ] avoided: use soft shadows or glow effects
- [ ] avoided: set body copy in the dot-matrix face
- [ ] avoided: animate anything except the ticker

