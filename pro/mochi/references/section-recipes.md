# Section recipes: twenty mochi sections, each with a job and its parts

Each recipe names one reusable page section, the question it answers for a visitor, the classes it
uses from `references/components.css`, and the markup order that keeps it readable at 320px. Any two
recipes can sit next to each other on one page without repeating a shape. All copy belongs to the
same fictional businesses used in `references/case-studies.md`.

## How to read a recipe

| Field | Meaning |
|---|---|
| Job | The one question this section exists to answer. If it does not answer it, cut it. |
| Anchor | The chunky card colour or sticker that gives the section its weight. |
| Mobile | What changes under 480px. |
| Never | The mistake this recipe is most often broken with. |

Colour anchors rotate yellow, mint, blush, sky, pink across one page. Two sections in a row never
share an anchor, and the closing band is always mint so the page ends warm.

---

## 1. Opening hero with a demo object

**Job:** show the product doing its thing before any explanation. **Anchor:** `chunky-card--yellow`,
`hero-pop`, `sticker--mint`. **Mobile:** demo object drops below the copy; `section` becomes `section-sm`.

```html
<section class="section">
  <div class="container hero-pop">
    <div class="chunky-card chunky-card--yellow">
      <span class="sticker sticker--mint">Free to try</span>
      <h1>Five minutes of Spanish, disguised as a card game.</h1>
      <p class="lede">LingoLeap picks the words you almost know and asks again two days later.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="#demo">Play the demo round</a>
        <a class="btn btn--quiet" href="#plans">See plans</a>
      </div>
    </div>
    <div class="panel" id="demo">
      <p class="muted">One prompt, four options, no timer.</p>
    </div>
  </div>
</section>
```

Order matters: eyebrow sticker, headline, one-sentence lede, two buttons, then the object. The
headline is the page's only `h1`. On mobile the buttons come before the object so the action is
inside the first thumb-length.

**Never:** three buttons in the hero. One primary, one quiet, nothing else.

---

## 2. Trust bar with real numbers

**Job:** answer "is anyone actually using this" without a testimonial. **Anchor:** none, plain
`section-sm` with a `stats` row. **Mobile:** two columns of two facts.

```html
<section class="section-sm" aria-label="Pawline in numbers">
  <div class="container stats">
    <div class="fact"><strong>214</strong><span>dogs rehomed since March</span></div>
    <div class="fact"><strong>9</strong><span>partner shelters</span></div>
    <div class="fact"><strong>11 days</strong><span>median stay with a foster</span></div>
    <div class="fact"><strong>96%</strong><span>matches still home after a year</span></div>
  </div>
</section>
```

Numbers must be specific and odd (`214`, `11 days`, `96%`), never rounded to the nearest ten. Each
fact pairs a figure with the noun that counts it.

**Never:** "100%" or "10x". An unprovable round number undoes a playful brand.

---

## 3. Three-step explainer

**Job:** make the first week feel small. **Anchor:** `panel` with a `steps` list. **Mobile:** steps
stack; connector lines hide below 640px.

```html
<section class="section">
  <div class="container">
    <div class="section-head">
      <h2>How a first week goes</h2>
      <p>Three small things, in this order.</p>
    </div>
    <ol class="steps">
      <li><strong>Tell us about your week.</strong> <span>Four questions, about ninety seconds.</span></li>
      <li><strong>Meet two dogs on a Sunday walk.</strong> <span>Ten o'clock at the shelter gate.</span></li>
      <li><strong>Take a trial weekend.</strong> <span>We lend the lead, the bed and a bag of the food they already eat.</span></li>
    </ol>
  </div>
</section>
```

An ordered list is the honest markup for steps. Each item is a short verb sentence plus a concrete
detail: a time, a number, an object.

**Never:** more than four steps. Six steps become three phases.

---

## 4. Feature grid with one standout card

**Job:** explain three capabilities without a wall of equal cards. **Anchor:** first card
`chunky-card--mint`, other two plain `card` with `chunky-hover`. **Mobile:** one column, chunky
card stays first.

```html
<section class="section">
  <div class="container">
    <div class="section-head"><h2>What the box does</h2></div>
    <div class="grid grid-3">
      <article class="card chunky-card chunky-card--mint chunky-hover">
        <span class="badge">Most used</span>
        <h3>Remembers what you almost know</h3>
        <p>Cards you hesitated on come back after two days, then nine.</p>
      </article>
      <article class="card chunky-hover">
        <h3>Works without signal</h3>
        <p>Download a deck before the train; the streak keeps counting offline.</p>
      </article>
      <article class="card chunky-hover">
        <h3>Reads out loud</h3>
        <p>Every card has a native-speaker recording and a slow version.</p>
      </article>
    </div>
  </div>
</section>
```

One card gets weight, the rest stay quiet. Feature headings are verbs or outcomes, never nouns alone
("Remote sync", "Progress tracking").

**Never:** four cards in a `grid-3` that wraps by accident.

---

## 5. Alternate rows (text and visual)

**Job:** walk through two product moments with more room than a card grid. **Anchor:** alternating
`chunky-card--blush` and `chunky-card--sky`. **Mobile:** text first in DOM, visual second, always.

```html
<section class="section">
  <div class="container stack">
    <div class="grid grid-2">
      <div class="stack">
        <h2>Save, spend, share — in three jars</h2>
        <p>Nia splits her $6 into $3 for the bike, $2.40 for the corner shop and 60 cents for the food bank.</p>
      </div>
      <div class="chunky-card chunky-card--blush">
        <h3>Nia's jars</h3>
        <div class="progress" role="img" aria-label="Bike jar, 72 of 180 dollars">
          <span style="width:40%"></span>
        </div>
      </div>
    </div>
    <div class="grid grid-2">
      <div class="chunky-card chunky-card--sky">
        <h3>Parents see the week</h3>
        <p>A Sunday statement lists every top-up and every cash-out.</p>
      </div>
      <div class="stack">
        <h2>Set the split once</h2>
        <p>Change it any week; past weeks keep the old split so the maths always adds up.</p>
      </div>
    </div>
  </div>
</section>
```

DOM order is text then visual so screen readers and mobile get the argument before the picture.

**Never:** reverse a row with CSS `order` only and end up with the picture first in tab order.

---

## 6. Sticker note beside the main claim

**Job:** add one human aside that makes the brand feel like people. **Anchor:** `sticker--pink`.
**Mobile:** sticker sits above the paragraph, not floated.

```html
<div class="panel stack">
  <span class="sticker sticker--pink">Ships Thursdays</span>
  <p>Makers pack on Thursday morning. If your order goes in after Wednesday night, it leaves in the next round.</p>
  <p class="muted">Tracking lands by Saturday, and a hand-written card goes in every parcel.</p>
</div>
```

A sticker is three words at most. It adds a detail, not a claim, and never repeats a number the body
already states.

**Never:** stickers as bullet points. That is what `check` and `dot` are for.

---

## 7. Comparison against the old way

**Job:** show the switch in concrete before and after terms. **Anchor:** `panel` with a `table` in
`table-wrap`. **Mobile:** table scrolls; first column stays a row label.

```html
<section class="section">
  <div class="container">
    <div class="section-head"><h2>Rota versus the group chat</h2></div>
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr><th scope="col">Task</th><th scope="col">Group chat</th><th scope="col">Rota</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Publishing the week</th><td>Six messages and a screenshot</td><td>One tap on Sunday</td></tr>
          <tr><th scope="row">A swap</th><td>"Can anyone take my Tuesday?"</td><td>Offer goes to the two people who are free</td></tr>
          <tr><th scope="row">Hours at month end</th><td>Counted by hand</td><td>30.5 hours covered, exported as CSV</td></tr>
          <tr><th scope="row">Talking to everyone at once</th><td>One message, everyone sees it</td><td>Needs the app open</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
```

Honest comparisons concede something. The last row above lets the old way win, which makes the other
three believable.

**Never:** a column headed "Them" with every cell a cross.

---

## 8. Pricing trio with one recommended plan

**Job:** let a visitor choose in under ten seconds. **Anchor:** middle plan as `chunky-card--yellow`.
**Mobile:** recommended plan first on screen, DOM order stays ascending by price.

```html
<section class="section" id="plans">
  <div class="container">
    <div class="section-head"><h2>One café or twelve</h2></div>
    <div class="pricing grid grid-3">
      <article class="plan card">
        <h3>Solo café</h3>
        <p class="price">$14 <span>a month</span></p>
        <ul class="check">
          <li>Up to 12 staff</li><li>Weekly rota and swaps</li><li>CSV hours export</li>
        </ul>
        <a class="btn btn--quiet btn--block" href="#signup">Start Solo</a>
      </article>
      <article class="plan card chunky-card chunky-card--yellow">
        <span class="badge">Most cafés pick this</span>
        <h3>Group of three</h3>
        <p class="price">$32 <span>a month</span></p>
        <ul class="check">
          <li>Three cafés, one login</li><li>Shared staff who cover two sites</li><li>Payroll CSV per café</li>
        </ul>
        <a class="btn btn--primary btn--block" href="#signup">Start Group</a>
      </article>
      <article class="plan card">
        <h3>Bakery chain</h3>
        <p class="price">$98 <span>a month</span></p>
        <ul class="check">
          <li>Up to ten sites</li><li>Regional manager view</li><li>Phone support until 8pm</li>
        </ul>
        <a class="btn btn--quiet btn--block" href="#signup">Talk to us</a>
      </article>
    </div>
  </div>
</section>
```

Three plans, ascending price, three to five short lines each. The recommendation is a badge, not a
shouting colour.

**Never:** a plan whose price says only "Contact us" while the other two are numbers. Give a range or
a starting figure.

---

## 9. Quote card with a real detail

**Job:** corroborate the claim with one named person. **Anchor:** `quote` on `chunky-card--mint`.
**Mobile:** attribution stacks under the quote.

```html
<section class="section-sm">
  <div class="container">
    <blockquote class="quote chunky-card chunky-card--mint">
      <p>"We published the rota on Sunday night and by Monday breakfast two swaps had sorted themselves out. I have not written the rota out on paper since March."</p>
      <footer>Ines Duarte, owner, Marlow's on Bridge Street</footer>
    </blockquote>
  </div>
</section>
```

A quotable quote contains a before and an after. Attribution names the person, the business and the
place, all three.

**Never:** "A happy customer", and never a last name that appears nowhere else on the site.

---

## 10. Name strip in a marquee

**Job:** show who is already here without "trusted by thousands". **Anchor:** `marquee` row of
`sticker` names. **Mobile:** speed halves; the row pauses on hover and on focus.

```html
<section class="section-sm" aria-label="Partner shelters">
  <div class="container">
    <p class="muted">Fostered with</p>
    <div class="marquee">
      <span class="sticker sticker--mint">Mill Lane</span>
      <span class="sticker sticker--sky">Barrow Pound</span>
      <span class="sticker sticker--yellow">Hollow Farm</span>
      <span class="sticker sticker--pink">St Anne's</span>
      <span class="sticker sticker--mint">Copperfield</span>
    </div>
  </div>
</section>
```

The duplicated set that makes the loop seamless carries `aria-hidden="true"`.

**Never:** putting the only path to a needed link inside a marquee; moving targets are hard to click
and harder to focus.

---

## 11. FAQ accordion

**Job:** remove the last three objections without making a visitor read an essay. **Anchor:** plain
`acc`, no chunky card. **Mobile:** same markup; `<details>` does the work.

```html
<section class="section" id="faq">
  <div class="container stack">
    <div class="section-head"><h2>Questions people ask before Sunday</h2></div>
    <div class="acc">
      <details>
        <summary>What does adoption cost?</summary>
        <p>£45 covers the vet check and the microchip. The trial weekend is free, and the fee is refunded if the match does not settle within a month.</p>
      </details>
      <details>
        <summary>Can I adopt if I rent?</summary>
        <p>Yes, if your landlord agrees in writing. We send a one-page form to them directly.</p>
      </details>
      <details>
        <summary>Do any of the dogs live with cats?</summary>
        <p>Tofu does. Each card lists the animals a dog has already met, so nothing is a surprise.</p>
      </details>
    </div>
  </div>
</section>
```

Answers start with the direct answer ("£45 covers…", "Yes, if…"), then one sentence of detail.

**Never:** an FAQ that repeats the pricing section word for word, or an answer that ends in a link
instead of a fact.

---

## 12. Objection band with a checklist

**Job:** handle a worry specific to the category. **Anchor:** `chunky-card--sky` with a `check` list.
**Mobile:** checklist stacks with 12px between items.

```html
<section class="section">
  <div class="container">
    <div class="chunky-card chunky-card--sky">
      <h2>"Will my child see adverts?"</h2>
      <p>Sprout has no adverts, no chat and no in-app purchases. Here is exactly what a nine-year-old sees.</p>
      <ul class="check">
        <li>Three jars and a running total</li>
        <li>One savings goal they chose themselves</li>
        <li>A "ask a grown-up" button that emails whoever is on the family account</li>
        <li>Nothing else, on any screen</li>
      </ul>
    </div>
  </div>
</section>
```

The heading is the objection in the visitor's own words, in quotes. The checklist answers it in
details a parent can check.

**Never:** answering a fear with a feature name they cannot picture ("Privacy-first architecture").

---

## 13. Before and after pair

**Job:** make a change visible without a video. **Anchor:** `grid grid-2`; left plain card, right
`chunky-card--mint`. **Mobile:** both stacked, labels above each.

```html
<section class="section">
  <div class="container">
    <div class="section-head"><h2>Same kitchen, one box later</h2></div>
    <div class="grid grid-2">
      <div class="card">
        <span class="badge">Before</span>
        <h3>Nine half-used jars</h3>
        <p>Three substitutions, a shop halfway through, and the bay leaf nobody owns.</p>
      </div>
      <div class="card chunky-card chunky-card--mint">
        <span class="badge">After</span>
        <h3>Twelve ingredients, one card</h3>
        <p>Everything measured to the gram. The miso comes in a 30g jar that fits in a drawer.</p>
      </div>
    </div>
  </div>
</section>
```

The after side must list a concrete difference, not a feeling. The before side describes a routine
the reader recognises without being insulted.

**Never:** shaming the reader's current habit.

---

## 14. Data strip with a single chart

**Job:** make one measurement legible at a glance. **Anchor:** `panel` with an inline SVG chart
drawn in `currentColor`. **Mobile:** chart shrinks; the caption repeats the number in words.

```html
<section class="section-sm">
  <div class="container">
    <div class="panel stack">
      <h2>Repairs that kept a thing out of landfill</h2>
      <p><strong>74</strong> repairs in 2026, with <strong>61%</strong> of items still in use six months later.</p>
      <p class="muted">Bar heights are monthly counts, January to October.</p>
    </div>
  </div>
</section>
```

Charts live in `references/data-viz.md`; copy a sparkline or bar pattern from there and keep the
caption as a sentence with the number in it, because some visitors read the text first.

**Never:** a chart with no textual value, and never a chart scaled to look dramatic when the change
is one percent.

---

## 15. Room or channel directory

**Job:** show the shape of a community at a glance. **Anchor:** `grid grid-3` of small cards with a
`dot` and a member count. **Mobile:** one column; counts move into the subtitle line.

```html
<section class="section">
  <div class="container">
    <div class="section-head"><h2>Eight rooms on the noticeboard</h2></div>
    <div class="grid grid-3">
      <article class="card chunky-hover">
        <h3><span class="dot"></span> Borrow &amp; Lend</h3>
        <p>Ladders, drills and a carpet cleaner, lent on trust. 214 members</p>
      </article>
      <article class="card chunky-hover">
        <h3><span class="dot"></span> Lost cats</h3>
        <p>41 cats found and returned since January. 380 members</p>
      </article>
      <article class="card chunky-hover">
        <h3><span class="dot"></span> Compost rota</h3>
        <p>Two wheelie bins, one shared key, a Tuesday pickup. 96 members</p>
      </article>
    </div>
  </div>
</section>
```

Every room card carries one number and one object. The `dot` marks status, not a bullet.

**Never:** listing rooms with no evidence of activity; an empty-looking room is worse than no room.

---

## 16. Event table with RSVP buttons

**Job:** turn interest into a date in a calendar. **Anchor:** `table-wrap` with `status` badges and
`btn--sm`. **Mobile:** table scrolls; the RSVP button stays in the last cell.

```html
<section class="section" id="events">
  <div class="container stack">
    <div class="section-head"><h2>Next three things</h2></div>
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Event</th><th scope="col">When</th><th scope="col">Spots</th><th scope="col">RSVP</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">Ledger repair night</th>
            <td>14 Nov, 7pm</td>
            <td><span class="status status--ok">6 left</span></td>
            <td><button class="btn btn--sm" type="button" data-rsvp="off">I'll come</button></td>
          </tr>
          <tr>
            <th scope="row">Seed swap</th>
            <td>17 Nov, 11am</td>
            <td><span class="status status--warn">Waitlist</span></td>
            <td><button class="btn btn--sm" type="button" data-rsvp="off">Join waitlist</button></td>
          </tr>
          <tr>
            <th scope="row">Coat exchange</th>
            <td>23 Nov, 2pm</td>
            <td><span class="status status--ok">20 left</span></td>
            <td><button class="btn btn--sm" type="button" data-rsvp="off">I'll come</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
```

Status language is plain: "6 left", "Waitlist", "Full". The button label matches the action exactly.

**Never:** a table that puts a button in a cell with no column heading.

---

## 17. Timeline of a thing that happened

**Job:** show a process over time, not a sequence of steps. **Anchor:** `dl` inside a `panel`, dates
in `code`. **Mobile:** dates above each entry instead of beside.

```html
<section class="section">
  <div class="container">
    <div class="panel">
      <h2>From enquiry to bench</h2>
      <dl class="dl">
        <dt><code>9 Nov</code> Booked</dt>
        <dd>A lamp, a slot at 11:30, and a note: "flickers when warm".</dd>
        <dt><code>12 Nov</code> Matched</dt>
        <dd>Ron takes valves and radios; he emailed before the weekend to ask for a photo of the plug.</dd>
        <dt><code>16 Nov</code> Repaired</dt>
        <dd>New switch and a cloth lead, £4.20 in parts, 25 minutes on the bench.</dd>
      </dl>
    </div>
  </div>
</section>
```

Use `dl` when key and value are natural pairs. Dates are content, so they are real dates, not
"Day 1".

**Never:** a fake timeline that begins before the visitor arrived unless the history is both real
and useful.

---

## 18. Product card grid with stock hints

**Job:** sell objects with enough detail that clicking feels safe. **Anchor:** `grid grid-3`,
`chunky-hover`, one `badge` for low stock. **Mobile:** two columns at 520px, one below 380px.

```html
<section class="section" id="this-week">
  <div class="container">
    <div class="grid grid-3">
      <article class="card chunky-hover" data-craft="ceramics">
        <span class="badge">3 left</span>
        <h3>Soot Jam bowl</h3>
        <p>Stoneware, 18cm, glazed in a smoke grey that darkens with use.</p>
        <p><strong>$34</strong> · Wren Pottery</p>
      </article>
      <article class="card chunky-hover" data-craft="textiles">
        <h3>Linen tea towel</h3>
        <p>Washed twice before it ships so it hangs soft from the first day.</p>
        <p><strong>$18</strong> · Hearth &amp; Reed</p>
      </article>
      <article class="card chunky-hover" data-craft="wood">
        <span class="badge">Maker's pick</span>
        <h3>Beech spatula</h3>
        <p>Hand-shaped, oiled with food-safe walnut oil, 32cm long.</p>
        <p><strong>$14</strong> · Bide Studio</p>
      </article>
    </div>
  </div>
</section>
```

One badge per card at most. Stock hints use a real count, and price and maker sit together.

**Never:** a product card whose only text is a name and a price; buyers need one material fact.

---

## 19. Booking form inside a panel

**Job:** collect the three things needed to confirm a slot. **Anchor:** `panel` with `field`,
`input`, `select` and a polite summary line. **Mobile:** fields full width, summary above submit.

```html
<form class="panel stack" id="bench-form" action="#confirm" method="post">
  <h2>Book a bench</h2>
  <div class="field">
    <label for="item">What are you bringing?</label>
    <input class="input" id="item" name="item" placeholder="A desk lamp that flickers" required>
    <p class="hint" id="item-hint">Clothing, small appliances and bikes are all fine.</p>
  </div>
  <div class="field">
    <label for="slot">Which slot?</label>
    <select class="select" id="slot" name="slot" required>
      <option value="">Choose a time</option>
      <option value="10:00">Saturday 9 Nov, 10:00</option>
      <option value="11:30">Saturday 9 Nov, 11:30</option>
      <option value="13:00">Saturday 9 Nov, 13:00</option>
    </select>
  </div>
  <p class="muted" id="bench-summary" aria-live="polite">Add the item and a slot and we will put you on the bench list.</p>
  <button class="btn btn--primary" type="submit">Save my slot</button>
</form>
```

Placeholders show an example value; labels stay visible. The summary is a polite live region.

**Never:** a placeholder used as the only label, and never a select whose first option is already a
real choice.

---

## 20. Closing band with one action

**Job:** end the page on a single next step. **Anchor:** `chunky-card--mint` in `section-sm`.
**Mobile:** button goes `btn--block`.

```html
<section class="section-sm" id="closing">
  <div class="container">
    <div class="chunky-card chunky-card--mint">
      <span class="sticker sticker--sky">Every Sunday</span>
      <h2>Sunday walks start at ten.</h2>
      <p>Nine shelters, twelve dogs this week, and a gate that opens at 9:45.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="#match-form">Get my match</a>
        <a class="btn btn--quiet" href="#faq">Read the FAQ</a>
      </div>
    </div>
  </div>
</section>
```

The closing band repeats the hero's action in the same words so the page reads as one promise.

**Never:** a second, competing primary action in the closing band, and never a closing band before
the FAQ has answered the obvious questions.

---

## Selection guide

| Page type | Sections in order | Total height at 1280px |
|---|---|---|
| Long landing page | 1, 2, 4, 5, 9, 8, 11, 20 | 3,100–3,800px |
| Small product page | 1, 3, 18, 9, 20 | 1,600–2,000px |
| Community page | 1, 15, 16, 9, 21 | 1,800–2,200px |
| Service booking page | 1, 12, 19, 17, 20 | 1,900–2,400px |
| Pricing-first page | 1, 8, 7, 9, 11, 20 | 2,300–2,800px |

Pick five to eight sections. A page with twelve sections is a page nobody finishes.

---

## 21. Pricing objection answer in plain words

**Job:** answer "why does it cost that" before a visitor scrolls away. **Anchor:** `panel` with a
`facts` row. **Mobile:** facts stack one per line.

```html
<section class="section-sm">
  <div class="container">
    <div class="panel">
      <h2>Where the $14 goes</h2>
      <div class="facts">
        <div class="fact"><strong>$7</strong><span>hosting and text messages</span></div>
        <div class="fact"><strong>$5</strong><span>two people answering support email</span></div>
        <div class="fact"><strong>$2</strong><span>card fees and the odd refund</span></div>
      </div>
      <p class="muted">No investors, no growth team, no plans to charge for swaps later.</p>
    </div>
  </div>
</section>
```

Breaking a price into three honest parts removes the suspicion that a small tool is overcharging.
Keep the parts adding up to the whole.

**Never:** a breakdown that silently leaves out margin. If you will not say what you keep, do not
show a breakdown at all.

---

## 22. Progress panel for a long setup

**Job:** tell someone how far through a setup they are and what is left. **Anchor:** `panel` with
`progress` and a `steps` list. **Mobile:** progress bar above the list.

```html
<section class="section">
  <div class="container">
    <div class="panel stack">
      <h2>Your café is 60% set up</h2>
      <div class="progress" role="img" aria-label="Setup 3 of 5 steps complete"><span style="width:60%"></span></div>
      <ol class="steps">
        <li><strong>Staff list</strong> <span>9 people added</span></li>
        <li><strong>Opening hours</strong> <span>7:30 to 16:00, Monday to Saturday</span></li>
        <li><strong>Shift rules</strong> <span>Max five closes each, every third weekend off</span></li>
        <li><strong>Pay rates</strong> <span>Not yet — takes about four minutes</span></li>
        <li><strong>Publish the first rota</strong> <span>Unlocks after pay rates</span></li>
      </ol>
      <a class="btn btn--primary" href="#pay-rates">Add pay rates</a>
    </div>
  </div>
</section>
```

The heading carries the percentage in words and the bar carries it visually. Completed steps state
the value that was saved, not a tick.

**Never:** a progress bar that does not match the list count, and never a bar at 100% while a step
is still open.

---

## 23. Searchable reference list

**Job:** let someone find one entry among a dozen. **Anchor:** `panel` with `search` plus a result
count in a polite live region. **Mobile:** the field is full width, results stack.

```html
<section class="section" id="guide">
  <div class="container">
    <div class="panel stack">
      <h2>Pocket guide: twelve shore creatures</h2>
      <div class="field">
        <label for="guide-search">Find a creature</label>
        <input class="search" id="guide-search" name="q" type="search" placeholder="limpet, crab, wrack">
      </div>
      <p class="muted" id="guide-count" aria-live="polite">12 of 12 creatures</p>
      <ul class="stack">
        <li data-creature="limpet"><strong>Limpet</strong> — clamp on a rock and count them in one square.</li>
        <li data-creature="shore crab"><strong>Shore crab</strong> — green, five spines each side, hides under weed.</li>
        <li data-creature="bladder wrack"><strong>Bladder wrack</strong> — olive brown with paired air bladders.</li>
      </ul>
    </div>
  </div>
</section>
```

Entries are in the HTML from the start, so the list is useful with JavaScript off; the field only
narrows it.

**Never:** a search box that queries a server for twelve items, and never a result count that
changes with no live region.

---

## 24. Weekly schedule block

**Job:** show when a place is open in a way that is readable on a phone. **Anchor:** `table-wrap`
with a `dl` fallback. **Mobile:** the table scrolls; today's row is marked with `status--ok`.

```html
<section class="section" id="hours">
  <div class="container">
    <div class="panel">
      <h2>Opening hours at 34 Bridge Street</h2>
      <div class="table-wrap">
        <table class="table">
          <caption class="muted">Kitchen stops at 15:30, coffee until close.</caption>
          <thead><tr><th scope="col">Day</th><th scope="col">Open</th><th scope="col">Note</th></tr></thead>
          <tbody>
            <tr><th scope="row">Monday</th><td>7:30 – 16:00</td><td><span class="status status--ok">Today</span></td></tr>
            <tr><th scope="row">Tuesday</th><td>7:30 – 16:00</td><td>Bread day</td></tr>
            <tr><th scope="row">Wednesday</th><td>7:30 – 16:00</td><td>Closed for stocktake at 14:00</td></tr>
            <tr><th scope="row">Thursday</th><td>7:30 – 16:00</td><td>Rota published tonight</td></tr>
            <tr><th scope="row">Friday</th><td>7:30 – 17:00</td><td>Late coffee</td></tr>
            <tr><th scope="row">Saturday</th><td>8:00 – 17:00</td><td>Queue out the door by 10</td></tr>
            <tr><th scope="row">Sunday</th><td>Closed</td><td>See you Monday</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>
```

A `caption` explains the exception in plain words. The note column carries one short detail, not a
paragraph.

**Never:** a table of hours with no exception noted; the exception is the part people actually need.

---

## 25. Two-column contact and address block

**Job:** make it easy to turn up or write in. **Anchor:** `grid grid-2` with a plain `panel` and a
`chunky-card--blush`. **Mobile:** the address card comes second in DOM and second on screen.

```html
<section class="section" id="visit">
  <div class="container">
    <div class="grid grid-2">
      <div class="panel stack">
        <h2>Write to us</h2>
        <dl class="dl">
          <dt>Email</dt><dd>hello@marlowsonbridge.example</dd>
          <dt>Reply time</dt><dd>Same day on weekdays, Monday morning on weekends</dd>
          <dt>Phone</dt><dd>01332 555 0182, 9:00 to 15:00</dd>
        </dl>
        <a class="btn btn--quiet" href="#contact-form">Send a message</a>
      </div>
      <div class="chunky-card chunky-card--blush">
        <span class="sticker sticker--yellow">Look for the green awning</span>
        <h2>Come in</h2>
        <p>34 Bridge Street, Derby DE1 3AB. Ten minutes from the station, two minutes from the market.</p>
        <p class="muted">Step-free entrance on Bridge Lane; the wide door is kept unlocked.</p>
      </div>
    </div>
  </div>
</section>
```

The address card includes one wayfinding detail a map pin cannot give: a landmark, a door, a step.

**Never:** a contact block that lists only a form. Some visitors will never use a form.

---

## Choosing anchors across a page

| Position | Anchor | Why |
|---|---|---|
| First section | Yellow or blush | Warmest first impression; the eye lands on the hero. |
| Mid-page explanation | Mint or sky | Calmer than the hero so long copy stays readable. |
| Proof or pricing | Yellow | Draws the decision point without a second hero. |
| Closing band | Mint | Consistent end to every page in the set. |
| Sticker accents | Any colour except the card's own | Contrast inside the card, never the same colour twice. |

Anchor rotation is the one rule that makes a stack of mochi sections look designed rather than
assembled. Check a page by squinting: no two adjacent blocks should read as the same colour.

---

## Section checklist before shipping a page

| Check | Pass condition |
|---|---|
| One idea per section | The section answers exactly one question from its heading. |
| Heading level | Page has one `h1`; every section starts at `h2`, cards use `h3`. |
| Anchor rotation | No two adjacent sections share a chunky-card colour. |
| Buttons | One primary action per section; every `<button>` has a `type`. |
| Labels | Every input has a visible `<label for>`; hints use `aria-describedby`. |
| Live regions | Counters and summaries that change carry `aria-live="polite"`. |
| Numbers | Every figure is specific, odd and traceable to the same business. |
| Images | Any inline SVG used as content has `role="img"` and a `<title>`. |
| Motion | Sections with `animation:` or `transition:` sit under a reduced-motion block. |
| Width | Nothing fixed wider than 100vw; tables live inside `table-wrap`. |
| Copy | No lorem ipsum, no "content here", no repeated paragraph from another section. |
| Ending | The last section repeats the hero's primary action in the same words. |

## Where these recipes sit in the kit

- `references/playbook-a.md` — how to choose sections for onboarding and ecommerce pages.
- `references/playbook-b.md` — empty states, motion timing and pricing psychology behind recipes 8 and 14.
- `references/pattern-atlas.md` — full page patterns assembled from these sections.
- `references/swipe-file.md` — copy-paste snippets for each part inside a section.
- `references/example-blueprints.md` — ten complete pages that use these recipes in order.
