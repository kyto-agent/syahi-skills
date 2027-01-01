# Ship checklist · zox

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** a dark stage where the product is the only thing lit · **Tier:** free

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

- [ ] open with a mono badge, a short two-line headline capped at 16ch, one primary and one secondary button
- [ ] put a terminal or product panel in the first screen with real output lines
- [ ] use uppercase 12px Geist Mono for section labels and IDs
- [ ] make the primary action white and every other action outlined or a text link
- [ ] put status in a pill with a dot: Paid, Due, Open
- [ ] use a hairline grid row between sections and a lit top border on cards
- [ ] show install or first-run commands in a terminal with a copy button

## Style don'ts

- [ ] avoided: use a light ground or white cards
- [ ] avoided: use purple, indigo or a gradient text headline as the accent
- [ ] avoided: round panels above 12px or make white pill buttons
- [ ] avoided: add colour emoji, 3D blobs or stock photos
- [ ] avoided: use heavy drop shadows on cards
- [ ] avoided: use more than one coloured accent
- [ ] avoided: use a handwriting or serif display face
- [ ] avoided: hide the product behind marketing copy for more than one screen

