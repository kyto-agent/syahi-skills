# Ship checklist · apple-ui

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** a product page is a stage with one object on it · **Tier:** free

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

- [ ] centre the hero headline and keep it to two short lines
- [ ] use the frosted sticky pill nav with 20px blur on marketing pages
- [ ] float a white product card with the real invoice or calculator inside
- [ ] use a pill primary and a link or outlined pill as secondary, never two fills
- [ ] put the three strongest facts in a quiet spec strip under the product
- [ ] reveal each section once with a 16px rise over 700ms
- [ ] footnote every claim that needs a condition

## Style don'ts

- [ ] avoided: mix two headlines in one section
- [ ] avoided: add hard 2px borders or sharp-cornered boxes
- [ ] avoided: introduce a second blue or a purple gradient
- [ ] avoided: decorate with emoji, clip art or stock icons
- [ ] avoided: animate every card on hover with a spring
- [ ] avoided: put prices and long terms inside the opening three-second screen
- [ ] avoided: use pure black text in light mode; ink is #1d1d1f
- [ ] avoided: use glass blur on cards; glass belongs to the sticky nav only

