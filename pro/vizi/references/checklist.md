# Ship checklist · vizi

A printable pass-fail sheet. Run it on every page before calling work done; it takes about four minutes.

**Style:** a sharp, hairline product system with one chili-red accent and real UI on the page · **Tier:** pro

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

- [ ] open with a mono eyebrow with a red dot, a Cabinet Grotesk h1 capped at 15ch, a Satoshi lede and two buttons: ink fill primary and hairline secondary
- [ ] put one vz-glow-card or vz-terminal or vz-bento in the first or second screen, with real product rows and real numbers
- [ ] use vz-pill with a red dot for small status and feature facts
- [ ] use vz-bento with 12-column spans: one wide cell, one accent cell, two half cells
- [ ] close pages with vz-band, the always-dark section with a single red glow from the bottom
- [ ] run the logo strip as vz-marquee, 34s linear, edges fading, paused on hover
- [ ] show numbers as vz-kpi in Geist Mono tabular, and code or commands in vz-terminal
- [ ] keep one primary button per screen and let links carry the red

## Style don'ts

- [ ] avoided: use purple, indigo or blue gradients; the only hue is chili red
- [ ] avoided: fill buttons with gradients or give cards 24px corners
- [ ] avoided: use colour emoji, 3D blobs, stock photos or illustration characters
- [ ] avoided: put glow cards in every section; one per page is the budget
- [ ] avoided: set body text in Cabinet Grotesk or Geist Mono
- [ ] avoided: use heavy drop shadows on ordinary cards; hairline borders do the work
- [ ] avoided: let the shimmer, marquee or glow ignore prefers-reduced-motion
- [ ] avoided: stop at a single landing page when the brief is a product site: build the supporting pages from the same tokens

