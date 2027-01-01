# Layouts · voltage

Copyable responsive layouts and page scaffolds for voltage. Use these instead of inventing a grid: every layout already follows the container, spacing and breakpoint rules in `layout.md`.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

Breakpoints in this skill: 640px, 900px, 1200px. Layouts collapse to one column at 900px unless noted. Never hide content to make a mobile layout fit; stack it.

## Sections

### 1. Split hero with proof card

Use when the product has one number that convinces. Headline left, live-looking card right; stacks on mobile.

```html
<section class="section container">
  <div class="hero-split">
    <div>
      <p class="t-label">Invoicing for freelancers</p>
      <h1 class="t-display">invoices that chase late payers for you.</h1>
      <p class="t-lede">One reminder on the day you pick. It stops the moment the client pays.</p>
      <div class="btn-row"><a class="btn btn--primary" href="signin.html">Start free</a><a class="btn btn--secondary" href="docs.html">See how it works</a></div>
    </div>
    <div class="card">
      <div class="card__head"><h2 class="card__title">March</h2><span class="badge badge--ok">On track</span></div>
      <div class="card__body"><div class="facts"><div class="fact"><b>$18,420</b><span>collected</span></div><div class="fact"><b>6.2 days</b><span>average to pay</span></div></div></div>
    </div>
  </div>
</section>
```

```css
.hero-split{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
.hero-split .t-display{margin-top:12px;max-width:14ch}
.hero-split .t-lede{margin-top:16px;max-width:44ch}
.hero-split .btn-row{margin-top:22px}
@media(max-width:900px){.hero-split{grid-template-columns:1fr;gap:28px}}
```

### 2. Centred hero with product object

Use for a launch page where the product UI is the hero. Headline, one action, then the product in a raised surface.

```html
<section class="section container" style="text-align:center">
  <p class="t-label">March release</p>
  <h1 class="t-display" style="margin:12px auto 0;max-width:16ch">invoices that chase late payers for you.</h1>
  <p class="t-lede" style="margin:14px auto 0;max-width:46ch">Three reminders, sent from your own address, then silence.</p>
  <div class="btn-row" style="justify-content:center;margin-top:20px"><a class="btn btn--primary" href="signin.html">Start free</a><a class="btn btn--link" href="pricing.html">See pricing</a></div>
  <div class="card card--pad-lg" style="margin-top:36px;text-align:left"><div class="skeleton skeleton--title"></div><div class="skeleton skeleton--text"></div><div class="skeleton skeleton--text skeleton--w-75"></div></div>
</section>
```

```css
.hero-center{text-align:center;padding-top:16px}
.hero-center .t-display{margin:12px auto 0;max-width:16ch}
.hero-center .t-lede{margin:14px auto 0;max-width:46ch}
.hero-center .btn-row{justify-content:center;margin-top:20px}
.hero-center + .card{margin-top:36px;text-align:left}
```

### 3. Three-up feature grid

Use for exactly three benefits of equal weight. Never repeat this grid twice on one page.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">Why it works</p><h2 class="t-h2">three small promises, kept</h2></div>
  <div class="grid grid-3">
    <article class="card"><p class="t-label">01</p><h3 class="t-h3">Reminder that stops itself</h3><p class="t-sm t-muted">A paid invoice never gets another email.</p></article>
    <article class="card"><p class="t-label">02</p><h3 class="t-h3">Replies live on the invoice</h3><p class="t-sm t-muted">Answers land under the invoice, not in a mailbox.</p></article>
    <article class="card"><p class="t-label">03</p><h3 class="t-h3">One screen for March</h3><p class="t-sm t-muted">Paid, due and overdue in one list.</p></article>
  </div>
</section>
```

```css
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--grid-gap,24px)}
.grid-3 > *{min-width:0}
@media(max-width:900px){.grid-3{grid-template-columns:1fr}}
```

### 4. Alternating feature rows

Use when two or three features need a screenshot each. Text and surface alternate sides; on mobile the text always comes first.

```html
<section class="section container">
  <div class="feature-row">
    <div><p class="t-label">Reminders</p><h2 class="t-h2">a nudge that knows when to stop</h2><p class="t-sm t-muted">Pick a day and a tone. Payment lands, the next reminder is cancelled before it sends.</p></div>
    <div class="card card--pad-lg"><div class="table-wrap"><table class="table"><tbody><tr><td>Northline Coffee</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Reminder 2 of 3</span></td></tr><tr><td>Studio Oak</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Paid</span></td></tr></tbody></table></div></div>
  </div>
</section>
```

```css
.feature-row{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
.feature-row + .feature-row{margin-top:56px}
.feature-row:nth-child(even) > div:first-child{order:2}
@media(max-width:900px){.feature-row{grid-template-columns:1fr;gap:24px}.feature-row:nth-child(even) > div:first-child{order:0}}
```

### 5. Pricing row with one featured plan

Three plans, equal list length, featured marked once. On mobile the featured plan comes first.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">Pricing</p><h2 class="t-h2">free until it earns its keep</h2></div>
  <div class="pricing grid grid-3">
    <article class="plan"><div class="plan__name">Starter</div><div class="plan__price">$0<span>forever</span></div><ul class="plan__list"><li>3 active clients</li><li>Unlimited invoices</li><li>3 reminders</li></ul><a class="btn btn--secondary btn--block" href="signin.html">Start free</a></article>
    <article class="plan plan--featured"><div class="plan__name">Pro</div><div class="plan__price">$12<span>per month</span></div><ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li></ul><a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a></article>
    <article class="plan"><div class="plan__name">Studio</div><div class="plan__price">$29<span>per month</span></div><ul class="plan__list"><li>Everything in Pro</li><li>5 seats included</li><li>Shared reply inbox</li></ul><a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a></article>
  </div>
</section>
```

```css
.plan{display:flex;flex-direction:column}
.plan__list{flex:1}
.plan .btn{margin-top:auto}
@media(max-width:900px){.pricing{grid-template-columns:1fr}.plan--featured{order:-1}}
```

### 6. Dashboard shell

Sidebar plus content on desktop, single column on mobile. The sidebar is navigation, not a card collection.

```html
<div class="container section-sm">
  <div class="dash">
    <aside class="panel" aria-label="Workspace">
      <p class="t-label">Workspace</p>
      <nav aria-label="Workspace links"><a class="menu__item" href="dashboard.html" aria-current="page">Overview</a><a class="menu__item" href="invoice.html">Invoices</a><a class="menu__item" href="settings.html">Settings</a></nav>
    </aside>
    <div>
      <div class="stat-row grid grid-4"><div><div class="stat__value">$18,420</div><p class="stat__label">Collected</p></div><div><div class="stat__value">$1,250</div><p class="stat__label">Outstanding</p></div></div>
      <div class="card" style="margin-top:24px"><div class="card__head"><h2 class="card__title">March invoices</h2></div><div class="card__body"><p class="t-sm t-muted">One invoice needs you today.</p></div></div>
    </div>
  </div>
</div>
```

```css
.dash{display:grid;grid-template-columns:220px 1fr;gap:24px;align-items:start}
.dash aside nav{display:grid;gap:4px;margin-top:10px}
@media(max-width:900px){.dash{grid-template-columns:1fr}}
```

### 7. Docs two-column

Sticky contents rail on the left, article on the right with a 68ch measure. No marketing copy inside docs.

```html
<div class="container section-sm">
  <div class="docs-grid">
    <aside class="panel" aria-label="On this page"><p class="t-label">On this page</p><ul style="list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px"><li><a href="#install">Install</a></li><li><a href="#send">Send an invoice</a></li></ul></aside>
    <article class="prose">
      <h1 class="t-h1">docs</h1>
      <h2 id="install" class="t-h2">Install in 2 minutes</h2>
      <p>Run the install command, then sign in once.</p>
      <pre class="code"><code>npm install -g raseed
raseed login</code></pre>
    </article>
  </div>
</div>
```

```css
.docs-grid{display:grid;grid-template-columns:220px 1fr;gap:32px;align-items:start}
.docs-grid aside{position:sticky;top:84px}
.prose{max-width:68ch}
@media(max-width:900px){.docs-grid{grid-template-columns:1fr}.docs-grid aside{position:static}}
```

### 8. Auth card

One centred card on a quiet page, brand top left, no footer clutter. Errors stay inline beside the field.

```html
<main class="container section" style="max-width:26rem">
  <div class="card card--pad-lg">
    <h1 class="t-h2">sign in to raseed</h1>
    <p class="t-sm t-muted" style="margin-top:8px">Use the email your clients already know.</p>
    <form class="form" novalidate>
      <div class="field"><label class="field__label" for="email">Work email</label><input class="input" id="email" type="email" autocomplete="email" required></div>
      <button class="btn btn--primary btn--block" type="submit">Send sign-in link</button>
    </form>
  </div>
</main>
```

```css
.auth{max-width:26rem;margin-inline:auto}
.auth .card{padding:clamp(24px,5vw,40px)}
.auth .form{margin-top:20px}
```

### 9. Article with rail

Long-form reading: masthead or label, display title, deck, body in a 66ch measure, side rail for key facts.

```html
<article class="container section-sm">
  <div class="article-grid">
    <div class="prose">
      <p class="t-label">Field notes · 6 min read</p>
      <h1 class="t-display">how one freelancer stopped chasing late invoices</h1>
      <p class="t-lede">Three reminders, sent from your own address, and then the schedule stops.</p>
      <p class="dropcap">The first reminder goes out on the day you choose.</p>
      <blockquote class="pullquote">Three reminders is the cap, so nobody gets chased forever.</blockquote>
      <p>Every reply lands on the invoice itself.</p>
    </div>
    <aside class="panel" aria-label="In this article"><p class="t-label">In this article</p><p class="t-sm t-muted">March ledger: $18,420 collected, 6.2 days to pay.</p></aside>
  </div>
</article>
```

```css
.article-grid{display:grid;grid-template-columns:minmax(0,66ch) minmax(200px,260px);gap:40px;justify-content:center;align-items:start}
@media(max-width:900px){.article-grid{grid-template-columns:1fr}}
```

### 10. Settings with tabs

Four tabs maximum, one form per tab, save row at the bottom of the form, danger zone last.

```html
<div class="container section-sm" style="max-width:54rem">
  <h1 class="t-h1">settings</h1>
  <div class="tabs" role="tablist" aria-label="Settings"><button class="tab" role="tab" aria-selected="true" type="button">Reminders</button><button class="tab" role="tab" aria-selected="false" type="button">Billing</button><button class="tab" role="tab" aria-selected="false" type="button">Danger zone</button></div>
  <form class="form panel" novalidate>
    <div class="field-row"><div class="field"><label class="field__label" for="d1">First reminder</label><select class="select" id="d1"><option selected>2 days before due date</option></select></div><div class="field"><label class="field__label" for="d2">Second reminder</label><select class="select" id="d2"><option selected>7 days after first</option></select></div></div>
    <label class="check"><input type="checkbox" checked> <span class="check__text">Stop reminders when payment lands</span></label>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Save schedule</button><button class="btn btn--secondary" type="reset">Discard</button></div>
  </form>
</div>
```

```css
.settings{max-width:54rem;margin-inline:auto}
.settings .form{margin-top:0}
.tabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid var(--line);margin-top:22px}
.tabpanel{padding-top:20px}
```

## Page scaffolds

Each scaffold lists the section order for a page type with comments marking what goes in each slot. The working versions are in `examples/`.

### Marketing landing

Order: nav → hero → proof → features → steps → pricing summary → FAQ → CTA → footer.

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav">...</header>
<main id="main">
  <!-- 1 hero: one headline, one primary action -->
  <!-- 2 proof: facts strip, real numbers only -->
  <!-- 3 features: grid-3, one promise per card -->
  <!-- 4 steps: ol.steps, three verbs -->
  <!-- 5 table: the product state people recognise -->
  <!-- 6 pricing: summary row, link to full page -->
  <!-- 7 faq: four details.acc items -->
  <!-- 8 CTA: one primary button -->
</main>
<footer class="footer">...</footer>
```

### Pricing

Order: nav → title → plans → comparison table → notes → FAQ → CTA.

```html
<main id="main">
  <!-- h1 + lede: what costs money and what does not -->
  <!-- .pricing: three .plan articles, one --featured -->
  <!-- .table-wrap: 8-10 comparison rows -->
  <!-- two .panel notes: definitions and edge cases -->
  <!-- faq: four questions -->
  <!-- closing band -->
</main>
```

### Dashboard

Order: nav → greeting → stat row → sidebar + table → activity → empty state.

```html
<main id="main">
  <!-- greeting: name, date, one sentence on what needs attention -->
  <!-- .stat-row: four values with captions -->
  <!-- .dash: sidebar nav + needs-attention table -->
  <!-- activity list: time, event, status -->
  <!-- usage meter + one empty state -->
</main>
```

### Docs page

Order: nav → breadcrumb → two columns: contents + article.

```html
<main id="main">
  <!-- breadcrumb -->
  <!-- h1 docs + lede -->
  <!-- .docs-grid: sticky toc + .prose -->
  <!-- quick start alert, install code -->
  <!-- field/response tables -->
  <!-- warning and rate limit callouts -->
</main>
```

### Article

Order: label → title → deck → byline → body → pullquote → facts → action.

```html
<article>
  <!-- label: section and reading time -->
  <!-- display title, deck, byline with avatar -->
  <!-- body: 4-8 paragraphs, at least one h2 -->
  <!-- pullquote repeating one line from the body -->
  <!-- facts strip: three real numbers -->
  <!-- closing action -->
</article>
```

### Auth

Order: brand → card → title → form → helper links.

```html
<main>
  <!-- .card.card--pad-lg, max 26rem -->
  <!-- h1: sign in to product -->
  <!-- email field, optional password with error -->
  <!-- primary button, then alternate method -->
  <!-- one line for new users -->
</main>
```

### Settings

Order: title → tabs → form panel → secondary panels → danger zone.

```html
<main>
  <!-- h1 settings, lede naming what can change here -->
  <!-- .tabs with role=tablist -->
  <!-- one form per panel, save row at the bottom -->
  <!-- danger zone panel last, danger border -->
  <!-- toast after save -->
</main>
```

### Error / 404

Order: label → headline → one line → two actions → useful links.

```html
<main>
  <!-- .t-label 404 -->
  <!-- display headline: plain words, the page is gone -->
  <!-- one line: nothing was changed -->
  <!-- primary back home, secondary dashboard -->
  <!-- panel with four useful destinations -->
</main>
```

### Onboarding wizard

Order: steps → card → fields → choices → preview → back/continue.

```html
<main>
  <!-- ol.steps, aria-current on the current step -->
  <!-- .card.card--pad-lg with a single form -->
  <!-- field rows: name + email, amount + date -->
  <!-- radio group for a choice with consequences -->
  <!-- alert preview of the result -->
  <!-- back + continue -->
</main>
```

### Invoice detail

Order: breadcrumb → title + actions → line items + totals → schedule → client.

```html
<main>
  <!-- breadcrumb + invoice number + client name -->
  <!-- primary Send reminder + secondary Download PDF -->
  <!-- .grid-2: line items card + reminder schedule card -->
  <!-- .dl totals with tabular numbers -->
  <!-- timeline of sends and replies -->
  <!-- client card with last reply -->
</main>
```

## Responsive rules

1. Test at 1280, 768, 390 and 320 before calling a layout done.
2. Tables never shrink columns below readable widths; `.table-wrap` scrolls instead.
3. Grids go from 3 columns to 1 at 900px; from 4 to 2 at 900px and 1 at 640px.
4. Sidebars become top panels on mobile, never hidden drawers for primary navigation.
5. Buttons in a row wrap; a primary action never wraps its own label.
6. Section padding halves under 640px using the small rhythm token.
7. Long words and URLs wrap with `overflow-wrap:anywhere` inside cards.
8. Aspect-ratio media keeps its ratio; never stretch a screenshot to fill height.

