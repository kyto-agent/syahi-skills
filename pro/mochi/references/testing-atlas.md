# Testing atlas · what to test, on what, and how to write it down

A finished mochi page has passed four things: the scripts, a browser matrix, a device matrix, and a set of written scenarios. This atlas is the test plan for all four — with the exact checks, the fixtures to use, and the sentences to write when one fails.

**Read it with:** `references/testing.md` for the short version, `references/audit-workbook.md` for the review shape, and `references/qa.md` for the pre-ship checklist.

| part | covers | output |
|---|---|---|
| 1 | the browser matrix | which three engines, which versions, why |
| 2 | the device matrix | four widths, one real phone |
| 3 | scenario bank | 40 named scenarios with steps and expected results |
| 4 | state coverage | the four states every component needs |
| 5 | data fixtures | the exact accounts, invoices and animals to test with |
| 6 | motion and zoom | reduce motion, 200%, 400% |
| 7 | forms and errors | the error paths, not the happy path |
| 8 | performance budget | what to measure and the numbers |
| 9 | the bug report | the five fields that make a bug reproducible |
| 10 | the release rehearsal | the hour before a deploy |

---

## 1 · The browser matrix

| engine | versions | why it is in the matrix |
|---|---|---|
| Chromium (Chrome, Edge, Arc) | latest stable, and one behind | the default; most of your traffic |
| WebKit (Safari, iOS Safari) | latest, and the oldest you support | `dialog`, `:has`, `color-mix` arrive later here |
| Gecko (Firefox) | latest and ESR | dates, scrollbars, font rendering |

Three engines, not six versions. Every extra version is a test someone will not run.

### 1.1 The four features that differ

| feature | where it breaks | the fallback |
|---|---|---|
| `<dialog>` with `showModal()` | very old Safari | a normal `<div>` hidden by `hidden` plus a focus trap, as a last resort |
| `color-mix()` | Firefox ESR before 113 | write the plain token first, the mix second |
| `:has()` | older Firefox | never make a layout depend on it; use it to add padding only |
| `scroll-behavior:smooth` | reduced-motion users | `tokens.css` already resets it |

### 1.2 The engine check

Open the page in each engine and do exactly four things:

1. Open the dialog, press Escape.
2. Sort a table.
3. Open the mobile menu under 700px.
4. Turn reduce motion on and reload.

If those four work, everything else in the style is box model, and the box model does not differ.

---

## 2 · The device matrix

| width | what it represents | what to look at |
|---|---|---|
| 320 | small Android, split screen, 400% zoom | no sideways scroll, wrapped buttons |
| 390 | modern phone | the sticky bar and the safe area |
| 768 | small tablet, landscape phone | the two-column hero, five nav links |
| 1280 | laptop | measure, section rhythm |
| one real phone | Safari on iOS | font metrics, `100vh`, the home indicator |

A real phone matters for one reason: `100vh` on iOS Safari is taller than the screen, so a full-height drawer scrolls behind the browser chrome. Use `100dvh` with a `100vh` fallback for any full-height panel.

### 2.1 The two device checks people skip

- **Tap, do not hover.** Every interactive element must be usable without hover. `details.menu` and `details.acc` pass by construction.
- **The keyboard test on a tablet.** An iPad with a keyboard has no Escape on some keyboards; a dialog can be closed by its visible button, not only by the key.

---

## 3 · Scenario bank

Forty scenarios, each written as **given / when / then**. Copy them into the test file and tick them off.

### 3.1 Landing and navigation

| # | scenario | expected |
|---|---|---|
| 1 | given the landing page, when it loads | the h1 is the only h1; the hero is the only animated entrance |
| 2 | when I tab from the top | the skip link appears first; one press reaches the main heading |
| 3 | when I click the brand | I land on the same page, not a 404 |
| 4 | when I resize to 700px | the nav links hide and the menu button appears |
| 5 | when I open the menu by keyboard and press Escape | the menu closes and focus returns to the button |
| 6 | when I reach the footer | every link points at a real page or an anchor that exists |
| 7 | when I look at the current page link | it has `aria-current="page"` and a berry underline |

### 3.2 Pricing

| # | scenario | expected |
|---|---|---|
| 8 | given the pricing page, when I scan the three plans | one is featured; it is first on a phone |
| 9 | when I switch billing to yearly | the price and saving change, and the change is in money |
| 10 | when I press "Choose Pro" | it goes to sign-up with the plan remembered |
| 11 | when I read the FAQ | it answers the limit, the cancel and the downgrade |
| 12 | when I open the comparison table | every header cell has a `scope` |

### 3.3 Forms

| # | scenario | expected |
|---|---|---|
| 13 | given an empty form, when I submit | focus goes to the summary; the first invalid field is named |
| 14 | when I type an invalid email | no error yet; the error appears on blur |
| 15 | when I leave a field and it is wrong | the message says what to do, visible and wired |
| 16 | when I submit a step and press Back | my answers are still there |
| 17 | when I reload mid-way through a flow | the furthest step is restored, with the draft values |
| 18 | when I press Enter in a text field | the form submits once, not twice |
| 19 | when I press the submit button twice quickly | it is disabled while busy and no second request is made |
| 20 | when the submit succeeds | an in-place confirmation appears and the form is gone |

### 3.4 Tables and lists

| # | scenario | expected |
|---|---|---|
| 21 | given a five-column table at 320px | the page does not scroll sideways; the table scrolls or stacks |
| 22 | when I click the Amount header | rows sort numerically, `aria-sort` moves, the change is announced |
| 23 | when I select two rows | the count says "2 of 6 selected" and is announced |
| 24 | when I delete a row | it leaves with a short animation, a toast offers undo for 8 seconds |
| 25 | when I undo | the row returns and focus is back on its button |
| 26 | when the list is empty | the header stays; one row explains and offers an action |
| 27 | when the request fails | the header stays; the error row has a retry |

### 3.5 Feedback and overlays

| # | scenario | expected |
|---|---|---|
| 28 | given a confirm dialog, when it opens | focus moves inside, the title names the object |
| 29 | when I press Escape | it closes, focus returns to the trigger |
| 30 | when I click the backdrop | it closes |
| 31 | when a toast appears | it is announced as a status, and it dismisses from a button |
| 32 | when a filtered result count changes | the new count is announced, not just drawn |
| 33 | when an error appears above a field | it is announced, and the field is `aria-invalid="true"` |

### 3.6 Motion, colour and zoom

| # | scenario | expected |
|---|---|---|
| 34 | given reduce motion on, when I reload | nothing loops, nothing is stuck invisible |
| 35 | when I hover a chunky card | it lifts 4px; with reduce motion it does not move |
| 36 | when I set zoom to 200% at 390 | no clipping and no horizontal page scroll |
| 37 | when I convert the page to greyscale | every state is still distinguishable |
| 38 | when I look at the focus ring on a primary button | it is ink, not berry |
| 39 | when I look at a mint card | the text is ink, not white |

### 3.7 The one that catches regressions

| # | scenario | expected |
|---|---|---|
| 40 | given the page without JavaScript, when it loads | all content is visible; `<details>` menus and accordions still open; nothing essential is missing |

Scenario 40 is the one that catches a script that swallowed the page. If the page is a single-page app, the check becomes "with the script blocked, the noscript message appears and the header still navigates".

---

## 4 · State coverage

Every interactive component has four states. Write a fixture for each; a component tested only in its default state is untested.

| component | default | hover / focus | loading | error / empty |
|---|---|---|---|---|
| a card | the shipped look | `.chunky-hover`, focus ring | skeleton of the same shape | an empty state sentence |
| a table | rows | row hover, sorted header | skeleton rows | empty row with action |
| a form | fields with values | focus ring on the input | busy button | summary and inline errors |
| a list | full | hover on the row | skeleton | "no results" with filters |
| a button | primary | hover, press, focus | `aria-busy="true"` | disabled with a reason |
| a tab group | first tab | focus, arrow keys | panel skeleton | panel with an empty state |
| a dialog | closed | open, focus trapped | content skeleton | an error inside the dialog |

### 4.1 The state checklist per component

- [ ] Default renders in the style.
- [ ] Hover changes without moving layout.
- [ ] Focus ring visible on every background it can sit on.
- [ ] Loading state matches the final shape (no jump).
- [ ] Empty state names what will appear.
- [ ] Error state says what to do and offers a retry.
- [ ] Disabled state explains itself.
- [ ] Every state is reachable in the test page, not only through the app.

---

## 5 · Data fixtures

Tests fail on data, not on code. These are the fixtures that catch it.

| fixture | value | why it catches bugs |
|---|---|---|
| a very long client name | Wolfeschlegelsteinhausenbergerdorff & Partners | column widths, truncation, wrapping |
| a one-letter name | A | empty-looking cells, alignment |
| a large amount | $1,250,000.00 | column width, tabular figures |
| a zero amount | $0.00 | "cannot be zero" validation vs a real zero |
| a negative amount | -$42.50 | credit notes, sign placement |
| a very long note | 280 characters, no spaces | character count, wrapping |
| 100 rows | generated | pagination, virtual scroll, performance |
| 0 rows | empty | empty states |
| an unreachable address | bounce@example.invalid | held reminder state |
| a future date | 2099-12-31 | date formatting, sorting |
| a word with an accent | Café Crème | encoding, sorting, search |
| a right-to-left name | نور | bidi text in a table cell |
| a 20-character email | accounts-payable@very-long-domain-name.test | wrapping in tables |
| a four-digit id | #10042 | mono column alignment |

### 5.1 The 100-row performance case

The 100-row table is also the performance test: sorting it must be under 100ms, and filtering it must not move the scroll position. Sort the underlying array and re-append; do not rebuild the DOM node-by-node in a loop.

---

## 6 · Motion and zoom

### 6.1 The three motion states to test

| state | how to set it | what to verify |
|---|---|---|
| full motion | OS setting off | entrances play once; blobs drift; nothing loops loudly |
| reduced motion | OS setting on | nothing loops; nothing stuck at opacity 0; confetti not created |
| script-only motion | motion on, JS off | no element hidden waiting for an observer |

### 6.2 The two zoom levels

| zoom | viewport | what it proves |
|---|---|---|
| 200% | 390px | nothing clips, all controls reachable |
| 400% | 1280px (equals 320 CSS px) | the reflow layout is the phone layout and works |

At 400% the page must not scroll sideways **at all**. A two-dimensional scroll is a WCAG failure ("Reflow"). One dimension — vertical — is always fine.

### 6.3 Font-size overrides

Set the browser's minimum font size to 20px and reload. Every `t-label` and `t-xs` grows; the cards must grow with them. A card with a fixed `height` clips.

---

## 7 · Forms and errors

### 7.1 The error paths people forget

| path | expected | how to simulate |
|---|---|---|
| submit with every field empty | summary plus first field focus | click submit on a blank form |
| server rejects the address as a duplicate | an inline message on the email field | use an address that exists |
| the request times out | a message and a retry, value preserved | throttle to offline |
| the browser blocks the autofill | the fields still work, no error | disable autofill in the browser |
| the back button after submit | no double submit, a "you already sent this" note | press back and submit again |
| the field is filled with whitespace only | treated as empty | press space then submit |
| the file upload is a 8MB photo | a message naming the size limit | drag a big file |
| the invite link has expired | a plain sentence and a way to request a new one | use a stale link |

### 7.2 The form test fixture

Keep one test page per form with a debug row of buttons: "fill valid", "fill one invalid", "fill all valid, submit fails", "submit slowly". It saves ten minutes per run and it is the fastest way to test all eight error paths.

```html
<div class="cluster" role="group" aria-label="Test fixtures">
  <button class="btn btn--secondary btn--sm" type="button" data-fixture="valid">Fill valid</button>
  <button class="btn btn--secondary btn--sm" type="button" data-fixture="bad-email">Bad email</button>
  <button class="btn btn--secondary btn--sm" type="button" data-fixture="empty">Clear all</button>
  <button class="btn btn--secondary btn--sm" type="button" data-fixture="slow">Slow submit</button>
</div>
```

The fixture row lives in the test page only, never in the product.

---

## 8 · Performance budget

A mochi page is not heavy: one HTML file, two stylesheets, three faces, a handful of inline SVGs. The budget keeps it that way.

| measure | budget | how to check |
|---|---|---|
| HTML transfer | under 40 KB | network tab, document size |
| CSS total | under 30 KB | `tokens.css` + `components.css` |
| fonts | 3 families, 2 weights each | network tab, filter Font |
| largest contentful paint | under 2.0 s on a mid phone | Lighthouse or a throttled run |
| layout shift | under 0.05 | Lighthouse CLS — check the hero image has a size |
| total requests | under 20 | network tab |
| JS on a marketing page | under 6 KB, or zero | view source |
| images | width attribute present, modern format | check the hero |

### 8.1 The three things that blow the budget

1. **A font with five weights and italics.** Two weights and one italic is enough. Bricolage at 700 and DM Sans at 400 and 500 covers the whole style.
2. **A carousel library for one hero.** Three cards with `chunky-hover` do the job.
3. **An icon font.** Inline SVG with `currentColor` costs nothing and cannot 404.

---

## 9 · The bug report

Five fields, in this order. A report without all five is a conversation, not a bug.

```
1. Where    page, width, engine, account
2. Steps    1) … 2) … 3) …
3. Saw      what appeared, and the console line if there is one
4. Expect   the sentence from the scenario bank that should have passed
5. Evidence screenshot or a link, sized to the failing element
```

An example:

```
1. Where    invoices.html, 320px, Safari 18, account "Mara"
2. Steps    open the list, tap Overdue, tap Delete on the first row
3. Saw      the row stays on screen and the toast says "deleted"; a second tap deletes a different row
4. Expect   scenario 24: the row leaves, undo is offered for 8 seconds
5. Evidence screenshot at 320, console shows "Cannot read properties of null (reading 'hidden')"
```

The console line in field 3 is what turns a cosmetic report into something fixable in one pass.

---

## 10 · The release rehearsal

The hour before a deploy, in order. It takes twenty minutes and it has caught a release-worthy bug every time it was skipped.

| minute | step | done when |
|---|---|---|
| 0–3 | run `node scripts/validate.mjs` on changed pages | zero errors |
| 3–6 | run `node scripts/contrast.mjs` | exit 0 |
| 6–9 | run the four-engine check (§1.2) | four tasks pass |
| 9–12 | run scenarios 1, 13, 21, 28, 34 and 40 | six passes |
| 12–15 | look at four screenshots, 320/390/768/1280 | nothing broken by eye |
| 15–18 | check the 100-row fixture | sort under 100ms, no scroll jump |
| 18–20 | read the diff out loud: files, what changed, who reviewed | no surprise file |
| 20 | deploy, then load the page once on a phone | the thing you shipped is the thing that loaded |

### 10.1 The release note

Write it before deploying, not after:

```
What changed   the invoice table stacks under 640px; the delete now offers undo
Why            a phone user could not see the amount; a misclick lost data
Tested         scenarios 21, 24, 25, 40 on Chromium, WebKit, Gecko
Not tested     the 100-row fixture on a physical iPhone (next release)
Rollback       revert to the previous deploy; the migration is additive
```

### 10.2 What to do when a rehearsal fails

Fix it, re-run the failing step **and** the step before it. A layout fix at 320 that breaks the 768 hero is the most common self-inflicted bug in this style, because the 320 decisions are usually made in a single media query that also catches 768.

---

## The testing atlas checklist

- [ ] Three engines, latest plus the oldest supported version.
- [ ] Four widths plus one real phone.
- [ ] The 40 scenarios copied into the test file and ticked.
- [ ] All four states exist for every interactive component.
- [ ] The fixture set includes a long name, a zero, a negative, 100 rows and 0 rows.
- [ ] Reduce motion, 200% zoom and 400% zoom have each been looked at.
- [ ] Font-size override at 20px does not clip anything.
- [ ] The error paths in §7 have been walked, not just the happy one.
- [ ] The performance budget holds: HTML under 40 KB, JS under 6 KB or zero.
- [ ] Every bug has five fields and a console line.
- [ ] The release rehearsal ran, including reading the diff out loud.
- [ ] The release note is written before the deploy.
