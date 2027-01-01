# Ship checklist · editorial

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** a printed magazine spread that happens to be a website · **Tier:** free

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

- [ ] open the page with a masthead and a double rule (3px over 1px)
- [ ] set an 8/4 spread: a main well and a rail separated by a 1px rule
- [ ] use two-column serif body at 900px and up with a three-line drop cap
- [ ] set bylines, folios and rubrics in Inter uppercase with tracking
- [ ] give every article a deck and a byline with date and read time
- [ ] use one crimson pull quote and one crimson rubric per spread
- [ ] close the footer with a small nameplate and a double rule

## Style don'ts

- [ ] avoided: invent a dark theme for a print style
- [ ] avoided: use rounded cards above 2px, shadows or gradients
- [ ] avoided: set headlines or body paragraphs in Inter
- [ ] avoided: justify paragraphs or centre a body column
- [ ] avoided: add emoji, icon fonts, stock clip art or paper textures
- [ ] avoided: put two labels above one heading
- [ ] avoided: use pure black #000000; ink is #111111
- [ ] avoided: use more than one crimson element competing in a viewport

