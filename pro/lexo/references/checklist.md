# Ship checklist · lexo

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero · **Tier:** pro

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

- [ ] open with a le-badge pill, a centred or left le-h1 clipped white to grey, a quiet lede and two actions: le-cta indigo and le-ghost
- [ ] put a le-product window in the first screen with sidebar, rows and a detail pane that shows real invoice data
- [ ] use le-glow-card for features, with the lit top hairline and hover border brighten
- [ ] use le-grid with 1px gaps over a line backdrop for three-column feature sets
- [ ] use le-pill with an indigo dot for status and le-kbd for shortcuts
- [ ] use le-strip for a quiet logo row and le-band with the bottom indigo glow to close a page
- [ ] keep density high: compact rows, 13 to 15px UI text, mono ids, tnum figures

## Style don'ts

- [ ] avoided: use a light ground or white cards
- [ ] avoided: use a second bright accent; no purple gradients, neon green or hot pink
- [ ] avoided: round cards above 12px or make them 24px pill boxes
- [ ] avoided: add big fuzzy black shadows or heavy 3D effects on cards
- [ ] avoided: use colour emoji, illustrated characters or stock photography
- [ ] avoided: use serif display faces or wide letter-spaced headlines
- [ ] avoided: animate the hero on a loop; only the product window glow may breathe gently
- [ ] avoided: let a hover state ignore prefers-reduced-motion or lose its keyboard equivalent

