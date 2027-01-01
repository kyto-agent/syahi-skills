# Example blueprints: ten extra product pages for `examples/extra/`

This file is a build sheet for ten full HTML pages that do not overlap with the Raseed set or the
small pro-product pages already in `examples/`. Each blueprint gives the page's job, the exact
sections in order, real copy to use, the mochi classes to lean on, and the one interactive behaviour
the page needs. All paths assume the file lives at `examples/extra/<slug>.html`, so stylesheets load
as `../../references/tokens.css` and `../../references/components.css`.

## Shared page skeleton

Every page opens with the same head and landmarks. Only the title, description and body change.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pawline — adopt a dog who is already a character</title>
  <meta name="description" content="Pawline is a small-shelter adoption club with a weekly match drop.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../references/tokens.css">
  <link rel="stylesheet" href="../../references/components.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="nav">
    <div class="container nav-inner">
      <a class="brand" href="./index.html">Pawline</a>
      <nav aria-label="Primary">
        <ul class="nav-links">
          <li><a href="#matches">This week</a></li>
          <li><a href="#shelters">Shelters</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
      </nav>
      <a class="btn btn--primary" href="#match-form">Get my match</a>
    </div>
  </header>
  <main id="main">
    <!-- sections below -->
  </main>
  <footer class="footer">
    <div class="container footer-inner">
      <p>Pawline is a fictional adoption club built for the mochi style kit.</p>
      <ul class="footer-links">
        <li><a href="#matches">This week</a></li>
        <li><a href="#shelters">Shelters</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
    </div>
  </footer>
</body>
</html>
```

Rules that apply to all ten pages:

| Check | What it means in practice |
|---|---|
| One `h1` | The hero headline is the only `h1`; section headings are `h2`, cards use `h3`. |
| Buttons | Every `<button>` has `type="button"`, `type="submit"` or `type="reset"`. |
| Inputs | Each input has a visible `<label for>`; hints use `aria-describedby`. |
| Images | Only inline SVG or decorative shapes, so no missing `alt`; any `<svg>` used as content gets `role="img"` and a `<title>`. |
| Colour | Only `var(--bg)`, `--bg-2`, `--surface`, `--fg`, `--fg-2`, `--muted`, `--line`, `--line-2`, `--accent`, `--accent-fg`, `--link`, `--ok`, `--warn`, `--danger`. No raw hex anywhere. |
| Motion | Every page that uses `animation:` or `transition:` includes the reduced-motion block at the end. |
| Length | 120–250 lines each. |
| Copy | Real names, real numbers, consistent business facts across sections. |

Reduced-motion block to paste before `</body>` on every page:

```html
<style>
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
</style>
```

---

## 1. `pawline-adopt.html` — pet adoption match page

**Job:** get a visitor to answer four questions and see three plausible dogs. **Palette anchor:**
`chunky-card--sky` for the match card, `sticker--yellow` on the "Foster first" note. **Script:** a
four-field form that swaps the results list to a pre-written set for the chosen energy level.

**Copy that must appear**

- H1: "Adopt a dog who is already a whole character."
- Sub: "Pawline works with nine small shelters across the valley. Every dog below is fostered, vaccinated and waiting for a Sunday walk."
- Stats row: `214` dogs rehomed since March, `9` partner shelters, `11 days` median stay, `96%` matches still home after a year.
- Dogs: Biscuit (beagle mix, 4, "will trade a paw for a carrot"), Marge (greyhound, 7, "retired racer, professional sleeper"), Tofu (pug cross, 2, "opinionated about puddles").
- FAQ: fees, trial weekends, cats in the house, renting.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--sky`, `sticker--yellow` | H1, sub, `btn-row` with primary "Start the match" and quiet "See this week's dogs". |
| 2 | Match form | `panel`, `field`, `select`, `check`, `btn--primary` | Energy level, home type, kids, other pets. |
| 3 | Result cards | `grid grid-3`, `card`, `badge`, `chunky-hover` | Starts with all three dogs visible so the page is useful without JS. |
| 4 | Stats | `stats`, `fact` | Four numbers above. |
| 5 | Shelter strip | `marquee`, `sticker--mint` | Nine shelter names in a slow scroll. |
| 6 | Quote | `quote` | Adopter line about the trial weekend. |
| 7 | FAQ | `acc` | `<details>` items, no JS needed. |
| 8 | Closing band | `section-sm`, `chunky-card--mint` | "Sunday walks start at 10." |

**Script behaviour**

```html
<script>
  const form = document.querySelector('#match-form');
  const list = document.querySelector('#match-results');
  const sets = {
    calm: ['Marge', 'Tofu', 'Biscuit'],
    playful: ['Biscuit', 'Tofu', 'Marge'],
    busy: ['Tofu', 'Biscuit', 'Marge']
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const energy = new FormData(form).get('energy') || 'calm';
    const order = sets[energy] || sets.calm;
    const cards = new Map([...list.children].map((card) => [card.dataset.dog, card]));
    order.forEach((name) => list.append(cards.get(name)));
    list.setAttribute('aria-live', 'polite');
  });
</script>
```

**Failure modes to avoid:** a submit that hides all results on an empty energy value (default to
`calm`), and cards whose `data-dog` attribute does not match the visible name.

---

## 2. `lingoleap-play.html` — language learning game

**Job:** show one playable round of a Spanish vocabulary game and let a visitor answer it.
**Palette anchor:** `chunky-card--yellow` for the prompt card, `mint` for correct, `blush` for a miss.
**Script:** answer buttons reveal correctness and advance the streak counter.

**Copy that must appear**

- H1: "Five minutes of Spanish, disguised as a card game."
- Sub: "LingoLeap picks words you almost know and asks again two days later. No streak guilt, no hearts to lose."
- Round: prompt "la ventana", options "the window", "the ladder", "the blanket", "the market". Correct: "the window".
- Progress: "4 of 10 cards", streak 6, daily goal 5 minutes.
- Plans: Free (three decks), Club `$6` a month (all decks, offline cards), Classroom `$3` per seat.
- Quote: a teacher using it with 28 students.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--yellow`, `blob-field` | H1, sub, primary "Play the demo round". |
| 2 | Game board | `panel`, `grid grid-2`, `progress`, `mc-pill-tab` | Prompt card left, options right; progress bar at 40%. |
| 3 | Feedback | `alert`, `sticker--mint`, `sticker--pink` | Hidden initially; shown by the script. |
| 4 | How recall works | `grid grid-3`, `card` | First look, quick review, long gap. |
| 5 | Plans | `pricing`, `grid grid-3`, `plan` | Three tiers above. |
| 6 | Classroom strip | `chunky-card--mint`, `stats` | 28 students per class, 14 languages, 5-minute sessions. |
| 7 | Quote | `quote` | Teacher, room 12B. |
| 8 | Footer CTA | `section-sm`, `btn-row` | "Try ten cards free". |

**Script behaviour**

```html
<script>
  const buttons = document.querySelectorAll('[data-answer]');
  const feedback = document.querySelector('#round-feedback');
  const streak = document.querySelector('#streak-count');
  let score = 6;
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const right = button.dataset.answer === 'window';
      score = right ? score + 1 : score;
      streak.textContent = String(score);
      feedback.hidden = false;
      feedback.textContent = right
        ? 'Correct — la ventana, the window. Next card: el mercado.'
        : 'Not this time. la ventana is the window; think of vent, the air that comes through it.';
      feedback.className = right ? 'alert alert--ok' : 'alert alert--warn';
    });
  });
</script>
```

**Failure modes to avoid:** leaving the feedback region visible on load with placeholder copy, and
marking the wrong option with only colour — the text must say "Not this time".

---

## 3. `loom-kiln-market.html` — craft marketplace

**Job:** sell handmade objects from eleven makers and persuade a visitor to browse by craft.
**Palette anchor:** `chunky-card--blush` hero, `sticker--sky` on free-shipping note. **Script:**
category pill filters that show and hide product cards.

**Copy that must appear**

- H1: "Made by hand, packed by the maker, posted on Thursdays."
- Sub: "Loom & Kiln is a marketplace of eleven studios. One order, one parcel, one thank-you card."
- Products: Soot Jam (ceramic bowl, `$34`), Hearth & Reed (linen tea towel, `$18`), Marta Lune (mending kit, `$26`), Bide Studio (beech spatula, `$14`), Wren Pottery (smoke mug, `$28`), Field Notes Press (risograph calendar, `$22`).
- Filter labels: All, Ceramics, Textiles, Wood, Paper.
- Order note: "Free shipping over `$60`. Makers pack on Thursday, tracking lands by Saturday."
- Returns: 30 days, maker pays return label on breakage.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--blush`, `berry-underline` | H1 with underlined phrase, sub. |
| 2 | Filter row | `btn-row`, `mc-pill-tab`, `aria-pressed` | Pills for the five categories. |
| 3 | Product grid | `grid grid-3`, `card`, `chunky-hover`, `badge`, `status` | Six cards, each with maker name, price, "3 left". |
| 4 | How packing works | `steps`, `panel` | Choose, maker packs, tracking. |
| 5 | Makers | `grid grid-2`, `fact` | Short studio profiles. |
| 6 | Shipping facts | `dl`, `chunky-card--sky` | Threshold, cut-off, returns. |
| 7 | Empty filter state | `empty` | Hidden; shown when a filter matches nothing. |
| 8 | Closing | `section-sm`, `btn-row` | "Browse this week's drop". |

**Script behaviour**

```html
<script>
  const pills = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-craft]');
  const none = document.querySelector('#no-matches');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      let shown = 0;
      items.forEach((item) => {
        const match = pill.dataset.filter === 'all' || item.dataset.craft === pill.dataset.filter;
        item.hidden = !match;
        if (match) shown += 1;
      });
      none.hidden = shown > 0;
    });
  });
</script>
```

**Failure modes to avoid:** a filter that removes the visible heading count without updating it, and
`aria-pressed` left on every pill at once.

---

## 4. `tallow-podcast.html` — podcast app landing page

**Job:** introduce a four-season interview show and get a visitor to play the trailer.
**Palette anchor:** `chunky-card--pink` hero, `sticker--mint` on the season tag. **Script:** a fake
player that toggles play/pause, moves a progress bar and shows elapsed time.

**Copy that must appear**

- H1: "Long conversations about the things people make in their kitchens."
- Sub: "Tallow is a fortnightly interview show. 42 episodes, no ads, transcripts for every one."
- Latest episode: "Episode 42 — The baker who invented a new flour", 48 min, with Beatrix Okafor of Mill House.
- Queue rows: Ep 41 "Salt, properly", Ep 40 "A year of pickles", Ep 39 "Why the oven door matters".
- Stats: 42 episodes, 48 minutes average, `$4` a month for ad-free, 6,300 listeners.
- Host: "Nell Marpole, former pastry cook, asks the follow-up question everyone else skips."

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--pink`, `wiggle` | H1, sub, play button. |
| 2 | Player panel | `panel`, `progress`, `btn--icon`, `time` | Play/pause, bar at 32%, "15:20 / 48:00". |
| 3 | Latest episode | `card`, `facts`, `badge` | Guest, length, transcript link. |
| 4 | Queue | `table-wrap`, `table`, `status` | Four rows with length and "Played" or "New". |
| 5 | Host card | `chunky-card--mint`, `quote` | Nell's bio. |
| 6 | Subscribe | `pricing`, `plan` | Free with ads, Club `$4` a month. |
| 7 | Transcript note | `panel`, `dl` | Searchable, 42 files, plain text. |
| 8 | Closing | `section-sm`, `btn-row` | "Listen to episode 42". |

**Script behaviour**

```html
<script>
  const toggle = document.querySelector('#play-toggle');
  const fill = document.querySelector('#player-fill');
  const label = document.querySelector('#player-time');
  let playing = false;
  let seconds = 920;
  toggle.addEventListener('click', () => {
    playing = !playing;
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-pressed', String(playing));
    if (playing) {
      seconds += 60;
      const pct = Math.min(100, Math.round((seconds / 2880) * 100));
      fill.style.width = pct + '%';
      label.textContent = '15:20 + 1:00 / 48:00';
    }
  });
</script>
```

**Failure modes to avoid:** a play button with no accessible name change, and a progress bar that
promises real audio — label it a preview of the player.

---

## 5. `sprout-savings.html` — kids' savings app for families

**Job:** explain a pocket-money app to parents while looking friendly to a nine-year-old.
**Palette anchor:** `chunky-card--mint` hero, `sticker--yellow` on "No ads. Ever." **Script:** a
goal slider that updates a savings total and weeks remaining.

**Copy that must appear**

- H1: "Pocket money that shows them where it went."
- Sub: "Sprout splits every bit of pocket money into Save, Spend and Share. Parents set the split; kids see the jars fill."
- Goal: "Nia, 9 — a `$180` bike. She has `$72`. `$6` a week means 18 more weeks."
- Splits: Save 50%, Spend 40%, Share 10%.
- Parent facts: no ads, no chat, no in-app purchases; statements export as PDF; one family account covers five children.
- Price: `$19` a year per family, or `$2.50` a month.
- Quote: a parent about the first week.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--mint`, `blob-field` | H1, sub, primary "Set up a family". |
| 2 | Goal machine | `panel`, `grid grid-2`, `progress`, `field`, `input[type=range]` | Slider for weekly amount, live text output. |
| 3 | Jars | `grid grid-3`, `chunky-card--yellow/sky/pink` | Save, Spend, Share with amounts. |
| 4 | Parents' corner | `stats`, `fact` | No ads, no chat, 5 children, `$19` a year. |
| 5 | How a week goes | `steps` | Top-up Monday, cash-out Friday, statement Sunday. |
| 6 | Safety | `panel`, `alert`, `check` | What is and is not collected. |
| 7 | Quote | `quote` | Parent of two. |
| 8 | Closing | `section-sm`, `btn-row` | "Start with `$1`". |

**Script behaviour**

```html
<script>
  const slider = document.querySelector('#weekly');
  const out = document.querySelector('#weekly-out');
  const weeks = document.querySelector('#weeks-left');
  const fill = document.querySelector('#goal-fill');
  const update = () => {
    const amount = Number(slider.value);
    const left = Math.max(0, Math.ceil((180 - 72) / amount));
    out.textContent = '$' + amount + ' a week';
    weeks.textContent = left + ' weeks to the bike';
    fill.style.width = Math.round((72 / 180) * 100) + '%';
  };
  slider.addEventListener('input', update);
</script>
```

**Failure modes to avoid:** dividing by zero when the slider reaches `0` (clamp to `1`), and an
unlabelled range input (use `<label for="weekly">`).

---

## 6. `supperclub-recipes.html` — recipe club

**Job:** get a visitor to join a fortnightly recipe club. **Palette anchor:** `chunky-card--blush`
hero, `sticker--mint` on "November box". **Script:** ingredient checklist that updates a "you
already have" counter and toggles a shopping-list note.

**Copy that must appear**

- H1: "One box, three recipes, twelve ingredients, no mystery spices."
- Sub: "The Supper Club posts a printed recipe card and a tiny jar of the one thing you probably do not own."
- This box: "November — barley soup, blistered greens, rye apple cake." Serves 4, ready in 40 minutes.
- Ingredients: pearl barley, leeks, carrots, garlic, white miso, bay, olive oil, greens, apples, rye flour, nutmeg, butter.
- Price: `$24` a box, fortnightly, skip any time.
- Stats: 3 recipes, 12 ingredients, 40 min, 4 servings.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--blush`, `berry-underline` | H1, sub, "See what's in the box". |
| 2 | Ingredient checklist | `panel`, `grid grid-2`, `check`, `btn` | Twelve checkbox items, counter, note. |
| 3 | Recipe cards | `grid grid-3`, `card`, `facts` | Time, serves, difficulty. |
| 4 | What arrives | `dl`, `chunky-card--sky` | Card, jar, note, sticker sheet. |
| 5 | Plans | `plan`, `pricing` | One-off box, monthly, gift box. |
| 6 | Members | `stats` | 1,900 kitchens, 18 boxes, 40 min, 4 servings. |
| 7 | Quote | `quote` | A member on the apple cake. |
| 8 | Closing | `section-sm`, `btn-row` | "Get the November box". |

**Script behaviour**

```html
<script>
  const boxes = document.querySelectorAll('.ingredient');
  const count = document.querySelector('#have-count');
  const note = document.querySelector('#shop-note');
  boxes.forEach((box) => {
    box.addEventListener('change', () => {
      const have = [...boxes].filter((b) => b.checked).length;
      count.textContent = have + ' of 12 already at home';
      note.hidden = have < 9;
    });
  });
</script>
```

**Failure modes to avoid:** a counter that starts at zero when nothing is ticked but says "already at
home" without a visible starting value — begin the text at "0 of 12 already at home".

---

## 7. `emberroom-community.html` — community noticeboard

**Job:** show a warm neighbourhood club with rooms, events and a weekly letter. **Palette anchor:**
`chunky-card--sky` hero, `sticker--pink` on "Members only". **Script:** a room filter plus an RSVP
toggle that updates a "going" count.

**Copy that must appear**

- H1: "A noticeboard for people who live within ten minutes of each other."
- Sub: "Ember Room runs eight rooms and a Thursday letter. Bring a question, leave with a neighbour."
- Rooms: Borrow & Lend, Flat-share notices, Kids' lift share, Tool library, Lost cats, Sunday football, Compost rota, Walks.
- Events: "Ledger repair night, 14 Nov, 7pm", "Seed swap, 17 Nov, 11am", "Coat exchange, 23 Nov, 2pm".
- Numbers: 612 members, 8 rooms, 3 events a week, 41 cats found.
- Rule: "Nothing for sale. We take the neighbours first, the price last."

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--sky`, `pop-in` | H1, sub, "Join the letter". |
| 2 | Rooms | `tabs`, `grid grid-3`, `mc-pill-tab` | Filter pills for room types. |
| 3 | Events | `table-wrap`, `table`, `status`, `btn--sm` | Three rows with RSVP buttons. |
| 4 | Numbers | `stats`, `fact` | Four figures. |
| 5 | Rules | `panel`, `check` | Four community rules. |
| 6 | Quote | `quote` | A member after a coat exchange. |
| 7 | Letter signup | `field`, `input`, `btn--primary` | Email only, no account needed. |
| 8 | Closing | `section-sm`, `chunky-card--mint` | "Thursday letter, 7am." |

**Script behaviour**

```html
<script>
  document.querySelectorAll('[data-rsvp]').forEach((button) => {
    button.addEventListener('click', () => {
      const cell = button.closest('tr').querySelector('[data-going]');
      const going = Number(cell.dataset.going) + (button.dataset.rsvp === 'on' ? 0 : 1);
      cell.dataset.going = String(going);
      cell.textContent = going + ' going';
      button.dataset.rsvp = 'on';
      button.textContent = 'Going';
      button.disabled = true;
    });
  });
</script>
```

**Failure modes to avoid:** letting a disabled button keep an old accessible name — set the label to
"Going" before disabling, and keep the count visible without hover.

---

## 8. `mend-repaircafe.html` — repair café booking

**Job:** book a slot at a repair café and set expectations about what can be fixed.
**Palette anchor:** `chunky-card--yellow` hero, `sticker--mint` on "Free, parts at cost". **Script:**
a three-step booking form that validates and shows a summary line.

**Copy that must appear**

- H1: "Bring the thing that stopped working. Someone will open it up with you."
- Sub: "Mend runs the second Saturday of the month in the church hall. Twelve volunteers, six benches, 90-minute slots."
- Can fix: lamps, toasters, radios, hemming, bicycle gears, chair joints. Cannot fix: microwaves, phones with water damage, anything with a gas line.
- Volunteers: Ron (valves and radios), Priya (sewing machines), Tomas (bikes), Ines (wood).
- Next date: Saturday 9 November, slots 10:00, 11:30, 13:00.
- Numbers: 12 volunteers, 6 benches, 74 repairs this year, 61% kept out of landfill.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--yellow`, `wiggle` | H1, sub, "Book a bench". |
| 2 | Can we fix it | `grid grid-2`, `card`, `dot`, `alert` | Yes list and no list. |
| 3 | Booking steps | `steps`, `field`, `select`, `input`, `btn--primary` | Item, slot, contact. |
| 4 | Summary | `panel`, `dl`, `badge` | Live summary of the three choices. |
| 5 | Volunteers | `grid grid-4`, `sticker--sky` | Four names and specialities. |
| 6 | Numbers | `stats` | Four figures above. |
| 7 | What to bring | `panel`, `check` | Item, lead, a note about the fault. |
| 8 | Closing | `section-sm`, `btn-row` | "See the next date". |

**Script behaviour**

```html
<script>
  const form = document.querySelector('#bench-form');
  const summary = document.querySelector('#bench-summary');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const item = (data.get('item') || '').trim();
    const slot = data.get('slot') || '';
    if (!item || !slot) {
      summary.textContent = 'Add the item and pick a slot so we can put you on the bench list.';
      return;
    }
    summary.textContent = item + ' · ' + slot + ' · we will text you the bench number.';
  });
</script>
```

**Failure modes to avoid:** no `required` fallback messaging (a browser may block the handler), and
a summary that echoes the user's text into `innerHTML` — use `textContent`.

---

## 9. `rota-cafe-shifts.html` — café shift rota tool

**Job:** show a small café's weekly rota and let a barista claim an open shift. **Palette anchor:**
`chunky-card--mint` hero, `sticker--yellow` on the payroll note. **Script:** a claim button that
toggles a row's status and decrements an open-shifts counter.

**Copy that must appear**

- H1: "The rota that fits on one screen."
- Sub: "Rota is built for cafés with six to twelve staff. Publish on Sunday, swaps go through the manager in one tap."
- Café: "Marlow's, 34 Bridge Street. Open 7:30 to 16:00."
- Shifts: Mon 7:30–12:00 Sam, Mon 12:00–16:00 open, Tue 7:30–12:00 open, Tue 12:00–16:00 Ines, Wed 7:30–12:00 Sam, Wed 12:00–16:00 open, Thu 7:30–12:00 open, Thu 12:00–16:00 Jo, Fri 7:30–12:00 open, Fri 12:00–16:00 Ines.
- Open counter: 5 open shifts, 30.5 hours covered, 2 swap requests.
- Price: `$14` a month per café, unlimited staff.
- Quote: a café owner about Sunday publishing.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--mint`, `pop-in` | H1, sub, "Try the rota". |
| 2 | Rota table | `table-wrap`, `table`, `status`, `btn--sm` | Ten rows, Mon–Fri am/pm; open rows have a Claim button. |
| 3 | Counters | `stats`, `fact` | Five open, 30.5 hours, 2 swaps. |
| 4 | How swaps work | `steps` | Offer, manager approve, rota updates. |
| 5 | Fairness rules | `panel`, `check` | Max 5 closing shifts, one full weekend off in three. |
| 6 | Price | `pricing`, `plan` | Solo café `$14`, group of three `$32`. |
| 7 | Quote | `quote` | Owner, Marlow's. |
| 8 | Closing | `section-sm`, `btn-row` | "Publish this week's rota". |

**Script behaviour**

```html
<script>
  const open = document.querySelector('#open-count');
  document.querySelectorAll('[data-claim]').forEach((button) => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const status = row.querySelector('.status');
      button.textContent = 'Claimed';
      button.disabled = true;
      status.textContent = 'Waiting for approval';
      status.className = 'status status--warn';
      open.textContent = String(Math.max(0, Number(open.textContent) - 1));
    });
  });
</script>
```

**Failure modes to avoid:** a row with two `status` spans (the query picks only the first), and a
counter shown through an icon only — keep the word "open" in the label.

---

## 10. `tidepool-journal.html` — nature journal

**Job:** get a visitor to start a shore journal with a monthly prompt and a pocket guide.
**Palette anchor:** `chunky-card--sky` hero, `sticker--mint` on "Low tide week". **Script:** a
pocket-guide list filtered by typing in a search field, with a live result count.

**Copy that must appear**

- H1: "Write down what the tide left behind."
- Sub: "Tidepool sends one prompt a month, a fold-out guide to twelve common shore creatures and a page of the journal with the rules of the low tide printed on the back."
- Prompts: "October — count the limpets on one rock", "November — find three shades of green seaweed", "December — draw one crab in six lines".
- Guide entries: limpets, periwinkles, beadlet anemone, shore crab, butterfish, bladder wrack, dog whelk, barnacles, chiton, razor shell, sea lettuce, hermit crab.
- Numbers: 24 prompts, 12 creatures, 18 pages, 41 journals sent.
- Price: `$16` a quarter, or `$52` a year with the folded tote.

**Section order**

| # | Section | Classes | Notes |
|---|---|---|---|
| 1 | Hero | `hero-pop`, `chunky-card chunky-card--sky`, `blob-field` | H1, sub, "Peek at the guide". |
| 2 | Pocket guide | `panel`, `search`, `input`, `grid grid-3`, `badge` | Twelve creatures, each with a one-line tip. |
| 3 | Prompts | `grid grid-3`, `card`, `chunky-hover`, `sticker--yellow` | Three monthly prompts. |
| 4 | What posts | `dl`, `chunky-card--mint` | Journal, guide, pencil, tide table. |
| 5 | Numbers | `stats`, `fact` | Four figures above. |
| 6 | Quote | `quote` | A walker on the December crab prompt. |
| 7 | Plans | `pricing`, `plan` | Quarterly `$16`, yearly `$52`. |
| 8 | Closing | `section-sm`, `btn-row` | "Start with October's prompt". |

**Script behaviour**

```html
<script>
  const search = document.querySelector('#guide-search');
  const rows = document.querySelectorAll('[data-creature]');
  const count = document.querySelector('#guide-count');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((row) => {
      const hit = row.dataset.creature.includes(query);
      row.hidden = !hit;
      if (hit) shown += 1;
    });
    count.textContent = shown + ' of 12 creatures';
  });
</script>
```

**Failure modes to avoid:** a search field with no label (use a visible label "Find a creature"),
and a count that changes without an `aria-live="polite"` region.

---

## Build order for the main agent

1. Create the folder: `mkdir -p examples/extra`.
2. For each blueprint above, write `examples/extra/<slug>.html` using the shared skeleton and the
   sections table, keeping the copy exactly as written so the ten pages stay consistent with each
   other and with the case studies in `references/case-studies.md`.
3. Run the validator on each file:

```bash
cd /home/user/syahi-skills/pro/mochi
for page in examples/extra/*.html; do node scripts/validate.mjs "$page"; done
```

4. Check the shared rules by hand for anything the validator cannot see: one `h1` per page, every
   input has a label, every button has a `type`, no raw hex values, and the reduced-motion block is
   present on any page with `animation:` or `transition:`.
5. Keep the total above 25,300 lines with `wc -l SKILL.md README.md references/*.md references/*.css references/*.json references/*.html examples/*.html examples/extra/*.html scripts/* | tail -1`.

## Cross-page consistency sheet

| Product | Slug | Main colour card | Primary CTA | Key number in copy |
|---|---|---|---|---|
| Pawline | `pawline-adopt.html` | `chunky-card--sky` | Get my match | 214 rehomed |
| LingoLeap | `lingoleap-play.html` | `chunky-card--yellow` | Play the demo round | 10 cards |
| Loom & Kiln | `loom-kiln-market.html` | `chunky-card--blush` | Browse this week's drop | 11 studios |
| Tallow | `tallow-podcast.html` | `chunky-card--pink` | Listen to episode 42 | 42 episodes |
| Sprout | `sprout-savings.html` | `chunky-card--mint` | Set up a family | `$72` of `$180` |
| Supper Club | `supperclub-recipes.html` | `chunky-card--blush` | Get the November box | 12 ingredients |
| Ember Room | `emberroom-community.html` | `chunky-card--sky` | Join the letter | 612 members |
| Mend | `mend-repaircafe.html` | `chunky-card--yellow` | Book a bench | 74 repairs |
| Rota | `rota-cafe-shifts.html` | `chunky-card--mint` | Try the rota | 5 open shifts |
| Tidepool | `tidepool-journal.html` | `chunky-card--sky` | Peek at the guide | 12 creatures |

## Shared script hygiene

| Pattern | Do this | Not this |
|---|---|---|
| Output text | `el.textContent = value` | `el.innerHTML = value` with form input |
| Counters | Keep the noun in the text: "5 open shifts" | A bare number next to an icon |
| Hidden regions | Start with the `hidden` attribute, remove it on first use | Placeholder copy visible on load |
| Buttons that finish a job | Change the label, then `disabled = true` | Disable first and leave the old label |
| Feedback | Add `aria-live="polite"` to the result region | Silent visual changes only |
| Defaults | Read `FormData` defensively and fall back to a safe value | Assuming a radio group is always filled |

## Final self-check before saving any page

- The page reads correctly with JavaScript disabled: results, guide entries and rota rows are all
  present in the HTML.
- Every `<section>` has either an `id` used by the nav or an `aria-label` describing its job.
- Sticker and badge labels are short nouns ("This week", "Low tide week"), not sentences.
- No `<br>` between paragraphs; spacing comes from `stack` and `section`.
- No emoji stand in for an icon; any icon is an inline SVG with `aria-hidden="true"` beside a text
  label, or a word on its own.
