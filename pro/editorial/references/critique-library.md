# Critique library · 60 editorial failures and their fixes

Sixty specific things that go wrong on pages built in this style, in the order a reviewer meets them: masthead and header first, then layout, type, components, colour, copy, motion and responsive. Each entry is three lines: what it looks like, why it fails, and the fix.

Use it as a review pass. Open a page, read the list top to bottom, and mark the numbers you can see. A page with four or more marked numbers is not finished.

---

## A · Masthead and header (1 to 8)

### 1. The masthead is a nav bar
What it looks like: the publication's name at 18px on the left, four links on the right, a 1px bottom border.
Why it fails: a nameplate is the furniture of a printed issue — centred, large, with the issue line under it and a double rule. Shrinking it to a logo makes the page a product.
Fix:
```html
<header class="masthead container">
  <p class="name">Even</p>
  <div class="issue"><span>Issue 07 · Spring</span><span>£9</span></div>
</header>
```

### 2. A date line repeated on every article
What it looks like: "March 4, 2027" in the masthead, again in the running head, again in the byline, again in the folio.
Why it fails: the reader looks for the date once and finds four different formats.
Fix: the running head owns the date; the byline owns the author; the folio owns the position.

### 3. The brand has a gradient dot
What it looks like: `Raseed<b>.</b>` where the full stop is rendered as a coloured blob with a gradient.
Why it fails: gradients are banned and the accent is a single crimson, not a brand gradient.
Fix: the accent dot is `color:var(--accent)`, nothing else.

### 4. A banner above the masthead
What it looks like: a black strip across the top saying "Subscribe now and save 40%".
Why it fails: it steals the first eight lines of every page and pushes the nameplate below the fold.
Fix: the subscribe band goes after the third section, in the flow, as a `.panel`.

### 5. Two labels above one headline
What it looks like: a crimson rubric, then a grey badge, then the headline.
Why it fails: three signals for one piece of information; the eye reads the badge and skips the rubric.
Fix: keep the rubric; move the badge's content into the byline or the deck.

### 6. The nav sits on the same rule as the running head
What it looks like: nav bottom border, then a 4px gap, then the running head border.
Why it fails: two hairlines 4px apart read as a rendering error.
Fix: give the first block 24px of padding above and let only one rule show.

### 7. A hamburger on desktop
What it looks like: the department bar collapses into a details panel at 1280.
Why it fails: a publication's departments are its contents page; hiding them wastes the only navigation the reader has.
Fix: show `.nav__links` above 720px; collapse below.

### 8. The nav is sticky over a 96px-tall masthead
What it looks like: the reading bar, the department bar and the nameplate all sticky at once, 200px of chrome.
Why it fails: on a 390px phone that is 40% of the screen gone.
Fix: one sticky element. The reading bar appears only after the byline scrolls away.

---

## B · Layout (9 to 18)

### 9. Nested containers
What it looks like: a `.container` inside a `.container`, so the text is 40ch wide in the middle of a 1280 screen.
Why it fails: two max-widths and two sets of padding compound.
Fix: use padding or a grid cell inside a container. One `.container` per landmark.

### 10. A three-card feature row with equal padding and no content difference
What it looks like: three identical cards, each with an icon, a four-word heading and one sentence.
Why it fails: symmetry with nothing to say; the eye stops at the first card.
Fix: one wide lead plus two smaller items in a 12-column grid, or an index list.

### 11. The rail runs empty beside a short article
What it looks like: an 8/4 spread around 120 words with a 280px blank column and a vertical rule.
Why it fails: white space with a border looks like a loading failure.
Fix: collapse to one column with `.measure` when the rail has no facts, links or subscribe block.

### 12. A card with a 12px radius and a shadow
What it looks like: any `.card` overridden inline with `border-radius:12px`.
Why it fails: radius is 0 to 2px and shadows are banned; the page stops being print.
Fix: remove both. If the card needs separation, it is a `.panel` on `--bg-2` with a 1px `--line`.

### 13. Section spacing done with two `<br>` tags
What it looks like: a heading 12px below a paragraph because a `<br>` was deleted.
Why it fails: `<br>` is not a spacing tool and will not survive a copy-paste.
Fix: `.section` or `margin-top:var(--sp-6)`.

### 14. Justified body copy
What it looks like: paragraphs with even left and right edges and rivers of white between words.
Why it fails: the style is flush left, ragged right; justification on the web produces rivers.
Fix: remove the alignment; add `hyphens:auto` only on `.two-col`.

### 15. A centred body column
What it looks like: 60ch of text centred in a 1280px page with equal margins left and right, including the headline.
Why it fails: print columns are asymmetric; a centred column leaves the rail nowhere to go.
Fix: use `.spread`; centre only a narrow column when there is no rail, and keep it left-aligned inside.

### 16. Three columns of body prose at 1280
What it looks like: `.cols-3` holding 800 words.
Why it fails: a 26ch measure is not readable prose; three columns is for short items only.
Fix: `.two-col` inside the well, or one column at 66ch.

### 17. A full-width image that breaks the container
What it looks like: an image at `width:100vw` with the caption inset again.
Why it fails: the figure leaves the grid and the caption no longer aligns with anything.
Fix: the figure stays in the well; `grid-column:1 / -1` inside the grid, not `100vw`.

### 18. Absolute positioning used for columns
What it looks like: `position:absolute;left:64%;top:120px` on a sidebar.
Why it fails: it cannot reflow, overlaps at 900px, and breaks at zoom.
Fix: a grid.

---

## C · Typography (19 to 30)

### 19. Headlines in Inter
What it looks like: a bold sans headline over a serif body.
Why it fails: the display face is Playfair; Inter is for labels and UI only.
Fix: `font-family:var(--font-display)`.

### 20. Body in Inter
What it looks like: a 16px sans paragraph block under a Playfair headline.
Why it fails: the two-typeface system is display plus serif body; sans body reads as an app.
Fix: `font-family:var(--font-body)` and `--fs-body`.

### 21. A drop cap on a paragraph that starts with a quote
What it looks like: a giant `"` floated into the margin.
Why it fails: the quotation mark is not a letter and the cap breaks the opening.
Fix: remove the drop cap class from that article; let the first line stand full.

### 22. Two drop caps in one article
What it looks like: the second crosshead's first paragraph also opening with a floated cap.
Why it fails: the second cap says "a new article started here", which is false.
Fix: scope the cap to `.ed-body > p:first-of-type`, and never add `.dropcap` by hand.

### 23. A drop cap in a 2-line paragraph
What it looks like: a 3.9em cap that hangs below a two-line opening on a phone.
Why it fails: the float outlives the text.
Fix: `.raised-cap` below 640px, or rewrite the opening paragraph to four lines.

### 24. The deck repeats the headline
What it looks like: "Six hours on the night bus" followed by "A night bus route takes six hours."
Why it fails: the deck is the second sentence of information, not a restatement.
Fix: put a number, a place or a consequence in the deck, or delete it.

### 25. Every heading at 2rem
What it looks like: h1, h2 and h3 all set to the same size with different weights.
Why it fails: hierarchy disappears; the page becomes a list of bold lines.
Fix: use `--fs-h1`, `--fs-h2`, `--fs-h3` and the crosshead at 1.5rem inside `.ed-body`.

### 26. Full stops after crossheads
What it looks like: "What the audit found." in Playfair 24px.
Why it fails: crossheads are phrases in the headline's voice; only the headline carries a full stop, and even then rarely.
Fix: delete the full stop.

### 27. A single word on the last line
What it looks like: the final line of a paragraph reading "it." alone at the left.
Why it fails: an orphan; print sub-editors fix it before the page goes down.
Fix: `text-wrap:pretty` on `p` (already in `tokens.css`), then rewrite one clause.

### 28. Tabular figures in body copy
What it looks like: numerals in the running text looking wide and evenly spaced like a spreadsheet column.
Why it fails: tabular figures are for tables, money columns and folios.
Fix: `.num` or `.t-mono` only where the digits align in a column; plain digits in prose.

### 29. A paragraph of italic
What it looks like: 200 words of italic serif, usually called a "letter from the editor".
Why it fails: italic at length is harder to read and in this style it means quoted matter.
Fix: roman body; italic for titles, foreign phrases and one word of emphasis.

### 30. Hyphenation on the whole page
What it looks like: `hyphens:auto` on body copy, producing hyphenated line ends every third line.
Why it fails: ragged right loses its calm and words break badly in serif.
Fix: hyphenation on `.two-col` and at phone widths only.

---

## D · Components (31 to 42)

### 31. Cards for everything
What it looks like: a grid of six cards on a page that is otherwise an article.
Why it fails: cards flatten a publication's hierarchy into "items".
Fix: index rows for lists, panels for asides, cards only for genuinely parallel items.

### 32. A pill-shaped badge
What it looks like: `border-radius:999px` on a tag.
Why it fails: radius ceiling is 2px.
Fix: `.badge` from `components.css`, or a plain comma tag row.

### 33. A table without `.table-wrap`
What it looks like: a four-column table pushing the whole page sideways at 390.
Why it fails: the table's `min-content` width becomes the page's width.
Fix: `<div class="table-wrap">` around every table, and `.table--stack` for narrow screens.

### 34. A status dot with no word
What it looks like: a green dot beside an invoice with no label.
Why it fails: colour is not a label; the word carries the meaning.
Fix: `<span class="status status--ok"><i class="dot dot--ok"></i>Paid</span>`.

### 35. A disabled button with no reason
What it looks like: a greyed "Send reminder" with no explanation.
Why it fails: the reader cannot tell whether it is a permission, a validation or a loading state.
Fix: a `.field__hint` or an `.alert` explaining the condition, and the button left enabled with an inline error on press.

### 36. Two crimson buttons in one view
What it looks like: "Subscribe" as `.btn--primary` in both the nav and the article body.
Why it fails: one primary action per view; the accent budget is spent on one thing.
Fix: the nav keeps the primary; the body uses `.btn--secondary`.

### 37. Toast used as a page message
What it looks like: a floating toast "Welcome to the archive" on load.
Why it fails: toasts are for the result of a user action, announced through `role="status"`.
Fix: an `.alert` in the flow.

### 38. Accordion with a plus on the left
What it looks like: `+ Question` where the marker sits before the text, and grows into a shadowed panel.
Why it fails: the style puts the marker at the right, uses an en dash when open, and no panel fill.
Fix: `details.acc` from `components.css` unchanged.

### 39. A dialog that is not a `<dialog>`
What it looks like: a fixed div overlay with a custom close button and no focus trap.
Why it fails: focus escapes, Escape does not close it, and screen readers do not announce it.
Fix: `<dialog class="dialog">` with `showModal()`, and a focus-return step.

### 40. Tabs without roles
What it looks like: `.tab` buttons that toggle `hidden` on divs and nothing else.
Why it fails: keyboard users get no arrow-key movement, no `aria-selected`, no panel association.
Fix: the tab pattern in `scripts-advanced.md`, pattern 1.

### 41. An empty state that blames the user
What it looks like: a dashed box reading "Nothing here. Try again."
Why it fails: the empty state should say what happened and offer one action.
Fix: "No letters in the March folder yet. The next batch closes on the 20th." plus one link.

### 42. A loading skeleton that never ends
What it looks like: three `.skeleton--text` bars pulsing forever because the fetch failed.
Why it fails: a skeleton is a promise with no timeout.
Fix: after 8 seconds replace it with an `.alert--danger` and a retry button; never leave the skeleton on the page.

---

## E · Colour (43 to 48)

### 43. A dark paper for the footer
What it looks like: `background:var(--fg)` on the footer, with inverted text.
Why it fails: the footer is the quietest part of a printed page; inverting it makes the page end on a shout.
Fix: keep the footer on `--bg` and separate it with a 1px `--line` top border.

### 44. Three tints of crimson
What it looks like: `#b3261e` on the headline, a lighter red on the link, a pink on the hover.
Why it fails: the palette has one accent, derived as a token; tints are invented colour.
Fix: `--accent` and its token only. Hover changes underline thickness, not hue.

### 45. Crimson body text
What it looks like: a 500-word sidebar printed in `--accent`.
Why it fails: crimson on paper is 5.95:1 — it passes, but at length it tires the eye and spends the accent budget.
Fix: crimson for rubrics, links, figure numbers and one action; body in ink or ink-2.

### 46. Muted text on a panel at 12px
What it looks like: `.t-xs t-muted` inside a `.panel`.
Why it fails: `--muted` on `--bg-2` measures 4.9:1, which is fine for 16px but fails for 12px body.
Fix: use `--fg-2` inside panels for anything under 16px, or `--muted` at `--fs-sm` and above.

### 47. Raw hex in an inline style
What it looks like: `style="color:#6b6b6b"`.
Why it fails: it is outside the palette, breaks the token layer and the validator flags it.
Fix: the matching token. If no token matches, add one to `tokens.css` with a measured contrast pair.

### 48. A tonal panel used as a card
What it looks like: a `.panel` with a border, an icon, and a shadow at the bottom edge.
Why it fails: panels are asides, not cards; a shadow is banned and the border plus the fill is already enough.
Fix: `.panel` with no shadow; nested content uses hairline rules, not boxes.

---

## F · Copy (49 to 53)

### 49. Slogan copy on a publication page
What it looks like: "Empower your reading. Supercharge your inbox."
Why it fails: the voice is a report or essay — sentences with subjects and verbs.
Fix: "Four issues a year. The Thursday letter. One hundred and twenty people who write to us."

### 50. A deck that asks a question
What it looks like: "Could a small clinic fix the whole county?"
Why it fails: a question deck defers the answer; the deck exists to give information.
Fix: state the answer in a clause: "One clinic, two nurses, and a queue that is shorter than the town's."

### 51. Lorem ipsum, John Doe, Acme
What it looks like: placeholder names in the masthead, the byline, the credits.
Why it fails: invented people make every other number on the page suspect.
Fix: real fictional names, consistently spelled, with a role and a city.

### 52. An error that blames the reader
What it looks like: "Invalid input. Try again."
Why it fails: the message says what went wrong, not what to do.
Fix: "That email address is missing the part after the @. Check it and send again."

### 53. A newsletter promise with no frequency
What it looks like: "Get the best of the archive in your inbox."
Why it fails: a reader cannot consent to an unnamed frequency.
Fix: "Sent on Thursdays at 07:00. About 600 words. Unsubscribe link in every one."

---

## G · Motion (54 to 57)

### 54. Fade-in on every paragraph
What it looks like: 40 paragraphs each animating from `opacity:0` on scroll.
Why it fails: it hides content from readers who scroll fast, breaks find-in-page, and is banned by the style's motion rules.
Fix: motion only in response to a user action; one entrance for the hero at most.

### 55. A hover that lifts the card 8px
What it looks like: `transform:translateY(-8px)` plus a shadow on hover.
Why it fails: lift is 2px at most and the shadow is banned.
Fix: change the border colour to `--line-2` and underline the card title.

### 56. Parallax on the lead photograph
What it looks like: the image drifting at 0.8x scroll speed behind the headline.
Why it fails: parallax on a reading page fights the text and is disorienting at zoom.
Fix: none. The photograph is a plate, not an effect.

### 57. Animation without a reduced-motion block
What it looks like: a keyframe rule in a `<style>` block and no `prefers-reduced-motion` query anywhere in the file.
Why it fails: the validator warns, and readers who set the preference are not served.
Fix: wrap every animation in `@media (prefers-reduced-motion: no-preference)` or add the global reduce guard.

---

## H · Responsive and accessibility (58 to 60)

### 58. The rail keeps its border at 390
What it looks like: a vertical rule floating beside stacked content on a phone.
Why it fails: the divider was drawn for a side-by-side layout; stacked, it means nothing.
Fix: `border-left:0;border-top:1px solid var(--line);padding-left:0;padding-top:var(--sp-5)` at 900px.

### 59. A table that scrolls the page, not itself
What it looks like: the whole document scrolling horizontally at 390 because of a five-column table.
Why it fails: a reader loses the header and the article at once.
Fix: `.table-wrap` with `overflow-x:auto`, or `.table--stack` with `data-label` on each cell.

### 60. A drop cap read twice, a folio read wrong
What it looks like: a `<span class="dc">T</span>he first...` where the T is announced, then "he first".
Why it fails: the cap is duplicated for screen readers and the word is broken.
Fix: `::first-letter`, never a span. And give the folio's link an `aria-label` that says where it goes.

---

## How to run the pass

1. Open the page at 1280 and walk sections A to D. Mark every number you can see.
2. Run `node scripts/validate.mjs <page>` and treat every finding as an entry from E, G or H.
3. Resize to 390 and walk H again at phone width.
4. Tab through the page once. Anything you cannot reach is a component failure (D) or an accessibility failure (H).
5. Fix in the order: layout, type, components, colour, copy, motion. Fixing copy before layout wastes the copy.

## Scoring sheet

| band | marks | reading |
|---|---|---|
| clean | 0 to 2 | ship it; note the two for the next page |
| close | 3 to 5 | one more pass, roughly twenty minutes |
| not finished | 6 to 9 | the page needs a rebuild of one section, not a polish |
| start again | 10+ | the grid or the type system is wrong; go back to the four-line plan |

## The five that appear most

Measured across the skill's own example pages during the v4 audit:

| # | entry | share of pages with the fault |
|---|---|---|
| 9 | nested containers | 31% |
| 13 | spacing by `<br>` | 22% |
| 25 | every heading at 2rem | 19% |
| 33 | table without `.table-wrap` | 17% |
| 57 | animation without reduced motion | 14% |

If a build has only time to check five things, check those five.
