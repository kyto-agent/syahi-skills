# Audit workbook · review a mochi page in one sitting

A working document, not an essay. Print it, copy it into an issue, or keep it open beside a browser: each section is a fixed sequence of checks with a pass line, a way to see the failure, and what to write down when it fails.

**How a review runs here:** 20 minutes on a page, in the order below. You will find more by checking layout before copy and copy before colour — the order matters because a heading that says nothing cannot be rescued by a nicer card.

| stage | minutes | what you are answering |
|---|---|---|
| 1 | 3 | does it load and does it pass the scripts |
| 2 | 4 | can a person do the main thing |
| 3 | 4 | does it say something specific |
| 4 | 4 | does it work at four widths |
| 5 | 3 | does it survive a keyboard, a reader and reduced motion |
| 6 | 2 | what is the one thing to fix first |

---

## Stage 1 · Load and scripts

| check | how to see it | pass line |
|---|---|---|
| validator clean | `node scripts/validate.mjs <file>` | 0 errors |
| contrast clean | `node scripts/contrast.mjs` | exit code 0 |
| no console errors | browser devtools console | no red |
| fonts load | network tab, filter to fonts | three faces, no 404 |
| tokens load before components | view source order | `tokens.css` then `components.css` |
| no raw hex in the page | grep the file for `#` | no colour literals |
| images sized | devtools, images | no layout shift on load |
| page title | tab label | unique, under 60 characters |

### What to write when stage 1 fails

> `validate.mjs` reports 3 errors: a button without `type` at line 142, an image with no `alt` at line 88, and a raw hex `#c41f45` at line 210. The last one should be `var(--accent)`. The button is inside the row menu and defaults to submit.

---

## Stage 2 · The main thing

### 2.1 Find the action

Write this sentence in the review: *"On this page, the person should ______."* If you cannot fill it in, the page has no job and the rest of the audit is decoration.

| page | the sentence |
|---|---|
| landing | start a first invoice |
| pricing | pick a plan |
| product detail | add one item to a bag |
| docs | find the answer to one question |
| dashboard | find the thing that needs them |
| settings | change one setting and see it saved |
| 404 | get somewhere useful |
| article | read to the end |

### 2.2 The five-second test

Screenshot the page at 390px and look at it for five seconds. Then answer, out loud:

1. What is this product or page?
2. What is the price or the cost of the thing here?
3. What is the one button?
4. What would you do next?

Any "I don't know" is a finding. Write which of the four failed — that is the finding's name.

### 2.3 Count the primaries

| count | verdict |
|---|---|
| 1 primary button | correct |
| 2 | one of them is not the main action; demote it |
| 3 or more | the page is asking for three different things |

```html
<!-- how to look: search the file for the primary class -->
<button class="btn btn--primary">…</button>
```

### 2.4 The dead ends

| dead end | where it hides |
|---|---|
| a button that changes nothing | "Save" with no handler and no form submit |
| a link to `#` | the row menu, the "learn more" |
| an empty state with no action | the exports list, the drafts list |
| a form with no success state | after submit, the page reloads to an empty form |
| an error with no retry | a failed list, a failed export |

---

## Stage 3 · Does it say something specific

### 3.1 The heading sweep

Copy every heading on the page into one list. Read them back without the body copy. The list should read like the outline of a good argument.

| failure | example heading | fix |
|---|---|---|
| says nothing | Innovative Solutions for Modern Teams | invoices that chase late payers for you. |
| says it twice | Our Features / What We Do | one heading, one section |
| baby talk | Ready to Rock and Roll? | ready to stop chasing? |
| a question nobody asks | Why Not Try It? | free until it earns its keep |
| an internal name | Raseed v2 Dashboard Rename | what changed, and when |

### 3.2 The number sweep

Circle every number on the page. For each one, answer: where does it come from, and when was it measured?

| number | question | if you cannot answer |
|---|---|---|
| "3 clients free" | is that the plan limit | check the pricing page and the plan object |
| "11,240 weeks planned" | over what period | add the period, or delete the number |
| "41 animals" | counted when | add "as of this morning" |
| "4.4 from 212 buyers" | is the count the same as the screen | match the reviews page |
| "saves $24" | is that $144 minus $120 | check the arithmetic on the page |

A number with no source is a claim. Write it down as a finding with the suggested source.

### 3.3 The claim-with-no-proof list

| claim | the proof that should be next to it |
|---|---|
| fast | a date or a duration |
| secure | what is encrypted and where it lives |
| free | what the limit is and what happens at it |
| popular | the percentage and the period |
| trusted | how many people, or which organisations |
| easy | how many steps, or how many seconds |
| automatic | what triggers it and what stops it |

### 3.4 The empty-state sentences

Read every empty state aloud. A good one names what will appear and offers one action; a bad one sounds like the software is shrugging. Mark any state that says "No data", "Nothing here" or "Oops".

---

## Stage 4 · Four widths

Work in this order: 320, then 390, then 768, then 1280. The order matters — a layout fixed at 320 usually works at the other three.

### 4.1 At 320

| check | what breaks first |
|---|---|
| no sideways page scroll | a wide table, a long `nowrap`, a fixed-width card |
| buttons wrap or stack | one label longer than three words |
| one column | `.grid--3` and `.grid--4` collapse by default; check spans |
| the nav fits | the CTA and the hamburger, nothing else |
| tap targets | the smallest thing still 44px |
| the hero blob | does not cross the headline |

### 4.2 At 390

| check | what breaks |
|---|---|
| sticky bar pads for the safe area | the button sits under the home indicator |
| the page pads for the sticky bar | the footer is hidden |
| form rows stack | `.field-row` at 390 |
| search inputs | long values scroll inside, not the page |

### 4.3 At 768

| check | what breaks |
|---|---|
| the two-column hero is not cramped | the measure, the blob, the button |
| the nav link count | more than five links plus a brand plus a CTA |
| a three-column grid becomes two | the third card alone on a row |

### 4.4 At 1280

| check | what breaks |
|---|---|
| body copy in `.measure` | a paragraph at 95 characters |
| sections have room to breathe | a section that was tuned at 390 |
| wide tables | seven columns at 1120px |

### 4.5 What to write

> At 320 the invoice table pushes the page sideways by 48px: the `#0411` cell has `white-space:nowrap` and the table has five columns. Use `.table--stack` with `data-label`, or drop the date column below 640.

---

## Stage 5 · Keyboard, reader, motion

### 5.1 The keyboard pass

Tab from the top, counting.

| press | expectation | failure sign |
|---|---|---|
| 1 | the skip link becomes visible | the first stop is the nav brand |
| 2–7 | nav links in order | the order jumps because of `tabindex` |
| next | the main action | it lands on a footer link first |
| Enter on a main action | it works | nothing happens because it is a `div` |
| Tab into a dialog | focus stays inside | focus escapes to the page behind |
| Escape in a dialog | it closes, focus returns | focus is lost to the top |
| Tab through a tabs strip | arrow keys move | only the first tab is reachable |

### 5.2 The reader pass

Turn the screen reader on, close your eyes for the first ten seconds, and note what you heard.

| what to listen for | the check |
|---|---|
| the h1 | once, and it is the page's title |
| the landmarks | banner, navigation, main, contentinfo |
| the stickers | they should be silent if repeated by a heading nearby |
| the marquee | silent — `aria-hidden` |
| the blobs | silent |
| a form field | label first, then the hint, then any error |
| a status column | the word, not the dot |
| a table row | "Client, Studio Oak, Status, Paid early, Amount, $4,800.00" |
| a toast | "Reminder queued" as a status, not an alert |
| a count | "6 invoices match" when the filter changes |

### 5.3 The motion pass

Turn reduce motion on, reload, then:

| check | pass line |
|---|---|
| nothing loops | no blobs moving, no marquee, no dots |
| nothing is invisible | no element stuck at `opacity:0` |
| a tick is drawn | the SVG path is not hiding behind a dash array |
| hover does not move layout | border and colour only |
| a confetti burst does not fire | guard at the call site, not only in CSS |
| a toast still appears | instant, not missing |

---

## Stage 6 · The finding list

### 6.1 Score each stage

| stage | score (0–2) | note |
|---|---|---|
| load and scripts | 0 fails, 1 warning, 2 clean | |
| the main thing | 0 no action found, 1 unclear, 2 obvious | |
| says something specific | 0 generic, 1 some, 2 every section | |
| four widths | 0 broken at 320, 1 minor, 2 clean | |
| accessibility | 0 keyboard or reader failure, 1 one, 2 clean | |

Ten is rare and fine. Anything under seven if shipped is a bug, not a style opinion.

### 6.2 Write findings in this shape

> **At 320 the invoice table pushes the page sideways.**
> The five-column table has no wrapper behaviour on phones, so the last two columns are unreachable.
> Wrap it in `.table-wrap`, add `.table--stack` and `data-label` to each cell, or drop the date column below 640px.
> Cost: a phone user cannot see the amount on any row.

Each finding has: **the look**, **the cost to the reader**, **the smallest fix**, and **the token or class to use**. If any of those four is missing, the finding is a taste note and belongs in a comment, not the list.

### 6.3 Priority

| priority | what qualifies | when to fix |
|---|---|---|
| P0 | a control does not work, or content is unreachable | before the next deploy |
| P1 | a person cannot tell what to do, or a claim is unproven | this sprint |
| P2 | a layout breaks at one width, or a state is missing | this sprint |
| P3 | copy tone, spacing, decoration | when nearby code changes anyway |

### 6.4 The one thing

At the top of every review write one sentence: *"If you fix only one thing, fix ______."* If the review has no single most-important finding, you have not finished the review.

---

## The per-page audit cards

Copy one of these into the issue for the page being reviewed.

### Card A · landing page

| check | pass | fail |
|---|---|---|
| headline is one claim under 12 words | | |
| one primary button | | |
| proof strip adds a number the hero did not say | | |
| features and steps use different nouns | | |
| pricing summary is three numbers and a link | | |
| FAQ answers the fourth-client case and cancelling | | |
| closing band has a sticker and one action | | |
| footer has four groups and a legal line | | |
| the marquee is `aria-hidden` and repeats nothing unique | | |

### Card B · pricing page

| check | pass | fail |
|---|---|---|
| three plans, one featured | | |
| the featured plan is ordered first under 900px | | |
| each plan has a "for" line | | |
| the annual saving is in money | | |
| "cancel any time" is followed by the mechanism | | |
| no countdown, no fake "was" price, no resetting scarcity | | |
| comparison table has `scope` on every header | | |
| the FAQ answers the limit, the cancel and the downgrade | | |
| motion is limited to hover | | |

### Card C · app screen

| check | pass | fail |
|---|---|---|
| one h1, a greeting or a page name | | |
| the stat row has three numbers and units | | |
| the attention table is first and has a count | | |
| every row has one visible action | | |
| status words carry the meaning, not the dots | | |
| every empty state offers one action | | |
| the usage meter says what happens at the limit | | |
| the danger zone names the number of objects | | |

### Card D · form or onboarding

| check | pass | fail |
|---|---|---|
| every field has a visible label wired with `for`/`id` | | |
| hints explain decisions, under 60 characters | | |
| no error appears before the field is touched | | |
| a failed submit never clears a value | | |
| errors name the fix, not the rule | | |
| the submit names the verb and the object | | |
| a skip or back on every step but the last | | |
| the step is named in words | | |
| Back keeps the answers | | |
| the last screen is the product, pre-filled | | |

### Card E · article or docs

| check | pass | fail |
|---|---|---|
| body copy in `.measure` | | |
| one pull quote, not three | | |
| subheadings every three or four paragraphs | | |
| code blocks have a copy button | | |
| the facts strip has a method line | | |
| toc links work and the anchors exist | | |
| tables use `scope` and `.num` for numbers | | |
| dates have a machine-readable `datetime` | | |
| next and previous links use the destination title | | |

### Card F · community page

| check | pass | fail |
|---|---|---|
| author names are text, not only avatars | | |
| timestamps are words with a `datetime` | | |
| reaction counts are real or absent | | |
| threads stop at two levels | | |
| a held post is visible to its author with an eta | | |
| the composer is the one chunky card | | |
| no inflated member or online counts | | |
| the prompt band is dated | | |
| blocking hides immediately and says so | | |

---

## The five test scripts

Run these with the mouse in one hand and the keyboard in the other. Each takes about a minute.

### Script 1 · the delete

1. Find a row with a delete action.
2. Press it with the keyboard.
3. Does a dialog open? Does focus move into it?
4. Press Escape. Does focus return to the row's button?
5. Delete again. Is there an undo, and does it announce?

### Script 2 · the filter

1. Apply two filters.
2. Read the count aloud. Does it match what you see?
3. Clear one filter. Does the count change and get announced?
4. Apply a filter that matches nothing.
5. Is there a sentence telling you which filter to drop?

### Script 3 · the form

1. Submit the form empty.
2. Does focus go to a summary or the first field?
3. Is the message specific ("Add a name so the invoice says who it is for")?
4. Fill one field, submit again. Was the value kept?
5. Fix everything, submit. Where does the success message appear?

### Script 4 · the modal

1. Open a dialog by keyboard.
2. Tab eight times. Does focus stay inside?
3. Shift+Tab eight times. Same?
4. Escape. Focus back on the button?
5. Reopen, click the backdrop. Does it close and return focus?

### Script 5 · the page at 200%

1. Set zoom to 200% at 390px wide.
2. Scroll to the end. Any horizontal scroll?
3. Is the last button reachable with the keyboard?
4. Is any label clipped inside its box?
5. Turn on reduce motion and reload. Anything moving?

---

## The issue template

```
Title:  [page] one-line finding (max 72 characters)

Where    page name, width, control
Saw      what it looks like, in one sentence
Cost     who cannot do what
Fix      the smallest change, with the class or token
Check    how we will know it is fixed
Priority P0 / P1 / P2 / P3
```

A filled example:

```
Title:  invoices list scrolls sideways at 320 on phones
Where    invoices.html, 320px, the invoice table
Saw      five columns push the page 48px wider than the screen; amount column unreachable
Cost     a phone user cannot see how much any invoice is for
Fix      add .table--stack and data-label on each td, or drop the date column under 640px
Check    no horizontal scroll at 320, amount readable on every row
Priority P1
```

---

## The commissioning brief template

When handing a page to someone else, write this first. It is the same four lines the skill asks for, plus the parts that stop a designer inventing a job for themselves.

```
Page        what it is and its file name
Job         the one thing a person should do here: ______
Audience    who they are and what they know already
Content     the headings you already have (or where the real copy lives)
States      empty, loading, error, no results — all four or "not applicable"
Numbers     every figure on the page and its source
Constraints existing components only; tokens only; no new colour
Done when   the audit card for this page type passes
```

---

## The review log

Keep one line per review so the same finding does not get re-discovered.

| date | page | finding | priority | status | who |
|---|---|---|---|---|---|
| 2 Mar | pricing.html | "was $49" with no previous price | P1 | fixed 3 Mar | MK |
| 2 Mar | pricing.html | countdown resets per visitor | P1 | removed | MK |
| 3 Mar | invoices.html | table scrolls sideways at 320 | P1 | fixed 4 Mar | RT |
| 3 Mar | invoices.html | delete has no undo | P0 | undo added 4 Mar | RT |
| 4 Mar | signin.html | error shown in a toast only | P1 | moved in flow | MK |
| 4 Mar | landing.html | marquee carries the only mention of $12 | P1 | repeated in the facts strip | JS |
| 5 Mar | settings.html | danger zone button says "Delete" | P2 | now names 248 invoices | JS |
| 5 Mar | docs.html | code blocks have no copy button | P3 | added | PN |
| 6 Mar | community.html | member count inflated | P0 | replaced with "eight posted" | MK |
| 6 Mar | community.html | thread nested five deep | P2 | capped at two | MK |
| 7 Mar | signin.html | tab order skips the reset link | P1 | reordered | RT |
| 7 Mar | dashboard.html | nine equal cards, no order | P2 | attention table first | RT |

---

## The audit workbook checklist

- [ ] Stage 1 has been run: validator and contrast both clean.
- [ ] The main job sentence is written down.
- [ ] Primaries counted; only one.
- [ ] Dead ends listed and fixed.
- [ ] Every heading read alone, in order.
- [ ] Every number has a source and a period.
- [ ] Every empty state reads as a sentence with an action.
- [ ] 320, 390, 768 and 1280 screenshots have been looked at, in that order.
- [ ] Keyboard pass done; focus returns after every dialog.
- [ ] Reader pass done; the h1 is heard once.
- [ ] Reduce motion toggled; nothing loops and nothing is stuck invisible.
- [ ] Findings written in the four-part shape, with a priority.
- [ ] One sentence at the top: "if you fix only one thing, fix ___".
- [ ] The review log has a line per finding.
