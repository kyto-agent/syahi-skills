# Ship checklist · mochi

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** colour and bounce on a warm cream page, still a real product site · **Tier:** pro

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

- [ ] use a large rounded display headline with one keyword highlighted by a yuzu underline, not a different font
- [ ] place pastel blobs behind the hero, never behind body copy
- [ ] use sticker badges and chunky cards with hard ink shadows for features and pricing
- [ ] give the primary button berry fill and a squish on press
- [ ] fire a short confetti burst on a real win action only (first invoice sent, plan chosen)
- [ ] use fruit accents to code sections: mint for success, yuzu for highlight, blush for soft callouts
- [ ] keep a consistent ink outline and rounded geometry on every surface

## Style don'ts

- [ ] avoided: turn the product into a cartoon: no mascots blocking content, no comic sans, no clip art
- [ ] avoided: use more than six accent hues on one screen
- [ ] avoided: add emoji to headings, buttons or bullets
- [ ] avoided: use cold greys or white page grounds
- [ ] avoided: use sharp 0 to 4px corners on buttons or cards
- [ ] avoided: set body text in the display face
- [ ] avoided: animate every element on scroll
- [ ] avoided: let any animation ignore prefers-reduced-motion

