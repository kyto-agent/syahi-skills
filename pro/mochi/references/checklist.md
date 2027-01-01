# Ship checklist · mochi

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** soft, warm and alive on a cream page, still a real product site · **Tier:** pro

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

- [ ] open with a large rounded display headline on cream, one keyword in berry with a soft yuzu highlight bar behind its lower third
- [ ] place two or three blurred tint auras behind the hero only, never behind body copy
- [ ] use mc-card for features with one tinted card per three (yuzu, mint, blush) and mc-lift on hover
- [ ] use mc-chip pills for small facts and metadata; tint them, keep them flat and straight
- [ ] give the primary button berry fill, white label and a soft hover brighten; secondary is white with a hairline border that warms to yuzu tint
- [ ] use mc-band for the closing call to action, with a yuzu button on the dark plum ground
- [ ] keep one mc-aura field per page and one cooler mc-ticker strip if you need a logo or promise row

## Style don'ts

- [ ] avoided: turn the product into a cartoon: no mascots, no clip art, no comic lettering, no emoji bullets
- [ ] avoided: use ink outlines, hard offset shadows, tilted stickers, confetti or wiggle animations
- [ ] avoided: use more than four tint hues on one screen or make pastel fills carry white text
- [ ] avoided: use cold greys or a pure white page ground
- [ ] avoided: use sharp 0 to 4px corners on buttons or cards
- [ ] avoided: set body text in the display face or justify paragraphs
- [ ] avoided: animate more than the hover lift and the hero aura; never animate on scroll
- [ ] avoided: let any animation ignore prefers-reduced-motion

