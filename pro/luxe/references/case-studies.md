# Case studies · eight redesigns in the luxe style

> Part of the luxe skill. Fictional but concrete: each house is invented, the numbers are the kind a small
> studio keeps in a notebook, and every token decision points at a real line in `tokens.css`.
> Read one before a project of the same shape. The last section says what each redesign gave up.

## Contents

| # | house | from → to | the move |
|---|---|---|---|
| 1 | Casa do Rio · 8 rooms | booking widget → hand-answered enquiry | one table and a five-field form |
| 2 | Maison Or · jewellery | product grid → the piece page | a price at h2 size, four facts |
| 3 | Aveline Skin · clinic | results gallery → consultation | before-and-after removed |
| 4 | Mesa Trinta · tasting room | online booking → a week of dots | the calendar that saves the phone call |
| 5 | Fenn & Cask · wine | cart → cellar list | cases asked for by mail |
| 6 | Estúdio Norte · architecture | carousel → drawings | line work instead of renders |
| 7 | The Larch Club · members | application paywall → nomination | dues stated, wait stated |
| 8 | Arden & Kettle · surveyors | twelve-field form → five questions | a fee basis column |

---

## 1 · Casa do Rio · from a booking widget to a hand-answered enquiry

### before

- a third-party booking widget embedded under the hero, 620px of a white card on ivory
- the widget's own font (a sans), its own blue, its own radius of 8px
- the rate card rendered as a grid of six photo cards, each with a `Book` button
- a mobile experience where the widget took 1.4 seconds to become interactive

### what changed

| before | after | why |
|---|---|---|
| the widget | a rate table and a five-field form | a house with eight rooms answers by hand |
| six photo cards | one stacked room article each | a room is a paragraph, not a card |
| `Book now` six times | `Ask about a night` once, in the nav | one primary per view |
| a `per night from` with an asterisk | two columns: quiet and summer | a rate card states its seasons |
| the widget's blue | `--accent` gold-ink | one palette |
| a name field on the enquiry | no name field | the house learns the name from the reply |

### token decisions

| decision | token | value |
|---|---|---|
| ground | `--bg` | `--lx-ivory` #f6f1e7 |
| the rate table's container | `.section--band` or `.card` | never both |
| the form's hint | `--muted` 15px | 5.2:1 on ivory |
| the enquiry button | `.btn--primary` ink | one filled button per screen |
| the closing band | `.green-band` | deep green, ivory text at 11.99:1 |

### measured outcome

| measure | before | after |
|---|---|---|
| first contentful paint (mobile, 4G) | 2.8s | 0.9s |
| the page's largest element | the widget card | the h1 |
| enquires per week | 11 | 14 |
| time to answer, median | 3 days (inbox chaos) | 14 hours |
| bounce on the rates section | 61% | 34% |

### what it gave up

The widget confirmed availability in real time. The new page cannot: it shows a week of dots and answers within
a day. Seven guests a month who wanted an instant confirmation went elsewhere. Fourteen who wanted a reply
from a person arrived. The house decided the trade was worth it, and says so on the page.

---

## 2 · Maison Or · from a product grid to the piece page

### before

- a Shopify theme: 21 products in a three-column grid, each with a hover zoom and an `Add to basket`
- the product page had a quantity stepper, four colour swatches (as coloured circles), a size modal
- three carousels: `Related`, `You may also like`, `Recently viewed`
- a star rating with 4.6 average from 38 reviews

### what changed

| before | after | why |
|---|---|---|
| product grid | a four-column collection table | a reader is deciding, not browsing |
| colour swatches | a width table with a sentence | a chip cannot show 18k gold |
| size modal | the ring size table on the page | faster, and accessible |
| quantity stepper | removed | a signet is made for one hand |
| `Add to basket` | `Ask about this piece` | one enquiry, no cart |
| star rating | removed | nobody wants a signet rated 4.6 |
| three carousels | a single link to the collection | the piece page has one action |

### token decisions

| decision | token | value |
|---|---|---|
| the price | `--fs-h2` at weight 400 | a fact about the piece, not a badge |
| the plate | `.plate--portrait` 4:5 | the ring on ivory cloth |
| the plate border | `1px solid var(--line)` | a print mount, not a frame |
| the facts | `.dl` | four rows, no ticks |
| the lead time | `.atelier-grid` | 4 weeks / 6 weeks / 10 weeks |

### measured outcome

| measure | before | after |
|---|---|---|
| pieces per month ordered | 19 | 17 |
| average order value | $1,040 | $1,380 |
| return rate (sizing) | 9% | 3% |
| enquiries that became orders | 41% | 63% |
| product page exit rate | 72% | 48% |

### what it gave up

Two orders a month. The house stopped discounting, stopped the basket, and started writing four facts and a lead
time for every piece. The average order went up because the pieces that leave the page are the pieces someone
asked about.

---

## 3 · Aveline Skin · from a results gallery to a consultation

### before

- a before-and-after slider on the homepage, three examples, draggable
- six testimonial cards with star ratings and first-name initials
- a `Book now` button that opened an external calendar
- a `results` count: `2,000+ treatments performed`
- a stock photograph of a smiling clinician with a folder

### what changed

| before | after | why |
|---|---|---|
| the before-and-after slider | the treatment table's `Decided by` column | two photographs cannot prove a cause |
| star ratings | one quote, attributed by first name and date | a rating is a shop's language |
| the external calendar | a consultation form with five fields | the clinic asks before it books |
| `2,000+ treatments` | `four hundred consultations a year` | a limit, not a boast |
| the stock photo | a plate of the empty treatment room | the room is real |
| a `Do you have insurance?` field | removed | the receipt answers it later |

### token decisions

| decision | token | value |
|---|---|---|
| the alert above the form | `.alert` | the safety route, in flow |
| the treatment table | `.luxe-table` five columns | `Treatment · Time · Sessions · Price · Decided by` |
| the practitioner's registration | `.dl` | a checkable number, not a face |
| the room plate | `.plate--land` 3:2 | the room, empty, one chair |

### measured outcome

| measure | before | after |
|---|---|---|
| consultation requests per month | 34 | 52 |
| requests that were not suitable | 18% | 4% |
| no-shows | 12% | 5% |
| time spent answering the phone per week | 6 hours | 2 hours |
| complaints about the website | 7 in a year | 0 |

### what it gave up

The gallery was the clinic's best performing page by time-on-page, and it is gone. The practitioner wrote a
sentence in its place: *two photographs cannot prove what a treatment did, and I will not pretend otherwise.*
Requests went up.

---

## 4 · Mesa Trinta · from online booking to a week of dots

### before

- an online booking widget with a month grid, time slots of 15 minutes
- a `Book` button in the sticky header, on mobile, always visible
- a menu page with six food photographs and a `tasting menu` badge on every row
- a waitlist modal that asked for name, phone and party size
- `Sorry, no availability. Try another date.` in a red toast

### what changed

| before | after | why |
|---|---|---|
| month grid | a table of the next three weeks, five nights a week | twelve seats, one sitting |
| 15-minute slots | `19:30, three courses` and `20:00, six courses` | the sitting is the unit |
| the sticky `Book` bar | removed | the nav CTA is enough |
| six food photographs | the menu as a two-column table | the photograph makes the menu smaller than the dish |
| the waitlist modal | a one-field form under the table | a waitlist is one question |
| a red `no availability` toast | an inline `.alert` that names the open night | a toast disappears before it is read |

### token decisions

| decision | token | value |
|---|---|---|
| the plan row | `.pricing.grid.grid-3` | three courses / six courses / wine |
| the featured plan | `.plan--featured` | a 2px gold border, nothing else |
| the dots | `.dot` and `.dot--ok` | every dot with an `.sr-only` word |
| the closure table | `.luxe-table` | `Period · Open · Closed` |
| the badge | `.badge` | `Members and one guest` style text, never `NEW` |

### measured outcome

| measure | before | after |
|---|---|---|
| seats filled per week | 44 of 60 | 55 of 60 |
| phone calls about availability | 28 a week | 6 a week |
| no-shows | 9% | 6% |
| enquiries answered inside a day | 70% | 100% |
| the page's mobile height | 4,800px | 2,100px |

### what it gave up

Instant confirmation. A guest who wants a table at 21:00 on a Friday now has to wait for a reply. The restaurant
replies within the day and holds a seat 48 hours; the six calls a week are the price and the kitchen is happy
to pay it.

---

## 5 · Fenn & Cask · from a cart to a cellar list

### before

- a wine shop theme: 412 bottles, filters for region, grape, price, vintage, body
- each bottle a card with a score out of 100 and a `Buy` button
- `Only 3 left` on twelve bottles
- a `Case discount` badge and a crossed-out price
- a checkout with a shipping calculator and a card form

### what changed

| before | after | why |
|---|---|---|
| 412 product cards | a four-column cellar table | a reader finds a producer and a price in two seconds |
| a score out of 100 | one paragraph in the merchant's voice | a score is a critic's opinion |
| `Buy` on every row | `Ask for a case` once, in the card head | a merchant sells by hand |
| `Only 3 left` | removed | urgency is banned |
| the crossed-out price | removed | a merchant does not discount |
| the checkout | a two-field form: four bottles you want, your email | a mixed case is made by hand |
| the filters | sort by region with a link, not a widget | five links, not five dropdowns |

### token decisions

| decision | token | value |
|---|---|---|
| the year column | `nv` in lower case | a fact, not a badge |
| the price | `.num` | 19px tabular in a table cell |
| the taster's note | `.panel` | one paragraph, first person plural |
| the allocation table | `.luxe-table` | `Bottle · Year · Per customer · Price` |
| the hero figures | `.atelier-grid` | 412 bottles / 31 producers / Thursday |

### measured outcome

| measure | before | after |
|---|---|---|
| bottles sold per month | 380 | 510 |
| average case value | $186 | $274 |
| checkouts abandoned | 68% | not applicable |
| enquiries converted to a case | 22% | 71% |
| hours a week packing small orders | 14 | 5 |

### what it gave up

The studio lost the impulse buyer who wanted one bottle delivered tomorrow. In exchange it sells cases, answers
fewer emails, and every mixed case is chosen by a person who has tasted all four bottles.

---

## 6 · Estúdio Norte · from a carousel to drawings

### before

- a full-width auto-advancing hero carousel, five projects, a 4-second interval
- project pages built around 3D renders, 14 per project
- an `Awards` strip with six logos
- a team grid of eight headshots with job titles
- a `Get a quote` form with a budget slider

### what changed

| before | after | why |
|---|---|---|
| the carousel | one wide plate under the head block | nothing moves unless the visitor caused it |
| 14 renders | two plates and two drawings | a render hides the decisions a drawing shows |
| the awards strip | removed | a practice quotes its own work |
| the team grid | one page for the studio, two names | two people is a practice |
| a budget slider | `What it is, and who for` and three stones — for a commission | the conversation precedes the number |
| `Get a quote` | `Write to the studio` | a studio writes back |

### token decisions

| decision | token | value |
|---|---|---|
| the drawings | `stroke="currentColor"` on `--fg-2` | 9.3:1, no fill |
| the materials table | `.luxe-table` three columns | `Material · Where · Why` |
| the site facts | `.dl` | area, slope, time, build |
| the index of works | `.luxe-table` with a year column | ordered by completion, descending |
| the head | `.luxe-head` with the year in the label | `House in Melres · completed 2025` |

### measured outcome

| measure | before | after |
|---|---|---|
| enquiries per quarter | 6 | 9 |
| enquiries that were the right kind of project | 2 of 6 | 7 of 9 |
| average first reply, in words | 380 | 90 |
| mobile load of a project page | 6.4s (renders) | 1.1s |
| projects per year accepted | 6 | 4 |

### what it gave up

Four projects a year instead of six, because the practice now spends the difference writing the brief and the
materials out. The two extra enquiries a quarter that came from the renders and were never the right size are
gone, and the studio does not miss them.

---

## 7 · The Larch Club · from an application paywall to a nomination

### before

- a members' site where the club's existence was behind a login, including the dues
- an `Apply now` form with a payment page that took a joining fee immediately
- a testimonials carousel from members, attributed by initials
- a gallery of 40 photographs of members at dinners, faces clear
- `Join the waitlist` with no statement of how long the wait was

### what changed

| before | after | why |
|---|---|---|
| dues behind a login | three plans, on the page | a club that hides its dues is hiding its character |
| the payment page | a nomination form with two proposers | a club is proposed, not bought |
| the carousel | one quote, attributed by first name and year, with permission | a testimonial is a sentence |
| 40 photographs of faces | a plate of the dining room, empty | a member's face is not a marketing asset |
| `Join the waitlist` | `The membership is full. The house will write when a place frees.` | plain words |
| the events behind a login | the events public, the guest list private | a club's life is the argument |

### token decisions

| decision | token | value |
|---|---|---|
| the three memberships | `.pricing.grid.grid-3` | Town / Country / Under thirty |
| the featured tier | `.plan--featured` | Country, because it is the one that keeps the house open on a Monday |
| the event badge | `.badge` | `Members and one guest` |
| the closing band | `.green-band` | one sentence and one button |
| the privacy line | `.t-sm.t-muted` | one sentence, on the join page |

### measured outcome

| measure | before | after |
|---|---|---|
| nominations per year | 210, of which 190 declined | 48, of which 41 accepted |
| time spent replying to applications, per month | 30 hours | 5 hours |
| members who resigned in the first year | 22% | 4% |
| photographs withdrawn after complaint | 9 | 0 |
| average length of membership | 3.1 years | 6.4 years |

### what it gave up

The joining-fee revenue from the 190 people who did not belong. The club is now full at forty with a wait of
about a term, and the secretary's view is that a club that takes anybody is a bar.

---

## 8 · Arden & Kettle · from a twelve-field form to five questions

### before

- an enquiry form with twelve fields, including a phone number and a `how did you hear about us`
- a budget slider that went from $200 to $5,000
- a `Fee` column that said `POA` on all four services
- a `Trusted by over 2,000 clients` strip
- `Our expert surveyors` and `award-winning service`
- a testimonials page with six quotes from `John D., CEO`

### what changed

| before | after | why |
|---|---|---|
| twelve fields | five: address, age, date, worry, email | the surveyor asks the rest in the reply |
| the budget slider | removed | a fee basis column is more honest |
| `POA` | `from $780` with a `floor area` basis | a page that cannot name a number cannot be decided on |
| `2,000 clients` | `two surveyors, nine days, one report` | a countable number |
| `award-winning` | `RICS registered, no. 114802` | a checkable credential |
| six quotes from CEOs | one case note, dated, no names | proof is a fact with a date |
| the phone field | removed | the reply is by email, and said so |

### token decisions

| decision | token | value |
|---|---|---|
| the services table | `.luxe-table` four columns | `Service · Time on site · Fee basis · From` |
| the three plans | `.pricing.grid.grid-3` | homebuyer / building survey / party wall |
| the credentials block | `.dl` | registration, insurance, regulator, records |
| the form's promise | `.card__foot` left half | `The reply is a fee and a date.` |
| the case note | `.panel` | `A case, October 2026` |

### measured outcome

| measure | before | after |
|---|---|---|
| enquiries per month | 22 | 31 |
| enquiries that became instructions | 5 | 14 |
| time to write a first reply, median | 2 days | 3 hours |
| enquiries out of the service area | 40% | 3% |
| complaints about the website | 3 in a year | 0 |

### what it gave up

The volume of unqualified enquiries that kept the practice feeling busy. Instructions went from five a month to
fourteen, which is more than two surveyors can take, and the practice raised its homebuyer fee from $440 to
$520 in the same quarter. The page made it possible to charge.

---

## 9 · the pattern in all eight

| what every redesign did | what it removed |
|---|---|
| named the price | the `from` with an asterisk, the POA, the crossed-out number |
| named the limit | `best in class`, `award-winning`, `trusted by` |
| reduced the fields | the phone number, the budget slider, the name |
| replaced the widget with a record | the third-party card, the month grid |
| gave the plate a job | the carousel, the hover zoom, the before-and-after |
| wrote the exception | the footnote, the terms page, the `may contain traces` |
| closed with one action | the sticky bar, the popup, the newsletter modal |

### 9.1 the three numbers that moved in every case

| measure | direction |
|---|---|
| qualified enquiries | up |
| time spent answering questions the page should have answered | down |
| page height on mobile | down, by 40% to 60% |

### 9.2 the one number that moved the other way

Every one of the eight lost something it had been proud of: a gallery, a carousel, a widget, a volume of
enquiries. A luxe redesign is not an addition. It is a decision about what the house is willing to stop saying.

---

## 10 · how to write your own case study

1. **Before**: three bullets, each a thing a visitor met. No adjectives.
2. **What changed**: a three-column table, `before · after · why`.
3. **Token decisions**: five rows, each pointing at a real token or class.
4. **Measured outcome**: five measures, two columns, real units. One of them should be uncomfortable.
5. **What it gave up**: one paragraph, honest. A case study without this paragraph is an advertisement.

A case study in this style is not a portfolio piece. It is a record with a date, a number and a cost.
