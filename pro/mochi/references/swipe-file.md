# Swipe file · 92 mochi sections you can paste

Every snippet is complete HTML for this style: it relies on `tokens.css` and `components.css`, uses only semantic tokens, and carries no raw hex. Paste inside a page that links both stylesheets (`../references/...` from `examples/`, `../../references/...` from `examples/extra/`).

Each entry has one line of notes: when to reach for it, and the one thing that will break if you change it. Swap the copy freely; keep the class structure.

| group | # | entries | what it is for |
|---|---|---|---|
| 1 | 1–8 | Heroes | the first screen, seven shapes |
| 2 | 9–14 | Feature blocks | explaining the product |
| 3 | 15–20 | Social proof | named people, real numbers |
| 4 | 21–25 | Stat strips | three facts at a glance |
| 5 | 26–31 | Pricing | plans, comparison, billing |
| 6 | 32–37 | Closing bands | the last ask |
| 7 | 38–43 | Forms | fields, errors, multi-step |
| 8 | 44–51 | Cards and lists | the workhorse layouts |
| 9 | 52–56 | Tables | data with a status |
| 10 | 57–61 | Navigation | header, crumbs, tabs |
| 11 | 62–67 | Feedback | alerts, toasts, banners |
| 12 | 68–72 | Empty states | four kinds of nothing |
| 13 | 73–78 | Editorial | article, quote, code, glossary |
| 14 | 79–86 | Footer and utility | the end of the page |
| 15 | 87–92 | Overlays | dialog, menu, tooltip, drawer |

---

## 1 · Heroes

### 1. Centred hero with blobs and one action

For a product where the promise needs no explaining. Keep the headline under nine words and `max-width:15ch`.

```html
<section class="hero-pop" aria-labelledby="h1-c">
  <div class="blob-field" aria-hidden="true">
    <span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span>
  </div>
  <div class="container" style="position:relative;max-width:46rem;text-align:center">
    <span class="sticker sticker--mint">3 clients free, no card</span>
    <h1 id="h1-c" class="t-display" style="margin:16px auto 0;max-width:15ch">invoices that chase late payers for you.</h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:44ch">Pick a day, send once, and the nudge does the polite chasing.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="signin.html">Send your first invoice</a>
    </div>
    <p class="t-sm t-muted" style="margin-top:14px">Free for three clients. <a class="t-link" href="pricing.html">See plans</a></p>
  </div>
</section>
```

### 2. Split hero, copy left, screen right

For a product whose UI is the selling point. The right column is a real card, never an abstract mockup.

```html
<section class="section container" aria-labelledby="h2-c">
  <div class="grid grid-2" style="align-items:center;gap:44px">
    <div>
      <p class="t-label">for solo developers</p>
      <h1 id="h2-c" class="t-display" style="margin-top:12px">the week's work, already written down.</h1>
      <p class="t-lede" style="margin-top:14px;max-width:42ch">One line a day. On Friday it turns into a changelog your users can read.</p>
      <div class="btn-row" style="margin-top:22px">
        <a class="btn btn--primary squish" href="signin.html">Start a week</a>
        <a class="btn btn--secondary" href="changelog.html">See a finished one</a>
      </div>
    </div>
    <div class="card">
      <div class="card__head">
        <h2 class="card__title">This week</h2>
        <span class="badge badge--ok">3 of 5 days</span>
      </div>
      <div class="card__body stack--sm">
        <p class="t-sm"><strong>Mon</strong> · fixed the export timeout on large ledgers</p>
        <p class="t-sm"><strong>Tue</strong> · added CSV import for two-bank accounts</p>
        <p class="t-sm"><strong>Wed</strong> · rewrote the empty state on the invoices list</p>
      </div>
      <div class="card__foot">
        <span class="t-xs muted">Saved 18:04</span>
        <a class="link-arrow" href="changelog.html">Preview <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>
```

### 3. Hero with a proof strip underneath

Good when the hero is short and the numbers do the heavy lifting. The proof strip is a `.panel` that overlaps the hero bottom by 24px on wide screens.

```html
<section class="hero-pop" aria-labelledby="h3-c">
  <div class="blob-field" aria-hidden="true"><span class="blob blob--1"></span><span class="blob blob--2"></span></div>
  <div class="container" style="position:relative;max-width:44rem;text-align:center">
    <h1 id="h3-c" class="t-display" style="margin:0 auto;max-width:14ch">dinner, decided by four o'clock.</h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:42ch">Three questions, then a week of meals your household will actually eat.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="signin.html">Plan this week</a>
    </div>
  </div>
</section>
<section class="container" style="margin-top:-28px;position:relative">
  <div class="panel">
    <div class="facts" style="margin-top:0;border-top:0;padding-top:0">
      <div class="fact"><b>11,240</b><span>weeks planned last month</span></div>
      <div class="fact"><b>9 min</b><span>average weekly shop saved</span></div>
      <div class="fact"><b>4.6</b><span>average household rating</span></div>
    </div>
  </div>
</section>
```

### 4. Hero with a marquee band above it

For a launch or an event. The marquee must not carry anything unique — it is decoration, marked `aria-hidden`.

```html
<div class="marquee" aria-hidden="true">
  <div class="marquee__track">
    <span>spring menu live ✿ 28 dishes ✿ spring menu live ✿ 28 dishes ✿ spring menu live ✿ 28 dishes ✿</span>
    <span>spring menu live ✿ 28 dishes ✿ spring menu live ✿ 28 dishes ✿ spring menu live ✿ 28 dishes ✿</span>
  </div>
</div>
<section class="section container" style="text-align:center" aria-labelledby="h4-c">
  <p class="t-label">spring menu</p>
  <h1 id="h4-c" class="t-display" style="margin:14px auto 0;max-width:16ch">twenty-eight dishes, mostly vegetables.</h1>
  <p class="t-lede" style="margin:14px auto 0;max-width:44ch">The menu changes with what the growers bring on Tuesday.</p>
  <div class="btn-row" style="justify-content:center;margin-top:22px">
    <a class="btn btn--primary squish" href="menu.html">Book a table</a>
  </div>
</section>
```

### 5. Hero with a sticker row of three promises

Three stickers read faster than three bullets. Keep each to two or three words.

```html
<section class="section container" aria-labelledby="h5-c">
  <div style="max-width:48rem">
    <div class="sticker-row" style="margin-top:0">
      <span class="sticker">no card</span>
      <span class="sticker sticker--pink">3 clients free</span>
      <span class="sticker sticker--mint">stops when paid</span>
    </div>
    <h1 id="h5-c" class="t-display" style="margin-top:18px;max-width:16ch">chasing late invoices, without the awkward bit.</h1>
    <p class="t-lede" style="margin-top:14px;max-width:46ch">Three reminders, then silence. Nobody gets chased forever, including you.</p>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="signin.html">Send your first invoice</a>
      <a class="btn btn--quiet" href="docs.html">See a reminder email</a>
    </div>
  </div>
</section>
```

### 6. Hero with an inline form

For a waitlist or a newsletter. One field, one button, one sentence saying what arrives after.

```html
<section class="section container" style="max-width:40rem" aria-labelledby="h6-c">
  <h1 id="h6-c" class="t-h1">get the finished pattern on Sundays</h1>
  <p class="t-lede" style="margin-top:10px">One knitting pattern a week, with the yarn weight and a photo of the finished thing.</p>
  <form class="cluster" style="margin-top:20px;align-items:flex-end;flex-wrap:nowrap" action="#">
    <div class="field" style="flex:1;min-width:0">
      <label class="field__label" for="h6-email">Email address</label>
      <input class="input" id="h6-email" name="email" type="email" autocomplete="email" placeholder="you@example.test">
    </div>
    <button class="btn btn--primary squish" type="submit">Send me Sunday's pattern</button>
  </form>
  <p class="t-xs muted" style="margin-top:10px">One email a week. Unsubscribe with one click at the bottom.</p>
</section>
```

### 7. Hero with a rotated sticker badge

The badge sits outside the flow on wide screens and in-line on small ones. An absolute sticker must be `aria-hidden` unless it repeats the text.

```html
<section class="hero-pop" aria-labelledby="h7-c">
  <div class="blob-field" aria-hidden="true"><span class="blob blob--3"></span></div>
  <div class="container" style="position:relative;max-width:46rem;text-align:center">
    <span class="sticker sticker--pink" aria-hidden="true"
      style="position:absolute;top:-6px;right:4%;transform:rotate(9deg)">new: 4 seats</span>
    <p class="t-label">bike repairs on the canal path</p>
    <h1 id="h7-c" class="t-display" style="margin:12px auto 0;max-width:14ch">your brake fixed before lunch.</h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:40ch">Drop the bike at 9, collect it at 1. Four seats a day, that is on purpose.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="book.html">Book the 9am slot</a>
    </div>
  </div>
</section>
```

### 8. Hero with a two-line eyebrow and a rule

Quiet variant for a docs page, a press page or a terms page. No blobs, no stickers, no bounce.

```html
<section class="section section--tight container" aria-labelledby="h8-c">
  <p class="t-label">docs · reminders</p>
  <h1 id="h8-c" class="t-h1" style="margin-top:8px">How a reminder schedule works</h1>
  <p class="t-lede measure" style="margin-top:10px">A schedule is three dates attached to one invoice. This page explains
    when each one sends, what stops it, and what your client sees.</p>
  <hr class="rule">
</section>
```

---

## 2 · Feature blocks

### 9. Three feature cards with numbers

The workhorse. Each card gets a mono number, a claim, and one sentence of consequence.

```html
<section class="section container" aria-labelledby="f9-h">
  <div class="section-head">
    <p class="t-label">why it works</p>
    <h2 id="f9-h" class="t-h2">three small promises, kept</h2>
  </div>
  <div class="grid grid-3">
    <article class="chunky-card chunky-hover chunky-card--yellow">
      <p class="t-xs mono">01</p>
      <h3 class="t-h3" style="margin-top:8px">A nudge that knows when to stop</h3>
      <p class="t-sm" style="margin-top:6px">Three reminders, then silence. Payment lands and the next one is cancelled.</p>
    </article>
    <article class="chunky-card chunky-hover chunky-card--mint">
      <p class="t-xs mono">02</p>
      <h3 class="t-h3" style="margin-top:8px">Every reply in one thread</h3>
      <p class="t-sm" style="margin-top:6px">Answers sit under the invoice, so nothing is lost in email.</p>
    </article>
    <article class="chunky-card chunky-hover chunky-card--blush">
      <p class="t-xs mono">03</p>
      <h3 class="t-h3" style="margin-top:8px">Your month at a glance</h3>
      <p class="t-sm" style="margin-top:6px">Paid, due and overdue in one list that says what to do next.</p>
    </article>
  </div>
</section>
```

### 10. Feature list, text left and detail right

For explaining one thing properly. Put the detail in a real component (a card, a table, a small form), not in a paragraph.

```html
<section class="section container" aria-labelledby="f10-h">
  <div class="grid grid-2" style="gap:44px;align-items:start">
    <div>
      <p class="t-label">how reminders work</p>
      <h2 id="f10-h" class="t-h2">set it once, then leave it alone</h2>
      <p class="t-sm t-muted" style="margin-top:10px">You choose the days when you create the invoice. The
        schedule stops the moment payment is recorded, and never restarts on its own.</p>
      <ul class="stack--sm" role="list" style="margin-top:14px;padding:0">
        <li class="t-sm"><strong>Day 3</strong> · the friendly one, with a copy of the invoice</li>
        <li class="t-sm"><strong>Day 10</strong> · a shorter version that mentions the late fee</li>
        <li class="t-sm"><strong>Day 21</strong> · the last one, with your phone number</li>
      </ul>
      <a class="link-arrow" href="docs.html" style="margin-top:14px">Read the full schedule rules <span aria-hidden="true">→</span></a>
    </div>
    <div class="chunky-card chunky-card--sky">
      <p class="t-label">example email · reminder 2</p>
      <p class="t-sm" style="margin-top:8px;font-weight:600">So this little notice is here in case your week was long</p>
      <p class="t-sm" style="margin-top:8px">Invoice #0412 for $1,250 was due on the 14th. A 2% late fee
        would add $25 if it lands after the 24th.</p>
      <p class="t-sm" style="margin-top:8px"><strong>Pay the invoice</strong> · or reply to this email and tell me when you can.</p>
    </div>
  </div>
</section>
```

### 11. Bento grid, two big one small

A bento works when the cells are genuinely different sizes. Use `grid` with explicit spans; on mobile it becomes a plain stack.

```html
<section class="section container" aria-labelledby="f11-h">
  <div class="section-head">
    <p class="t-label">everything in one place</p>
    <h2 id="f11-h" class="t-h2">the pocket-sized ledger</h2>
  </div>
  <div class="grid" style="gap:20px">
    <div class="chunky-card chunky-card--yellow" style="grid-column:span 7">
      <h3 class="t-h3">Invoices, with their whole story</h3>
      <p class="t-sm" style="margin-top:6px">Sent, opened, reminded, paid. Each invoice keeps its own timeline, so you never
        have to remember who was nudged on which day.</p>
    </div>
    <div class="chunky-card chunky-card--mint" style="grid-column:span 5">
      <h3 class="t-h3">CSV in, CSV out</h3>
      <p class="t-sm" style="margin-top:6px">Import last year's ledger in one go.</p>
    </div>
    <div class="chunky-card chunky-card--blush" style="grid-column:span 5">
      <h3 class="t-h3">Late fees, if you want them</h3>
      <p class="t-sm" style="margin-top:6px">A line on the reminder, not a surprise.</p>
    </div>
    <div class="chunky-card chunky-card--sky" style="grid-column:span 7">
      <h3 class="t-h3">Three clients free, and it stays free</h3>
      <p class="t-sm" style="margin-top:6px">Starter is not a trial. Three clients, unlimited invoices, forever.</p>
    </div>
  </div>
</section>
```

### 12. Feature strip with icons and no cards

When density matters more than bounce. Icons are inline SVGs with `aria-hidden`; each item still has a heading.

```html
<section class="section container" aria-labelledby="f12-h">
  <h2 id="f12-h" class="t-h2">everything the shop needs</h2>
  <div class="grid grid-4" style="margin-top:22px">
    <div class="stack--sm">
      <svg class="icon icon--lg t-accent" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v10H4z"></path><path d="M4 11h16"></path></svg>
      <h3 class="t-h3">Card and cash</h3>
      <p class="t-sm t-muted">Both shown on one screen, no separate till.</p>
    </div>
    <div class="stack--sm">
      <svg class="icon icon--lg t-accent" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v4l3 2"></path></svg>
      <h3 class="t-h3">Offline for an hour</h3>
      <p class="t-sm t-muted">Sales queue up and sync when the wifi returns.</p>
    </div>
    <div class="stack--sm">
      <svg class="icon icon--lg t-accent" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"></path></svg>
      <h3 class="t-h3">Receipts by email</h3>
      <p class="t-sm t-muted">A PDF arrives before the customer leaves.</p>
    </div>
    <div class="stack--sm">
      <svg class="icon icon--lg t-accent" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V8"></path><path d="M10 18V4"></path><path d="M16 18v-8"></path></svg>
      <h3 class="t-h3">A daily total</h3>
      <p class="t-sm t-muted">One text at closing, no report to open.</p>
    </div>
  </div>
</section>
```

### 13. Before and after, side by side

Two panels, the old way in a quiet card, the new way in a chunky one. Label both so nobody has to infer which is which.

```html
<section class="section container" aria-labelledby="f13-h">
  <div class="section-head">
    <p class="t-label">before and after</p>
    <h2 id="f13-h" class="t-h2">same week, two ways</h2>
  </div>
  <div class="grid grid-2" style="gap:20px">
    <div class="card card--quiet">
      <p class="t-label">the spreadsheet</p>
      <ul class="stack--sm" role="list" style="margin-top:10px;padding:0">
        <li class="t-sm">Who was reminded? Check the sent folder.</li>
        <li class="t-sm">Which are overdue? Sort by date and squint.</li>
        <li class="t-sm">Did anyone reply? Search three addresses.</li>
      </ul>
    </div>
    <div class="chunky-card chunky-card--mint">
      <p class="t-label">raseed</p>
      <ul class="stack--sm" role="list" style="margin-top:10px;padding:0">
        <li class="t-sm">Five invoices in one list, with next send day.</li>
        <li class="t-sm">Overdue rows sit at the top with the count of reminders sent.</li>
        <li class="t-sm">Replies arrive on the invoice, not in your inbox.</li>
      </ul>
    </div>
  </div>
</section>
```

### 14. Docs-style feature table

When the features differ by plan or by platform, a table beats cards. Use a row header per feature.

```html
<section class="section container" aria-labelledby="f14-h">
  <h2 id="f14-h" class="t-h2">what runs where</h2>
  <div class="table-wrap card" style="margin-top:18px">
    <table class="table table--top">
      <thead>
        <tr><th scope="col">Feature</th><th scope="col">Web</th><th scope="col">iOS</th><th scope="col">Android</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Send reminders</th><td>Yes</td><td>Yes</td><td>Yes</td></tr>
        <tr><th scope="row">Edit a schedule</th><td>Yes</td><td>Yes</td><td>Yes</td></tr>
        <tr><th scope="row">CSV import</th><td>Yes</td><td>—</td><td>Coming in April</td></tr>
        <tr><th scope="row">Shared inbox</th><td>Yes</td><td>Read only</td><td>Read only</td></tr>
        <tr><th scope="row">Late fee lines</th><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      </tbody>
    </table>
  </div>
</section>
```

---

## 3 · Social proof

### 15. Three named quotes in cards

Named, with a place and a month. No stock portraits of strangers.

```html
<section class="section container" aria-labelledby="s15-h">
  <div class="section-head">
    <p class="t-label">from people using it</p>
    <h2 id="s15-h" class="t-h2">what changed in month two</h2>
  </div>
  <div class="grid grid-3">
    <figure class="card">
      <blockquote class="t-sm">The plan lands on Sunday and the argument about dinner just stops.</blockquote>
      <figcaption class="t-xs muted" style="margin-top:10px">Priya, Leeds · third month</figcaption>
    </figure>
    <figure class="card">
      <blockquote class="t-sm">I sent the first reminder expecting a row. I got paid the same afternoon.</blockquote>
      <figcaption class="t-xs muted" style="margin-top:10px">Mara, studio of one · sixth invoice</figcaption>
    </figure>
    <figure class="card">
      <blockquote class="t-sm">It is the only spreadsheet I have ever been glad to delete.</blockquote>
      <figcaption class="t-xs muted" style="margin-top:10px">Tomasz, two-person workshop · year one</figcaption>
    </figure>
  </div>
</section>
```

### 16. One big pull quote

For a page where a single line carries the proof. `.quote` caps the measure at 34ch so it reads like a sentence, not a paragraph.

```html
<section class="section container" style="max-width:44rem" aria-labelledby="s16-h">
  <p class="t-label">a customer, asked what broke</p>
  <blockquote class="quote" id="s16-h">
    Nothing broke. I just stopped emailing people about money, and they still paid.
    <cite>— Sam Oyelaran · carpenter, Bristol · using raseed since March</cite>
  </blockquote>
</section>
```

### 17. A proof band with four numbers

Numbers go in `.facts` with a caption saying what was measured and when. Never a number without a period.

```html
<section class="section container">
  <div class="panel">
    <p class="t-label">measured across February 2027</p>
    <div class="facts">
      <div class="fact"><b>11,240</b><span>weeks planned</span></div>
      <div class="fact"><b>86%</b><span>of weeks cooked at least four nights</span></div>
      <div class="fact"><b>9 min</b><span>saved on the weekly shop</span></div>
    </div>
  </div>
</section>
```

### 18. Avatar strip with a joined count

For a community or a course. If you cannot count it, do not print it.

```html
<div class="panel" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
  <div class="avatar-group" aria-hidden="true">
    <span class="avatar">MK</span><span class="avatar">RT</span><span class="avatar">JS</span>
    <span class="avatar">PN</span><span class="avatar avatar--sm">+7</span>
  </div>
  <p class="t-sm">Eleven people joined the sourdough room this week, and four posted their first loaf.</p>
</div>
```

### 19. A review that includes the complaint

The three-star review belongs on the page because it is the one that makes the other two believable.

```html
<article class="card" aria-labelledby="s19-h">
  <div class="card__head">
    <h3 id="s19-h" class="card__title">love it, sleeves run long</h3>
    <span class="badge">3 of 5</span>
  </div>
  <div class="card__body">
    <p>The body is perfect and the colour is exactly the photos. The sleeves needed a fold, because I am 158cm.
      For anyone taller this is a five.</p>
  </div>
  <div class="card__foot">
    <span class="t-xs muted">Mei L. · verified buyer · size S</span>
    <span class="t-xs muted">March 2027</span>
  </div>
</article>
```

### 20. Press mentions with plain text names

Text names in the label face beat logo walls: logos need permissions and half of them are illegible at 24px.

```html
<section class="section container" aria-labelledby="s20-h">
  <p class="t-label" id="s20-h">mentioned in</p>
  <div class="cluster" style="gap:28px;margin-top:12px">
    <span class="t-sm" style="font-weight:600">The Ledger Weekly</span>
    <span class="t-sm" style="font-weight:600">Bristol Evening Post</span>
    <span class="t-sm" style="font-weight:600">Small Shops Podcast</span>
    <span class="t-sm" style="font-weight:600">Craft Magazine</span>
  </div>
</section>
```

---

## 4 · Stat strips

### 21. Three facts under a heading

The default. `.facts` gives a top rule and three equal columns; under 720px they stack.

```html
<div class="facts">
  <div class="fact"><b>$18,420</b><span>collected this month</span></div>
  <div class="fact"><b>$1,250</b><span>still outstanding</span></div>
  <div class="fact"><b>6.2 days</b><span>average time to pay</span></div>
</div>
```

### 22. A dashboard stat row with big numbers

`.stat-row` is the bigger, looser variant for the top of a dashboard.

```html
<div class="stat-row" role="group" aria-label="This month">
  <div>
    <p class="stat__value">$18,420</p>
    <p class="stat__label">collected</p>
  </div>
  <div>
    <p class="stat__value">6</p>
    <p class="stat__label">invoices open</p>
  </div>
  <div>
    <p class="stat__value">2</p>
    <p class="stat__label">need a nudge</p>
  </div>
</div>
```

### 23. Facts with a comparison

When a number only means something next to last month. Put the change in the `span`, in words.

```html
<div class="facts">
  <div class="fact"><b>$4,810</b><span>collected in March, up $540 on February</span></div>
  <div class="fact"><b>4.1 days</b><span>average time to pay, down from 7.9</span></div>
  <div class="fact"><b>1</b><span>invoice over 30 days, down from five</span></div>
</div>
```

### 24. A progress pair for a goal

A goal needs the target, the current value and the remaining amount — three facts, one bar.

```html
<div class="card">
  <div class="card__head">
    <h3 class="card__title">June target</h3>
    <span class="badge">64%</span>
  </div>
  <div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="June target progress">
    <div class="progress__bar" style="width:64%"></div>
  </div>
  <div class="row-between">
    <span class="t-sm mono">$6,400 of $10,000</span>
    <span class="t-xs muted">$3,600 to go · 9 days left</span>
  </div>
</div>
```

### 25. A compact four-up strip in a chunky card

For a closing band or a small screen. Four numbers, no labels longer than three words.

```html
<div class="chunky-card chunky-card--yellow" style="padding:22px">
  <div class="grid grid-4" style="gap:16px;text-align:center">
    <div><p class="t-h2">3</p><p class="t-xs">clients free</p></div>
    <div><p class="t-h2">3</p><p class="t-xs">reminders max</p></div>
    <div><p class="t-h2">1 min</p><p class="t-xs">to first invoice</p></div>
    <div><p class="t-h2">0</p><p class="t-xs">sales calls</p></div>
  </div>
</div>
```

---

## 5 · Pricing

### 26. Three plans with one featured

The shipped pattern. One featured, two plain, a line under each name saying who it is for.

```html
<div class="pricing">
  <article class="plan">
    <div class="plan__name">Starter</div>
    <div class="plan__price">$0</div>
    <p class="t-sm t-muted">for the first three clients</p>
    <ul class="plan__list"><li>3 active clients</li><li>Unlimited invoices</li><li>3 reminders per invoice</li></ul>
    <a class="btn btn--secondary btn--block" href="signin.html">Start free</a>
  </article>
  <article class="plan plan--featured">
    <div class="plan__name">Pro · most chosen</div>
    <div class="plan__price">$12<small> per month</small></div>
    <p class="t-sm t-muted">for freelancers past their third client</p>
    <ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li></ul>
    <a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
  </article>
  <article class="plan">
    <div class="plan__name">Studio</div>
    <div class="plan__price">$29<small> per month</small></div>
    <p class="t-sm t-muted">for a small team sharing the chasing</p>
    <ul class="plan__list"><li>Everything in Pro</li><li>5 seats included</li><li>Shared reply inbox</li></ul>
    <a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a>
  </article>
</div>
```

### 27. Plans as chunky cards

When the page wants more bounce than `.plan` allows. Keep the featured one with the berry button; colour the other two differently, not the same.

```html
<div class="grid grid-3" style="align-items:stretch">
  <article class="chunky-card chunky-card--mint chunky-hover" style="display:flex;flex-direction:column">
    <p class="t-label">loaf club</p>
    <p class="t-display" style="font-size:2.2rem;margin-top:6px">$18</p>
    <p class="t-sm" style="margin-top:6px">four loaves a month, any kind</p>
    <a class="btn btn--secondary btn--block squish" href="join.html" style="margin-top:auto">Join the loaf club</a>
  </article>
  <article class="chunky-card chunky-card--pink chunky-hover" style="display:flex;flex-direction:column">
    <p class="t-label">cake table</p>
    <p class="t-display" style="font-size:2.2rem;margin-top:6px">$42</p>
    <p class="t-sm" style="margin-top:6px">a cake for eight, any flavour</p>
    <a class="btn btn--primary btn--block squish" href="join.html" style="margin-top:auto">Order a cake</a>
  </article>
  <article class="chunky-card chunky-card--sky chunky-hover" style="display:flex;flex-direction:column">
    <p class="t-label">wholesale</p>
    <p class="t-display" style="font-size:2.2rem;margin-top:6px">from $60</p>
    <p class="t-sm" style="margin-top:6px">for restaurants and cafés</p>
    <a class="btn btn--secondary btn--block squish" href="join.html" style="margin-top:auto">Ask about wholesale</a>
  </article>
</div>
```

### 28. Billing period toggle

Native radios that look like segmented pills. The saving is stated in money, never as a percentage alone.

```html
<fieldset>
  <legend class="field__label">Billing</legend>
  <div class="cluster" style="margin-top:6px">
    <label class="mc-pill-tab" style="cursor:pointer">
      <input type="radio" name="period" id="p-month" value="month" checked> <span>Monthly · $12</span>
    </label>
    <label class="mc-pill-tab" style="cursor:pointer">
      <input type="radio" name="period" id="p-year" value="year"> <span>Yearly · $120, saves $24</span>
    </label>
  </div>
  <p class="t-xs muted" style="margin-top:8px">Cancel any time. Unused months are refunded to the card.</p>
</fieldset>
```

### 29. A single plan card with a receipt summary

For a one-price product or a checkout review. Total, what is included, what happens next.

```html
<article class="card" style="max-width:26rem">
  <div class="card__head">
    <h3 class="card__title">Pro, yearly</h3>
    <span class="badge badge--ok">Best value</span>
  </div>
  <dl class="dl">
    <dt>Twelve months</dt><dd class="mono">$120.00</dd>
    <dt>VAT, 20%</dt><dd class="mono">$24.00</dd>
    <dt>Renews</dt><dd>1 February 2028</dd>
  </dl>
  <div class="card__foot">
    <strong class="t-h3">$144.00</strong>
    <a class="btn btn--primary" href="checkout.html">Pay by card</a>
  </div>
</article>
```

### 30. Comparison table from §B4.5

The full feature grid for when plans differ by more than five things. Note the dash rows and the plain-language cells.

```html
<div class="table-wrap card">
  <table class="table table--top">
    <caption>What each plan includes</caption>
    <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Studio</th></tr></thead>
    <tbody>
      <tr><th scope="row">Active clients</th><td>3</td><td>Unlimited</td><td>Unlimited</td></tr>
      <tr><th scope="row">Reminders per invoice</th><td>3</td><td>Up to 6, on days you pick</td><td>Up to 6</td></tr>
      <tr><th scope="row">Late fee lines</th><td>—</td><td>Included</td><td>Included</td></tr>
      <tr><th scope="row">Seats</th><td>1</td><td>1</td><td>5, more at $4 each</td></tr>
    </tbody>
  </table>
</div>
```

### 31. Pricing FAQ with a refund note

Four questions that stop the support tickets: the limit, the cancel, the downgrade, the fees.

```html
<div class="stack" style="max-width:48rem">
  <details class="acc">
    <summary>What happens when the fourth client arrives?</summary>
    <div class="acc__body"><p>Nothing breaks. The fourth client is saved, reminders for it are paused, and one banner asks
      you to choose Pro. Your three existing schedules keep running.</p></div>
  </details>
  <details class="acc">
    <summary>Can I cancel without emailing anyone?</summary>
    <div class="acc__body"><p>Yes. Settings, Billing, Cancel. Reminders stop at the end of the month you paid for, and
      invoices stay readable for 90 days.</p></div>
  </details>
  <details class="acc">
    <summary>Do you take a cut of what I collect?</summary>
    <div class="acc__body"><p>No. Card fees are 1.4% plus 20 cents, charged by the processor and listed on every invoice.</p></div>
  </details>
  <details class="acc">
    <summary>What if I want a refund?</summary>
    <div class="acc__body"><p>Email us within 14 days and we refund the last payment in full, no form. After that, unused
      months on a yearly plan are refunded to the card.</p></div>
  </details>
</div>
```

---

## 6 · Closing bands

### 32. Mint chunky closing band

The standard end of a landing page. One sticker in the corner, one heading, two buttons, nothing else.

```html
<section class="section container">
  <div class="chunky-card chunky-card--mint" style="text-align:center;padding:56px 24px;position:relative;overflow:hidden">
    <span class="sticker sticker--pink" aria-hidden="true"
      style="position:absolute;top:16px;right:20px;transform:rotate(8deg)">3 free</span>
    <h2 class="t-h2">ready to stop chasing?</h2>
    <p class="t-lede" style="margin:12px auto 0;max-width:40ch">Send your first invoice in about a minute. No card, no sales call.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary squish" href="signin.html">Send your first invoice</a>
      <a class="btn btn--secondary squish" href="docs.html">See how it works</a>
    </div>
  </div>
</section>
```

### 33. Closing band on the ink ground

For a page that ends strong. Contrast is ink background with cream text and a yuzu button; check the button text is ink, not white.

```html
<section style="background:var(--banner-bg);color:var(--banner-fg);padding:64px 0">
  <div class="container" style="text-align:center;max-width:40rem">
    <p class="t-label" style="color:var(--mc-yuzu)">week 41 prompt</p>
    <h2 class="t-h2" style="color:var(--banner-fg)">bake something you have never tried</h2>
    <p class="t-sm" style="margin-top:10px">Post by Sunday midnight. 128 people have answered already.</p>
    <div class="btn-row" style="justify-content:center;margin-top:20px">
      <a class="btn btn--secondary squish" href="community.html">Answer this week</a>
    </div>
  </div>
</section>
```

### 34. Closing band with a single field

A waitlist at the end of the page. Label above the input, button beside; stacking under 420px is handled by the flex-wrap.

```html
<section class="section container" style="max-width:40rem;text-align:center">
  <h2 class="t-h2">the shop opens on 4 April</h2>
  <p class="t-sm t-muted" style="margin-top:8px">Forty places for the first week. Leave an email and you get the link an hour early.</p>
  <form class="cluster" style="justify-content:center;margin-top:18px;align-items:flex-end" action="#">
    <div class="field" style="text-align:left">
      <label class="field__label" for="c34-email">Email address</label>
      <input class="input" id="c34-email" name="email" type="email" placeholder="you@example.test">
    </div>
    <button class="btn btn--primary squish" type="submit">Tell me on 4 April</button>
  </form>
</section>
```

### 35. Closing band with two cards side by side

For a page that ends by offering two paths (start, or talk first). Give them different weights.

```html
<section class="section container">
  <div class="grid grid-2" style="gap:20px">
    <div class="chunky-card chunky-card--yellow chunky-hover">
      <h2 class="t-h3">Start free</h2>
      <p class="t-sm" style="margin-top:6px">Three clients, unlimited invoices, no card.</p>
      <a class="btn btn--secondary squish" href="signin.html" style="margin-top:14px">Create an account</a>
    </div>
    <div class="panel">
      <h2 class="t-h3">Talk to a person first</h2>
      <p class="t-sm t-muted" style="margin-top:6px">Twenty minutes on a call, with someone who uses the app for real invoices.</p>
      <a class="btn btn--quiet" href="contact.html" style="margin-top:14px">Book twenty minutes</a>
    </div>
  </div>
</section>
```

### 36. Previous and next band

For the bottom of an article, a docs page or a case study. Two links with the destination's own title.

```html
<nav class="section section--tight container" aria-label="More guides">
  <div class="grid grid-2" style="gap:16px">
    <a class="card chunky-hover" href="reminders.html" style="text-decoration:none;color:var(--fg)">
      <p class="t-label">previous</p>
      <p class="t-h3" style="margin-top:6px">How a reminder schedule works</p>
    </a>
    <a class="card chunky-hover" href="late-fees.html" style="text-decoration:none;color:var(--fg)">
      <p class="t-label">next</p>
      <p class="t-h3" style="margin-top:6px">Adding a late fee line</p>
    </a>
  </div>
</nav>
```

### 37. A footer call to action inside the footer

When the page is long and a full band is too much. Sits above the link columns, separated by a rule.

```html
<div class="footer" style="padding-top:0">
  <div class="container">
    <div class="row-between" style="padding:28px 0;border-top:1px solid var(--line)">
      <div>
        <h2 class="t-h3">Three clients free, forever</h2>
        <p class="t-sm t-muted" style="margin-top:4px">No card, no sales call, cancel from settings.</p>
      </div>
      <a class="btn btn--primary squish" href="signin.html">Send your first invoice</a>
    </div>
  </div>
</div>
```

---

## 7 · Forms

### 38. A single field with label, hint and error

The base unit. Label above the input, hint below the label, error below the input and wired with `aria-describedby`.

```html
<div class="field is-invalid">
  <label class="field__label" for="f38-email">Client email <span class="req" aria-hidden="true">*</span></label>
  <p class="field__hint" id="f38-hint">Reminders are sent from your address to this one.</p>
  <input class="input" id="f38-email" name="email" type="email" aria-describedby="f38-hint f38-err"
    aria-invalid="true" value="dana@studio" required>
  <p class="field__error" id="f38-err" role="alert">That address is missing its ending. Try dana@studio.test.</p>
</div>
```

### 39. Two-column field row

`.field-row` is two equal columns above 640px and one column below. Use it for pairs people think of together.

```html
<div class="field-row">
  <div class="field">
    <label class="field__label" for="f39-first">First name</label>
    <input class="input" id="f39-first" name="first" autocomplete="given-name">
  </div>
  <div class="field">
    <label class="field__label" for="f39-last">Last name</label>
    <input class="input" id="f39-last" name="last" autocomplete="family-name">
  </div>
</div>
<div class="field-row" style="margin-top:16px">
  <div class="field">
    <label class="field__label" for="f39-due">Due date</label>
    <input class="input" id="f39-due" name="due" type="date" value="2027-02-14">
  </div>
  <div class="field">
    <label class="field__label" for="f39-amount">Amount</label>
    <span class="input-group">
      <span class="input-affix" aria-hidden="true">$</span>
      <input class="input" id="f39-amount" name="amount" inputmode="decimal" value="1250.00">
    </span>
  </div>
</div>
```

### 40. Search field with an icon

`.search` positions the icon inside the input; the input keeps a 38px left padding.

```html
<div class="search" style="max-width:22rem">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M16 16l4 4"></path></svg>
  <label class="sr-only" for="f40-q">Search invoices</label>
  <input class="input" id="f40-q" name="q" type="search" placeholder="Search client or invoice number">
</div>
```

### 41. Switch rows in a settings panel

One switch per line, label on the left, a one-line consequence underneath, the control on the right.

```html
<div class="panel stack">
  <div class="row-between">
    <label class="switch" for="f41-1">
      <span class="switch__track" aria-hidden="true"></span>
      <span class="check__text">Send on Saturdays
        <small>Saturdays are fine for some clients. Most prefer a weekday.</small></span>
    </label>
    <input type="checkbox" id="f41-1" name="saturday" checked>
  </div>
  <div class="row-between">
    <label class="switch" for="f41-2">
      <span class="switch__track" aria-hidden="true"></span>
      <span class="check__text">Copy me on every reminder
        <small>You get a copy in your inbox, which doubles your inbox.</small></span>
    </label>
    <input type="checkbox" id="f41-2" name="copy">
  </div>
</div>
```

If the switch needs to sit *inside* its label for click targets, wrap the whole row in a `<label class="switch">` and drop the extra `input` at the end; the pattern above keeps the input addressable by id for scripts.

### 42. A three-step form with a progress list

The step list is text, not only a bar, so a person knows how much is left before starting.

```html
<ol class="steps" style="margin-bottom:24px">
  <li class="is-done"><b>Client</b>Name and email</li>
  <li class="is-current" aria-current="step"><b>Invoice</b>Amount and due date</li>
  <li><b>Reminders</b>Pick the days</li>
</ol>
<form class="card" action="#">
  <div class="field">
    <label class="field__label" for="f42-amt">Amount</label>
    <span class="input-group">
      <span class="input-affix" aria-hidden="true">$</span>
      <input class="input" id="f42-amt" name="amount" inputmode="decimal">
    </span>
  </div>
  <div class="field" style="margin-top:14px">
    <label class="field__label" for="f42-note">Line item</label>
    <input class="input" id="f42-note" name="note" placeholder="Brand identity, February">
    <p class="field__hint">This is what your client sees on the invoice.</p>
  </div>
  <div class="row-between" style="margin-top:18px">
    <a class="btn btn--quiet" href="#step-1">Back</a>
    <button class="btn btn--primary squish" type="submit">Next: pick reminder days</button>
  </div>
</form>
```

### 43. A form summary of errors

When a submit fails validation, put a summary at the top of the form that links to each field.

```html
<div class="form-summary" role="alert" aria-labelledby="f43-h">
  <h3 id="f43-h">Two things need fixing before this sends</h3>
  <ul>
    <li><a href="#f43-email">Email address</a> is missing its ending.</li>
    <li><a href="#f43-due">Due date</a> is in the past. Pick today or later.</li>
  </ul>
</div>
```

---

## 8 · Cards and lists

### 44. A card with head, body and footer

The standard content card. The footer is where the action lives, so one card has one action.

```html
<article class="card">
  <div class="card__head">
    <h3 class="card__title">Northline Coffee</h3>
    <span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span>
  </div>
  <div class="card__body">
    <p>Invoice #0411 for $1,250.00 was due on the 14th. Reminder 2 sent on the 24th.</p>
  </div>
  <div class="card__foot">
    <span class="t-xs muted mono">#0411</span>
    <button class="btn btn--primary btn--sm" type="button">Send the last reminder</button>
  </div>
</article>
```

### 45. A list of rows with status, no table

For four to six rows on a phone, a list of `.panel` rows beats a table. Each row is a link with the whole row tappable.

```html
<ul class="stack" role="list" style="list-style:none;padding:0">
  <li>
    <a class="panel panel--pad-sm chunky-hover" href="invoice.html"
      style="display:flex;justify-content:space-between;gap:14px;align-items:center;text-decoration:none;color:var(--fg)">
      <span>
        <strong>Studio Oak</strong>
        <span class="t-xs muted" style="display:block">#0412 · due 20 February</span>
      </span>
      <span class="status status--ok"><i class="dot dot--ok"></i>Paid early</span>
    </a>
  </li>
  <li>
    <a class="panel panel--pad-sm chunky-hover" href="invoice.html"
      style="display:flex;justify-content:space-between;gap:14px;align-items:center;text-decoration:none;color:var(--fg)">
      <span>
        <strong>Mara Feld</strong>
        <span class="t-xs muted" style="display:block">#0410 · due 2 March</span>
      </span>
      <span class="status"><i class="dot"></i>Due in 6 days</span>
    </a>
  </li>
</ul>
```

### 46. A two-up feature card with an illustration slot

The illustration is an SVG with `role="img"` and a `<title>`; the slot keeps `aspect-ratio` so nothing shifts.

```html
<article class="chunky-card chunky-card--blush chunky-hover">
  <div style="aspect-ratio:3/2;background:var(--surface);border:2px solid var(--fg);border-radius:16px;
    display:grid;place-items:center">
    <svg viewBox="0 0 120 80" width="120" height="80" role="img" aria-labelledby="f46-t">
      <title id="f46-t">a stack of index cards with a pin</title>
      <rect x="16" y="26" width="70" height="44" rx="8" fill="var(--mc-yuzu)" stroke="var(--mc-ink)" stroke-width="4"></rect>
      <circle cx="96" cy="24" r="9" fill="var(--mc-berry)" stroke="var(--mc-ink)" stroke-width="4"></circle>
    </svg>
  </div>
  <h3 class="t-h3" style="margin-top:14px">Every promise on one index card</h3>
  <p class="t-sm" style="margin-top:6px">What you sold, when you said it, and what you said back.</p>
</article>
```

### 47. A row with an avatar, name, note and action

For comments, invites and mentions. The name is text, the avatar is decorative.

```html
<div class="panel panel--pad-sm" style="display:flex;gap:12px;align-items:flex-start">
  <span class="avatar avatar--sm" aria-hidden="true">PN</span>
  <div style="flex:1;min-width:0">
    <p class="t-sm"><strong>Priya Nandakumar</strong> <span class="t-xs muted">· invited 3 hours ago</span></p>
    <p class="t-sm t-muted" style="margin-top:4px">Priya can see invoices and replies on this ledger. She cannot change reminder days.</p>
  </div>
  <button class="btn btn--quiet btn--sm" type="button">Remove</button>
</div>
```

### 48. A three-up gallery with captions

When images are content, not decoration: each figure has a caption and real alt text, and the grid reflows with `grid--auto`.

```html
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px">
  <figure class="card card--flush">
    <div style="aspect-ratio:4/3;background:var(--bg-2)"></div>
    <figcaption class="card--pad-sm t-xs muted" style="padding:12px">Seven loaves on the rack at 7am.</figcaption>
  </figure>
  <figure class="card card--flush">
    <div style="aspect-ratio:4/3;background:var(--bg-2)"></div>
    <figcaption class="card--pad-sm t-xs muted" style="padding:12px">The cardamom buns, before the glaze.</figcaption>
  </figure>
  <figure class="card card--flush">
    <div style="aspect-ratio:4/3;background:var(--bg-2)"></div>
    <figcaption class="card--pad-sm t-xs muted" style="padding:12px">Mill Lane at six, with the oven on.</figcaption>
  </figure>
</div>
```

### 49. A card with a flag badge

For drafts, unsent items, or anything mid-flight. The badge carries the word; the border stays quiet.

```html
<article class="card card--quiet">
  <div class="card__head">
    <div>
      <h3 class="card__title" style="font-size:var(--fs-body)">March invoices for Studio Oak</h3>
      <p class="t-xs muted">saved as a draft · 4 items · $7,410.00</p>
    </div>
    <span class="badge badge--warn">Draft</span>
  </div>
  <p class="t-sm t-muted">Drafts keep their reminder schedule once sent. Nothing is scheduled yet.</p>
</article>
```

### 50. A dense list with mono metadata

When the list is the working surface: name, id, amount on the right, one status, no card padding.

```html
<ul class="stack--sm" role="list" style="list-style:none;padding:0">
  <li class="row-between" style="padding:10px 0;border-bottom:1px solid var(--line)">
    <span class="cluster"><strong class="t-sm">Studio Oak</strong><span class="t-xs muted mono">#0412</span></span>
    <span class="cluster"><span class="t-xs mono">$4,800.00</span><span class="status status--ok"><i class="dot dot--ok"></i>Paid</span></span>
  </li>
  <li class="row-between" style="padding:10px 0;border-bottom:1px solid var(--line)">
    <span class="cluster"><strong class="t-sm">Northline Coffee</strong><span class="t-xs muted mono">#0411</span></span>
    <span class="cluster"><span class="t-xs mono">$1,250.00</span><span class="status status--warn"><i class="dot dot--warn"></i>Overdue</span></span>
  </li>
  <li class="row-between" style="padding:10px 0">
    <span class="cluster"><strong class="t-sm">Mara Feld</strong><span class="t-xs muted mono">#0410</span></span>
    <span class="cluster"><span class="t-xs mono">$3,600.00</span><span class="status"><i class="dot"></i>Due in 6 days</span></span>
  </li>
</ul>
```

### 51. A card grid with a "see all" row

For a dashboard section that shows three of twelve. The link says how many there are, not "View more".

```html
<section aria-labelledby="f51-h">
  <div class="row-between">
    <h2 id="f51-h" class="t-h3">Open invoices</h2>
    <a class="link-arrow" href="invoices.html">All 12 open invoices <span aria-hidden="true">→</span></a>
  </div>
  <div class="grid grid-3" style="margin-top:12px">
    <article class="card card--pad-sm"><p class="t-label">#0411</p><p class="t-sm" style="margin-top:4px">Northline Coffee</p><p class="t-h3 mono" style="margin-top:10px">$1,250</p></article>
    <article class="card card--pad-sm"><p class="t-label">#0410</p><p class="t-sm" style="margin-top:4px">Mara Feld</p><p class="t-h3 mono" style="margin-top:10px">$3,600</p></article>
    <article class="card card--pad-sm"><p class="t-label">#0409</p><p class="t-sm" style="margin-top:4px">Hollis &amp; Grey</p><p class="t-h3 mono" style="margin-top:10px">$2,140</p></article>
  </div>
</section>
```

---

## 9 · Tables

### 52. Invoice table with a status column and a row action

The most-used table in the examples. Status words carry the meaning; the dot is a second signal.

```html
<div class="table-wrap card">
  <table class="table">
    <thead>
      <tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="num">Action</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Northline Coffee</strong><br><span class="t-xs t-muted mono">#0411</span></td>
        <td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, reminder 2 of 3</span></td>
        <td class="num">$1,250.00</td>
        <td class="cell-actions"><button class="btn btn--primary btn--sm" type="button">Send reminder</button></td>
      </tr>
      <tr>
        <td><strong>Studio Oak</strong><br><span class="t-xs t-muted mono">#0412</span></td>
        <td><span class="status status--ok"><i class="dot dot--ok"></i>Paid 2 days early</span></td>
        <td class="num">$4,800.00</td>
        <td class="cell-actions"><span class="t-xs t-muted">Closed</span></td>
      </tr>
    </tbody>
    <tfoot>
      <tr><td>2 invoices</td><td></td><td class="num">$6,050.00</td><td></td></tr>
    </tfoot>
  </table>
</div>
```

### 53. A table that stacks on phones

Every `td` needs a `data-label`. Keep to four columns or fewer when stacking.

```html
<div class="table-wrap card">
  <table class="table table--stack">
    <thead><tr><th scope="col">Plan</th><th scope="col">Seats</th><th scope="col" class="num">Monthly</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="Plan">Starter</td>
        <td data-label="Seats">1</td>
        <td data-label="Monthly" class="num">$0</td>
      </tr>
      <tr>
        <td data-label="Plan">Pro</td>
        <td data-label="Seats">1</td>
        <td data-label="Monthly" class="num">$12</td>
      </tr>
      <tr>
        <td data-label="Plan">Studio</td>
        <td data-label="Seats">5</td>
        <td data-label="Monthly" class="num">$29</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 54. A compact table inside a card body

`.table--compact` is for dense data in a card that already has a title.

```html
<div class="card">
  <div class="card__head">
    <h3 class="card__title">Reminder log</h3>
    <span class="card__meta">last 7 days</span>
  </div>
  <table class="table table--compact">
    <thead><tr><th scope="col">Sent</th><th scope="col">Invoice</th><th scope="col">Result</th></tr></thead>
    <tbody>
      <tr><td class="mono">24 Feb 09:40</td><td>#0411</td><td>Opened twice</td></tr>
      <tr><td class="mono">21 Feb 09:40</td><td>#0410</td><td>Opened, no reply</td></tr>
      <tr><td class="mono">18 Feb 09:40</td><td>#0409</td><td>Bounced, address fixed</td></tr>
    </tbody>
  </table>
</div>
```

### 55. A sortable table

The header buttons carry `aria-sort` on the `th`, and the sort state is announced in a live region.

```html
<div class="table-wrap card">
  <table class="table" id="f55-table">
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <button class="btn btn--quiet btn--sm" type="button" data-sort="name">Client</button>
        </th>
        <th scope="col" class="num" aria-sort="none">
          <button class="btn btn--quiet btn--sm" type="button" data-sort="amount">Amount</button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Hollis &amp; Grey</td><td class="num" data-amount="2140">$2,140.00</td></tr>
      <tr><td>Mara Feld</td><td class="num" data-amount="3600">$3,600.00</td></tr>
      <tr><td>Northline Coffee</td><td class="num" data-amount="1250">$1,250.00</td></tr>
    </tbody>
  </table>
</div>
<p class="sr-only" role="status" id="f55-live"></p>
```

### 56. A key-value table for settings or specs

When the left column is the label, `scope="row"` on the `th` makes it a proper data table.

```html
<div class="table-wrap card">
  <table class="table table--top">
    <tbody>
      <tr><th scope="row">Sending address</th><td class="mono">mara@studio.test</td></tr>
      <tr><th scope="row">Reply-to</th><td class="mono">mara@studio.test</td></tr>
      <tr><th scope="row">Reminder days</th><td>3, 10 and 21 days after the due date</td></tr>
      <tr><th scope="row">Late fee</th><td>2% after day 24, shown on the reminder</td></tr>
      <tr><th scope="row">Quiet hours</th><td>Nothing sends between 19:00 and 07:00 local time</td></tr>
    </tbody>
  </table>
</div>
```

---

## 10 · Navigation

### 57. The standard nav with a CTA

Brand left, links centre-right, one small primary. The current page gets `aria-current="page"`, which draws the berry underline.

```html
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">raseed<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="product.html">Product</a>
      <a href="pricing.html">Pricing</a>
      <a href="docs.html" aria-current="page">Docs</a>
      <a href="changelog.html">Changelog</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--secondary btn--sm" href="signin.html">Sign in</a>
      <a class="btn btn--primary btn--sm" href="signin.html">Start free</a>
    </div>
  </div>
</header>
```

### 58. Nav with a mobile menu

`.nav-mobile` is a `<details>` element that ships hidden and appears under 720px. No script, no focus trap.

```html
<details class="nav-mobile">
  <summary class="icon-btn" aria-label="Menu">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
  </summary>
  <nav class="nav-mobile__panel" aria-label="Menu">
    <a href="product.html">Product</a>
    <a href="pricing.html">Pricing</a>
    <a href="docs.html">Docs</a>
    <a href="changelog.html">Changelog</a>
    <a class="btn btn--primary btn--sm" href="signin.html" style="margin-top:6px">Start free</a>
  </nav>
</details>
```

### 59. Breadcrumbs

Start at the section, not at the site name. The last item is the current page and is not a link.

```html
<nav aria-label="Breadcrumb" style="padding:14px 0">
  <ol class="crumbs" role="list">
    <li><a href="docs.html">Docs</a></li>
    <li><a href="docs.html#reminders">Reminders</a></li>
    <li><span aria-current="page">How a reminder schedule works</span></li>
  </ol>
</nav>
```

### 60. Tabs with a panel

Real buttons with `role="tab"`, `aria-selected`, `aria-controls`, and one visible panel. The script lives in `scripts-advanced.md`.

```html
<div class="tabs" role="tablist" aria-label="Invoice detail">
  <button class="tab" role="tab" id="f60-t1" aria-selected="true" aria-controls="f60-p1" type="button">Timeline</button>
  <button class="tab" role="tab" id="f60-t2" aria-selected="false" aria-controls="f60-p2" tabindex="-1" type="button">Replies</button>
  <button class="tab" role="tab" id="f60-t3" aria-selected="false" aria-controls="f60-p3" tabindex="-1" type="button">History</button>
</div>
<div class="tabpanel" role="tabpanel" id="f60-p1" aria-labelledby="f60-t1">
  <p class="t-sm">Sent 14 February · opened twice · reminder 2 sent on the 24th · due in 4 days.</p>
</div>
<div class="tabpanel" role="tabpanel" id="f60-p2" aria-labelledby="f60-t2" hidden>
  <p class="t-sm">No replies on this invoice yet.</p>
</div>
<div class="tabpanel" role="tabpanel" id="f60-p3" aria-labelledby="f60-t3" hidden>
  <p class="t-sm">Amount changed once, from $1,100 to $1,250 on 12 February.</p>
</div>
```

### 61. Pill tabs for filters

`.mc-pill-tab` is the visual filter chip. With `aria-selected` they work as a tablist too; with `aria-pressed` they are toggles.

```html
<div class="cluster" role="group" aria-label="Filter invoices">
  <button class="mc-pill-tab" type="button" aria-pressed="true">All <span class="mono">12</span></button>
  <button class="mc-pill-tab" type="button" aria-pressed="false">Overdue <span class="mono">2</span></button>
  <button class="mc-pill-tab" type="button" aria-pressed="false">Drafts <span class="mono">3</span></button>
  <button class="mc-pill-tab" type="button" aria-pressed="false">Paid <span class="mono">7</span></button>
</div>
```

---

## 11 · Feedback

### 62. An inline alert in flow

Never floating. The icon is decorative; the title carries the meaning.

```html
<div class="alert alert--warn" role="status">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z"></path><path d="M12 10v4"></path></svg>
  <div>
    <span class="alert__title">Two reminders were held back</span>
    <span>Northline Coffee's address bounced on the 21st. Fix the address to release the schedule.</span>
  </div>
</div>
```

### 63. A success alert under a form

Short, past tense, with the exact time. Links to the next step rather than saying "view".

```html
<div class="alert alert--ok" role="status">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"></path></svg>
  <div>
    <span class="alert__title">Invoice #0413 sent at 14:02</span>
    <span>First reminder goes out on 20 February unless Studio Oak pays first.
      <a href="invoice.html">Open the invoice</a></span>
  </div>
</div>
```

### 64. A page-level banner

One line across the top of the page for a shared message: an outage, a price change, an event. Dismissible and remembered for the session.

```html
<div class="banner" role="region" aria-label="Site notice">
  <div class="container">
    <p><strong>Scheduled work on Saturday:</strong> reminders pause between 02:00 and 04:00 UTC and send right after.</p>
    <button class="btn btn--quiet btn--sm" type="button" style="color:inherit" data-dismiss-banner>Dismiss</button>
  </div>
</div>
```

### 65. A toast stack

The container has `aria-live`; each toast has `role="status"`. The close button is a real button with a label.

```html
<div class="toasts" aria-live="polite" aria-atomic="false">
  <div class="toast" role="status">
    <div class="toast__body">
      <p class="toast__title">Reminder queued</p>
      <p>Northline Coffee gets it at 09:40. It stops if they pay first.</p>
    </div>
    <button class="toast__close" type="button" aria-label="Dismiss notification">×</button>
  </div>
</div>
```

### 66. A tooltip built with `data-tip`

For a short definition only. If the tooltip contains anything the person needs in order to act, put it in visible text.

```html
<span class="tip">
  <button class="btn btn--quiet btn--sm" type="button" data-tip="Counts every reminder we sent on this invoice">3 of 3 sent</button>
</span>
```

### 67. A skeleton loading a card

Skeletons should match the shape they replace, or the page jumps when the data lands.

```html
<div class="card" aria-busy="true" aria-label="Loading invoice">
  <div class="card__head">
    <div class="skeleton skeleton--title"></div>
    <div class="skeleton skeleton--circle"></div>
  </div>
  <div class="skeleton skeleton--text"></div>
  <div class="skeleton skeleton--text skeleton--w-75"></div>
  <div class="skeleton skeleton--text skeleton--w-50"></div>
</div>
```

---

## 12 · Empty states

### 68. First run

Names the state, says what will appear, offers the first action. One playful part at most.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M4 6h16v12H4z"></path><path d="M8 11h8"></path></svg>
  </div>
  <h3>No invoices yet</h3>
  <p>Send the first one and it appears here with its own reminder schedule. Three clients are free, no card.</p>
  <a class="btn btn--primary squish" href="invoice.html">Write the first invoice</a>
</div>
```

### 69. Cleared

An acknowledgement, a number, a way back. No upsell.

```html
<div class="empty" role="status">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"></path></svg>
  </div>
  <h3>Inbox at zero</h3>
  <p>Eleven replies answered today. Nothing is waiting.</p>
  <a class="btn btn--secondary btn--sm" href="dashboard.html">Back to the dashboard</a>
</div>
```

### 70. No results with removable filters

The fix is one tap, and the filters are listed as the reason.

```html
<div class="empty">
  <h3>No matches for those filters</h3>
  <p>Three filters are on. Most invoices are paid and under $2,000, so try removing one.</p>
  <div class="cluster" style="justify-content:center">
    <button class="mc-pill-tab" type="button">Overdue <span aria-hidden="true">×</span></button>
    <button class="mc-pill-tab" type="button">Over $2,000 <span aria-hidden="true">×</span></button>
    <button class="mc-pill-tab" type="button">Sent in March <span aria-hidden="true">×</span></button>
  </div>
  <button class="btn btn--quiet btn--sm" type="button">Clear all filters</button>
</div>
```

### 71. Broken

Not fun. What happened, what to do, one retry, one support link, `role="alert"`.

```html
<div class="empty" role="alert">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M12 4l9 16H3z"></path><path d="M12 10v4"></path></svg>
  </div>
  <h3>The list didn't load</h3>
  <p>Your connection dropped for a moment. Nothing was lost — try again and it should arrive in a second.</p>
  <button class="btn btn--primary" type="button" data-retry>Try again</button>
  <p class="t-xs muted">Still stuck? <a class="t-link" href="support.html">Tell us what you saw</a></p>
</div>
```

### 72. Empty table with headers kept

The headers tell the person what will be there, so nothing looks broken.

```html
<div class="table-wrap card">
  <table class="table">
    <thead><tr><th scope="col">Client</th><th scope="col">Invoice</th><th scope="col">Send day</th></tr></thead>
    <tbody>
      <tr>
        <td colspan="3" style="text-align:center;padding:30px 12px">
          <p class="t-sm" style="font-weight:600">Nothing queued this week</p>
          <p class="t-xs t-muted" style="margin-top:4px">Reminders appear here the day before they send.</p>
          <a class="btn btn--secondary btn--sm" href="invoice.html" style="margin-top:10px">Add an invoice</a>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 13 · Editorial

### 73. Article header with a deck and a byline

The deck is one sentence in `t-lede`; the byline is a small cluster with a date that has a machine-readable twin.

```html
<header class="section section--tight container" style="max-width:44rem">
  <p class="t-label">field notes · 6 minute read</p>
  <h1 class="t-h1" style="margin-top:10px">why we stopped sending the first reminder on day one</h1>
  <p class="t-lede" style="margin-top:12px">A reminder on day one says you do not trust your client. We moved it to day
    three and the reply rate went up.</p>
  <div class="cluster" style="margin-top:16px">
    <span class="avatar avatar--sm" aria-hidden="true">MK</span>
    <span class="t-xs muted">Mina Kettle · <time datetime="2027-02-11">11 February 2027</time></span>
  </div>
</header>
```

### 74. Body copy with a drop cap and a pull quote

Use `.measure` for the text and let the quote break out to the full column. Drop caps only on a long-form article, never on a docs page.

```html
<article class="section container" style="max-width:44rem">
  <p class="measure" style="font-size:var(--fs-lede)">
    The first invoice you send is the only one where you have no history to lean on. Everything after it is a
    negotiation with the version of you that once hinted, twice apologised and finally gave up.
  </p>
  <p class="measure" style="margin-top:14px">
    Three reminders is not a limit we picked for effect. It is where the reply rate flattens in our own data: the
    fourth message adds fewer than one reply in a hundred and costs the relationship.
  </p>
  <blockquote class="quote">
    A reminder on day one says you do not trust your client. A reminder on day three says you have not forgotten.
    <cite>— Mina Kettle</cite>
  </blockquote>
  <p class="measure">After the list of days, the invoice is closed as far as the software is concerned.</p>
</article>
```

### 75. A code block with a copy button

`.code` is preformatted with a copy button in the corner; the button gets a real label and announces its change.

```html
<figure class="code">
  <button class="copy-btn" type="button" data-copy>Copy</button><pre><code>{
  "client": "Northline Coffee",
  "amount": 125000,
  "currency": "USD",
  "due": "2027-02-14",
  "reminders": [3, 10, 21]
}</code></pre>
</figure>
```

### 76. A docs callout

In the docs voice the alert still works; use it for the one thing a reader must not miss.

```html
<aside class="alert" aria-labelledby="f76-h">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v.5"></path><path d="M12 11v5"></path></svg>
  <div>
    <span class="alert__title" id="f76-h">Day 0 is not allowed</span>
    <span>The earliest reminder is the same day the invoice is due. Anything earlier is treated as a statement,
      not a reminder.</span>
  </div>
</aside>
```

### 77. A glossary list

Term on the left, definition on the right, no cards. `.dl` handles it and stacks under 900px.

```html
<dl class="dl">
  <dt>Reminder day</dt><dd>Days after the due date, counted in whole days from 00:00 local time.</dd>
  <dt>Quiet hours</dt><dd>Nothing sends between 19:00 and 07:00 in the client's timezone.</dd>
  <dt>Late fee</dt><dd>A percentage added to the invoice that appears only on the reminder, never silently.</dd>
  <dt>Held</dt><dd>A reminder waiting on a bounced address. It sends once the address is fixed.</dd>
</dl>
```

### 78. An article footer with a facts strip

Numbers at the end of a long piece give the reader something to carry away.

```html
<footer class="section section--tight container" style="max-width:44rem">
  <div class="facts">
    <div class="fact"><b>11,240</b><span>invoices studied</span></div>
    <div class="fact"><b>3 days</b><span>the new first reminder</span></div>
    <div class="fact"><b>+7%</b><span>replies by day 10</span></div>
  </div>
  <p class="t-xs muted" style="margin-top:14px">Method: invoices sent between June and December 2026, excluding those
    paid on the day of issue.</p>
</footer>
```

---

## 14 · Footer and utility

### 79. The four-column footer

Four groups, each with a heading and a short list. On a phone the flex wraps to a stack.

```html
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="nav__brand" href="index.html">raseed<b>.</b></a>
        <p class="t-sm t-muted" style="margin-top:12px;max-width:28ch">Invoicing for people who would rather not
          email about money. Three clients free, forever.</p>
      </div>
      <div>
        <p class="t-label">Product</p>
        <ul class="footer__links" role="list" style="margin-top:10px;list-style:none;padding:0">
          <li><a href="product.html">How reminders work</a></li>
          <li><a href="pricing.html">Pricing</a></li>
          <li><a href="changelog.html">Changelog</a></li>
        </ul>
      </div>
      <div>
        <p class="t-label">Company</p>
        <ul class="footer__links" role="list" style="margin-top:10px;list-style:none;padding:0">
          <li><a href="customers.html">Customers</a></li>
          <li><a href="docs.html">Docs</a></li>
          <li><a href="article.html">Field notes</a></li>
        </ul>
      </div>
      <div>
        <p class="t-label">Help</p>
        <ul class="footer__links" role="list" style="margin-top:10px;list-style:none;padding:0">
          <li><a href="status.html">Status</a></li>
          <li><a href="mailto:hello@raseed.test">hello@raseed.test</a></li>
          <li><a href="terms.html">Terms</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__legal">
      <span>© 2027 raseed. Made for freelancers.</span>
      <span>Prices include tax · Dublin, Ireland</span>
    </div>
  </div>
</footer>
```

### 80. A paginated list

`.pager` gives square chips with the current page inverted. Keep the previous and next words, not only arrows.

```html
<nav aria-label="Invoices pagination" style="padding:18px 0">
  <div class="pager">
    <a href="?page=11" rel="prev">Previous</a>
    <a href="?page=1">1</a>
    <span aria-hidden="true">…</span>
    <a href="?page=10">10</a>
    <a href="?page=11">11</a>
    <span aria-current="page">12</span>
    <a href="?page=13">13</a>
    <a href="?page=13" rel="next">Next</a>
  </div>
</nav>
```

### 81. A divider with a label

For splitting a form into "or" sections, or a page into named groups without a heading.

```html
<p class="divider-label">or use your card</p>
```

### 82. A key-value detail block

For invoice detail, order detail and receipts. Stacked under 900px by the shipped guard.

```html
<dl class="dl">
  <dt>Invoice</dt><dd class="mono">#0412</dd>
  <dt>Client</dt><dd>Studio Oak</dd>
  <dt>Issued</dt><dd>14 February 2027</dd>
  <dt>Due</dt><dd>20 February 2027</dd>
  <dt>Amount</dt><dd class="mono">$4,800.00</dd>
</dl>
```

### 83. Page header for an app screen

App screens get a heading, a one-line status and a primary action, in one row. No hero, no blobs.

```html
<header class="container" style="padding:28px 0 18px">
  <div class="row-between">
    <div>
      <h1 class="t-h1">Invoices</h1>
      <p class="t-sm t-muted" style="margin-top:6px">12 open · 2 overdue · $19,670.00 outstanding</p>
    </div>
    <div class="btn-row">
      <a class="btn btn--secondary btn--sm" href="export.html">Export CSV</a>
      <a class="btn btn--primary btn--sm" href="invoice.html">New invoice</a>
    </div>
  </div>
</header>
```

### 84. A skip link and main landmark

Every page starts with this pair. The skip link is first in the DOM and becomes visible on focus.

```html
<a class="skip-link" href="#main">Skip to content</a>
<!-- then, after the header: -->
<main id="main">
  <!-- page content -->
</main>
```

### 85. A settings section with a danger zone

The danger zone is last, separated by a rule, with a danger button that names the thing.

```html
<section class="section container" style="max-width:44rem" aria-labelledby="f85-h">
  <h2 id="f85-h" class="t-h2">Delete this ledger</h2>
  <p class="t-sm t-muted" style="margin-top:8px">Deleting removes 248 invoices, 39 replies and every reminder
    schedule. Nothing is kept, and we cannot bring it back.</p>
  <div class="btn-row" style="margin-top:14px">
    <button class="btn btn--danger" type="button" data-open-dialog>Delete 248 invoices</button>
    <a class="btn btn--quiet" href="export.html">Export first</a>
  </div>
</section>
```

### 86. A print-friendly invoice row block

Print styles strip the nav, buttons and toasts; this block is what remains legible on paper.

```html
<section class="container" style="max-width:40rem" aria-labelledby="f86-h">
  <h1 id="f86-h" class="t-h2">Invoice #0412</h1>
  <p class="t-sm t-muted">raseed.test · mara@studio.test · 14 February 2027</p>
  <div class="table-wrap" style="margin-top:14px">
    <table class="table">
      <thead><tr><th scope="col">Item</th><th scope="col" class="num">Qty</th><th scope="col" class="num">Amount</th></tr></thead>
      <tbody>
        <tr><td>Brand identity, February</td><td class="num">1</td><td class="num">$4,200.00</td></tr>
        <tr><td>Packaging illustrations</td><td class="num">3</td><td class="num">$600.00</td></tr>
      </tbody>
      <tfoot><tr><td>Total</td><td></td><td class="num">$4,800.00</td></tr></tfoot>
    </table>
  </div>
  <p class="t-sm t-muted" style="margin-top:12px">Payable within 6 days. Late fee of 2% after day 24.</p>
</section>
```

---

## 15 · Overlays

### 87. A confirm dialog

Native `<dialog>` with `showModal()`; the title names the thing being deleted, the buttons are different weights.

```html
<dialog class="dialog" id="f87-dialog" aria-labelledby="f87-title">
  <div class="dialog__head">
    <h2 id="f87-title" class="dialog__title">Delete invoice #0412?</h2>
    <button class="icon-btn" type="button" data-close aria-label="Close">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </div>
  <div class="dialog__body">
    <p>Studio Oak keeps the copy they were emailed, but this ledger loses its reminder schedule for good.</p>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Keep it</button>
    <button class="btn btn--danger" type="button">Delete invoice #0412</button>
  </div>
</dialog>
```

### 88. A form dialog

For a small task: add a client, rename a ledger. The submit button stays inside the dialog footer, not floating.

```html
<dialog class="dialog" id="f88-dialog" aria-labelledby="f88-title">
  <form method="dialog">
    <div class="dialog__head">
      <h2 id="f88-title" class="dialog__title">Add a client</h2>
      <button class="icon-btn" type="button" data-close aria-label="Close">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
      </button>
    </div>
    <div class="dialog__body stack">
      <div class="field">
        <label class="field__label" for="f88-name">Name</label>
        <input class="input" id="f88-name" name="name" placeholder="Northline Coffee">
      </div>
      <div class="field">
        <label class="field__label" for="f88-mail">Email</label>
        <input class="input" id="f88-mail" name="email" type="email" placeholder="accounts@northline.test">
      </div>
    </div>
    <div class="dialog__foot">
      <button class="btn btn--quiet" type="button" data-close>Cancel</button>
      <button class="btn btn--primary" type="submit">Add client</button>
    </div>
  </form>
</dialog>
```

### 89. A row menu

`<details class="menu">` needs no script. Items are buttons with verbs; the destructive one is last and red.

```html
<details class="menu">
  <summary class="icon-btn" aria-label="Invoice actions">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
  </summary>
  <div class="menu__panel">
    <button class="menu__item" type="button">Send reminder now</button>
    <button class="menu__item" type="button">Pause schedule for a week</button>
    <a class="menu__item" href="invoice.html">Open invoice</a>
    <div class="menu__sep"></div>
    <button class="menu__item menu__item--danger" type="button">Delete invoice</button>
  </div>
</details>
```

### 90. A drawer-style side panel

A `<dialog>` with a narrower width and its own padding; on mobile it becomes nearly full width. Good for a client's detail without leaving the table.

```html
<dialog class="dialog" id="f90-drawer" style="width:min(94vw,420px);margin-left:auto;height:100vh;max-height:100vh;border-radius:24px 0 0 24px"
  aria-labelledby="f90-title">
  <div class="dialog__head">
    <h2 id="f90-title" class="dialog__title">Studio Oak</h2>
    <button class="icon-btn" type="button" data-close aria-label="Close">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </div>
  <div class="dialog__body">
    <dl class="dl">
      <dt>Invoices</dt><dd class="mono">7</dd>
      <dt>Open</dt><dd class="mono">$4,800.00</dd>
      <dt>Average days to pay</dt><dd>2.1</dd>
      <dt>Email</dt><dd>accounts@studyoak.test</dd>
    </dl>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--secondary btn--sm" type="button">Open all invoices</button>
  </div>
</dialog>
```

### 91. A tooltip on an icon button

Icon buttons need a visible label for assistive tech, so `aria-label` plus `data-tip` for the sighted hover.

```html
<span class="tip">
  <button class="icon-btn" type="button" aria-label="Refresh the list"
    data-tip="Refresh the list">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3-6.2"></path><path d="M20 4v5h-5"></path></svg>
  </button>
</span>
```

### 92. A two-step confirmation for irreversible work

For deleting a ledger: type the ledger name to enable the button. The button stays disabled with a reason beside it.

```html
<dialog class="dialog" id="f92-dialog" aria-labelledby="f92-title">
  <div class="dialog__head">
    <h2 id="f92-title" class="dialog__title">Delete "Studio Oak — 2026"?</h2>
    <button class="icon-btn" type="button" data-close aria-label="Close">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </div>
  <div class="dialog__body">
    <p>This removes 248 invoices and cannot be undone. Type the ledger name to confirm.</p>
    <div class="field" style="margin-top:12px">
      <label class="field__label" for="f92-name">Ledger name</label>
      <input class="input" id="f92-name" name="confirm" placeholder="Studio Oak — 2026" autocomplete="off">
      <p class="field__hint" id="f92-hint">The delete button unlocks when it matches exactly.</p>
    </div>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Keep the ledger</button>
    <button class="btn btn--danger" type="button" disabled aria-describedby="f92-hint">Delete the ledger</button>
  </div>
</dialog>
```

---

## Using these snippets without breaking the style

1. **One signature part per screen.** If you paste a hero with blobs, do not also paste a closing band with blobs; pick the hero.
2. **One primary button per view.** A pasted section brings its own button; demote the other buttons on the page to `--secondary` or `--quiet`.
3. **Keep the measure.** `t-lede` copy is written to sit at 40–46 characters; if you lengthen it, add `max-width:46ch`.
4. **Every `aria-labelledby` needs a matching id.** When you change a heading's id while pasting, change the reference too.
5. **Ids are unique per document.** Snippets use prefixes (`f38-`, `h4-c`) so two pasted sections do not collide; keep the prefix when you rename.
6. **Scripts are separate.** The tabs, sortable table, dialog, copy button and theme toggle in these snippets are wired in `references/scripts-advanced.md`, so a markdown page stays script-free.
7. **Rewrite the copy.** The business names (raseed, Crumb &amp; Co, FoodLoop, Kite &amp; Kin) are consistent across this file so a page made of several snippets reads as one product; swap them for the real one.
8. **Check the four widths.** Every snippet here has been written against the shipped breakpoints (640, 900, 1200) — verify after pasting, especially where a grid has explicit `grid-column:span` values.

Every entry above uses only classes from `components.css`, signature parts from the same file's mochi section, or the token variables in `tokens.css`. If you need a new look, add a component to the project's own stylesheet built from tokens — do not reach for a hex value.
