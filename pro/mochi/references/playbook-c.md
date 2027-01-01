# Playbook C · accessibility, words, critique and breakpoints

Four guides that keep a mochi page usable once the fun is in place: how to make a bouncy interface genuinely accessible, how to write copy with warmth but no filler, a 60-entry critique library for reviewing pages, and how the style behaves at the five widths people will really use.

**Read it with:** `references/accessibility.md` for the contrast table, `references/voice.md` for the brand voice, `references/qa.md` for the pre-ship checklist, and `references/playbook-b.md` for motion timing.

| section | use it when | one thing to take away |
|---|---|---|
| C1 · accessibility for bouncy UIs | motion, colour or rotation is doing a job | motion can decorate, never inform |
| C2 · copywriting with warmth | a page reads like a brochure | warmth is specificity, not exclamation marks |
| C3 · the critique library | reviewing a page and unsure what is wrong | name the look, then the failure, then the fix |
| C4 · responsive behaviour | checking 320, 390, 768 and 1280 | design the 320 layout first; it fixes the rest |
| C5 · theme variations within the style | a brand needs a second colourway | change the ground and the accent, never the geometry |

## Contents

| # | guide | snippets | checklists |
|---|---|---|---|
| C1 | Accessibility for bouncy UIs | 7 | 1 |
| C2 | Copywriting with warmth | 6 | 1 |
| C3 | Critique library | 8 teardowns | 1 |
| C4 | Responsive behaviour | 9 | 1 |
| C5 | Theme variations | 8 | 1 |

---

## C1 · Accessibility for bouncy UIs

### C1.1 What "bouncy" breaks, and what it does not

Mochi's risk is not contrast — the berry on cream is 5.53:1 and ink on every pastel is over 10:1 by design. The risk is that movement and rotation carry meaning by accident.

| pattern | innocent version | when it becomes an accessibility bug |
|---|---|---|
| hover lift | a card rises 4px on hover | the lift is the only sign a card is clickable |
| wiggle | a sticker wiggles on hover | the wiggle is the only sign a control is active |
| sticker rotation | a 2° rest tilt | a tilted paragraph or a tilted form label |
| blob drift | three blobs move slowly | the only element with colour in an otherwise plain section |
| marquee | a band of words scrolling | the only place a promise or a price appears |
| confetti | a burst on a win | the only confirmation a payment worked |
| pop-in | the hero enters | content stays hidden until an intersection observer fires |

Each innocent version has one fix: **add the static signal**. A border, a label, a status word, an aria-live announcement. Then the motion is decoration again.

### C1.2 Reduced motion, done properly

There are two ways to write this and both work. Wrapping the animation in a `no-preference` query means browsers that do not support the query see nothing moving; the reduce block in `tokens.css` sets everything to 0.01ms.

```css
/* approach 1 · opt out (already in tokens.css) */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important;
    animation-iteration-count:1!important;
    transition-duration:.01ms!important;
    scroll-behavior:auto!important;
  }
}

/* approach 2 · opt in, per component */
@media (prefers-reduced-motion:no-preference){
  .pop-in{animation:mc-pop 480ms var(--mc-spring) both}
  .blob{animation:mc-float 9s var(--mc-spring-soft) infinite alternate}
}
```

Pick one per project and be consistent. What matters is that after the query is on, there is no spinning loader, no shaking error, no drifting blob, and no auto-scrolling region.

### C1.3 The marquee is a trap

A CSS marquee is moving text, and moving text cannot be read reliably — it fails WCAG 2.2.2 (Pause, Stop, Hide). Mochi's `.marquee` ships for decorative bands, so use it only when everything in it is already said elsewhere on the page, and mark it `aria-hidden` so screen readers do not read the loop four times.

```html
<div class="marquee" aria-hidden="true">
  <div class="marquee__track">
    <span>paid on time ✿ polite nudges ✿ no card needed ✿ paid on time ✿ polite nudges ✿ no card needed ✿</span>
    <span>paid on time ✿ polite nudges ✿ no card needed ✿ paid on time ✿ polite nudges ✿ no card needed ✿</span>
  </div>
</div>
```

If the band contains something a person must know — a launch date, a price — put it in a real `p` or `sticker` in normal flow and keep the marquee for the echo.

### C1.4 Focus: the ring that survives every pastel

The focus ring is 3px berry at a 3px offset, taken from `--focus-w` and `--focus-offset`. It needs adjusting in exactly two places and the shipped CSS already handles both:

- **On a berry button**, a berry ring is invisible. Put the ring in ink: `.on-accent:focus-visible{outline-color:var(--fg)}` or override `outline` on the primary button's focus-visible state.
- **On a yellow or mint card**, ink-on-pastel is fine, so the default ring works; but a *link* inside a mint card still gets a berry ring, which is 5.29:1 on the paper tone and survives the mint edge.

```css
.btn--primary:focus-visible{outline:var(--focus-w) solid var(--fg);outline-offset:var(--focus-offset)}
.mc-pill-tab[aria-selected="true"]:focus-visible{outline-color:var(--fg)}
.mc-pill-tab input:focus-visible + span,
.size-chip input:focus-visible + span{outline:var(--focus-w) solid var(--accent);outline-offset:var(--focus-offset)}
```

Never write `outline:none` without a replacement, and never hide the ring on a `<summary>` — details elements are focusable and people tab to them.

### C1.5 Motion can never be the only confirmation

Three places where a bouncy page quietly relies on animation, and the static word to add beside it:

| moment | animation | the word you must also show |
|---|---|---|
| add to bag | button squishes, toast slides in | "Added · bag (2)" |
| reminder sent | a dot bounces | "Reminder sent just now" in the status cell |
| card reordered | the card flies up 40px | "Moved to position 2 of 6", announced in a live region |
| form saved | a spinner stops | "Saved 14:02" with a time |
| payment done | confetti | "Payment received · $1,250" in a heading |

The announcement pattern is one element outside the visual list:

```html
<div class="sr-only" role="status" aria-live="polite" id="announcer"></div>
<script>
  function announce(message) {
    var node = document.getElementById('announcer');
    node.textContent = '';
    setTimeout(function () { node.textContent = message; }, 60);
  }
</script>
```

Clearing and then setting on a short delay makes the reader re-announce the same string twice, which matters for repeated actions like "Moved up".

### C1.6 Targets, tilt and touch

Chunky geometry helps here: a 48px control is already above the 44px minimum, and `--touch-min` is 44px. Three things still break touch:

- **Rotated stickers used as buttons.** A rotated tap target has a smaller axis-aligned box than it looks. Keep decorative stickers out of the tab order; if one must be a button, leave it unrotated.
- **Icon-only buttons with a 20px icon.** The `.icon-btn` is 44px square; do not shrink it below that.
- **Overlapping elements from hover offsets.** A card that lifts 4px on hover can overlap the row below on a touch screen, where hover sticks. Use `@media (hover:hover)` for hover-only offsets.

```css
@media (hover:hover){
  .chunky-hover:hover{transform:translate(-2px,-4px) rotate(-.6deg);box-shadow:0 10px 0 var(--mc-ink)}
}
```

### C1.7 Colour that carries meaning, and how to back it up

Mochi uses colour as categorisation: yellow for one kind of card, mint for another, blush for a third. Colour is never allowed to be the only label.

| colour-coded thing | the static backup |
|---|---|
| `.chunky-card--yellow/mint/blush/sky/pink` | the card's own heading and a `t-label` category |
| status dots | the status word beside the dot |
| progress bar colour (`--ok`, `--warn`, `--danger`) | a percentage and a word |
| the featured plan | "Most chosen" badge and a thicker border |
| a red error border | an error message wired with `aria-describedby` |

The dot rule is worth repeating: `.status` always contains the word. A row of green and red dots alone is unreadable for roughly one in twelve men and useless in a screenshot.

### C1.8 Accessibility checklist for mochi pages

- [ ] After `prefers-reduced-motion:reduce`, nothing moves, loops or auto-scrolls.
- [ ] Hover effects are wrapped in `@media (hover:hover)` where they move layout.
- [ ] Every animated confirmation has a static word beside it.
- [ ] Focus rings are visible on pastel cards and berry buttons.
- [ ] The marquee is `aria-hidden` and contains nothing unique.
- [ ] Icon-only buttons have an `aria-label` and a 44px box.
- [ ] Colour categories always carry a label or a heading.
- [ ] `role="status"` announcements exist for reorder, send and add actions.
- [ ] Pastel cards use ink text; white text appears only on berry or ink.
- [ ] A screen reader pass at 200% zoom keeps every control reachable.

---

## C2 · Copywriting with warmth

### C2.1 Warmth is specificity

The mochi voice is warm because it says the actual thing, not because it adds exclamation marks. "We'll nudge them politely, three times" is warm. "We'll revolutionise your workflow!" is loud and cold at the same time, because it could have been written by anyone.

| move | example | what it does |
|---|---|---|
| name the reader's situation | "chasing late invoices, without the awkward bit" | shows you know the Tuesday afternoon |
| use a real verb | "send", "pause", "split" | avoids "leverage", "optimise", "streamline" |
| give the number | "three reminders, then silence" | earns trust |
| admit a limit | "it does not integrate with Sage yet" | makes the rest believable |
| keep a short sentence short | "No card." | gives the eye somewhere to land |
| end on a door | "change it any time" | removes the fear |

### C2.2 The three lengths of any section

Every section heading in mochi has three pieces of copy: a label (what kind of section), a heading (the claim), and a lede (the reason or the proof). Get the ratio right: label three words, heading six to nine, lede fifteen to twenty-five.

| piece | wrong | right |
|---|---|---|
| label | FEATURES | how reminders work |
| heading | Innovative Automated Reminder Technology | a nudge that knows when to stop |
| lede | Our platform leverages advanced algorithms to streamline your receivables management. | Three reminders, then silence. Payment lands and the next one is cancelled. |

### C2.3 Buttons: a verb and the object

A button label is the promise of the next screen. Use the verb the next screen will use, and the object the person will create.

| muddy | clear | clearer |
|---|---|---|
| Continue | Add a client | Add Mara as a client |
| Submit | Send | Send the invoice |
| Get Started | Start free | Start the 14-day trial |
| Learn More | See a reminder | See what a reminder looks like |
| Save | Save changes | Save the new reminder time |

For a destructive action, name the thing: "Delete invoice #0412", not "Delete". For a cancel step, say what survives: "Cancel, keep the draft".

### C2.4 Empty, error and success sentences

The same warm voice in all three; only the news changes. Every sentence answers: what happened, what it means, what to do.

```html
<!-- empty -->
<p class="t-sm">No reminders queued yet. Add an invoice and its schedule appears here.</p>

<!-- error -->
<p class="t-sm"><strong>The reminder didn't send.</strong> Northline Coffee's address has a typo in the domain.
  Fix it in <a class="t-link" href="clients.html">Clients</a> and send again.</p>

<!-- success -->
<p class="t-sm"><strong>Reminder sent at 09:40.</strong> The next one is on the 14th unless they pay first.</p>
```

Compare "Something went wrong. Please try again." — it contains no information and asks the person to do the same thing twice.

### C2.5 Words to keep out of mochi copy

| banned | why | use instead |
|---|---|---|
| supercharge, revolutionise, unleash, empower | says nothing | the outcome in plain words |
| seamlessly, effortlessly, hassle-free | claims without proof | what happens, step by step |
| Oops, Whoops | cute in a toast, wrong for money | the fact: "That date is in the past." |
| only X left | pressure | the count of the specific variant |
| fast. secure. simple. | three claims, none checked | one claim with a number |
| Get Started | says nothing | the first real action |
| Click here | invisible out of context | the destination: "See a reminder email" |
| our solution, our platform | third person distance | "raseed", "the app", "it" |
| popular choice | vague | "chosen by 61% of people this month" |

### C2.6 A voice that survives a crisis

The voice does not change when something breaks; it gets shorter. Three lines to have ready:

| situation | line |
|---|---|
| partial outage | "Reminders are stuck in the queue. Nothing is lost, and they will send once we're back. We'll post here every 20 minutes." |
| data problem found | "We found a bug that showed one client's amounts to the wrong account for 40 minutes. Here is what happened and what we did. If your account was affected, we've emailed you." |
| price change | "Pro goes from $12 to $15 on 1 March. Anyone on $12 stays on $12 until they cancel." |

No playful stickers on any of these three. The brand is still there in the directness.

### C2.7 Copy checklist

- [ ] Every heading makes a claim that can be checked, not an adjective.
- [ ] Every button names the verb and the object.
- [ ] Every error says what happened and what to do next.
- [ ] No banned word appears in a heading or a button.
- [ ] Numbers in copy match numbers in the product.
- [ ] Limits are admitted in at least one place on the page.
- [ ] The three lengths (label, heading, lede) are respected in each section.
- [ ] Nothing capitalises the whole line to signal importance.
- [ ] No emoji in headings, buttons or bullets.
- [ ] A stranger reading only the headings can retell the page in one sentence.

---

## C3 · The critique library

Sixty failures that show up again and again on mochi pages, written as **what it looks like / why it fails / the fix**. Use it in review: find the look on the left, read the fix, and stop there. The teardowns that follow show how to write a whole critique in five sentences.

### C3.1 Sixty-entry reference table

| # | what it looks like | why it fails | the fix |
|---|---|---|---|
| 1 | two primary berry buttons in one view | nothing is the action any more | keep one `.btn--primary`, demote the other to `--secondary` |
| 2 | white page ground behind cream sections | the page looks like a pasted-in block | set `body` to `--bg` and use `--surface` only for cards |
| 3 | six accent colours on one screen | the eye cannot tell what is decoration | one fruit colour per section, ink for type |
| 4 | every card rotated 3° | the grid becomes noise | only stickers rotate; cards stay at 0° |
| 5 | hover lift as the only click sign | keyboard and touch miss it | add a real link, a visible border, and `:focus-visible` |
| 6 | an emoji in every heading | reads as a newsletter | replace with one sticker per screen, no emoji |
| 7 | emoji used as bullet markers | unreadable in a screen reader, uneven baseline | use `ul[role="list"]` with CSS markers |
| 8 | body text in Bricolage Grotesque | the display face is tiring below 20px | body in DM Sans at `--fs-body` |
| 9 | a 12px label in the display face | looks broken, not small | `t-label` uses the label face, uppercase, tracked |
| 10 | three stacked call-to-action bands | the page is shouting | keep the closing band, delete the rest |
| 11 | a spinner for a 6-second query | no idea what is happening | `.mochi-dots` plus a sentence "checking 42 rows" |
| 12 | a spinner that never stops | looks broken after 8 seconds | switch to an error state with a retry at 10s |
| 13 | a "0" badge on an icon | counts as a notification that does not exist | hide the badge when the count is zero |
| 14 | a countdown timer on a pricing page | pressure with no fact behind it | a dated deadline, or nothing |
| 15 | "was $49" that was never charged | a false anchor | delete it or show the real previous price and dates |
| 16 | a testimonial with no name or role | written by the marketing team, obviously | one line from a named person with a city and a month |
| 17 | five-star reviews only | reads as manufactured | include a three-star and what it complained about |
| 18 | a hero headline in CAPS | shouting at the reader | sentence case, one emphasised phrase |
| 19 | five sentences in the hero lede | nobody reads past two | one sentence, under 25 words, in `t-lede` |
| 20 | "Get Started" on every button | three buttons, one meaning | verb + object: "Make my first week" |
| 21 | a form asking for a company size before anything | looks like a sales call | ask after value has been shown, or never |
| 22 | placeholder text used as a label | vanished the moment someone types | `.field__label` above, wired with `for`/`id` |
| 23 | an error under a field but no `aria-describedby` | screen reader misses it | wire the id, `aria-invalid="true"` on the input |
| 24 | a required field marked only with a red star | no explanation for a reader | add "required" in the label, `required` attribute |
| 25 | a checkbox for a required consent with no label text | illegal under most privacy rules | full sentence label, linked policy |
| 26 | a custom switch with no visible focus | keyboard users lose their place | `.switch input:focus-visible + .switch__track` ring |
| 27 | a dropdown build from divs | no keyboard, no screen reader | native `<select>` or a real listbox |
| 28 | a table without `scope` on headers | screen readers read cells without context | `scope="col"` and `scope="row"` everywhere |
| 29 | right-aligned text with no tabular numbers | columns of money do not line up | `.num` with `font-variant-numeric: tabular-nums` |
| 30 | a table at 320px that scrolls sideways | the page breaks the layout | `.table--stack` with `data-label` on cells |
| 31 | money written "£3" in one place and "£3.00" in another | looks careless | one format per page, two decimals, mono |
| 32 | dates as 03/04/27 | ambiguous between countries | "4 March 2027" |
| 33 | "2 days ago" with no absolute date anywhere | cannot be checked | `<time datetime="...">2 days ago</time>` plus a title with the date |
| 34 | an empty state with no action | dead end | one sentence, one button |
| 35 | an empty state that says "No data" | tells the person nothing | name what will appear and how to add it |
| 36 | a list with no count | cannot tell if it is truncated | "6 invoices · 3 clients" in the card meta |
| 37 | a "Load more" that changes the scroll position | the person loses their place | append below and keep the anchor row |
| 38 | a dialog that traps focus but never returns it | the person ends up at the top of the page | remember `document.activeElement` and restore on close |
| 39 | a dialog with no escape key handler | native `<dialog>` gives it; a div does not | use `<dialog>` with `showModal()` |
| 40 | a toast with no `role="status"` | silent for assistive tech | `role="status"` on the container, one per message |
| 41 | a toast that covers the primary action | blocks the thing it is about | bottom-right, dismissible, and never over a footer bar |
| 42 | an alert that floats over content | interrupts reading | in-flow `.alert` above the relevant section |
| 43 | a banner that sells a different product on every page | banner blindness by page three | one persistent message with a dismiss |
| 44 | a sticky nav that takes 20% of the phone screen | eats the content | `--nav-h` 72px, no extra promo strip on mobile |
| 45 | a footer with twelve links in three columns on mobile | a wall of anchors | four groups, stacked, with headings |
| 46 | links that open in a new tab without saying so | unexpected back button behaviour | add "(opens in a new tab)" in the text |
| 47 | navigation labels that do not match page titles | backtracking | the link text is the page's `h1` |
| 48 | breadcrumbs that repeat the site name | noise | start at the section level |
| 49 | a progress bar with no numbers | ambiguous at a glance | "step 2 of 3" plus the bar |
| 50 | a multi-step form where back loses the answers | people abandon | keep values in a hidden field or state |
| 51 | a delete with no undo | one misclick, lost data | undo toast for 8 seconds or a confirm dialog |
| 52 | a confirm dialog whose buttons are the same weight | "Cancel" and "Delete" look alike | `--danger` on the destructive one, quiet cancel |
| 53 | a success page with no summary | the person cannot tell what they bought | repeat the item, amount and next step |
| 54 | a 404 with only an illustration | nowhere to go | two actions and four useful links |
| 55 | a 404 that says "file not found" | jargon | "This page moved or never existed" |
| 56 | a blob field behind body text | blur makes small type muddy | move the blobs behind the headline, or use a card |
| 57 | a marquee containing the only mention of a price | unreadable and inaccessible | repeat the price in normal flow |
| 58 | a hover-only tooltip holding key info | unreachable on touch | put it in visible text or a `<details>` |
| 59 | an image of a dashboard with tiny unreadable numbers | looks fake | crop to a real screen area and describe numbers |
| 60 | alt text "product image" | useless | one sentence describing what is shown |

### C3.2 Teardown 1 · the shouty landing page

**Look:** three berry buttons, a marquee band, and a hero with a 60-word lede. **Why it fails:** the page has five things asking for the same attention, so nothing stands out and the price is below two full screens. **Fix:** one primary button ("Send your first invoice"), the marquee deleted, the lede cut to one sentence, and a facts panel with three numbers moved directly under the hero. **Token decision:** keep `--mc-berry` for the one action only; use `--mc-yuzu` only for the highlight in the headline.

### C3.3 Teardown 2 · the pricing page nobody reads

**Look:** four plan cards, three of them the same white, one with a "Popular!" sticker at 8°, plus a countdown timer reading 00:47:23. **Why it fails:** the sticker is doing the job a badge should, the countdown has no relationship to anything real, and the cards are equal weight so the eye starts at the cheapest. **Fix:** three plans, `plan--featured` on the middle one, an honest "Most chosen" badge with the percentage behind it, the timer deleted. **Token decision:** featured plan gets the 2px `--line-2` border and the primary button; the other two keep `--secondary`. **Measured:** check the click share on the featured plan before and after; it usually moves from roughly even to about 60% without any pressure device.

### C3.4 Teardown 3 · the onboarding that asks eight questions

**Look:** a wizard with eight steps, no skip on steps two to seven, and a final "Tell us about your team". **Why it fails:** the person has used nothing yet and is being interviewed; step three is where they leave. **Fix:** three questions, the team size moved into settings, a skip on every step, and the last screen becoming the real product with one item pre-filled. **Token decision:** each question uses one `chunky-card` per option, so the whole card is the target. **Measured:** start-to-finish rate is the metric; watch it, and also watch first-week return so the shortcut does not cost you usage.

### C3.5 Teardown 4 · the community with no people in it

**Look:** a feed with three posts, all from "Admin", and a sidebar saying "1,204 members online". **Why it fails:** the count contradicts the feed, so everything else on the page loses credibility. **Fix:** show the members who actually posted this week as avatars, replace the count with "eight people posted since Wednesday", and seed four real posts before launch. **Token decision:** the composer becomes the one `chunky-card--yellow` on the page so posting is the loudest thing.

### C3.6 Teardown 5 · the form that loses everything

**Look:** a three-step checkout; pressing Back on step two clears the address and the name. **Why it fails:** the browser keeps the value, the app throws it away, and the person now distrusts every field. **Fix:** hold the draft in session storage keyed by order id, restore values on step change, and show "Saved as a draft · your address is kept" on the step heading. **Token decision:** the saved note uses `t-xs t-muted`, not an alert, because it is not an event, it is a fact.

### C3.7 Teardown 6 · the dashboard that is all cards

**Look:** nine `.card` panels of equal size, each with a title and a number, no ordering. **Why it fails:** equality means the eye does not know where to start; the person reads all nine to find the one that needs them. **Fix:** one "needs attention" table with three rows at the top, three facts in a `.facts` strip, and the remaining panels behind a "More" disclosure. **Token decision:** only the attention table gets a `chunky-card`, which is the page's one hard shadow.

### C3.8 Teardown 7 · the empty page that blames the user

**Look:** a blank screen with "You haven't created any projects yet!" and a large grey illustration. **Why it fails:** the sentence blames the new user, the illustration has no relationship to the product, and there is no button. **Fix:** "No projects yet. A project holds one client's work; start with the project you will finish this week." Plus a primary button naming the action. **Token decision:** the `.empty` block stays dashed `--line-2`, no colour, because the colour on that screen belongs to the button.

### C3.9 Teardown 8 · the delete that cannot be undone

**Look:** a trash icon at the end of each table row; clicking it removes the row instantly with no message. **Why it fails:** the target is 20px, adjacent to an edit icon, and one slip loses a client's invoice history. **Fix:** move destructive actions into a row menu, ask for confirmation in a `<dialog>` that names the invoice, and add an undo toast for eight seconds. **Token decision:** the confirm button is `.btn--danger`, the cancel is `.btn--quiet`, and the dialog title repeats the invoice number so the person can verify before pressing.

### C3.10 Teardown 9 · the article that reads as a wall

**Look:** a 2,000-word post, no subheadings, 18px letter-spacing loose, no facts strip. **Why it fails:** nothing gives the eye a restart point, and the address is too wide for comfortable reading. **Fix:** subheadings every three or four paragraphs, `.measure` at 65ch on the body copy, one pull quote, a facts strip at the end, a table of contents section. **Token decision:** body in DM Sans at `--fs-body`, `--lh-body` 1.6, headings in Bricolage at `--fs-h3`; the pull quote is the only place the display face goes above 20px.

### C3.11 Writing a critique in five sentences

Use this shape so that a critique lands as advice rather than taste.

1. **What I see.** "The pricing page has four plans and a countdown."
2. **What it costs the reader.** "I cannot tell which plan is mine, and the countdown tells me to hurry without saying what I would miss."
3. **The smallest fix.** "Three plans, one featured, delete the timer, add a line under each name saying who it is for."
4. **The token decision.** "Featured gets the 2px border and the primary button; everything else stays secondary."
5. **How we would know it worked.** "Check the click share per plan and the share of visitors who reach the FAQ."

### C3.12 Critique checklist

- [ ] Every finding names a look, a cost, and a fix — never "I don't like it".
- [ ] Findings are ordered by how much they cost the reader, not by width of the page.
- [ ] Each fix names either an existing class or a token.
- [ ] Suspected bugs in existing files are noted, not silently edited.
- [ ] At least one finding is positive: name the thing that is working.
- [ ] Anything depending on a number has that number written down.
- [ ] No fix asks for a new component when `components.css` already has one.
- [ ] The page is re-checked at 320px before the critique is finished.

---

## C4 · Responsive behaviour at 320, 390, 768 and 1280

### C4.1 The four widths that matter

The breakpoints in `tokens.css` are literal — 640px, 900px, 1200px — because custom properties do not work in a media query. Those are component breakpoints. For testing, hand-workspaces are at four fixed widths.

| width | device class | what actually breaks first |
|---|---|---|
| 320 | small Android, split screen | buttons with long labels, three-column grids, tables, the nav |
| 390 | modern iPhone | the sticky buy bar overlapping the footer, wide select values |
| 768 | small tablet, landscape phone | two-column cards that were built for three, the hero blob crossing the text |
| 1280 | laptop | a line that is too long, a hero that floats in a sea of empty space |

Design the 320 layout first. Almost every decision you make there (stack order, button labels, where the count goes) turns out to be the right answer at every other width.

### C4.2 The grid, and what to do about span classes

`.grid` is 12 columns above 900px. Between 640 and 900, `.grid--3` and `.grid--4` fall to two columns and `.span-3` through `.span-8` span everything. Under 640 the two, three and four column grids go single column.

That means a layout with `.grid` and a `.span-7` gets one full-width column under 900px. It is a fine default, and it is also the reason a page that looked balanced on a laptop looks like a long scroll on a phone. Three ways to handle it:

1. **Accept the stack** for content sections; the reading order is usually the priority order.
2. **Use `.grid--auto`** where cards are self-contained: `repeat(auto-fit, minmax(min(100%,240px),1fr))` gives anything from one to four columns without a media query.
3. **Write one explicit media query** for the single section that truly needs a two-up on a phone (a price + a button, or a small gallery).

### C4.3 At 320: the button problem

`components.css` already allows button labels to wrap under 420px and makes `.btn-group .btn` flex to fill. Two more habits keep 320 clean:

- **Keep labels under three words.** "Add to bag" fits; "Continue to secure checkout" does not.
- **One button per row** at the bottom of a form: primary full width with `btn--block`, secondary beside it as `.btn--quiet` below.

```html
<div class="btn-row" style="gap:10px">
  <button class="btn btn--primary squish" type="submit" style="flex:1 1 100%">Send invoice</button>
  <a class="btn btn--quiet" href="invoice.html" style="flex:1 1 100%">Save as draft</a>
</div>
```

Stacking with `flex:1 1 100%` keeps both targets at least 48px tall and gives the primary the full width without inventing a new class.

### C4.4 At 390: the sticky bar and the safe area

On a modern phone the bottom 34px belongs to the home indicator. A sticky bar flush to the bottom with a button inside it gets brushed by the swipe gesture. Pad it.

```css
.buy-bar{padding-bottom:calc(10px + env(safe-area-inset-bottom, 0px))}
body:has(.buy-bar) main{padding-bottom:96px}
```

The `body:has()` padding is a progressive enhancement: browsers without `:has` get the bar over the last content, which is a small price. The alternative, always reserving 96px of bottom padding, costs every other page.

### C4.5 At 768: the hero that floats

Between 641 and 900px a split hero with text on the left and a screen on the right is too tight and a stacked hero is too wide. The trick is to narrow the text measure and keep the split, letting the image hang off the right edge.

```css
@media (min-width:641px) and (max-width:900px){
  .hero-split{grid-template-columns:1.15fr .85fr;gap:28px}
  .hero-split h1{max-width:12ch;font-size:clamp(2.2rem,5vw,3rem)}
  .hero-split .blob--1{width:150px;height:150px;right:-20px}
}
```

At that width also re-check the nav. `.nav__links` hides under 720px with `.nav-mobile` taking over, so between 721 and 900 the full link list is visible above a two-column hero with almost no room. Six links at 24px gap plus a brand plus a CTA is about 760px — it fits barely, but if you add a seventh link it will not. Cap the visible links at five and send the rest to the mobile menu at 900px:

```css
@media (max-width:900px){
  .nav__links{display:flex}
  .nav__links a:nth-child(n+6){display:none}
  .nav-mobile{display:block}
}
```

### C4.6 At 1280: measure and whitespace

The container stops at 70rem (1120px), which is about 95 characters at `--fs-body`. That is close to the comfortable limit but beyond the ideal. Two adjustments make a wide page read properly:

- **Body copy lives inside `.measure`** (65ch) or a column of the grid, never full container width.
- **A section can break out** with a full-bleed band while its text stays at the container. That contrast is what makes a wide page feel designed rather than stretched.

```html
<section class="section" style="background:var(--bg-2)">
  <div class="container">
    <div class="grid grid-2" style="align-items:center;gap:48px">
      <div class="measure">
        <p class="t-label">why people stay</p>
        <h2 class="t-h2">one invoice in, one reminder out</h2>
        <p class="t-sm t-muted" style="margin-top:10px">Every reminder carries the invoice, the amount and a
          single link to pay. No login for your client, no portal to explain over the phone.</p>
      </div>
      <div class="chunky-card chunky-card--sky chunky-hover">
        <p class="t-sm" style="font-weight:600">A reminder, as your client sees it</p>
        <p class="t-sm t-muted" style="margin-top:8px">"Hi Dana, invoice #0412 for $1,250 is due on Friday.
          One reminder after that, then I'll leave you be. — Mara"</p>
        <p class="t-xs muted" style="margin-top:10px">Sent from mara@studio.test · 2 reminders left</p>
      </div>
    </div>
  </div>
</section>
```

### C4.7 The tables that always break

A five-column table cannot work at 320px. `components.css` ships `.table--stack`, which hides the header and shows each cell as a label/value pair on small screens. Each cell needs its `data-label`.

```html
<div class="table-wrap card">
  <table class="table table--stack">
    <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="Client"><strong>Studio Oak</strong></td>
        <td data-label="Status"><span class="status status--ok"><i class="dot dot--ok"></i>Paid</span></td>
        <td data-label="Amount" class="num">$4,800.00</td>
      </tr>
      <tr>
        <td data-label="Client"><strong>Northline Coffee</strong></td>
        <td data-label="Status"><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
        <td data-label="Amount" class="num">$1,250.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

If a table has more than four columns and cannot be stacked, keep `.table-wrap` scrolling and add a visible hint above it: "scroll the table sideways for amounts". Never leave a person guessing whether the missing columns exist.

### C4.8 The five checks at every width

| check | how it fails | how to see it |
|---|---|---|
| no horizontal scroll | a wide image, a long `nowrap`, a dropdown | scroll the page sideways at 320; nothing should move |
| tap targets | a 32px icon, a stacked link | measure the smallest thing on screen |
| text at 200% zoom | a fixed-height card overflowing | set browser zoom to 200% at 390 |
| reading order | CSS `order` disagreeing with the DOM | tab through and listen |
| pinned elements | nav, sticky bar, toast all covering content | check the last 100px of the page |

### C4.9 Responsive checklist

- [ ] The 320 layout is designed, not squeezed.
- [ ] Buttons wrap or stack; nothing is clipped.
- [ ] The sticky bar pads for the safe area and the page pads for the bar.
- [ ] Nav links are capped; the mobile menu takes over by 900px if there are more than five.
- [ ] Body text sits in `.measure` on wide screens.
- [ ] Every table either stacks with `data-label` or scrolls with a hint.
- [ ] Nothing scrolls horizontally at 320, 390, 768 or 1280.
- [ ] At 200% zoom all controls stay reachable.
- [ ] The blob field does not sit behind a paragraph at any width.
- [ ] Screenshots have been looked at for all four widths, in that order.

---

## C5 · Theme variations within the mochi style

### C5.1 What may change and what may not

A theme variation changes the palette and sometimes the type pairing. It never changes the geometry, the motion or the voice — those are the style.

| always fixed | may vary per theme |
|---|---|
| 14px controls, 24px cards, 2px ink border, hard offset shadow | ground and panel tints |
| display / body pairing in principle | the two actual faces |
| fruit palette roles (one action colour, ink for text) | which fruit is the action |
| motion durations and curves | — |
| voice and copy rules | — |

A page that changes the corner radius "for this brand" is no longer mochi, it is a mochi-inspired layout with another system's corners.

### C5.2 Four themes worth having

| theme | ground | surface | ink | action | reads as |
|---|---|---|---|---|---|
| cream (default) | cream | white | purple-brown | berry | the shipped style |
| paper | paper | white | purple-brown | matcha | a stationery brand |
| night | deep ink | slightly lighter ink | cream | yuzu, with ink text | an app that opens at 11pm |
| sky | light blue-cream | white | deep blue-ink | tangerine | a summer launch page |

### C5.3 Theme tokens, written as an override sheet

Keep the override in one block that redefines the semantic layer only, and never touch `components.css`.

```css
[data-theme="paper"]{
  --mc-cream:#fff6ea;
  --mc-paper:#fdeedc;
  --mc-ink:#2a2119;
  --mc-ink-2:#5d4c3c;
  --mc-mute:#7a6653;
  --mc-berry:#1f7a55;
  --mc-berry-fill:#1f7a55;
  --mc-on-berry:#ffffff;
  --accent:var(--mc-berry);
  --link:var(--mc-berry);
  --card-bg:var(--mc-white);
  --card-border:1px solid var(--line);
}
[data-theme="night"]{
  color-scheme:dark;
  --mc-cream:#1c1726;
  --mc-paper:#241d31;
  --mc-white:#2b2338;
  --mc-ink:#fbf3e9;
  --mc-ink-2:#d5c8dc;
  --mc-mute:#a999b6;
  --mc-line:#3a3049;
  --mc-line-strong:#4b3f5c;
  --mc-berry:#ffc93c;
  --mc-on-berry:#241b2f;
  --accent:var(--mc-berry);
  --accent-fg:var(--mc-on-berry);
  --link:#ffd766;
  --bg:var(--mc-cream);
  --bg-2:var(--mc-paper);
  --surface:var(--mc-white);
  --fg:var(--mc-ink);
  --fg-2:var(--mc-ink-2);
  --muted:var(--mc-mute);
}
```

The night theme swaps the action colour to yuzu with ink text on it, because berry on a near-black ground fails contrast at any reasonable weight. This is the single most common mistake in dark playful themes: keeping the berry fill and putting white text on it against a dark card.

### C5.4 Dark mode contrast, checked

| pair | ratio | verdict |
|---|---|---|
| cream `#fbf3e9` on ink `#1c1726` | 14.4:1 | body text, fine |
| ink `#241b2f` on yuzu `#ffc93c` | 10.1:1 | button text, fine |
| `#a999b6` muted on `#1c1726` | 5.6:1 | small text, fine |
| yuzu text on ink | 10.1:1 | links, fine |
| berry `#c41f45` on `#1c1726` | 1.9:1 | never use for text in night theme |
| white on berry-fill in night theme | 4.7:1 but the fill is no longer used | avoid the combination entirely |

The rule: in a dark theme, the action becomes a light fruit with ink on it, never a saturated mid-tone with white on it.

### C5.5 Theme switching without storage

A theme toggle does not need localStorage to feel instant. It needs three things: `data-theme` on `<html>`, a button that changes it, and a CSS transition on the background so the switch does not flash.

```html
<button class="btn btn--secondary btn--sm" type="button" id="theme-toggle" aria-pressed="false">
  Night colours
</button>
<script>
  (function () {
    var root = document.documentElement;
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var night = root.getAttribute('data-theme') === 'night';
      root.setAttribute('data-theme', night ? 'cream' : 'night');
      btn.setAttribute('aria-pressed', String(!night));
      btn.textContent = night ? 'Night colours' : 'Cream colours';
    });
  })();
</script>
```

Respect the system preference once, on first paint, without a flash: a tiny inline script in `<head>` that reads `matchMedia('(prefers-color-scheme: dark)')` and sets `data-theme` before the body renders. Do not persist it; a choice that silently outlives the session is a support ticket six months later.

### C5.6 Theme-specific traps

| trap | what happens | fix |
|---|---|---|
| a hard offset shadow in ink on a dark ground | the shadow disappears and cards look flat | switch the shadow colour to the line tone, or drop the offset shadow and use a 2px border only |
| pastel cards in a dark theme | yellow and mint glows at full saturation | reduce their lightness, or replace with a tinted ink card |
| the blob field in night | light blobs on near-black become headlights | drop blob opacity to about half and lower the blur |
| a white logo mark | invisible | use `currentColor` in the mark |
| the sticker's ink border | turns cream and looks printed | fine, keep it; the sticker keeps its fruit fill |
| shadows on inputs | nearly invisible | rely on the border colour for the field state instead |

```css
[data-theme="night"] .chunky-card{box-shadow:0 6px 0 var(--mc-line-strong)}
[data-theme="night"] .blob{opacity:.45}
[data-theme="night"] .marquee{background:var(--mc-yuzu);color:var(--mc-ink)}
```

### C5.7 A theme page, marked up once

If you ship more than one theme, build one "colours" page that shows each theme's four most important pairs, so the contrast is visible in the browser and not only in a table.

```html
<section class="section container" aria-labelledby="c5-h">
  <div class="section-head">
    <p class="t-label">themes</p>
    <h2 id="c5-h" class="t-h2">one style, four grounds</h2>
    <p class="t-lede" style="max-width:44ch">Every theme keeps the chunky cards and the bounce. Only the
      ground, the ink and the action move.</p>
  </div>
  <div class="grid grid-4">
    <article class="chunky-card chunky-hover chunky-card--yellow">
      <p class="t-label">cream</p>
      <p class="t-h3" style="margin-top:6px">berry action</p>
      <p class="t-sm" style="margin-top:6px">The default. Cream ground, white cards, berry for the one action.</p>
    </article>
    <article class="chunky-card chunky-hover chunky-card--mint">
      <p class="t-label">paper</p>
      <p class="t-h3" style="margin-top:6px">matcha action</p>
      <p class="t-sm" style="margin-top:6px">Warmer ground for a stationery brand. Matcha carries the buttons.</p>
    </article>
    <article class="chunky-card chunky-hover chunky-card--sky">
      <p class="t-label">sky</p>
      <p class="t-h3" style="margin-top:6px">tangerine action</p>
      <p class="t-sm" style="margin-top:6px">A cooler ground for a summer launch; tangerine on ink text.</p>
    </article>
    <article class="chunky-card chunky-hover chunky-card--blush">
      <p class="t-label">night</p>
      <p class="t-h3" style="margin-top:6px">yuzu action</p>
      <p class="t-sm" style="margin-top:6px">Dark ground. Action buttons are yuzu with ink text, never berry.</p>
    </article>
  </div>
</section>
```

### C5.8 Theme checklist

- [ ] Geometry, borders and radius never change between themes.
- [ ] The action colour has its own `--accent-fg` pair, checked at 4.5:1.
- [ ] Dark themes use a light action with ink text, not berry with white.
- [ ] Hard offset shadows are restated for dark grounds.
- [ ] Blob opacity is reduced in dark themes.
- [ ] The theme toggle announces its state with `aria-pressed`.
- [ ] No theme is stored beyond the session unless the person asks for it.
- [ ] One page shows all themes side by side for review.

---

## Playbook C recap · four rules for the finish

1. **Motion decorates; words and borders inform.** Strip the movement and the interface should still work.
2. **Warm is specific.** A number, a verb and a door beat three exclamation marks.
3. **Name the look before the fix.** The critique library works because the same sixty mistakes keep repeating.
4. **Build 320 first.** Then 390, 768, 1280 — and change the tokens, not the geometry, for a theme.

Next: `references/swipe-file.md` for ready-made sections, and `references/motion-atlas.md` for every keyframe in the style.
