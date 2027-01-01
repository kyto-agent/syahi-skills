# Audit walkthrough · voltage

A worked audit of `examples/landing.html` in the voltage style, showing how to write review findings that someone can act on. Use the same table shape for any page.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## How to run an audit

1. Render the page at 1280 and 390 and look at both.
2. Run `node scripts/contrast.mjs` and `node scripts/validate.mjs <file>`.
3. Read the page top to bottom against `rules.md`.
4. Write one row per finding: rule, status, evidence, fix. No vague praise.
5. Fix in order: errors, then contrast, then layout, then polish.
6. Re-render and re-run scripts; record the second pass.

## Pass 1 findings on the example landing page

| # | rule | status | evidence | fix |
|---|---|---|---|---|
| 1 | one h1 per page | pass | `<h1 class="t-display">` in hero; sections use h2 | none |
| 2 | primary action count | pass | one btn--primary in hero, one in closing band (different viewports) | none |
| 3 | raw hex outside tokens | pass | validate reports 0; all colours via var(--...) | none |
| 4 | contrast floor 4.5:1 | pass | contrast.mjs exits 0 for light pairs | re-run in dark theme where available |
| 5 | buttons typed | pass | all buttons carry type=button or submit | none |
| 6 | images labelled | pass | no img tags; inline SVG aria-hidden | none |
| 7 | focus visible | pass | components.css sets :focus-visible with accent outline | tab through at 200% zoom |
| 8 | reduced motion | pass | keyframes wrapped in prefers-reduced-motion | none |
| 9 | table wrapped | pass | `.table-wrap` around invoice table | none |
| 10 | numeric alignment | pass | amounts use .num and tabular figures | none |
| 11 | status not colour alone | pass | dot plus word in every .status | none |
| 12 | empty state copy | pass | empty state names the cause and offers one action | none |
| 13 | measure 45-75ch | pass | ledes capped at 46ch; body blocks max-width set | none |
| 14 | 320px overflow | pass | screenshots show no horizontal scroll | re-check after copy changes |
| 15 | font loading | pass | Google Fonts link in head; fallbacks declared | check console for blocked font in production |
| 16 | invented data | pass | sample workspace is consistent across pages | none |
| 17 | CTA copy verb + object | pass | Start free, See how reminders work, Read the notes | none |
| 18 | spacing from tokens | pass | section uses .section; inline styles only for one-off margins | none |

## Pass 2: after fixes

- Scripts: both exit 0. Screenshots replaced at 1280 and 390.
- Remaining unverified: real dark theme rendering (if the style has one) on a device, and screen reader output for the accordion.

## Review comment format

```
[rule 17] button.md:42: label 'Submit' names neither verb nor object. Change to 'Send reminder'.
[rule 4] dashboard.html:88: class .t-muted on --bg-2 measures below floor at 11px. Use --fg-2.
[rule 12] examples/invoice.html:120: empty state has no action. Add 'New invoice' primary small.
```

## Common findings and their fixes

| finding | fix |
|---|---|
| Three identical cards repeated twice on one page | vary the middle section: use the invoice table or a quote row |
| Eyebrow label above every heading | keep the label only where it names a real category |
| Shadow added to a style that bans them | remove the box-shadow; use --line or --bg-2 |
| Radii larger than the panel radius | use --radius-panel or --radius-ctl |
| Accent used for decorative icons | switch to --muted; accent is for action, focus, active |
| Hero has two primary buttons | demote the second to secondary or link |
| Body text under 16px on mobile | bump to --fs-body; use --fs-sm only for hints |
| Table breaks at 390px | ensure .table-wrap; set min-width on cells if needed |
| Form errors only red border | add text under the field wired by aria-describedby |
| Animation on every section | keep one entrance for the hero; remove the rest |

