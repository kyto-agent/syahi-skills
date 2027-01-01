# Ship checklist · luxe

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** an atelier page, not a storefront; things are scarce, so the page waits · **Tier:** free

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

- [ ] centre the hero inside a 34rem column with a hairline ornament above the headline
- [ ] use a deep green closing band with ivory serif type and one ivory button
- [ ] set labels in Inter 10.5px uppercase with .28em tracking
- [ ] use a 3-cell atelier grid divided by hairlines for key facts
- [ ] use one italic word in the display headline at most
- [ ] put prices in tabular lining figures and everything else in oldstyle
- [ ] space sections 144px apart on desktop, 84px on phones

## Style don'ts

- [ ] avoided: use pure white as a ground or a card fill
- [ ] avoided: fill any surface with gold or put gold text at small sizes
- [ ] avoided: use Inter or a system sans for headlines
- [ ] avoided: centre body paragraphs; centre the block, keep text flush left
- [ ] avoided: add rounded cards above 2px, shadows or gradients
- [ ] avoided: invent a dark theme or a neon accent
- [ ] avoided: use bold weights on Cormorant; stay at 400 and 500
- [ ] avoided: use emoji, stock handshake photos or exclamation marks

