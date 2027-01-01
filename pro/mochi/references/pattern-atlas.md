# Pattern atlas · page-level patterns, with markup

The swipe file gives you sections. This atlas gives you whole pages: the order, the reasoning, the reusable markup for each band, and the mistakes that make a page of these sections feel like a brochure.

**Each entry:** when the page is needed · the section order · the skeleton in HTML · the three things that go wrong.

The products are the same fictional cast used across the skill: raseed (invoicing), Crumb & Co (bakery), FoodLoop (meal planning), Ember Room (wood-fired cooking community), Pawline (pet adoption), Tallow (podcast app), Kite & Kin (knitwear), Sprout (kids' savings), Loom & Kiln (craft marketplace), Supper Club (recipe club), Mend (repair cafés), Rota (café shifts), Tidepool (nature journal).

| # | page | sections in order |
|---|---|---|
| 1 | landing, product | nav · hero · proof strip · three features · steps · pricing summary · FAQ · closing · footer |
| 2 | pricing | nav · title · three plans · billing note · FAQ · closing · footer |
| 3 | product detail (shop) | nav · gallery and decision · stock and delivery · reviews · returns · footer |
| 4 | article | nav · label · title · deck · byline · body with pullquote · facts · next links · footer |
| 5 | docs page | nav · crumbs · title · two columns with toc · steps · field table · callout · footer |
| 6 | app dashboard | nav · greeting · stat row · attention table · usage meter · footer |
| 7 | settings | nav · title · tabs · form panel · danger zone · footer |
| 8 | sign in / sign up | brand · centred card · fields · helper links · trust line |
| 9 | first run | welcome · one question · proof · the product pre-filled |
| 10 | search results | search field · filter chips · count · result cards · pagination · no-results state |
| 11 | checkout | order summary · address form · payment · trust notes · place order |
| 12 | 404 | big label · plain headline · two actions · four links |
| 13 | changelog | title · dated entries with tags · subscribe |
| 14 | status page | overall banner · component table · incident log · subscribe |
| 15 | community feed | composer · prompt band · post list · thread example · members |
| 16 | course lesson | lesson title · steps · play tile · next lesson |

---

## 1 · Landing, product

**Order:** nav · hero · proof strip · three features · steps · pricing summary · FAQ · closing · footer.

```html
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="index.html">raseed<b>.</b></a>
  <nav class="nav__links" aria-label="Primary">
    <a href="product.html">Product</a><a href="pricing.html">Pricing</a><a href="docs.html">Docs</a>
  </nav>
  <div class="nav__cta">
    <a class="btn btn--secondary btn--sm" href="signin.html">Sign in</a>
    <a class="btn btn--primary btn--sm" href="signin.html">Start free</a>
  </div>
</div></header>

<aside class="banner" aria-label="Site notice"><div class="container">
  <p><strong>New:</strong> late fee lines now appear on the second reminder only.</p>
  <a href="changelog.html">See the changelog</a>
</div></aside>

<section class="hero-pop" aria-labelledby="l-h1">
  <div class="blob-field" aria-hidden="true">
    <span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span>
  </div>
  <div class="container" style="position:relative;max-width:46rem;text-align:center">
    <span class="sticker sticker--yellow">3 clients free</span>
    <h1 id="l-h1" class="t-display" style="margin:16px auto 0;max-width:14ch">invoices that chase late payers for you.</h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:44ch">Pick a day, send once, and the nudge does the polite chasing. It stops the second your client pays.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="signin.html">Send your first invoice</a>
      <a class="btn btn--secondary btn--lg" href="docs.html">See a reminder email</a>
    </div>
  </div>
</section>

<section class="container" style="margin-top:-24px;position:relative">
  <div class="panel"><div class="facts" style="margin-top:0;border-top:0;padding-top:0">
    <div class="fact"><b>3 clients</b><span>free, no card</span></div>
    <div class="fact"><b>3 reminders</b><span>then silence</span></div>
    <div class="fact"><b>1 minute</b><span>to the first invoice</span></div>
  </div></div>
</section>

<section class="section container" aria-labelledby="l-h2">
  <div class="section-head">
    <p class="t-label">why it works</p>
    <h2 id="l-h2" class="t-h2">three small promises, kept</h2>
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

<section class="section container" aria-labelledby="l-h3">
  <div class="section-head"><p class="t-label">how it works</p><h2 id="l-h3" class="t-h2">set it once, then leave it alone</h2></div>
  <ol class="steps grid grid-3">
    <li><strong>Add a client</strong><p class="t-sm t-muted" style="margin-top:4px">Name, email, amount. One form, about forty seconds.</p></li>
    <li><strong>Pick a day</strong><p class="t-sm t-muted" style="margin-top:4px">The first reminder sends on the day you choose, from your address.</p></li>
    <li><strong>Get paid, stop</strong><p class="t-sm t-muted" style="margin-top:4px">Payment lands and the remaining reminders are cancelled.</p></li>
  </ol>
</section>
```

**What goes wrong:** the proof strip repeats the hero (it should add a number the hero did not mention); the steps and the features say the same thing twice (features are *why*, steps are *how* — they need different nouns); the pricing summary becomes a whole pricing page instead of three numbers and one link.

---

## 2 · Pricing

**Order:** nav · title · three plans · billing note · FAQ · closing · footer.

```html
<section class="section container" aria-labelledby="p-h1">
  <div class="section-head">
    <p class="t-label">pricing</p>
    <h1 id="p-h1" class="t-h2">free until it earns its keep</h1>
    <p class="t-lede" style="max-width:48ch">Start with three clients and unlimited invoices. Move up when a fourth arrives.</p>
  </div>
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
      <p class="t-xs muted" style="text-align:center">14 days free, then $12. Cancel in two clicks.</p>
    </article>
    <article class="plan">
      <div class="plan__name">Studio</div>
      <div class="plan__price">$29<small> per month</small></div>
      <p class="t-sm t-muted">for a small team sharing the chasing</p>
      <ul class="plan__list"><li>Everything in Pro</li><li>5 seats included</li><li>Shared reply inbox</li></ul>
      <a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a>
    </article>
  </div>
  <p class="t-sm t-muted" style="text-align:center;margin-top:16px">Prices include tax. More than five seats? <a href="contact.html">Email us for a quote.</a></p>
</section>
```

**What goes wrong:** a fourth "Enterprise" card with no price (it makes three look cheap); a badge that says "popular" with no number behind it; a comparison table that repeats every row from the cards.

---

## 3 · Product detail (shop)

**Order:** nav · gallery and decision · stock and delivery · reviews (including a three-star) · returns · footer.

```html
<section class="section container" aria-labelledby="pd-h1">
  <div class="grid grid-2" style="gap:40px;align-items:start">
    <div>
      <div class="card card--flush" style="overflow:hidden">
        <img src="cardigan.jpg" alt="cream cotton cardigan folded on a pale wood table" style="width:100%;aspect-ratio:4/3;object-fit:cover">
      </div>
      <div class="grid grid-4" style="margin-top:12px;gap:12px">
        <button class="card card--flush" type="button" aria-label="Photo 1, folded on a table" style="min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 2, worn with a white shirt" style="min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 3, cuff close-up" style="min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 4, held up beside a model" style="min-height:64px;background:var(--bg-2)"></button>
      </div>
    </div>
    <div class="stack">
      <div><p class="t-label">Kite &amp; Kin · knitwear</p>
        <h1 id="pd-h1" class="t-h2" style="margin-top:6px">the cotton cardigan</h1></div>
      <p class="t-display" style="font-size:2.6rem">$130</p>
      <p class="t-sm t-muted">free delivery over $60 · returns for 30 days</p>
      <fieldset>
        <legend class="field__label">Size</legend>
        <div class="cluster" style="margin-top:6px">
          <label class="check"><input type="radio" name="size" id="pd-s" value="s"> <span class="check__text">S</span></label>
          <label class="check"><input type="radio" name="size" id="pd-m" value="m" checked> <span class="check__text">M</span></label>
          <label class="check"><input type="radio" name="size" id="pd-l" value="l" disabled> <span class="check__text">L · sold out</span></label>
        </div>
      </fieldset>
      <button class="btn btn--primary btn--lg squish" type="button">Add to bag</button>
      <div class="alert alert--ok">
        <div><span class="alert__title">Order by 2pm Thursday for Saturday delivery</span>
        <span>Three left in oat, size M. Made in Portugal from organic cotton.</span></div>
      </div>
    </div>
  </div>
</section>
```

**What goes wrong:** the button is disabled until both variants are chosen but nothing says so; the stock line has no numbers; the reviews are all five stars.

---

## 4 · Article

**Order:** nav · label · title · deck · byline · body with one pullquote · facts strip · next links · footer.

```html
<article class="section container" style="max-width:44rem">
  <header>
    <p class="t-label">field notes · 6 minute read</p>
    <h1 class="t-h1" style="margin-top:10px">why we stopped sending the first reminder on day one</h1>
    <p class="t-lede" style="margin-top:12px">A reminder on day one says you do not trust your client. We moved it to day three and the reply rate went up.</p>
    <div class="cluster" style="margin-top:16px">
      <span class="avatar avatar--sm" aria-hidden="true">MK</span>
      <span class="t-xs muted">Mina Kettle · <time datetime="2027-02-11">11 February 2027</time></span>
    </div>
    <hr class="rule">
  </header>
  <p class="measure" style="font-size:var(--fs-lede)">The first invoice you send is the only one with no history to lean on.</p>
  <p class="measure" style="margin-top:14px">Three reminders is not a limit we picked for effect. It is where the reply rate flattens in our own data.</p>
  <blockquote class="quote">
    A reminder on day one says you do not trust your client. A reminder on day three says you have not forgotten.
    <cite>— Mina Kettle</cite>
  </blockquote>
  <p class="measure">Everything after the third message costs the relationship more than it recovers.</p>
  <footer class="section section--tight" style="padding-bottom:0">
    <div class="facts">
      <div class="fact"><b>11,240</b><span>invoices studied</span></div>
      <div class="fact"><b>3 days</b><span>the new first reminder</span></div>
      <div class="fact"><b>+7%</b><span>replies by day 10</span></div>
    </div>
    <p class="t-xs muted" style="margin-top:14px">Method: invoices sent between June and December 2026, excluding those paid on the day of issue.</p>
  </footer>
</article>
```

**What goes wrong:** body copy at full container width; three pull quotes; a facts strip whose numbers are rounded guesses.

---

## 5 · Docs page

**Order:** nav · crumbs · title · two columns (toc and content) · steps · field table · callout · footer.

```html
<div class="container">
  <nav aria-label="Breadcrumb" style="padding:14px 0">
    <ol class="crumbs" role="list">
      <li><a href="docs.html">Docs</a></li>
      <li><a href="docs.html#reminders">Reminders</a></li>
      <li><span aria-current="page">How a reminder schedule works</span></li>
    </ol>
  </nav>
</div>

<div class="section container section--tight" style="padding-top:0">
  <div class="grid" style="gap:36px">
    <aside style="grid-column:span 3">
      <nav aria-label="On this page">
        <p class="t-label">on this page</p>
        <ul class="stack--sm" role="list" style="margin-top:10px;padding:0;list-style:none">
          <li><a class="t-sm" href="#sched">The three dates</a></li>
          <li><a class="t-sm" href="#stop">What stops a schedule</a></li>
          <li><a class="t-sm" href="#fields">Fields</a></li>
        </ul>
      </nav>
    </aside>
    <div style="grid-column:span 7">
      <h1 class="t-h1">How a reminder schedule works</h1>
      <p class="t-lede" style="margin-top:10px">A schedule is three dates attached to one invoice.</p>
      <h2 id="sched" class="t-h3" style="margin-top:26px">The three dates</h2>
      <ol class="steps" style="grid-template-columns:1fr;margin-top:10px">
        <li><b>First</b>The earliest is the due date itself, never before.</li>
        <li><b>Second</b>Ten days later unless payment has landed.</li>
        <li><b>Last</b>Twenty-one days after the due date, then silence.</li>
      </ol>
      <h2 id="fields" class="t-h3" style="margin-top:26px">Fields</h2>
      <div class="table-wrap card" style="margin-top:10px">
        <table class="table table--top">
          <thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">Notes</th></tr></thead>
          <tbody>
            <tr><th scope="row">reminders</th><td class="mono">int[3]</td><td>Days after the due date, ascending</td></tr>
            <tr><th scope="row">quietHours</th><td class="mono">bool</td><td>Nothing sends between 19:00 and 07:00 local</td></tr>
            <tr><th scope="row">lateFee</th><td class="mono">float</td><td>Percentage, appears from the second reminder</td></tr>
          </tbody>
        </table>
      </div>
      <aside class="alert" style="margin-top:18px">
        <div><span class="alert__title">Day 0 is not allowed</span>
        <span>The earliest reminder is the due date. Anything earlier is treated as a statement, not a reminder.</span></div>
      </aside>
    </div>
  </div>
</div>
```

**What goes wrong:** a table of contents that only appears on desktop with no anchors; code blocks without a copy button; field names that do not match the API.

---

## 6 · App dashboard

**Order:** nav · greeting · stat row · attention table · usage meter · footer.

```html
<header class="container" style="padding:28px 0 18px">
  <div class="row-between">
    <div>
      <h1 class="t-h1">Good morning, Mara</h1>
      <p class="t-sm t-muted" style="margin-top:6px">Two invoices need a nudge before Friday.</p>
    </div>
    <a class="btn btn--primary btn--sm" href="invoice.html">New invoice</a>
  </div>
</header>
<section class="container">
  <div class="stat-row">
    <div><p class="stat__value">$18,420</p><p class="stat__label">collected this month</p></div>
    <div><p class="stat__value">6</p><p class="stat__label">invoices open</p></div>
    <div><p class="stat__value">6.2</p><p class="stat__label">average days to pay</p></div>
  </div>
</section>
<section class="section container" aria-labelledby="d-h1">
  <div class="chunky-card" style="padding:0;overflow:hidden">
    <div class="card__head" style="padding:20px 22px 0">
      <h2 id="d-h1" class="card__title">Needs attention</h2>
      <span class="badge badge--warn">2 overdue</span>
    </div>
    <div class="table-wrap" style="padding:10px 22px 22px">
      <table class="table">
        <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="num">Action</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Northline Coffee</strong><br><span class="t-xs t-muted mono">#0411</span></td>
            <td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, 2 of 3</span></td>
            <td class="num">$1,250.00</td>
            <td class="cell-actions"><button class="btn btn--primary btn--sm" type="button">Send reminder</button></td>
          </tr>
          <tr>
            <td><strong>Hollis &amp; Grey</strong><br><span class="t-xs t-muted mono">#0409</span></td>
            <td><span class="status"><i class="dot"></i>Draft, not sent</span></td>
            <td class="num">$2,140.00</td>
            <td class="cell-actions"><a class="btn btn--secondary btn--sm" href="invoice.html">Send invoice</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
<section class="section container">
  <div class="panel">
    <div class="row-between">
      <h2 class="t-h3">Free plan usage</h2>
      <span class="badge">2 of 3 clients</span>
    </div>
    <div class="progress" role="progressbar" aria-valuenow="67" aria-valuemin="0" aria-valuemax="100" aria-label="Clients used on the free plan" style="margin-top:12px">
      <div class="progress__bar" style="width:67%"></div>
    </div>
    <p class="t-xs muted" style="margin-top:8px">One more client before you need Pro. Existing schedules keep running either way.</p>
  </div>
</section>
```

**What goes wrong:** nine equal cards with no order; "needs attention" without a count; a usage meter with no explanation of what happens at the limit.

---

## 7 · Settings

**Order:** nav · title · tabs · form panel · secondary panels · danger zone · footer.

```html
<section class="section container" style="max-width:48rem" aria-labelledby="s-h1">
  <h1 id="s-h1" class="t-h1">Settings</h1>
  <div class="tabs" role="tablist" aria-label="Settings sections" style="margin-top:16px">
    <button class="tab" role="tab" id="set-t1" aria-selected="true" aria-controls="set-p1" type="button">Reminders</button>
    <button class="tab" role="tab" id="set-t2" aria-selected="false" aria-controls="set-p2" tabindex="-1" type="button">Account</button>
    <button class="tab" role="tab" id="set-t3" aria-selected="false" aria-controls="set-p3" tabindex="-1" type="button">Billing</button>
  </div>
  <div class="tabpanel" role="tabpanel" id="set-p1" aria-labelledby="set-t1">
    <form class="stack" action="#">
      <section class="panel">
        <h2 class="t-h3">Reminder days</h2>
        <div class="field-row field-row--3" style="margin-top:10px">
          <div class="field"><label class="field__label" for="set-d1">First</label>
            <input class="input" id="set-d1" type="number" min="0" max="60" value="3"></div>
          <div class="field"><label class="field__label" for="set-d2">Second</label>
            <input class="input" id="set-d2" type="number" min="0" max="60" value="10"></div>
          <div class="field"><label class="field__label" for="set-d3">Last</label>
            <input class="input" id="set-d3" type="number" min="0" max="60" value="21"></div>
        </div>
        <p class="field__hint" style="margin-top:8px">Days after the due date. Three reminders is the maximum.</p>
      </section>
      <div class="btn-row">
        <button class="btn btn--primary" type="submit">Save settings</button>
        <span class="t-xs t-muted" role="status">Last saved 14:02</span>
      </div>
    </form>
  </div>
  <div class="tabpanel" role="tabpanel" id="set-p2" aria-labelledby="set-t2" hidden>
    <p class="t-sm t-muted">Email address, password and two-factor authentication live here.</p>
  </div>
  <div class="tabpanel" role="tabpanel" id="set-p3" aria-labelledby="set-t3" hidden>
    <p class="t-sm t-muted">You are on Starter. Three clients, unlimited invoices, no card on file.</p>
  </div>
</section>

<section class="section container" style="max-width:48rem" aria-labelledby="dz-h">
  <h2 id="dz-h" class="t-h3">Delete this ledger</h2>
  <p class="t-sm t-muted" style="margin-top:6px">Deleting removes 248 invoices, 39 replies and every reminder schedule. Nothing is kept.</p>
  <div class="btn-row" style="margin-top:12px">
    <button class="btn btn--danger" type="button">Delete 248 invoices</button>
    <a class="btn btn--quiet" href="export.html">Export first</a>
  </div>
</section>
```

**What goes wrong:** a save button on every section; a danger zone whose red button just says "Delete"; tabs with no keyboard behaviour in the script.

---

## 8 · Sign in and sign up

**Order:** brand · centred card · fields · helper links · trust line. No nav, no footer, no distractions.

```html
<main class="section container" style="max-width:26rem">
  <a class="nav__brand" href="index.html" style="display:block;text-align:center;margin-bottom:18px">raseed<b>.</b></a>
  <form class="card" action="#">
    <h1 class="t-h3">Sign in to raseed</h1>
    <div class="field">
      <label class="field__label" for="si-email">Email</label>
      <input class="input" id="si-email" name="email" type="email" autocomplete="email" required>
    </div>
    <div class="field">
      <label class="field__label" for="si-pass">Password</label>
      <input class="input" id="si-pass" name="password" type="password" autocomplete="current-password" required>
    </div>
    <div class="row-between">
      <label class="check"><input type="checkbox" id="si-remember" name="remember">
        <span class="check__text">Keep me signed in</span></label>
      <a class="t-sm" href="reset.html">Forgot the password?</a>
    </div>
    <button class="btn btn--primary btn--block squish" type="submit">Sign in</button>
    <p class="t-sm t-muted" style="text-align:center">No account yet? <a class="t-link" href="signup.html">Start with three clients free</a></p>
  </form>
  <p class="t-xs muted" style="text-align:center;margin-top:14px">No card. No sales call. Cancel from settings.</p>
</main>
```

**What goes wrong:** a "Sign in with Google" button above the email field with equal weight; an error message shown only as a toast that disappears; a password rule revealed after submitting.

---

## 9 · First run

**Order:** welcome · one question · proof · the product pre-filled.

```html
<section class="hero-pop" aria-labelledby="fr-h1">
  <div class="blob-field" aria-hidden="true"><span class="blob blob--1"></span><span class="blob blob--2"></span></div>
  <div class="container" style="position:relative;max-width:44rem;text-align:center">
    <span class="sticker sticker--mint">about forty seconds</span>
    <h1 id="fr-h1" class="t-display" style="margin:16px auto 0;max-width:14ch">dinner, decided by four o'clock.</h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:42ch">Three questions, then a week of meals your household will actually eat.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="#q1">Let's set it up</a>
    </div>
  </div>
</section>
<section class="section container" style="max-width:44rem" id="q1" aria-labelledby="q-h">
  <div class="row-between" style="margin-bottom:18px">
    <p class="t-label">step 1 of 3 · cooking for</p>
    <a class="btn btn--quiet btn--sm" href="#done">Skip for now</a>
  </div>
  <h2 id="q-h" class="t-h2">who is eating?</h2>
  <fieldset style="margin-top:20px">
    <legend class="sr-only">Household size</legend>
    <div class="stack">
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-1" value="one" checked>
        <span><strong>Just me</strong>
          <span class="t-sm t-muted" style="display:block">one portion, two nights of leftovers</span></span>
      </label>
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-2" value="two">
        <span><strong>Two of us</strong>
          <span class="t-sm t-muted" style="display:block">one pan, two plates</span></span>
      </label>
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-3" value="family">
        <span><strong>A family, three or more</strong>
          <span class="t-sm t-muted" style="display:block">bigger pots and a pickier audience</span></span>
      </label>
    </div>
  </fieldset>
  <div class="row-between" style="margin-top:24px">
    <a class="btn btn--quiet" href="#welcome">Back</a>
    <a class="btn btn--primary" href="#q2">Next</a>
  </div>
</section>
```

**What goes wrong:** five screens; no Skip; a final screen that is empty rather than pre-filled.

---

## 10 · Search results

**Order:** search field · filter chips · count · result cards · pagination · no-results state.

```html
<section class="section container" aria-labelledby="sr-h1">
  <h1 id="sr-h1" class="t-h2">Search the catalogue</h1>
  <form class="cluster" style="margin-top:16px;align-items:flex-end" action="#">
    <div class="field" style="flex:1;min-width:0">
      <label class="field__label" for="sr-q">What are you looking for?</label>
      <div class="search">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M16 16l4 4"></path></svg>
        <input class="input" id="sr-q" name="q" type="search" value="sourdough" aria-describedby="sr-count">
      </div>
    </div>
    <button class="btn btn--primary" type="submit">Search</button>
  </form>

  <div class="cluster" role="group" aria-label="Narrow results" style="margin-top:14px">
    <button class="mc-pill-tab" type="button" aria-pressed="true">All 14</button>
    <button class="mc-pill-tab" type="button" aria-pressed="false">This week 6</button>
    <button class="mc-pill-tab" type="button" aria-pressed="false">Under 40 min 9</button>
    <button class="mc-pill-tab" type="button" aria-pressed="false">No dairy 4</button>
  </div>

  <p class="t-sm t-muted" id="sr-count" role="status" style="margin-top:10px">14 recipes match "sourdough". Showing 1 to 6.</p>

  <div class="grid grid-3" style="margin-top:16px">
    <article class="card">
      <p class="t-label">bread · 24h</p>
      <h2 class="t-h3" style="margin-top:6px">Country sourdough</h2>
      <p class="t-sm t-muted" style="margin-top:6px">Flour, water, salt. The only hard part is waiting.</p>
      <a class="link-arrow" href="recipe.html" style="margin-top:10px">Read the method <span aria-hidden="true">→</span></a>
    </article>
    <article class="card">
      <p class="t-label">bread · 6h</p>
      <h2 class="t-h3" style="margin-top:6px">Weekday pan loaf</h2>
      <p class="t-sm t-muted" style="margin-top:6px">Uses a little yeast so it is ready for lunch.</p>
      <a class="link-arrow" href="recipe.html" style="margin-top:10px">Read the method <span aria-hidden="true">→</span></a>
    </article>
    <article class="card">
      <p class="t-label">pancakes · 25 min</p>
      <h2 class="t-h3" style="margin-top:6px">Sourdough discard pancakes</h2>
      <p class="t-sm t-muted" style="margin-top:6px">Two cups of starter, one egg, a handful of berries.</p>
      <a class="link-arrow" href="recipe.html" style="margin-top:10px">Read the method <span aria-hidden="true">→</span></a>
    </article>
  </div>

  <nav aria-label="Search pagination" style="padding-top:18px">
    <div class="pager">
      <span aria-current="page">1</span>
      <a href="?page=2">2</a>
      <a href="?page=3">3</a>
      <a href="?page=2" rel="next">Next</a>
    </div>
  </nav>
</section>
```

**What goes wrong:** no count; filters that cannot be removed; a zero-result page with no suggestion.

---

## 11 · Checkout

**Order:** order summary · address form · payment · trust notes · place order.

```html
<section class="section container" aria-labelledby="co-h1">
  <h1 id="co-h1" class="t-h2">Checkout</h1>
  <div class="grid grid-2" style="gap:32px;align-items:start;margin-top:18px">
    <form class="stack" action="#">
      <section class="panel">
        <h2 class="t-h3">Delivery</h2>
        <div class="field">
          <label class="field__label" for="co-name">Full name</label>
          <input class="input" id="co-name" name="name" autocomplete="name" required>
        </div>
        <div class="field">
          <label class="field__label" for="co-addr">Address</label>
          <input class="input" id="co-addr" name="address" autocomplete="street-address" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="co-city">City</label>
            <input class="input" id="co-city" name="city" autocomplete="address-level2" required>
          </div>
          <div class="field">
            <label class="field__label" for="co-post">Postcode</label>
            <input class="input" id="co-post" name="postcode" autocomplete="postal-code" required>
          </div>
        </div>
      </section>
      <section class="panel">
        <h2 class="t-h3">Payment</h2>
        <div class="field">
          <label class="field__label" for="co-card">Card number</label>
          <input class="input mono" id="co-card" name="card" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000">
        </div>
        <p class="t-xs t-muted">Charged in USD. 1.4% plus 20 cents is the card processor's fee and is listed on the invoice.</p>
      </section>
      <button class="btn btn--primary btn--lg btn--block squish" type="submit">Pay $130.00</button>
    </form>

    <aside class="card" aria-labelledby="co-sum">
      <div class="card__head">
        <h2 id="co-sum" class="card__title">Your order</h2>
        <span class="badge badge--ok">Arrives Saturday</span>
      </div>
      <dl class="dl">
        <dt>Cotton cardigan · oat · M</dt><dd class="mono">$130.00</dd>
        <dt>Delivery</dt><dd class="mono">$0.00</dd>
        <dt>Tax</dt><dd class="mono">$26.00</dd>
        <dt><strong>Total</strong></dt><dd class="mono"><strong>$156.00</strong></dd>
      </dl>
      <p class="t-xs muted">Returns free for 30 days, we pay the postage. Ordered on 14 March? You have until 13 April.</p>
    </aside>
  </div>
</section>
```

**What goes wrong:** a payment button whose amount changes after the click; trust notes at the bottom of the page; the order summary below the form on mobile (it belongs above).

---

## 12 · 404

**Order:** nav · big label · plain headline · two actions · four links · footer.

```html
<section class="section container" style="max-width:36rem;text-align:center" aria-labelledby="nf-h1">
  <p class="t-display" style="font-size:clamp(4rem,14vw,7rem);color:var(--accent)">404</p>
  <h1 id="nf-h1" class="t-h2">this page moved, or never existed.</h1>
  <p class="t-lede" style="margin:12px auto 0;max-width:40ch">Nothing is broken on your side. Try one of these instead.</p>
  <div class="btn-row" style="justify-content:center;margin-top:20px">
    <a class="btn btn--primary squish" href="index.html">Go to the home page</a>
    <a class="btn btn--secondary" href="docs.html">Search the docs</a>
  </div>
  <div class="cluster" style="justify-content:center;margin-top:22px">
    <a class="t-sm" href="pricing.html">Pricing</a>
    <a class="t-sm" href="changelog.html">Changelog</a>
    <a class="t-sm" href="status.html">Status</a>
    <a class="t-sm" href="mailto:hello@raseed.test">Email a person</a>
  </div>
</section>
```

**What goes wrong:** an illustration with no exit; "file not found" jargon; a search box that searches nothing.

---

## 13 · Changelog

**Order:** title · dated entries with tags · subscribe.

```html
<section class="section container" style="max-width:44rem" aria-labelledby="cl-h1">
  <p class="t-label">changelog</p>
  <h1 id="cl-h1" class="t-h2">what changed, and when</h1>
  <p class="t-lede" style="margin-top:10px">One entry a fortnight. Each names the thing that is different, not the project that made it.</p>

  <article class="panel" style="margin-top:24px">
    <div class="row-between">
      <h2 class="t-h3">Late fee lines move to the second reminder</h2>
      <span class="badge">24 February 2027</span>
    </div>
    <p class="t-sm t-muted" style="margin-top:8px">The fee used to appear on the first reminder, which made the friendly one feel like a threat. It now appears from the second, and the settings page says so.</p>
    <span class="badge badge--ok" style="margin-top:10px">Fixed</span>
  </article>

  <article class="panel" style="margin-top:14px">
    <div class="row-between">
      <h2 class="t-h3">CSV import for two-bank accounts</h2>
      <span class="badge">11 February 2027</span>
    </div>
    <p class="t-sm t-muted" style="margin-top:8px">Upload the export from both accounts at once; rows are matched on the invoice number and anything unmatched is listed for you.</p>
    <span class="badge badge--accent" style="margin-top:10px">New</span>
  </article>

  <form class="cluster" style="margin-top:24px;align-items:flex-end" action="#">
    <div class="field" style="flex:1;min-width:0">
      <label class="field__label" for="cl-email">Get the changelog by email</label>
      <input class="input" id="cl-email" name="email" type="email" placeholder="you@example.test">
    </div>
    <button class="btn btn--primary" type="submit">Send me changes</button>
  </form>
</section>
```

**What goes wrong:** entries named after internal projects ("Rename v2 rollout"); dates without years; a subscribe form with no statement of frequency.

---

## 14 · Status page

**Order:** overall banner · component table · incident log · subscribe.

```html
<section class="section container" style="max-width:48rem" aria-labelledby="st-h1">
  <p class="t-label">status</p>
  <h1 id="st-h1" class="t-h2">everything is sending</h1>
  <div class="alert alert--ok" role="status" style="margin-top:14px">
    <div><span class="alert__title">All systems working</span>
    <span>Last checked 14:02 UTC. The reminder queue is 0 seconds behind.</span></div>
  </div>

  <div class="table-wrap card" style="margin-top:20px">
    <table class="table">
      <thead><tr><th scope="col">Component</th><th scope="col">Status</th><th scope="col">Behind by</th></tr></thead>
      <tbody>
        <tr><td>Dashboard</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Working</span></td><td>—</td></tr>
        <tr><td>Reminder sending</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Working</span></td><td>0 s</td></tr>
        <tr><td>Payment links</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Working</span></td><td>—</td></tr>
        <tr><td>Email replies</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Slow</span></td><td>4 min</td></tr>
      </tbody>
    </table>
  </div>

  <h2 class="t-h3" style="margin-top:28px">Past incidents</h2>
  <article class="panel" style="margin-top:12px">
    <p class="t-label">19 February 2027 · 41 minutes</p>
    <h3 class="t-h3" style="margin-top:6px">Reminders queued but not sent</h3>
    <p class="t-sm t-muted" style="margin-top:6px">A mail provider timeout held 214 reminders. Nothing was lost; they sent 40 minutes late. We now retry after 60 seconds instead of 15 minutes.</p>
  </article>
</section>
```

**What goes wrong:** a green banner with an incident still in the log; time estimates without a timezone; no subscribe.

---

## 15 · Community feed

**Order:** composer · prompt band · post list · thread example · members.

```html
<section class="section container" style="max-width:44rem" aria-labelledby="cf-h1">
  <p class="t-label">ember room · wood-fired cooking</p>
  <h1 id="cf-h1" class="t-h2">what are you cooking this week?</h1>

  <form class="chunky-card chunky-card--yellow chunky-hover" style="margin-top:18px" action="#">
    <label class="field__label" for="cf-post">Your post</label>
    <textarea class="textarea" id="cf-post" name="body" rows="3"
      placeholder="one thing you tried, one thing you would change"></textarea>
    <div class="row-between" style="margin-top:10px">
      <span class="t-xs t-muted">Posts stay editable for thirty minutes after sending.</span>
      <button class="btn btn--primary squish" type="submit">Post to ember room</button>
    </div>
  </form>

  <article class="card" style="margin-top:20px" aria-labelledby="cf-p1">
    <div class="card__head">
      <div class="cluster">
        <span class="avatar" aria-hidden="true">MK</span>
        <div>
          <h2 id="cf-p1" class="card__title" style="font-size:var(--fs-body)">Mina Kettle</h2>
          <p class="t-xs muted">posted 2 hours ago in <a href="room.html">Flatbreads</a></p>
        </div>
      </div>
      <span class="badge">Pinned</span>
    </div>
    <div class="card__body">
      <p>Third attempt at a 70% hydration dough. The crumb finally opened up when I stopped over-shaping.
        Full method in the comments, including the four-hour cold proof.</p>
    </div>
    <div class="cluster" style="gap:8px">
      <button class="mc-pill-tab" type="button" aria-pressed="false">Useful <span class="mono">14</span></button>
      <button class="mc-pill-tab" type="button" aria-pressed="false">Reply</button>
      <a class="mc-pill-tab" href="#cf-thread">6 replies</a>
    </div>
  </article>

  <div class="panel" style="margin-top:18px" id="cf-thread">
    <div class="cluster" style="align-items:flex-start">
      <span class="avatar avatar--sm" aria-hidden="true">RT</span>
      <div style="flex:1;min-width:0">
        <p class="t-sm"><strong>Ravi Tarrant</strong> <span class="t-xs muted">· 40 min ago</span></p>
        <p class="t-sm" style="margin-top:4px">How long was the cold proof? Mine goes flat after three hours in the fridge.</p>
      </div>
    </div>
    <div class="cluster" style="align-items:flex-start;margin-top:12px;margin-left:40px">
      <span class="avatar avatar--sm" aria-hidden="true">MK</span>
      <div style="flex:1;min-width:0">
        <p class="t-sm"><strong>Mina Kettle</strong> <span class="t-xs muted">· 22 min ago</span></p>
        <p class="t-sm" style="margin-top:4px">Four hours at 5°C. The fridge here runs cold, so I used a cooler bag with an ice pack.</p>
      </div>
    </div>
  </div>
</section>
```

**What goes wrong:** a fake online count; threads nested four deep; a composer that looks like a search field.

---

## 16 · Course lesson

**Order:** lesson title · steps · play tile · next lesson.

```html
<section class="section container" style="max-width:44rem" aria-labelledby="ls-h1">
  <p class="t-label">lesson 4 of 12 · sounds</p>
  <h1 id="ls-h1" class="t-h2">the sh and ch sounds</h1>
  <p class="t-lede" style="margin-top:10px">Twelve picture cards, about four minutes. Tap a card to hear it, then pick the word that matches.</p>

  <ol class="steps" style="margin-top:20px">
    <li class="is-done"><b>Hear</b>Listen to the sound twice.</li>
    <li class="is-current" aria-current="step"><b>Pick</b>Choose the picture that starts with sh.</li>
    <li><b>Say</b>Say the word out loud, then check.</li>
  </ol>

  <div class="grid grid-3" style="margin-top:22px">
    <button class="chunky-card chunky-card--yellow chunky-hover squish" type="button">
      <span class="t-label">card 1</span>
      <p class="t-h3" style="margin-top:6px">ship</p>
    </button>
    <button class="chunky-card chunky-card--mint chunky-hover squish" type="button">
      <span class="t-label">card 2</span>
      <p class="t-h3" style="margin-top:6px">chip</p>
    </button>
    <button class="chunky-card chunky-card--blush chunky-hover squish" type="button">
      <span class="t-label">card 3</span>
      <p class="t-h3" style="margin-top:6px">shop</p>
    </button>
  </div>

  <div class="row-between" style="margin-top:24px">
    <a class="btn btn--quiet" href="lesson-3.html">Previous lesson</a>
    <a class="btn btn--primary squish" href="lesson-5.html">Next: words with two meanings</a>
  </div>
</section>
```

**What goes wrong:** a score against other children; a play button that is a 20px icon; a lesson that ends with nothing to do next.

---

## The five habits that make a page out of these patterns

1. **Write the order first.** Every page above is a list of sections before it is HTML. If you cannot say the order in six words, the page is not planned yet.
2. **One loud section per page.** The hero, or the closing band, or the composer — never two. Everything else uses `.card`, `.panel` and `.section`.
3. **Counting is copy.** "6 invoices", "3 of 5 days", "41 animals" — every list section says how many, in a `role="status"` when it can change.
4. **A page ends with a door.** A closing band, a next link, a back-to-dashboard. Never a dead footer.
5. **Margin before markup.** If a section feels heavy, the answer is usually that the two sections above it say the same thing. Cut one before you restyle it.
