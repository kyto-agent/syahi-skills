# Case studies · eight redesigns, start to finish

Eight fictional products, eight real redesigns written out in full: what was wrong, what changed, which tokens and classes carried the change, and what the numbers did. The products are invented; the failure modes are the ones this skill keeps fixing, and the numbers are the kind a team would record in a monthly review.

**How each entry is written:** the brief, the before (what it looked like and what it cost), the changes as a list of moves, the token decisions that made them consistent, the measured outcome with the period it was measured over, and what the team would do next.

| # | product | page | the one change |
|---|---|---|---|
| 1 | FoodLoop | onboarding | five screens down to three, last screen becomes the product |
| 2 | Crumb & Co | menu and ordering | one menu page, one order path, a real pickup day |
| 3 | Kite & Kin | product page | price and delivery inside the first screen |
| 4 | Ember Room | community feed | honest member counts and visible moderation |
| 5 | Sprout | kids' savings | a parent gate that changes and a streak that forgives |
| 6 | raseed | pricing | three plans, honest nudges, no countdown |
| 7 | Tallow | podcast app | one play control and a real queue |
| 8 | Pawline | pet adoption search | filters that can be removed, a list that reads on a phone |

---

## 1 · FoodLoop · from five onboarding screens to three

### The brief

FoodLoop plans a household's week of meals. Sign-ups were steady; the third month's retention was not. The team believed the problem was the sign-up form.

### The before

Five screens: account, household size, dietary preferences as a multi-select of thirty checkboxes, cooking-skills slider, and a final "tell us about your budget". Each had a Next button; none had Skip. The last screen ended with "Welcome to FoodLoop!" and an empty plan.

- Step 2's multi-select took a median 47 seconds and had a 41% drop-off.
- 63% of people who finished saw an empty week and left without adding a meal.
- The "budget" question was asked before a single plan had been shown.

### What changed

1. **Five screens became three.** Account, one question (household size), one question (nights to plan). Preferences and budget moved into the plan screen as suggestions you accept.
2. **Every screen but the last got a Skip for now link.**
3. **The options became three chunky cards** instead of a multi-select, each with a reason underneath ("one pan, two plates").
4. **The step label became words** — "step 1 of 3 · cooking for" — above the heading.
5. **The last screen became the product:** next Monday's dates set, three meals pre-chosen from the answers, one empty slot with a "pick one" button.
6. **The 30-checkbox preferences list** became a single "anything to leave out?" field in settings, reachable from the plan.

### Token decisions

| move | token or class | why |
|---|---|---|
| option cards | `.chunky-card .chunky-hover` | the card is the tap target; no small radios to hit |
| step label | `.t-label` | it is an eyebrow, not a heading |
| progress strip | three rules in `--accent` and `--line` | colour marks the current step, the words carry the meaning |
| final button | `.btn--primary.btn--lg.squish` | one bold thing on the last screen |
| the plan screen | `.card` with `.facts` | the product, not a celebration |

### Measured outcome

Over the eight weeks after launch, against the previous eight:

| metric | before | after |
|---|---|---|
| start-to-finish rate | 38% | 71% |
| median time to finish | 2 min 18 s | 54 s |
| first-week return | 29% | 44% |
| support tickets mentioning setup | 34 / month | 6 / month |

### What the team would do next

Measure whether the skipped preferences question actually matters: compare meal-acceptance rates for people who answered it in settings versus those who never did. If it does not move the number, delete it from settings too.

---

## 2 · Crumb & Co · the bakery menu that could not be ordered from

### The brief

A neighbourhood bakery on Mill Lane. The site introduced the shop and listed bread; people called the phone number to order, or turned up and found the shelf empty.

### The before

- A home page with one big photo, the opening hours in an image, and a "Menu" page that listed thirty items in a two-column wall of text.
- No prices on half of the items. No day-of-week availability. No way to order at all.
- Mobile visitors scrolled 4.2 screens to find the address.

### What changed

1. **The menu page became one page with two jobs:** what is baked today, and how to order for Saturday.
2. **Every item got a price, a one-line description, and a day badge** — "Vegan Fridays", "Weekends only".
3. **A pickup day picker** at the top: Thursday or Saturday, with a cutoff time that changes to match.
4. **The "Loaf club", "Cake table" and "Wholesale"** options became three chunky cards with a real price each.
5. **The opening hours became a table** on the visit page, with today's row marked.
6. **A closed notice** appears on the header from 3pm and says "Open Tuesday, 7am".

### Token decisions

| move | token or class | why |
|---|---|---|
| item cards | `.chunky-card--yellow / --mint / --blush / --sky` | each baked good gets its own colour, cycling |
| price | `.t-h3` in `font-mono` | the price is the second-loudest thing on the card |
| availability | `.badge` | a label in a small font, not a colour |
| the order band | `.panel` with `.btn--primary` | the action sits where the eye ends up |
| closed notice | `.banner` | one message, one line, dismissible |

### Measured outcome

| metric | before | after |
|---|---|---|
| phone orders per week | 41 | 18 |
| pre-orders per week | 0 | 67 |
| sell-outs before noon | 3 of 6 days | 1 of 6 days |
| visitors reaching the visit page | 12% | 38% |

### What the team would do next

Add a "what sold out today" line at 1pm so the afternoon traffic stops arriving to an empty shelf. That is a content job, not a design job: one row in the same table, edited by the person at the counter.

---

## 3 · Kite & Kin · the cardigan that nobody could buy

### The brief

Kite & Kin sells knitwear in small batches. The cotton cardigan is the flagship. The product page had a beautiful photo and a 61% bounce rate.

### The before

- The hero photo filled the first two screens; the name, price and button sat below the fold.
- "Fast shipping" with no date. Returns mentioned in a footnote at the bottom.
- One review, five stars, no name.
- The size picker was a custom dropdown that did not work with a keyboard.
- On mobile the "Add to bag" button scrolled out of reach immediately.

### What changed

1. **Price, name, delivery date and Add to bag moved into the first screen** on both desktop and phone.
2. **The stock line became specific:** "Three left in oat, size M" instead of "Low stock".
3. **Delivery became a date:** "Order by 2pm Thursday for Saturday delivery".
4. **The size picker became native radios styled as chips**, with sold-out sizes visible and labelled.
5. **A sticky bar on mobile** carries the name, the chosen variant and the buy button; the page pads at the bottom by its height.
6. **Three reviews**, one of them three stars and naming the complaint (sleeves run long).
7. **The returns block** states days, who pays postage and when refunds land.
8. **The gallery** became four photos: flat, worn, cuff detail, and scale against a 165cm model.

### Token decisions

| move | token or class | why |
|---|---|---|
| price | `.t-display` at 2.6rem | the largest thing after the product name |
| stock note | `.alert--ok` | it is good news, and it is in flow |
| size chips | radio input + `span` with `:checked + span` | keyboard and touch for free |
| sold out | `opacity:.5;text-decoration:line-through` | visible and disabled, not hidden |
| sticky bar | `.buy-bar` with `--z-sticky` | above content, below toasts |
| reviews | `.card` with a `.t-label` rating | the rating is a label, not a row of stars |

### Measured outcome

| metric | before | after |
|---|---|---|
| add-to-bag rate (sessions with a product view) | 2.1% | 5.8% |
| returns rate | 14% | 9% |
| size-related support emails per 100 orders | 11 | 3 |
| bounce on the product page | 61% | 39% |

### What the team would do next

Test a "back in stock" date on sold-out sizes with a real date rather than a promise. The size chips already carry the state; a second line fits without a layout change.

---

## 4 · Ember Room · the community that looked busier than it was

### The brief

Ember Room is a 6,000-member community for wood-fired cooking. Every visit landed on a feed with a sidebar claiming "1,204 members online". Three posts a day were getting no replies, and the founders could not work out why.

### The before

- The sidebar count was a random number between 900 and 1,300.
- The feed showed three posts by "Admin" from the previous week.
- A reported post disappeared silently, then the author emailed support.
- The composer was a plain input with a "Post" button and no prompt.

### What changed

1. **The count became a true statement:** "eight people posted since Wednesday", with an avatar group of those who actually posted.
2. **Moderation states became visible to the author**: a held post shows a "Waiting for a moderator" badge and an eta; a hidden post says which rule it broke.
3. **The composer became the one `.chunky-card--yellow` on the page**, with a real prompt ("what did you make this week?") and a photo hint.
4. **Posts got a weekly prompt band** with a count of answers so far.
5. **Threads were capped at two levels**, with "replying to @name" after that.
6. **Reaction counts became real**, and reactions with zero were not shown.
7. **Time became words** with a machine-readable twin: `<time datetime="2027-01-01T09:20">2 hours ago</time>`.

### Token decisions

| move | token or class | why |
|---|---|---|
| post card | `.card` (not chunky) | a feed of chunky cards is exhausting |
| composer | `.chunky-card--yellow` | exactly one hard shadow, on the invitation to post |
| reaction | `.mc-pill-tab` with `aria-pressed` | toggles, not counts that lie |
| moderation | `.badge--warn` and a quiet card | the state belongs to the author |
| thread indent | 40px = avatar width | the name column stays aligned |

### Measured outcome

| metric | before | after |
|---|---|---|
| posts per week | 21 | 44 |
| share of posts with a reply in 48h | 38% | 72% |
| support emails about removed posts | 9 / month | 2 / month |
| reported posts upheld | 61% | 78% |

The last number went *up*, which is the one the team was happiest about: fewer reports, and more of the ones that came in were genuine.

### What the team would do next

Give moderators a one-screen queue with the reason templates, so a held post is answered in under an hour rather than "usually under an hour".

---

## 5 · Sprout · a savings app for eight-year-olds and their parents

### The brief

Sprout is a pocket-money tracker: a child sees jars of savings, a parent moves money. Version one shipped with a single screen showing a child's balance and a "Add money" button, plus a settings link in the footer.

### The before

- The child's screen and the parent's screen were the same screen. A seven-year-old could change the daily limit.
- The streak counter showed "47 days" and, when broken, a greyed-out "0" with a sad face.
- The daily limit notification said "Come back tomorrow, okay?" and could not be dismissed.
- The child's real name appeared in the UI and in analytics events.

### What changed

1. **Two surfaces.** The child sees three big cards: "save", "spend", "give". The parent sees the dashboard behind a grown-up gate.
2. **The parent gate asks fresh arithmetic every time.** 14 + 9, then 27 + 6, then 38 + 19. Two numbers above ten.
3. **The streak became a seven-dot week** that pauses on a missed day and says so: "A missed day just pauses the week."
4. **The limit ended the session politely** with a "That's twenty minutes for today" card and an "Ask a grown-up" button that opens the gate.
5. **Copy was rewritten at a reading age of seven:** "not that one. listen again for the sh sound."
6. **The child's name left analytics**; events are step names only.

### Token decisions

| move | token or class | why |
|---|---|---|
| play cards | `.chunky-card--yellow / --mint / --blush` | colour is category; the heading carries the meaning |
| week dots | seven `li` with `--mc-matcha` fill | a capped streak, no number to lose |
| gate | `<dialog class="dialog">` | native modal, focus trap and Escape |
| limit card | `.empty` with `role="status"` | a normal end, not an error |
| streak indicator | `.mochi-dots` | decoration only, `aria-hidden` |

### Measured outcome

| metric | before | after |
|---|---|---|
| parent-reported "child used it on their own" | 34% of weeks | 68% |
| sessions ended by the limit without a complaint | 51% | 92% |
| parent gate failed by a child | n/a | 2 of 61 attempts |
| accounts deleted in month one | 14% | 5% |

### What the team would do next

Add a "what to work on next" line for the parent, derived from the session log, so the grown-up has something to say at dinner that is not a number.

---

## 6 · raseed · the pricing page with a countdown

### The brief

raseed sends polite reminders for overdue invoices. Free for three clients. The pricing page had four plans and a countdown timer to the end of the month.

### The before

- Four plans: Starter, Pro, Studio, Enterprise. Enterprise had no price, only "Contact sales".
- A `<span>` sticker reading "Popular!" rotated eight degrees on Starter, the cheapest.
- A countdown reading 00:47:23 that reset per visitor.
- "Was $49, now $12" in the page HTML — $49 was never charged.
- The FAQ answered one question, about refunds, and it was wrong.

### What changed

1. **Four plans became three.** Enterprise became a line at the bottom: "More than five seats? Email us and we will quote from the same list."
2. **One featured plan**, with a "Most chosen" badge and the percentage behind it (61% of monthly customers chose Pro in February).
3. **Each plan got a sentence saying who it is for** instead of adjectives: "for freelancers past their third client".
4. **The countdown was deleted.** The only urgency is a dated price change: "Pro goes from $12 to $15 on 1 March. Anyone on $12 stays on $12 until they cancel."
5. **The "was" price was deleted**, and the annual saving was stated in money: "Yearly · $120, saves $24".
6. **The FAQ grew to four questions**: the fourth client, cancelling, downgrading, the card fee.
7. **Motion on the page was reduced** to hover lifts and one squish on the featured button.

### Token decisions

| move | token or class | why |
|---|---|---|
| featured plan | `.plan--featured` | the shipped 2px border, ordered first under 900px |
| savings | `.t-sm` with the number in `font-mono` | money in mono, everywhere |
| the badge | `.badge--accent` | the one berry chip on the page |
| FAQ | `details.acc` | native, no script |
| the price | `.plan__price` with a `small` unit | the number is the loud part |

### Measured outcome

| metric | before | after |
|---|---|---|
| monthly → yearly upgrade share | 9% | 22% |
| pricing page → signup rate | 3.1% | 4.6% |
| support tickets asking "which plan" | 18 / month | 4 / month |
| refund requests in the first 14 days | 6% of signups | 2% |

### What the team would do next

Run the same honesty pass on the comparison table: three cells still say "Included" where they could say what is included ("late fee lines, up to 2%").

---

## 7 · Tallow · the podcast app that would not play

### The brief

Tallow is a podcast app with a strong catalogue and a broken player page. Play rate on the episode page was 41%.

### The before

- The episode page had three buttons at the top of equal weight: Play, Download, Add to playlist.
- A five-second intro animation ran on every navigation, delaying the play button.
- The queue was hidden behind an icon with no label.
- The progress bar had no time shown; scrubbing was impossible on a phone.
- Episode descriptions were pasted show notes, 1,200 words of links.

### What changed

1. **One primary control: a large Play button**, with Skip 15 seconds on either side. Download and the queue became secondary icon buttons with `aria-label`s.
2. **The intro animation is gone from the episode page.** The one entrance left in the app is on the home hero.
3. **The queue became a visible panel** under the player on desktop, a bottom sheet on mobile.
4. **The progress bar became a real slider** with a `label`, time on both ends, and keyboard support (arrow keys move 5 seconds).
5. **Show notes were split** into a two-sentence summary, a chapter list with timestamps, and a collapsed "full show notes" `<details>`.
6. **Playback speed and sleep timer** moved into one menu, labelled.

### Token decisions

| move | token or class | why |
|---|---|---|
| the play button | `.btn--primary.btn--lg.btn--icon` | 56px, the biggest target on the page |
| skip buttons | `.btn--secondary.btn--icon` | same size, lower weight |
| the queue | `.panel` with `.stack--sm` | a list, not cards |
| chapter times | `font-mono`, tabular | they line up and they are clickable |
| speed menu | `details.menu` with `.menu__item` | no hover requirement, no scripting |

### Measured outcome

| metric | before | after |
|---|---|---|
| episode page → play | 41% | 68% |
| median time to first play after landing | 4.8 s | 1.3 s |
| sleep timer usage | 4% | 19% |
| "how do I skip back" support emails | 22 / month | 1 / month |

### What the team would do next

Remember playback position per episode and offer one "Resume at 14:20" button instead of a plain play. The slider already has the value; the missing piece is the local storage and the two-line label change.

---

## 8 · Pawline · the adoption search that lost people in filters

### The brief

Pawline lists rescue animals. Shelters upload profiles; the public searches. Every filter was a `<select>`, and the results page was a twenty-row table on mobile.

### The before

- Eight `<select>` filters in a row that wrapped into four lines on a phone.
- Filters applied only on a "Search" button press; there was no way to see which were on.
- No results showed a blank page with "0 results".
- A table with nine columns for each animal, so on mobile every row needed horizontal scroll.
- Photos had alt text "dog".

### What changed

1. **Filters became removable pills** with counts inside: "Dog 214", "Cat 96", "Under 2 years 41". Selecting one turns it berry and adds a count to a "Clear all" link.
2. **The filters apply as you tap**, and the URL reflects them so a result can be shared.
3. **No results became a helpful card** listing the active filters as removable chips and the sentence "Most animals here are dogs and under five, so try removing one."
4. **The nine-column table became cards** — the reader is browsing, not comparing. Each card: a photo with real alt text, name, age, shelter, and one status ("Ready for a home" or "Foster needed").
5. **Alt text became a sentence per photo:** "a greyhound lying on a blue blanket, looking at the camera".
6. **A "saved" list** with a bookmark button (`aria-pressed`), so people can compare without opening tabs.

### Token decisions

| move | token or class | why |
|---|---|---|
| filter pills | `.mc-pill-tab` with `aria-pressed` | a toggle with a visible state |
| counts | `.mono` inside the pill | tabular, aligned, secondary |
| animal card | `.card` with a `.card__head` and a `.status` | browse-first layout |
| no results | `.empty` | one sentence, one action, filters as chips |
| saved button | `.btn--secondary` with `aria-pressed` | change the label: "Save" → "Saved" |

### Measured outcome

| metric | before | after |
|---|---|---|
| search → animal profile click | 18% | 34% |
| zero-result searches | 27% | 9% |
| mobile sessions reaching page two | 6% | 21% |
| enquiries per week | 54 | 97 |

### What the team would do next

Let the shelter mark an animal "adopted" from their own upload screen so the list stops showing animals that have gone home. That is the honest fix for the "it says available but it is not" complaint, and no filter change touches it.

---

## What the eight have in common

| move | case studies that used it |
|---|---|
| the first screen answers the price or the decision | 3, 6, 7 |
| fewer options, each with a reason | 1, 2, 6 |
| honest numbers, never inflated | 4, 6, 8 |
| the last screen is the product, not a celebration | 1, 5 |
| a state visible to the person it belongs to | 4, 5 |
| native controls instead of custom ones | 2, 3, 5, 7, 8 |
| motion reduced where the page is doing work | 6, 7 |
| one hard shadow per screen | all eight |

Every change in this file is a class that already exists in `components.css` plus a token from `tokens.css`. None of them needed a new component library, a new font, or a new colour. That is the point of a style skill: the redesign is mostly subtraction.
