# Playbook B · hospitality, dining, wine and clubs

> Part of the luxe skill. Read `SKILL.md`, `references/tokens.css`, `references/components.css` first.
> Three parts: **hotels and travel**, **fine dining and reservations**, **wine merchants and private clubs**.
> House names used throughout: Casa do Rio (eight rooms), Mesa Trinta (twelve seats), Fenn & Cask (a cellar),
> The Larch Club (a members' club). They are fictional and consistent across every snippet.

## Contents

| part | section | subject |
|---|---|---|
| one | 1 · the five pages a house needs | nav, rooms, visit, story, questions |
| one | 2 · the room is a paragraph, not a card grid | how a room page is written |
| one | 3 · rates without a booking engine | price lines, seasons, minimum stays |
| one | 4 · the booking enquiry | dates, party, the form fields that matter |
| one | 5 · the availability table | the record a guest actually reads |
| one | 6 · arrival and directions | what to send before the door opens |
| one | 7 · house rules as a table | policies that do not sound like a contract |
| one | 8 · a group of houses | when there are three of them |
| two | 9 · the menu page | courses, type and the 28px rule |
| two | 10 · the tasting menu | with and without the pairing |
| two | 11 · allergens and dietary notes | honest handling, no asterisks |
| two | 12 · the reservation form | time, party, confirmation |
| two | 13 · private dining | the enquiry that is not a booking |
| two | 14 · the calendar of closures | the page that saves the phone call |
| three | 15 · the cellar page | producer, vintage, note, price |
| three | 16 · wine list typography | leaders, columns, the glass price |
| three | 17 · allocations and case sizes | the vocabulary of a merchant |
| three | 18 · the club: dues and nomination | three tiers, one application |
| three | 19 · the members' calendar | events without a login wall |
| three | 20 · member privacy | what a club page may never show |

---

# Part one · hotels and travel

## 1 · the five pages a house needs

Casa do Rio ships seven pages: index, rooms, visit, story, plans, gallery, questions. Every one of them is the
same page with different material. Learn the pattern once:

| page | h1 (the promise) | the one action | the record on it |
|---|---|---|---|
| index | `eight rooms on the river` | `Ask about a night` | rates by season |
| rooms | `the rooms, one by one` | `Enquire` | a table of rooms and rates |
| visit | `the house, the road, the hour` | `Write to the house` | arrival times |
| story | `a house built in 1908` | `See the rooms` | three facts |
| plans | `ways to stay` | `Choose` | three packages |
| gallery | `the house, in twelve plates` | none | captions only |
| questions | `before you come` | `Write to the house` | accordions |

### 1.1 the nav for a house

```html
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="hotel-index.html">Casa do Rio<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="hotel-items.html">Rooms</a>
      <a href="hotel-visit.html">Visit</a>
      <a href="hotel-story.html">Story</a>
      <a href="hotel-join.html">Stay</a>
      <a href="hotel-faq.html">Questions</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--primary btn--sm" href="hotel-visit.html">Ask about a night</a>
    </div>
  </div>
</header>
```

Five links maximum. The word `Book` is allowed once on a hospitality page, in the button, and nowhere else —
the copy says `ask`, `write`, `enquire`, because a house with eight rooms is not processing a transaction at
three in the morning.

### 1.2 the nav word list for hospitality

| use | never use |
|---|---|
| Rooms | Accommodation |
| Visit | Location & Contact |
| Stay | Book Now |
| What we do | Services |
| Questions | FAQ |
| The house | About Us |

### 1.3 the index hero

```html
<section class="container" aria-labelledby="casa-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Casa do Rio · eight rooms, one river</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="casa-h">eight rooms on the <em>river</em></h1>
    <p class="t-lede">A stone house from 1908. Breakfast at the long table, one bell to the kitchen.</p>
    <div class="ctas"><a class="btn btn--primary" href="hotel-visit.html">Ask about a night</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>8</b><span>rooms</span></div>
      <div><b>1908</b><span>the house</span></div>
      <div><b>7 min</b><span>on foot from the bridge</span></div>
    </div>
  </div>
</section>
```

Note the third fact is a walking time, not a star rating. A house quotes distances and dates; a hotel quotes
awards.

### 1.4 the proof strip, rewritten for travel

| fact | good | why |
|---|---|---|
| room count | `8` | scarcity, honestly stated |
| age | `1908` | the building is the product |
| distance | `7 min on foot` | a real measurement |
| breakfast | `07:30–10:00` | a time says more than "complimentary" |
| staff | `3 at the house` | small is the point |
| rating | `4.9 from 2,400 reviews` | a booking site's language, not a house's |

---

## 2 · the room is a paragraph, not a card grid

The common room grid — six cards of equal weight, each with a photograph, a price and a `Book` button — is a
booking site. In this style a room gets a plate, a name, four lines and a rate, and the rooms are stacked in a
list with hairlines between them.

### 2.1 a room, composed

```html
<article class="grid" style="grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:center">
  <div class="plate plate--land">
    <img src="img/room-river.webp" width="1000" height="667"
         alt="A corner room with a brass bed and one window open to the river.">
  </div>
  <div>
    <p class="luxe-label">Room one · south corner</p>
    <h2 class="t-h2" style="margin-top:10px">The river room</h2>
    <p class="t-sm t-muted" style="margin-top:10px">
      A brass bed, a desk by the window, and the sound of water at night.
      Twenty-eight square metres. Bath with a shower over it.
    </p>
    <div class="facts" style="grid-template-columns:repeat(3,1fr);margin-top:24px">
      <div class="fact"><b>28m²</b><span>floor</span></div>
      <div class="fact"><b>1</b><span>double bed</span></div>
      <div class="fact"><b>from $210</b><span>a night</span></div>
    </div>
    <p class="t-xs t-muted" style="margin-top:16px">Two-night minimum, June to September.</p>
  </div>
</article>
```

The grid here is a *local* two-column layout: a 5/7 split with a 48px gap. It is written on the element because
it is a composition, not a component; there is one room article per column and the pattern repeats.

### 2.2 what a room description must contain

| detail | example | why |
|---|---|---|
| orientation | `south corner` | light is a room's first quality |
| bed | `one double, 1.60m` | a measurement, not "king" |
| floor area | `28m²` | an honest number |
| bath | `bath with a shower over it` | no "designer bathroom" |
| a flaw | `the street is quiet except on Fridays` | honesty builds trust faster than praise |
| what is not there | `no television` | a house that has no TV says so proudly |
| rate | `from $210 a night` | one number, one unit |

### 2.3 the four-line room rule

1. First line: the bed and the light.
2. Second line: the measurement and the bath.
3. Third line: one flaw.
4. Fourth line: the rate and the minimum, if any.

No fifth line. No list of amenities with tick marks. The amenities go in one sentence in the questions page:

```html
<p class="t-sm t-muted" style="margin-top:12px">
  Every room has linen, a kettle, a desk, a chair and a window that opens.
  Breakfast is at the long table from 07:30.
</p>
```

### 2.4 the amenities sentence instead of a tick list

| tick list (do not) | sentence (do) |
|---|---|
| `Free Wi-Fi · TV · Air conditioning · Hair dryer` | `Wi-Fi is on the side-table card; there is no television.` |
| `Complimentary breakfast` | `Bread, cheese, fruit and coffee at the long table, 07:30 to 10:00.` |
| `Parking available` | `Two spaces in the yard; tell us the week before.` |
| `Pet friendly` | `One small dog is welcome in the yard room, $20 a night.` |

A tick list promises; a sentence informs. The visitor remembers the sentence.

---

## 3 · rates without a booking engine

A house with eight rooms publishes a rate table and takes the request by mail. The table does the work a
booking engine would do, without the furniture.

### 3.1 the rate table

```html
<div class="card">
  <div class="card__head">
    <div>
      <h2 id="rates-h" class="card__title">Rates, 2027</h2>
      <p class="card__meta">per night · breakfast included · taxes shown separately</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="hotel-visit.html">Ask about a night</a>
  </div>
  <div class="table-wrap">
    <table class="table luxe-table">
      <caption>Quiet season is November to March. Two-night minimum in the summer.</caption>
      <thead>
        <tr>
          <th scope="col">Room</th>
          <th scope="col">Sleeps</th>
          <th scope="col" class="num">Quiet</th>
          <th scope="col" class="num">Summer</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>The river room</strong><br><span class="t-xs t-muted">south corner, 28m²</span></td><td>2</td><td class="num">$190</td><td class="num">$240</td></tr>
        <tr><td><strong>The yard room</strong><br><span class="t-xs t-muted">ground floor, a door to the yard</span></td><td>2</td><td class="num">$170</td><td class="num">$215</td></tr>
        <tr><td><strong>The attic</strong><br><span class="t-xs t-muted">two beds, a skylight</span></td><td>3</td><td class="num">$230</td><td class="num">$285</td></tr>
        <tr><td><strong>The whole house</strong><br><span class="t-xs t-muted">eight rooms, the kitchen included</span></td><td>16</td><td class="num">$1,480</td><td class="num">$1,760</td></tr>
      </tbody>
      <tfoot>
        <tr><td>Every stay</td><td>2–16</td><td class="num">min 2 nights</td><td class="num">min 2 nights</td></tr>
      </tfoot>
    </table>
  </div>
</div>
```

### 3.2 rate table rules

| rule | why |
|---|---|
| two price columns, never five | quiet and summer are the only seasons a small house has |
| a unit in the caption | `per night · breakfast included · taxes shown separately` |
| rows ordered by price | the reader scans for the number, not the name |
| the whole house is a row, not a separate page | it is a fact about the house |
| no strikethrough, no `was $340` | a house does not discount |
| no currency switcher | one currency, stated in the caption |
| taxes stated once, honestly | `+ 6% municipal tax` in the caption, not buried |

### 3.3 when the rates differ by length of stay

A house that discounts a week has two rows of numbers, not a percentage badge. Percentages say "sale".

```html
<div class="dl" style="margin-top:18px">
  <dt>Two to four nights</dt><dd>the nightly rate</dd>
  <dt>Five to seven nights</dt><dd>nightly rate less 10%</dd>
  <dt>The whole house</dt><dd>quoted by week, Saturday to Saturday</dd>
  <dt>Closed</dt><dd>the two weeks either side of the new year</dd>
</div>
```

### 3.4 the rate block on a room page

```html
<p class="luxe-label" style="margin-top:18px">From $190</p>
<p class="t-xs t-muted" style="margin-top:6px">Quiet season, two nights, breakfast at the long table.</p>
```

Two lines. The rate is a label, the qualifier is small text. No button — the room section has one enquiry
button above, and repeating it on each room is the card grid again with fewer cards.

### 3.5 what never goes on a rate table

- a green sale badge
- a `Save 20%` column
- a crossed-out number
- a review score
- a `only 2 left` line (there are eight rooms; the visitor knows)
- a row of card payment logos

---

## 4 · the booking enquiry

A house with eight rooms takes a request and answers by hand within a day. The form therefore asks five things
and no more, and it says what happens after.

### 4.1 the form

```html
<form class="card" id="enquiry" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">Ask about a night</h2>
      <p class="card__meta">answered by hand · usually within a day</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="arrive">Arrival</label>
        <input class="input" type="date" id="arrive" name="arrive" required aria-describedby="arrive-hint">
        <p class="field__hint" id="arrive-hint">The first night you would like.</p>
      </div>
      <div class="field">
        <label class="field__label" for="nights">Nights</label>
        <select class="select" id="nights" name="nights">
          <option value="2">Two</option>
          <option value="3">Three</option>
          <option value="4">Four</option>
          <option value="5">Five</option>
          <option value="7">A week</option>
        </select>
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="guests">Guests</label>
        <select class="select" id="guests" name="guests">
          <option value="1">One</option>
          <option value="2" selected>Two</option>
          <option value="3">Three</option>
          <option value="4">Four</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="room">Room</label>
        <select class="select" id="room" name="room">
          <option value="any">Any room</option>
          <option value="river">The river room</option>
          <option value="yard">The yard room</option>
          <option value="attic">The attic</option>
          <option value="house">The whole house</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="email">Email</label>
      <input class="input" type="email" id="email" name="email" required
             autocomplete="email" aria-describedby="email-hint">
      <p class="field__hint" id="email-hint">One reply, from the house, not a newsletter.</p>
    </div>
    <div class="field">
      <label class="field__label" for="note">Anything we should know</label>
      <textarea class="textarea" id="note" name="note" rows="3"
                aria-describedby="note-hint"></textarea>
      <p class="field__hint" id="note-hint">Hours of arrival, a bed for a child, a dog, an allergy.</p>
    </div>
    <p class="field__error" id="form-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">No card is taken here. The house confirms by email.</p>
    <button class="btn btn--primary" type="submit">Send the enquiry</button>
  </div>
</form>
```

### 4.2 why these five fields

| field | why it is in | why nothing else is |
|---|---|---|
| arrival date | the only hard fact | a `departure` field duplicates `nights` |
| nights | a select is faster than a second date | a second calendar is two chances to fail |
| guests | the house must know the bed | a child count is a note, not a field |
| room | a preference, not a promise | a room *assignment* is the house's job |
| email | the reply channel | no phone field; a call at 22:00 is not a service |
| note | every exception | a character counter on a request box is a booking site |

No `name` field on a first enquiry. The house learns the name from the reply. This is the most
counter-intuitive field decision in the style and it works: it removes a field and slows nothing.

### 4.3 the confirmation state

On submit, the form is replaced by an inline confirmation — not a toast, because the visitor's attention is
already here.

```html
<div class="alert alert--ok" role="status" id="sent" hidden>
  <div>
    <p><strong>Thank you.</strong> Casa do Rio has your dates and will reply by email within a day.</p>
    <p class="t-xs t-muted" style="margin-top:6px">
      If you have not heard by tomorrow evening, write again; sometimes the reply hides in spam.
    </p>
  </div>
</div>
```

### 4.4 the validation script

```js
const form = document.getElementById('enquiry');
const err  = document.getElementById('form-error');
const sent = document.getElementById('sent');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const arrive = form.elements.arrive;
  const email  = form.elements.email;
  err.textContent = '';
  err.classList.remove('is-shown');

  if (!arrive.value) {
    err.textContent = 'Choose an arrival date, or write to the house instead.';
    err.classList.add('is-shown');
    arrive.setAttribute('aria-invalid', 'true');
    arrive.focus();
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value)) {
    err.textContent = 'That email address does not look complete.';
    err.classList.add('is-shown');
    email.setAttribute('aria-invalid', 'true');
    email.focus();
    return;
  }
  form.hidden = true;
  sent.hidden = false;
  sent.scrollIntoView({ block: 'center' });
});
```

Note the error copy: it names the fix and offers an alternative, never the word "invalid". And the message a
visitor reads never contains the word "error".

### 4.5 the busy state that is not a trap

```html
<button class="btn btn--primary" type="submit" aria-busy="false">Send the enquiry</button>
```

On a slow connection the button goes busy rather than disabled:

```css
.btn[aria-busy="true"]::before{
  content: "";
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 650ms linear infinite;
}
@media (prefers-reduced-motion: reduce){
  .btn[aria-busy="true"]::before{ animation: none; opacity: .6; }
}
```

A disabled button gives no reason; a busy button says the house has received it.

---

## 5 · the availability table

Even a house with eight rooms has a week that fills. Publish the week as a table rather than an interactive
calendar: it is honest, fast, and works on a phone in a train tunnel.

### 5.1 a week of rooms

```html
<div class="table-wrap card">
  <table class="table luxe-table table--compact">
    <caption>Casa do Rio · the week of 14 to 20 June 2027 · a filled dot means the room is free.</caption>
    <thead>
      <tr>
        <th scope="col">Room</th>
        <th scope="col">14</th>
        <th scope="col">15</th>
        <th scope="col">16</th>
        <th scope="col">17</th>
        <th scope="col">18</th>
        <th scope="col">19</th>
        <th scope="col">20</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>River</td><td><i class="dot"></i><span class="sr-only">taken</span></td><td><i class="dot"></i><span class="sr-only">taken</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot"></i><span class="sr-only">taken</span></td><td><i class="dot"></i><span class="sr-only">taken</span></td></tr>
      <tr><td>Yard</td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot"></i><span class="sr-only">taken</span></td><td><i class="dot"></i><span class="sr-only">taken</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td></tr>
      <tr><td>Attic</td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td><td><i class="dot dot--ok"></i><span class="sr-only">free</span></td></tr>
    </tbody>
  </table>
</div>
```

### 5.2 the dot needs a word

A dot alone is a colour-only signal, which fails WCAG 1.4.1. Every dot takes an `.sr-only` word, and the table
gets a legend below it:

```html
<p class="t-xs t-muted" style="margin-top:10px">
  A hollow gold dot is a room taken; a filled olive dot is a room free.
  The table is updated each Monday morning; a room can still go between updates.
</p>
```

### 5.3 the word instead of the dot, when the table is central

| signal | colour only | best |
|---|---|---|
| taken | a dark dot | `Taken` in `--muted`, no dot |
| free | a gold dot | `Free` in `--ok` |
| held | a grey dot | `Held until Thursday` |

### 5.4 the held row

A room held for a visitor who has enquired should say so, with the day the hold ends:

```html
<tr>
  <td><strong>River</strong><br><span class="t-xs t-muted">held until Thursday</span></td>
  <td colspan="7"><span class="status status--warn"><i class="dot dot--warn"></i>Held for an enquiry of 9 June</span></td>
</tr>
```

### 5.5 the availability table's three rules

1. One week at a time. A month grid is a booking engine.
2. The caption carries the dates and the meaning of the dots.
3. It is a static table; the script that updates it belongs to the house's inbox, not the page.

---

## 6 · arrival and directions

The visit page is the most-read page of any small house after the rates. Write it as if the visitor arrives
tired, at dusk, in a car with no signal.

### 6.1 the visit page, in order

```html
<section class="section container" aria-labelledby="visit-h">
  <div class="section-head">
    <p class="t-label">Visit</p>
    <h2 id="visit-h" class="t-h2">the house, the road, the hour</h2>
  </div>
  <div class="grid grid-2" style="gap:48px;align-items:start">
    <dl class="dl">
      <dt>Address</dt><dd>Rua do Cais 14, 4050 Porto</dd>
      <dt>On foot</dt><dd>7 minutes from the bridge, downhill</dd>
      <dt>By car</dt><dd>Two spaces in the yard; tell us the week before</dd>
      <dt>By train</dt><dd>Campanhã, then a taxi of about twelve minutes</dd>
      <dt>Arrival</dt><dd>15:00 onward. Earlier, leave the bags in the hall</dd>
      <dt>Departure</dt><dd>By 11:00. Later is fine if the room is free that night</dd>
    </dl>
    <div class="stack">
      <div class="panel">
        <p class="luxe-label">If you are late</p>
        <p class="t-sm" style="margin-top:8px">Write to the house before 20:00. The door is kept on the latch
          and a note is left on the hall table with your name on it.</p>
      </div>
      <div class="panel">
        <p class="luxe-label">If you drive</p>
        <p class="t-sm" style="margin-top:8px">The street is one-way from the river. Turn at the green door,
          not the church; the satnav has the last word wrong.</p>
      </div>
    </div>
  </div>
</section>
```

### 6.2 the `.dl` for facts a visitor needs

`.dl` is a two-column definition list in tokens.css: `max-content` for the term, `1fr` for the value. It is the
right component for arrival details because a list of *labels* and *answers* is what a visitor is scanning for.

| term | value | why it is a term |
|---|---|---|
| Address | the street, the postcode | the one thing they will paste into a map |
| On foot | 7 minutes from the bridge, downhill | the hill matters |
| By car | two spaces, tell us the week before | scarcity, stated |
| By train | the station name and the taxi time | the station is not the city |
| Arrival | a time and an exception | one hour of grace |
| Departure | a time and an exception | the visitor will ask |

### 6.3 the map, without a map

An embedded map is a third-party script, a cookie and a grey rectangle on a warm page. This style uses an
address and one plain link:

```html
<p class="t-sm">
  <a class="link-arrow" href="https://www.openstreetmap.org/?mlat=41.1408&amp;mlon=-8.6107#map=17/41.1408/-8.6107">
    Open the street in a map <span aria-hidden="true">→</span>
  </a>
</p>
```

If a real map is required, frame it like a plate:

```css
.map-frame{
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);
  overflow: hidden;
  background: var(--bg-2);
  aspect-ratio: 3 / 2;
}
.map-frame iframe{
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
```

The iframe takes a `title` attribute and `loading="lazy"`. Without a title it is an unnamed frame and screen
readers announce nothing useful.

### 6.4 the arriving-by-night block

```html
<div class="alert alert--warn" role="note">
  <div>
    <p><strong>The bell does not ring after 22:00.</strong> The house is asleep. Knock at the green door;
      the light is left on in the hall.</p>
  </div>
</div>
```

One alert per visit page, at most. Two alerts and the page sounds like a warning sign.

---

## 7 · house rules as a table

Policies are the place where a warm page goes cold. A table keeps them scannable without turning them into a
contract.

### 7.1 the policy table

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>House rules, stated once. Anything not here is a conversation.</caption>
    <thead>
      <tr><th scope="col">Matter</th><th scope="col">The house</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Children</strong></td><td>Welcome. A cot is $15 a night; the attic takes two.</td></tr>
      <tr><td><strong>Dogs</strong></td><td>One small dog in the yard room, $20 a night. Not in the dining room.</td></tr>
      <tr><td><strong>Smoking</strong></td><td>In the yard only. A night's rate is charged for smoke in a room.</td></tr>
      <tr><td><strong>Breakfast</strong></td><td>07:30 to 10:00 at the long table. Earlier by arrangement.</td></tr>
      <tr><td><strong>Payment</strong></td><td>By transfer on the morning of departure. No card terminal.</td></tr>
      <tr><td><strong>Cancellation</strong></td><td>Free to seven days before. Inside seven days, half the stay.</td></tr>
      <tr><td><strong>Quiet</strong></td><td>After 23:00 the courtyard is closed. The house is a place to sleep.</td></tr>
    </tbody>
  </table>
</div>
```

### 7.2 the policy table's voice

| the contract voice | the house voice |
|---|---|
| Guests are liable for any damage caused. | Damage is charged at cost; we will show you the receipt. |
| No pets permitted on the premises. | One small dog, in the yard room. |
| Check-out is strictly at 11:00. | By 11:00, unless the room is free that night. |
| The hotel reserves the right to refuse service. | The house has eight rooms and a right to be asleep. |
| Management accepts no responsibility for valuables. | There is no safe. Do not leave a passport in a beach bag. |

Every rule in the right column answers the question the visitor actually had. None of them threatens.

### 7.3 the cancellation block as prose, when it matters

A cancellation term is the one policy a visitor reads twice. Put it above the table, in prose, with the numbers
in the same sentence:

```html
<div class="panel">
  <p class="luxe-label">Cancellation</p>
  <p class="t-sm" style="margin-top:8px">
    Free to change or cancel up to seven days before arrival. Inside seven days the house keeps half the stay,
    because a room left empty in a house of eight is a week's wage for someone.
  </p>
  <p class="t-xs t-muted" style="margin-top:8px">
    The house has never charged it. We would rather you wrote.
  </p>
</div>
```

### 7.4 where the table goes

The policy table belongs on the questions page, not on the index. On the visit page, put the two rules a
visitor needs on the day: arrival time and the door. Everything else lives with the questions, linked from the
footer as `Questions`.

---

## 8 · a group of houses

A small group — three houses, one owner — does not get three brands. It gets one page with a table of houses
and one enquiry form.

### 8.1 the houses table

```html
<div class="table-wrap card">
  <table class="table luxe-table">
    <caption>Three houses, one telephone, one reply.</caption>
    <thead>
      <tr><th scope="col">House</th><th scope="col">Where</th><th scope="col">Rooms</th><th scope="col" class="num">From</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Casa do Rio</strong><br><span class="t-xs t-muted">a stone house on the river</span></td><td>Porto</td><td>8</td><td class="num">$190</td></tr>
      <tr><td><strong>Casa do Monte</strong><br><span class="t-xs t-muted">a farmhouse above the vines</span></td><td>Douro</td><td>6</td><td class="num">$210</td></tr>
      <tr><td><strong>Casa da Praia</strong><br><span class="t-xs t-muted">a low house facing the sea</span></td><td>Comporta</td><td>4</td><td class="num">$260</td></tr>
    </tbody>
  </table>
</div>
```

### 8.2 the one-form rule for a group

One form, and a `house` select with a `No preference` option. Do not build three forms, and do not build a form
that asks which house *after* asking for dates. The order matters: house, then dates.

```html
<div class="field">
  <label class="field__label" for="house">Which house</label>
  <select class="select" id="house" name="house">
    <option value="any">No preference</option>
    <option value="rio">Casa do Rio, Porto</option>
    <option value="monte">Casa do Monte, Douro</option>
    <option value="praia">Casa da Praia, Comporta</option>
  </select>
  <p class="field__hint" id="house-hint">If one is full we will say so and suggest another.</p>
</div>
```

### 8.3 one page per house or one page for three

| scale | structure |
|---|---|
| one house | a page per subject: rooms, visit, story, questions |
| two houses | one shared index, one subpage per house, one shared visit page |
| three to five houses | one index with the houses table, one page per house, one shared questions page |
| six or more | the group is a brand now — this style stops being a good fit |

The signal that a group has outgrown the style is not the count of houses; it is the arrival of a marketing
department that wants a page per campaign.

---

# Part two · fine dining and reservations

## 9 · the menu page

A menu in this style is a column of courses with hairlines between them, prices right-aligned in tabular
figures, and nothing else. No food photography on the menu page, no `Our Story` block, no awards.

### 9.1 the menu page structure

```html
<section class="section container" aria-labelledby="menu-h">
  <div class="section-head">
    <p class="t-label">The menu · 14 June 2027</p>
    <h2 id="menu-h" class="t-h2">cooked over embers, served at one sitting</h2>
    <p class="t-lede" style="margin-top:10px">Three courses at 19:30, six at 20:00. One menu a night.</p>
  </div>
  <div style="max-width:640px;margin-inline:auto">
    <div class="table-wrap">
      <table class="table luxe-table">
        <caption>Allergies are cooked around with notice. Prices include service.</caption>
        <tbody>
          <tr><td><strong>Oysters, buttermilk</strong><br><span class="t-xs t-muted">three, from the estuary</span></td><td class="num">$18</td></tr>
          <tr><td><strong>Bread and butter</strong><br><span class="t-xs t-muted">baked at 15:00, churned at 16:00</span></td><td class="num">$6</td></tr>
          <tr><td><strong>Roast turbot, green sauce</strong><br><span class="t-xs t-muted">a spoon of herbs, no cream</span></td><td class="num">$42</td></tr>
          <tr><td><strong>Pigeon, beetroot, black garlic</strong><br><span class="t-xs t-muted">aged eleven days</span></td><td class="num">$38</td></tr>
          <tr><td><strong>Milk ice, olive oil, honey</strong><br><span class="t-xs t-muted">the last course, always</span></td><td class="num">$12</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
```

### 9.2 the course line, four parts

| part | example | type |
|---|---|---|
| the dish | `Roast turbot` | `strong`, Cormorant 400 at 19px |
| the qualifier | `green sauce` | same line, after a comma |
| the note | `a spoon of herbs, no cream` | `t-xs t-muted` under it, one line |
| the price | `$42` | `num`, tabular |

No dish gets a sentence of prose. If the dish needs explaining to the guest at the table, the server does it;
the menu carries the fact, not the story.

### 9.3 the four menu page rules

1. **Date the menu.** A menu without a date is a lie by week three. Put the date in the `t-label`.
2. **One column, 640px max.** Two columns of courses is a wine list; a menu is read top to bottom.
3. **Prices as integers.** `$42`, not `$42.00`, unless the currency needs decimals.
4. **No `market price`.** A menu that cannot name a price cannot be booked.

### 9.4 the chef's note

One short paragraph above the menu, in the `.t-lede`, italic by component default. It is the only prose on the
page:

```html
<p class="t-lede" style="margin:10px auto 0;max-width:44ch">
  The kitchen cooks one menu a night, written at four in the afternoon from what the boats brought in.
</p>
```

### 9.5 the menu when it changes daily

A menu that changes daily gets a date in the label and a note under the table. Nobody expects an archive; they
expect the date to be true.

```html
<p class="t-xs t-muted" style="text-align:center;margin-top:16px">
  Written each afternoon. The menu above is the one for tonight; tomorrow's is not published.
</p>
```

### 9.6 what a menu page never carries

| never | why |
|---|---|
| food photography | the photograph makes the menu smaller than the dish |
| a `Tasting menu` badge on every row | badges mean discount elsewhere |
| a star rating or an award logo | the food is the argument |
| `add to cart` | this is a tasting room; the booking is the cart |
| a calorie column | unkind, and imprecise |
| a `spicy` pepper icon | emoji as icons are banned, and words do this better |
| a `V`/`Veg` marker system | put a line under the table in words instead |

---

## 10 · the tasting menu

A tasting menu is two facts — the number of courses and whether wine comes with it — presented as two plans
side by side. `.pricing` and `.plan` already do this; use them, and remove the ecommerce furniture.

### 10.1 the two plans

```html
<div class="pricing grid grid-3">
  <article class="plan">
    <div class="plan__name">Three courses</div>
    <div class="plan__price">$78<small>per seat</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">Seated at 19:30. Out by 21:15.</p>
    <ul class="plan__list">
      <li>Three courses, one menu</li>
      <li>Bread and butter</li>
      <li>Water and coffee</li>
      <li>Cooked around an allergy with notice</li>
    </ul>
    <a class="btn btn--secondary btn--block" href="dining-visit.html">Ask for a seat</a>
  </article>
  <article class="plan plan--featured">
    <div class="plan__name">Six courses</div>
    <div class="plan__price">$135<small>per seat</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">Seated at 20:00. Out by 22:45.</p>
    <ul class="plan__list">
      <li>Six courses, one menu</li>
      <li>The kitchen's marks, in order</li>
      <li>Water and coffee</li>
      <li>Cooked around an allergy with notice</li>
    </ul>
    <a class="btn btn--primary btn--block" href="dining-visit.html">Ask for a seat</a>
  </article>
  <article class="plan">
    <div class="plan__name">Wine with both</div>
    <div class="plan__price">$72<small>per seat</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">Four glasses, poured to the courses.</p>
    <ul class="plan__list">
      <li>Four glasses from the cellar</li>
      <li>A different pour with every course if you take six</li>
      <li>Named on the night, not on the page</li>
    </ul>
    <a class="btn btn--secondary btn--block" href="dining-visit.html">Ask for a seat</a>
  </article>
</div>
```

### 10.2 the three-plan rule for a restaurant

| plan | is | button |
|---|---|---|
| the shorter menu | the way most people come | secondary |
| the longer menu | the featured one, 2px gold border | primary |
| the wine | an addition, not a third menu | secondary |

Three plans, one featured. If there is also a vegetarian menu, it is a line under the grid — not a fourth plan:

```html
<p class="t-sm t-muted" style="text-align:center;margin-top:16px">
  A vegetarian menu is cooked with two days' notice. <a href="dining-visit.html">Ask</a>.
</p>
```

### 10.3 the seating at one table

A twelve-seat tasting room books seats, not tables. Say it once, plainly, above the plans:

```html
<div class="alert" role="note">
  <div>
    <p><strong>One table, twelve seats.</strong> Parties of one and two are seated beside other guests.
      Parties of four or more are seated together; ask.</p>
  </div>
</div>
```

### 10.4 the timing line

| line | why the number matters |
|---|---|
| `Seated at 19:30. Out by 21:15.` | a visitor books the rest of their evening |
| `Seated at 20:00. Out by 22:45.` | the longer menu needs the time |
| `The door closes at 20:15.` | the one that prevents a phone call |
| `Sunday lunches start at 13:00, once a month.` | the exception, dated |

### 10.5 the wine flight, as a `.dl`

When the-wine-with-both plan is closed and only one menu is served, the pairing still needs its detail as a list
of courses and pours. This is the one place a menu may have a left column and a right column of type — and
still no leader dots.

```html
<dl class="dl" style="margin-top:20px">
  <dt>Oysters</dt><dd>Atlantic, a glass of alvarinho, cold</dd>
  <dt>Turbot</dt><dd>Douro white, one year old</dd>
  <dt>Pigeon</dt><dd>Baga, a bottle from 2016</dd>
  <dt>Milk ice</dt><dd>Moscatel, ten years in cask</dd>
</dl>
```

### 10.6 the service charge line

One sentence under the plans. Not a footnote in 12px grey at the bottom of the page.

```html
<p class="t-sm t-muted" style="text-align:center;margin-top:16px">
  Service is included. The cellar is an extra card, and it is a short one.
</p>
```

---

## 11 · allergens and dietary notes

A restaurant that handles allergies well says so in the first screen of the questions page. A restaurant that
handles them badly writes `* ask your server` beside a dish.

### 11.1 the allergen statement

```html
<div class="panel">
  <p class="luxe-label">Allergies</p>
  <p class="t-sm" style="margin-top:8px">
    Write the allergy in the booking note. The kitchen reads every note on the morning of service and cooks
    around it; there are four courses that change with what arrives, so most allergies cost you nothing.
  </p>
  <p class="t-xs t-muted" style="margin-top:8px">
    Shellfish and nuts are in the kitchen every night. We cannot promise a room free of them.
  </p>
</div>
```

The last sentence is the one that makes the statement trustworthy. Every good restaurant in the world has a
shared kitchen; saying so is the professional move.

### 11.2 dietary notes as a small table

| diet | what the kitchen does | notice |
|---|---|---|
| vegetarian | the whole menu, cooked as a second menu | 2 days |
| dairy-free | four courses change; the butter is left out | 1 day |
| gluten-free | the bread is replaced; the sauces are made without flour | 1 day |
| vegan | a five-course version, not the menu minus the meat | 3 days |
| no pork | substitutes are in the kitchen; the pigeon is swapped to turbot | on the note |
| no raw fish | the oysters become a leek tart | on the note |

### 11.3 the wording rules

| write | not |
|---|---|
| `Write the allergy in the note.` | `Please inform staff of any allergies.` |
| `There are nuts in the kitchen.` | `May contain traces of nuts.` |
| `We cook around it.` | `We will do our best.` |
| `Shellfish on the menu tonight.` | `Seafood may be present.` |
| `A sauce made without flour.` | `Gluten free as far as practically possible.` |

### 11.4 the one notice rule

Each dietary exception has a notice period, and it is the notice the shop can actually keep. Two days for
vegetarian is honest for a kitchen that writes its menu at four in the afternoon. Thirty days for a boxed
sandwich is not. A table of notice periods removes the phone call and the disappointment at once.

### 11.5 the boxed sandwich and the train ride

For a house that sends a hamper or a boxed lunch, allergens become a document:

```html
<div class="table-wrap">
  <table class="table luxe-table table--compact">
    <caption>Hamper of 12 June 2027 · what is inside, in order of the box</caption>
    <thead><tr><th scope="col">Item</th><th scope="col">Contains</th><th scope="col">Changes</th></tr></thead>
    <tbody>
      <tr><td>Bread</td><td>wheat, milk</td><td>rye loaf on request</td></tr>
      <tr><td>Cheese</td><td>milk</td><td>one soft, one hard, always</td></tr>
      <tr><td>Plum tart</td><td>wheat, egg, butter</td><td>a pear and no pastry</td></tr>
      <tr><td>Water</td><td>—</td><td>sparkling or still</td></tr>
    </tbody>
  </table>
</div>
```

---

## 12 · the reservation form

A restaurant that books by email has fewer fields than a booking platform and fewer lost tables. The form asks
for a date, a time, a party and a note.

### 12.1 the reservation form

```html
<form class="card" id="reserve" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">Ask for a seat</h2>
      <p class="card__meta">twelve seats · one sitting · answered by hand</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field-row field-row--3">
      <div class="field">
        <label class="field__label" for="date">Night</label>
        <input class="input" type="date" id="date" name="date" required>
      </div>
      <div class="field">
        <label class="field__label" for="time">Sitting</label>
        <select class="select" id="time" name="time">
          <option value="1930">19:30, three courses</option>
          <option value="2000">20:00, six courses</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="party">Seats</label>
        <select class="select" id="party" name="party">
          <option value="1">One</option>
          <option value="2" selected>Two</option>
          <option value="3">Three</option>
          <option value="4">Four</option>
          <option value="5">Five</option>
          <option value="6">Six</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="email">Email</label>
      <input class="input" type="email" id="email" name="email" required autocomplete="email"
             aria-describedby="email-hint">
      <p class="field__hint" id="email-hint">The confirmation comes from the restaurant, not a system.</p>
    </div>
    <div class="field">
      <label class="field__label" for="notes">Allergies, a seat at the end, a late train</label>
      <textarea class="textarea" id="notes" name="notes" rows="2"></textarea>
    </div>
    <p class="field__error" id="reserve-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">A seat is held for 48 hours while the restaurant replies.</p>
    <button class="btn btn--primary" type="submit">Send the request</button>
  </div>
</form>
```

### 12.2 the open nights, above the form

A twelve-seat room can publish its next four weeks. That is more useful than a calendar widget.

```html
<div class="table-wrap" style="margin-bottom:24px">
  <table class="table luxe-table table--compact">
    <caption>June 2027 · a filled dot is the night the room is full</caption>
    <thead>
      <tr><th scope="col">Week</th><th scope="col">Tue</th><th scope="col">Wed</th><th scope="col">Thu</th><th scope="col">Fri</th><th scope="col">Sat</th></tr>
    </thead>
    <tbody>
      <tr><td>8–12</td><td><i class="dot dot--ok"></i></td><td><i class="dot"></i></td><td><i class="dot dot--ok"></i></td><td><i class="dot"></i></td><td><i class="dot"></i></td></tr>
      <tr><td>15–19</td><td><i class="dot"></i></td><td><i class="dot dot--ok"></i></td><td><i class="dot dot--ok"></i></td><td><i class="dot"></i></td><td><i class="dot dot--ok"></i></td></tr>
      <tr><td>22–26</td><td><i class="dot dot--ok"></i></td><td><i class="dot dot--ok"></i></td><td><i class="dot"></i></td><td><i class="dot"></i></td><td><i class="dot"></i></td></tr>
    </tbody>
  </table>
</div>
```

Each dot needs a screen-reader word in the real page. In this compact example, the caption explains the rule
and a `title` on each cell says which day it is; for production, wrap each dot in a `<span class="sr-only">`
with `full` or `two seats`.

### 12.3 the waitlist, a two-line form

When the room is full there is no `Join the waitlist` modal. There is a second form with one field:

```html
<form class="panel" id="waitlist" novalidate>
  <p class="luxe-label">If a seat opens</p>
  <p class="t-sm" style="margin-top:8px">Write your email and the nights you could come. The restaurant
    writes once, when a seat frees, and never again.</p>
  <div class="input-group" style="margin-top:14px">
    <label class="sr-only" for="wl-email">Email</label>
    <input class="input" type="email" id="wl-email" name="email" placeholder="you@example.com" required>
    <button class="btn btn--secondary" type="submit">Tell me</button>
  </div>
</form>
```

The placeholder here is allowed because there is a real `<label class="sr-only">`; the validator accepts a
placeholder when an `id` is present. Still, prefer a visible label when the field is the main event.

### 12.4 the two confirmations

| state | copy | component |
|---|---|---|
| request received | `The restaurant has your night. A reply comes within a day; a seat is held 48 hours.` | `.alert.alert--ok` inline |
| night full | `That night is full. There is a seat on Thursday, and a waitlist for the rest.` | `.alert.alert--warn` inline |
| no service that night | `The kitchen is closed on Mondays and Tuesdays.` | `.alert` inline |

Never a toast for a booking outcome: a toast disappears before the visitor has read it, and a reservation is
not a notification.

---

## 13 · private dining

A private room is an enquiry about a room, a date and a number, so it gets its own page with a short form and
three facts: the seated number, the cost, and the deposit.

### 13.1 the private room page, in order

1. What the room is (seats, light, a door that closes).
2. What it costs (a per-seat menu price, a room hire fee, or both).
3. What the room is not (no amplified music, no standing reception above twenty).
4. The enquiry form with four fields.

### 13.2 the room cards

```html
<div class="grid grid-2" style="gap:40px;align-items:start">
  <article class="card">
    <p class="luxe-label">The cellar room</p>
    <h2 class="card__title" style="margin-top:10px">Twelve seated, sixteen standing</h2>
    <p class="card__body" style="margin-top:10px">
      A vaulted room below the kitchen, one long table, candles on the brick.
      The door closes; the sound of the dining room does not reach you.
    </p>
    <div class="card__foot">
      <span class="t-xs t-muted">Minimum spend $620</span>
      <a class="btn btn--secondary btn--sm" href="#private-form">Enquire</a>
    </div>
  </article>
  <article class="card">
    <p class="luxe-label">The terrace</p>
    <h2 class="card__title" style="margin-top:10px">Twenty seated, out of doors</h2>
    <p class="card__body" style="margin-top:10px">
      Three tables along the wall, awnings above, heaters in April and October.
      The street stays open, so music is not possible.
    </p>
    <div class="card__foot">
      <span class="t-xs t-muted">Minimum spend $840</span>
      <a class="btn btn--secondary btn--sm" href="#private-form">Enquire</a>
    </div>
  </article>
</div>
```

### 13.3 the private enquiry form

```html
<form class="card" id="private-form" novalidate>
  <div class="card__head">
    <h2 class="card__title">An evening of your own</h2>
    <p class="card__meta">answered in a day · a deposit of $150 holds the room</p>
  </div>
  <div class="card__body stack">
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="p-date">Night</label>
        <input class="input" type="date" id="p-date" name="date" required>
      </div>
      <div class="field">
        <label class="field__label" for="p-guests">Guests</label>
        <input class="input" type="number" id="p-guests" name="guests" min="6" max="20" value="12" required
               aria-describedby="p-guests-hint">
        <p class="field__hint" id="p-guests-hint">Six is the minimum; twenty is the terrace's limit.</p>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="p-email">Email</label>
      <input class="input" type="email" id="p-email" name="email" required autocomplete="email">
    </div>
    <div class="field">
      <label class="field__label" for="p-note">The occasion, the allergies, the speech</label>
      <textarea class="textarea" id="p-note" name="note" rows="3"></textarea>
    </div>
    <p class="field__error" id="p-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">No card here. The deposit is a transfer, and it is returned if the restaurant cancels.</p>
    <button class="btn btn--primary" type="submit">Send the enquiry</button>
  </div>
</form>
```

### 13.4 the four-field rule for private dining

| field | why |
|---|---|
| date | the room has one calendar |
| guests | a number with a min and a max tells the visitor what is possible |
| email | the reply |
| note | the occasion is the only thing the restaurant cannot guess |

No menu choice field, no wine choice field, no `how did you hear about us`. The menu is settled in the reply.

---

## 14 · the calendar of closures

The page that saves the phone call is the shortest page on the site: a table of the next six months with two
kinds of closure, the weekly one and the holiday one.

### 14.1 the closure table

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Mesa Trinta · service and closure, 2027</caption>
    <thead>
      <tr><th scope="col">Period</th><th scope="col">Open</th><th scope="col">Closed</th></tr>
    </thead>
    <tbody>
      <tr><td>January</td><td>Wednesday to Saturday</td><td>the 1st to the 12th</td></tr>
      <tr><td>February</td><td>Wednesday to Saturday</td><td>the 18th and 19th, a private room</td></tr>
      <tr><td>March to June</td><td>Wednesday to Saturday</td><td>no closures</td></tr>
      <tr><td>July</td><td>Thursday to Saturday</td><td>the 28th to the 31st</td></tr>
      <tr><td>August</td><td>closed</td><td>the whole month, as every year</td></tr>
      <tr><td>September to December</td><td>Wednesday to Saturday</td><td>the 24th to the 30th</td></tr>
    </tbody>
  </table>
</div>
```

### 14.2 the weekly pattern, as a sentence

A table is for exceptions. The weekly pattern is a sentence under the heading:

```html
<p class="t-sm t-muted">The kitchen serves Wednesday to Saturday, one sitting at 19:30 and one at 20:00.
  Sunday lunch once a month, announced two weeks ahead.</p>
```

### 14.3 the next step on the same screen

A visitor reading the closure page has probably just found their date in it. Give them the next step beside it:

```html
<div class="ctas" style="justify-content:flex-start;margin-top:24px">
  <a class="btn btn--secondary" href="dining-visit.html">Ask for another night</a>
  <a class="link-arrow" href="#waitlist">or join the waitlist <span aria-hidden="true">→</span></a>
</div>
```

### 14.4 the holiday notice

```html
<div class="alert alert--warn" role="note">
  <div>
    <p><strong>Closed 24 to 30 December.</strong> The kitchen reopens on 7 January. Enquiries are answered
      until the 23rd and again from the 3rd.</p>
  </div>
</div>
```

---

# Part three · wine merchants and private clubs

## 15 · the cellar page

A merchant's page is a list of bottles, and the test of the design is whether a reader can find a producer and
a price in two seconds. Four columns do that: producer and wine, region, vintage, price.

### 15.1 the cellar list

```html
<div class="table-wrap card">
  <div class="card__head">
    <div>
      <h2 class="card__title">The cellar</h2>
      <p class="card__meta">prices per bottle · delivered, not held</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="wine-visit.html">Ask for a case</a>
  </div>
  <table class="table luxe-table">
    <caption>Vintages are the current release unless a year is given. A bottle not listed is often in the cellar.</caption>
    <thead>
      <tr>
        <th scope="col">Producer · wine</th>
        <th scope="col">Region</th>
        <th scope="col">Year</th>
        <th scope="col" class="num">Bottle</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Domaine Valette</strong><br><span class="t-xs t-muted">Les Blanches, white, chenin</span></td>
        <td>Loire</td><td>2022</td><td class="num">$34</td>
      </tr>
      <tr>
        <td><strong>Quinta do Vale Meão</strong><br><span class="t-xs t-muted">Douro, red, field blend</span></td>
        <td>Douro</td><td>2019</td><td class="num">$48</td>
      </tr>
      <tr>
        <td><strong>Bodegas Tradición</strong><br><span class="t-xs t-muted">amontillado, thirty years</span></td>
        <td>Jerez</td><td>nv</td><td class="num">$72</td>
      </tr>
      <tr>
        <td><strong>Emidio Pepe</strong><br><span class="t-xs t-muted">montepulciano, no filtering</span></td>
        <td>Abruzzo</td><td>2015</td><td class="num">$96</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 15.2 the bottle line, in its four parts

| part | example | type |
|---|---|---|
| producer | `Domaine Valette` | `strong` |
| the wine | `Les Blanches, white, chenin` | `t-xs t-muted` on the second line |
| region | `Loire` | plain cell |
| year | `2022` or `nv` | plain cell; `nv` in lower case means non-vintage |
| price | `$34` | `num` |

### 15.3 region, not appellation

An appellation is a label's promise; a region is a place. A reader scanning for something Burgundian knows the
region. Put the appellation in the taster's note on the bottle page, not in a column.

### 15.4 the taster's note, one paragraph

A bottle page has one paragraph from the merchant. First person plural, it names the smell and the food, and it
contains no score.

```html
<div class="panel">
  <p class="luxe-label">At the table</p>
  <p class="t-sm" style="margin-top:8px">
    Smells of quince and wet stone, tastes of it too. We drink it with anything that came out of the sea and
    has not been covered in cream. Open it twenty minutes before you mean to.
  </p>
</div>
```

### 15.5 the merchant's vocabulary

| term | what it means | where it goes |
|---|---|---|
| bottle | 75cl | the price column unit |
| half | 37.5cl | a row in the format column |
| case | 6 or 12 bottles, stated | in the case sentence, never assumed |
| en primeur | bought from the cask, delivered in two years | one page, one table of vintages |
| allocation | a limit per customer | in the note, never a countdown |
| `nv` | non-vintage | the year column, lower case |

### 15.6 the case sentence

```html
<p class="t-sm t-muted" style="margin-top:12px">
  Cases of six are the default; twelves are in the cellar for most of the list.
  Mixed cases are made by hand: name four bottles and the merchant picks the six.
</p>
```

### 15.7 the merchant's index hero

```html
<section class="container" aria-labelledby="fenn-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Fenn &amp; Cask · a cellar in Bermondsey</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="fenn-h">wine that came a long way, <em>kept</em> well</h1>
    <p class="t-lede">Four hundred bottles, chosen one at a time, delivered on Thursdays.</p>
    <div class="ctas"><a class="btn btn--primary" href="wine-visit.html">Ask for a case</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>412</b><span>bottles in the cellar</span></div>
      <div><b>31</b><span>producers</span></div>
      <div><b>Thu</b><span>delivery day</span></div>
    </div>
  </div>
</section>
```

### 15.8 what a wine page never does

| never | why |
|---|---|
| a score out of a hundred | a score is a critic's opinion; the merchant's is a sentence |
| a wall of five adjectives | one note, one paragraph |
| a `Buy` button on every row | it becomes a shop; the case is asked for by mail |
| a vintage filter widget | use the year column and the page heading |
| a photo of a glass with condensation | stock photography, and the glass is not the wine |
| `only 3 left` | urgency is banned in this style |

---

## 16 · wine list typography

The wine list is the one place this style allows a two-column arrangement with the price at the right — and it
still refuses leader dots.

### 16.1 leaders, refused

The classic menu uses dotted leaders (`Sancerre ....... 48`). They read as a voucher and they are usually built
with a border-bottom hack that breaks at 320px. Here the price is right-aligned in a column, and the gap is
whitespace:

```css
.wine-row{
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.wine-row:last-child{ border-bottom: 0; }
.wine-row__price{
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
```

```html
<div class="wine-row">
  <div>
    <strong>Sancerre, Les Romains</strong>
    <span class="t-xs t-muted">Domaine Vacheron · Loire · 2023</span>
  </div>
  <div class="wine-row__price">$48</div>
</div>
```

### 16.2 the glass price and the bottle price

Two numbers on one line need a distinction. The glass is the smaller number; it goes in `<small>`, in muted ink:

```html
<div class="wine-row">
  <div>
    <strong>Chablis, Sanglier</strong>
    <span class="t-xs t-muted">Domaine des Malandes · Burgundy · 2022</span>
  </div>
  <div class="wine-row__price">$64 <small class="t-muted">/ $14</small></div>
</div>
```

### 16.3 the by-the-glass spine

A short glass list gets a `section-head` of its own above the bottle list. Four glasses is a list; twelve is a
programme.

```html
<div class="section-head" style="margin-bottom:32px">
  <p class="t-label">By the glass</p>
  <h2 class="t-h2">four pours tonight</h2>
</div>
```

### 16.4 the wine list's type sizes

| element | size | line-height |
|---|---|---|
| producer or wine name | `--fs-body` 19px | 1.3 |
| the second line: region, year, notes | `--fs-xs` 15px | 1.45 |
| the price | `--fs-body` 19px | 1 |
| the section label | `--fs-label` 10.5px | 1.4 |

### 16.5 the wine list's width

640px, centred, like the menu. Never the full 1072px container: a wine list is a column to be read, and a line
of wine at 1000px wide no longer associates with its price.

---

## 17 · allocations and case sizes

A merchant who sells en primeur and allocated bottles needs a vocabulary page. This is where the style is most
useful: the subject is scarce, and the page waits.

### 17.1 the allocation note

```html
<div class="panel">
  <p class="luxe-label">Allocations</p>
  <p class="t-sm" style="margin-top:8px">
    Two producers release bottles to us by allocation. One bottle per customer, per vintage, and the merchant
    writes when your turn comes. There is no list to join: the cellar records who bought what, and in what
    order, and that is the whole system.
  </p>
</div>
```

### 17.2 the allocation table

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Allocated bottles, current release · one per customer unless the row says otherwise</caption>
    <thead>
      <tr><th scope="col">Bottle</th><th scope="col">Year</th><th scope="col">Per customer</th><th scope="col" class="num">Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Chambertin, Domaine Rousseau</td><td>2018</td><td>one bottle</td><td class="num">$420</td></tr>
      <tr><td>Barolo, G. Conterno, Cascina Francia</td><td>2016</td><td>two bottles</td><td class="num">$380</td></tr>
      <tr><td>Riesling, Egon Müller, Scharzhofberger</td><td>2020</td><td>one bottle</td><td class="num">$290</td></tr>
    </tbody>
  </table>
</div>
```

### 17.3 the en primeur page

En primeur is the one place a merchant can be generous about the future tense. Dates, not promises:

```html
<div class="dl">
  <dt>2024 Bordeaux</dt><dd>tasting in May 2027, offers by the 30th</dd>
  <dt>2023 Burgundy</dt><dd>tasting in February 2027, offers in March</dd>
  <dt>2024 Burgundy</dt><dd>sold as wine, not as futures</dd>
  <dt>Delivery</dt><dd>two years after purchase, in bond, by the case</dd>
</div>
```

### 17.4 the case size, stated once

```html
<p class="t-sm t-muted">Cases are six bottles unless the row says twelve. A mixed case of six is made by hand
  when you ask for it: name four bottles and the merchant picks the other two.</p>
```

### 17.5 the wine merchant's nav

| link | note |
|---|---|
| Cellar | the full list |
| Producers | the thirty-one |
| Cases | the mixed-case rule and prices |
| Visit | the cellar door and hours |
| Questions | allocations, delivery, storage |

Never `Shop`, never `Buy wine`, never `Special offers`. A merchant sells by hand.

---

## 18 · the club: dues and nomination

A private members' club is the hardest case for this style, because a club has to say that a visitor cannot
come in without being either cold or smug. Three facts do it: what the club is, what it costs, how a person
joins.

### 18.1 the club index hero

```html
<section class="container" aria-labelledby="larch-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">The Larch Club · forty members, one house</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="larch-h">a house with <em>forty</em> members</h1>
    <p class="t-lede">Two rooms, one kitchen, a garden. Open every day, from noon until the last member leaves.</p>
    <div class="ctas"><a class="btn btn--primary" href="club-join.html">How to join</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>40</b><span>members</span></div>
      <div><b>1891</b><span>the house</span></div>
      <div><b>2</b><span>nominations to join</span></div>
    </div>
  </div>
</section>
```

### 18.2 the three ways in, as plans

A club's tiers are not products; they are kinds of membership. The card says what each kind *is*.

```html
<div class="pricing grid grid-3">
  <article class="plan">
    <div class="plan__name">Town</div>
    <div class="plan__price">$48<small>a month</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">For those who live within a mile of the house.</p>
    <ul class="plan__list">
      <li>The two rooms and the garden</li>
      <li>Lunch and dinner, five days a week</li>
      <li>One guest at a time</li>
      <li>No joining fee</li>
    </ul>
    <a class="btn btn--secondary btn--block" href="club-join.html">Ask to join</a>
  </article>
  <article class="plan plan--featured">
    <div class="plan__name">Country</div>
    <div class="plan__price">$36<small>a month</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">For those who come in from outside.</p>
    <ul class="plan__list">
      <li>Everything in Town</li>
      <li>Two rooms, held, from Friday to Monday</li>
      <li>Three guests at a time</li>
      <li>Bag storage and a wardrobe</li>
    </ul>
    <a class="btn btn--primary btn--block" href="club-join.html">Ask to join</a>
  </article>
  <article class="plan">
    <div class="plan__name">Under thirty</div>
    <div class="plan__price">$18<small>a month</small></div>
    <p class="t-sm t-muted" style="margin-top:6px">For those who are.</p>
    <ul class="plan__list">
      <li>The two rooms and the garden</li>
      <li>Lunch and dinner, five days a week</li>
      <li>One guest at a time</li>
      <li>Raises to Town at thirty</li>
    </ul>
    <a class="btn btn--secondary btn--block" href="club-join.html">Ask to join</a>
  </article>
</div>
```

### 18.3 the dues rules

| fact | how it is said |
|---|---|
| the monthly figure | a number in `.plan__price`, with the unit in `<small>` |
| a joining fee | a line in `.plan__list` — or `No joining fee` |
| how a member leaves | one sentence under the grid |
| an annual increase | a dated sentence under the grid, not a footnote |
| the wait | a number: `forty members, a wait of about three months` |

```html
<p class="t-sm t-muted" style="text-align:center;margin-top:16px">
  A member may resign at the end of any month, by letter or by email. Dues rise with the price of bread:
  the last change was 4% in January 2027.
</p>
```

### 18.4 the nomination form

A club without an application form has a nomination form: the same fields as any other form, plus the two
members' names.

```html
<form class="card" id="nomination" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">A nomination</h2>
      <p class="card__meta">two members propose · the house replies within a week</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="n-name">Your name</label>
        <input class="input" type="text" id="n-name" name="name" autocomplete="name" required>
      </div>
      <div class="field">
        <label class="field__label" for="n-email">Email</label>
        <input class="input" type="email" id="n-email" name="email" autocomplete="email" required>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="n-proposers">Two members who know you</label>
      <input class="input" type="text" id="n-proposers" name="proposers" required
             aria-describedby="n-proposers-hint">
      <p class="field__hint" id="n-proposers-hint">Names are enough; the house asks them itself.</p>
    </div>
    <div class="field">
      <label class="field__label" for="n-note">A short note about yourself</label>
      <textarea class="textarea" id="n-note" name="note" rows="3" aria-describedby="n-note-hint"></textarea>
      <p class="field__hint" id="n-note-hint">Three or four sentences. What you read, where you eat, what you would use the house for.</p>
    </div>
    <p class="field__error" id="n-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">Nobody is turned down by letter. If the house cannot take you, it writes and says so plainly.</p>
    <button class="btn btn--primary" type="submit">Send the nomination</button>
  </div>
</form>
```

### 18.5 the waiting list, honest

| members | wait | how a visitor knows |
|---|---|---|
| under 38 | no wait | `The house has room this month.` |
| 38 to 40 | a term | `A wait of about one term.` |
| 40 | a resignation | `The membership is full. The house will write when a place frees.` |

A club that cannot say `full` in plain words says `by application only`, which tells the visitor nothing and
makes everyone suspicious.

---

## 19 · the members' calendar

A club's events page is public. Members sign in for the guest list; the page that describes the evening is not
behind anything, because a club's life is the best argument for joining it.

### 19.1 the events list

```html
<div class="stack">
  <article class="card">
    <div class="card__head">
      <div>
        <p class="luxe-label">Thursday 18 February</p>
        <h2 class="card__title" style="margin-top:8px">A dinner for the illustrator</h2>
      </div>
      <span class="badge">Members and one guest</span>
    </div>
    <p class="card__body" style="margin-top:10px">
      Constance Arden speaks about drawing a city for forty years. Six courses, a long table, the room cleared
      for port afterwards. 19:30.
    </p>
    <div class="card__foot">
      <span class="t-xs t-muted">$74 · twelve places</span>
      <a class="btn btn--secondary btn--sm" href="club-join.html">Ask for a place</a>
    </div>
  </article>
  <article class="card">
    <div class="card__head">
      <div>
        <p class="luxe-label">Wednesday 3 March</p>
        <h2 class="card__title" style="margin-top:8px">The garden, in March</h2>
      </div>
      <span class="badge">Members only</span>
    </div>
    <p class="card__body" style="margin-top:10px">
      The gardener walks the beds at six in the evening, with a glass in hand. Twenty people, no speeches,
      pruning shears provided.
    </p>
    <div class="card__foot">
      <span class="t-xs t-muted">Free · twenty places</span>
      <span class="t-xs t-muted">Sign in at the house</span>
    </div>
  </article>
</div>
```

### 19.2 the badge rules for a club

| badge | allowed | example text |
|---|---|---|
| `Members and one guest` | yes | tells a non-member exactly what to ask for |
| `Members only` | yes | honest, and it is not a snub |
| `Sold out` | only when true | `Sold out on 9 February`, with a date |
| `NEW` | never | nobody shouts in a club |
| `Members save 20%` | never | a club is not a voucher |
| `Open to all` | rare, dated | only for the one evening a year the house opens its doors |

### 19.3 the sign-in that does not wall the page

A members' page has two states. The public state shows the evening, the date and the price. The signed-in state
shows the same plus a guest list and a `Bring a guest` button. Do not hide the page; hide the guest list.

```html
<div class="panel" id="signed-out">
  <p class="t-sm t-muted">The guest list is visible to members after they sign in.</p>
  <a class="btn btn--secondary btn--sm" href="club-signin.html" style="margin-top:10px">Sign in</a>
</div>
```

### 19.4 the closed-season table

| period | the house | events |
|---|---|---|
| January | open every day | the members' dinner, the 22nd |
| August | the house closes for four weeks | none |
| December | open except the 24th to the 26th | one lunch, the 19th |
| every other month | open every day | a dinner, a walk, a talk |

---

## 20 · member privacy

A private club publishes its members' existence nowhere. This is the last rule of the playbook and the one most
often broken by a well-meaning photographer.

### 20.1 the privacy rules, in a table

| may show | may never show |
|---|---|
| the house, empty | a member's face without a written note on file |
| a filled room from behind | a name badge, a signature, a reservation |
| the garden, the stair, the kitchen | a member's car, a member's house, a member's dog |
| the chef, named, by permission | the guest list |
| a menu, a flyer, a printed invitation | a photograph of the sign-in book |
| a count: `forty members` | a count of who attended a dinner |

### 20.2 the consent sentence

Every plate that includes a person needs one sentence in the photographer's brief:

> Written permission on file before publication. A member who is photographed at a club event and says nothing
> has not consented; silence is not a release.

```html
<!-- the room, from the doorway, nobody identifiable -->
<figure style="margin:0">
  <div class="plate plate--land">
    <img src="img/room-empty.webp" width="1200" height="800"
         alt="The dining room at eleven in the morning, chairs on the tables, a newspaper on the end chair.">
  </div>
  <figcaption class="luxe-label" style="margin-top:10px">The dining room, before service</figcaption>
</figure>
```

### 20.3 the members' directory, which does not exist

A club may keep a directory for its members. The page the public sees has no directory on it, and no search box
for one. A club's privacy statement says this in one sentence, on the join page:

```html
<p class="t-sm t-muted">There is no public directory of members, and no members' phone list. The house knows
  everyone by name; that is the whole point.</p>
```

### 20.4 the closing band of a club page

The closing band of a club site is not a sales page. It is the house's one sentence, and the button is the way
in for somebody who has read this far.

```html
<section class="green-band">
  <div class="container">
    <p class="luxe-label" style="color:var(--lx-gold-on-green)">Join</p>
    <h2>two members, a short note, a week</h2>
    <p class="t-lede" style="margin:0 auto;max-width:36ch;color:var(--lx-gold-on-green)">
      The house replies to every nomination, whether there is a place or not.
    </p>
    <div class="ctas"><a class="btn btn--primary" href="club-join.html">Ask to join</a></div>
  </div>
</section>
```

Two hundred years of a club, and the last screen holds one sentence and one button. That is the whole playbook.
