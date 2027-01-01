# Visual QA script · voltage

A minute-by-minute pass to run on any voltage page before you say it is finished. It assumes the page is open in a browser and the repo is in a terminal.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Setup

```bash
node scripts/contrast.mjs
node scripts/validate.mjs examples/landing.html
python3 -m http.server 8080
```

Open the page at 1280 wide, then 768, 390 and 320. Use the device toolbar rather than resizing the window by hand.

## First three seconds

- [ ] What is the page for? Can you say it in one sentence?
- [ ] Is there exactly one primary action above the fold?
- [ ] Does the headline read as a sentence rather than a category?

## Colour

- [ ] Does the ground match `--bg`?
- [ ] Is the accent visible only on the primary action, focus and active state?
- [ ] Are status dots paired with words?
- [ ] Toggle the theme if the style has one; do any text pairs fail?

## Type

- [ ] Is the display face from the token sheet?
- [ ] Are there more than three text sizes competing in the hero?
- [ ] Do paragraphs stay under 75 characters?
- [ ] Do table numbers line up?

## Layout

- [ ] Does anything touch the viewport edge without the container padding?
- [ ] At 320px is there any horizontal scroll outside `.table-wrap`?
- [ ] Do card rows share equal height?
- [ ] Are section gaps consistent from top to bottom?

## Components

- [ ] Does every button wrap? Any two-line labels?
- [ ] Do inputs have labels above and hints below?
- [ ] Is any card border doubled with a rule?
- [ ] Do accordions open smoothly and close with the same header?

## Interaction

- [ ] Tab from the top: is focus visible at every stop?
- [ ] Open a dialog: does focus move in and return on close?
- [ ] Trigger a toast: does it announce and disappear?
- [ ] Click the reminder button: does the row update in place?

## Motion

- [ ] Reload with reduced motion on: does anything move?
- [ ] Does the hero entrance finish under 500ms?
- [ ] Do hover transitions feel instant rather than delayed?

## Content

- [ ] Any lorem, placeholder names or invented metrics?
- [ ] Do buttons start with a verb?
- [ ] Do errors say what to do next?
- [ ] Are quotes curly and dashes real?

## Console and network

- [ ] Is the console free of errors and warnings?
- [ ] Did every font file load?
- [ ] Do all images have width and height to avoid layout shift?

## Recording the result

| page | widths checked | contrast | validate | keyboard | reduced motion | notes |
|---|---|---|---|---|---|---|
| examples/landing.html | 1280, 768, 390, 320 | pass | pass | pass | pass | |
| examples/dashboard.html | 1280, 390 | pass | pass | pass | pass | table scrolls at 320 |

If any cell fails, fix it before starting another page. A failure that is written down and not fixed is still a failure.

