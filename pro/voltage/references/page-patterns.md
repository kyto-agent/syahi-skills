# Page patterns · voltage

Twenty-four section patterns for putting pages together in voltage. Each snippet is complete HTML that works inside `examples/` paths; the live versions are in `examples/` and `references/patterns.html`.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

How to combine: a landing page uses Announcement bar, Nav, Hero with badge, Proof band, feature grid, Steps band, Invoice table, Pricing summary, FAQ, Closing band and Footer. A product page uses Nav, page header (h1 + lede), two or three patterns from this file, Closing band and Footer. Never stack two primary actions on one screen.

## 1. Announcement bar

A slim note above the nav for a release or an incident. Dismissible when not an incident.

```html
<div class="banner"><p><strong>v2.4</strong> late fee lines shipped this week</p><a href="changelog.html">See what changed</a></div>
```

## 2. Nav with theme toggle

Brand left, four links centre, actions right. Theme toggle only on styles with a dark theme.

```html
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="landing.html">raseed<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="landing.html" aria-current="page">Product</a><a href="pricing.html">Pricing</a><a href="dashboard.html">Dashboard</a><a href="docs.html">Docs</a></nav>
  <div class="nav__cta"><a class="btn btn--secondary btn--sm" href="signin.html">Sign in</a><a class="btn btn--primary btn--sm" href="pricing.html">Start free</a></div>
</div></header>
```

## 3. Hero with badge

A pill badge above the headline stating the newest real change.

```html
<section class="section container" style="text-align:center">
  <span class="badge badge--accent">New · late fee lines</span>
  <h1 class="t-display" style="margin:14px auto 0;max-width:16ch">invoices that chase late payers for you.</h1>
  <p class="t-lede" style="margin:14px auto 0;max-width:46ch">Three reminders from your own address, then silence.</p>
  <div class="btn-row" style="justify-content:center;margin-top:22px"><a class="btn btn--primary" href="signin.html">Start free</a></div>
</section>
```

## 4. Proof band

Three facts with captions. Real numbers only; no logo walls.

```html
<section class="container"><div class="facts">
  <div class="fact"><b>3 clients</b><span>free, no card</span></div>
  <div class="fact"><b>3 reminders</b><span>then silence</span></div>
  <div class="fact"><b>1 minute</b><span>to first invoice</span></div>
</div></section>
```

## 5. Feature list with checkmarks

A two-column section: heading and lede left, a checklist of concrete behaviours right.

```html
<section class="section container">
  <div class="grid grid-2" style="gap:40px;align-items:start">
    <div><p class="t-label">Reminders</p><h2 class="t-h2">a nudge that knows when to stop</h2><p class="t-sm t-muted" style="margin-top:10px">Set the days once. Payment lands and the next reminder is cancelled before it sends.</p></div>
    <ul style="list-style:none;padding:0;margin:0;display:grid;gap:12px">
      <li class="status status--ok"><i class="dot dot--ok"></i>Sends from your own address</li>
      <li class="status status--ok"><i class="dot dot--ok"></i>Stops on payment, automatically</li>
      <li class="status status--ok"><i class="dot dot--ok"></i>Three reminders maximum</li>
      <li class="status status--ok"><i class="dot dot--ok"></i>Replies thread on the invoice</li>
    </ul>
  </div>
</section>
```

## 6. Comparison table

Feature grid for plans. Nine rows is plenty; first column is the feature name.

```html
<div class="table-wrap card"><table class="table">
  <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Studio</th></tr></thead>
  <tbody>
    <tr><th scope="row">Active clients</th><td>3</td><td>Unlimited</td><td>Unlimited</td></tr>
    <tr><th scope="row">Reminders per invoice</th><td>3</td><td>Up to 5</td><td>Up to 5</td></tr>
    <tr><th scope="row">Late fee lines</th><td>—</td><td>Included</td><td>Included</td></tr>
    <tr><th scope="row">Team seats</th><td>1</td><td>1</td><td>5</td></tr>
  </tbody>
</table></div>
```

## 7. Testimonial pair

Two quote cards side by side with a concrete result each.

```html
<div class="grid grid-2">
  <figure class="card" style="margin:0"><blockquote class="quote">“I never feel like the bad guy for asking. The system does it for me.”</blockquote><figcaption class="t-xs t-muted" style="margin-top:12px">Northline Coffee · paid after reminder 2 of 3</figcaption></figure>
  <figure class="card" style="margin:0"><blockquote class="quote">“Clients reply on the invoice and the answer is still there in April.”</blockquote><figcaption class="t-xs t-muted" style="margin-top:12px">Juniper Press · 12 clients moved in one afternoon</figcaption></figure>
</div>
```

## 8. Case study split

Story left, four facts right.

```html
<section class="section container"><div class="grid grid-2" style="gap:40px;align-items:center">
  <div><p class="t-label">Case study</p><h2 class="t-h2">how Juniper Press cut days-to-pay in half</h2><p class="t-sm t-muted" style="margin-top:10px">The change was not more emails. It was sending the first reminder earlier and stopping after three.</p></div>
  <div class="facts" style="grid-template-columns:1fr 1fr">
    <div class="fact"><b>6 days</b><span>average time to pay</span></div>
    <div class="fact"><b>12</b><span>clients moved in a day</span></div>
    <div class="fact"><b>$9,140</b><span>collected in February</span></div>
    <div class="fact"><b>3 max</b><span>reminders per invoice</span></div>
  </div>
</div></section>
```

## 9. Timeline

Dated events with a status per row, newest first.

```html
<ul style="list-style:none;padding:0;margin:0">
  <li style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)"><span class="t-xs mono t-muted" style="min-width:96px">Mar 19, 09:40</span><span class="status status--warn"><i class="dot dot--warn"></i>Reminder 2 of 3 sent</span></li>
  <li style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)"><span class="t-xs mono t-muted" style="min-width:96px">Mar 14, 09:40</span><span class="status"><i class="dot"></i>Client asked to split payment</span></li>
  <li style="display:flex;gap:12px;padding:12px 0"><span class="t-xs mono t-muted" style="min-width:96px">Mar 12, 09:40</span><span class="status"><i class="dot"></i>Reminder 1 of 3 sent</span></li>
</ul>
```

## 10. Newsletter band

One email field with a clear promise. No incentive popup.

```html
<section class="container" style="padding:48px 0"><div class="panel" style="display:flex;gap:24px;justify-content:space-between;align-items:center;flex-wrap:wrap">
  <div><h2 class="t-h3">Field notes, once a month</h2><p class="t-sm t-muted" style="margin-top:6px">One email on getting paid. No launch announcements.</p></div>
  <form class="btn-row" novalidate style="margin:0"><label class="search"><span class="sr-only">Email address</span><input class="input" type="email" placeholder="you@studio.com"></label><button class="btn btn--primary" type="submit">Subscribe</button></form>
</div></section>
```

## 11. Values list

Three principles as a numbered list, used on about pages.

```html
<ol class="steps grid grid-3">
  <li><strong>Ship small</strong><p class="t-sm t-muted" style="margin-top:4px">One change a week, written down in the changelog.</p></li>
  <li><strong>Read the replies</strong><p class="t-sm t-muted" style="margin-top:4px">Support goes to the people who build it.</p></li>
  <li><strong>No growth tricks</strong><p class="t-sm t-muted" style="margin-top:4px">If it needs a dark pattern, it does not ship.</p></li>
</ol>
```

## 12. Integrations grid

Cards with name, category badge and one line of what the integration does.

```html
<div class="grid grid-3">
  <article class="card"><div class="card__head"><h3 class="card__title">Stripe</h3><span class="badge">Payments</span></div><div class="card__body"><p class="t-sm t-muted">Payment links on invoices, paid status recorded automatically.</p></div></article>
  <article class="card"><div class="card__head"><h3 class="card__title">Gmail</h3><span class="badge">Email</span></div><div class="card__body"><p class="t-sm t-muted">Send reminders from your own Gmail address.</p></div></article>
  <article class="card"><div class="card__head"><h3 class="card__title">Webhooks</h3><span class="badge">Developers</span></div><div class="card__body"><p class="t-sm t-muted">POST invoice and reminder events to your endpoint.</p></div></article>
</div>
```

## 13. Status list

Service health with a dot and word per service.

```html
<div class="card"><div class="card__head"><h3 class="card__title">Web app</h3><span class="status status--ok"><i class="dot dot--ok"></i>Operational</span></div><div class="card__body"><p class="t-sm t-muted">All pages load normally.</p></div></div>
```

## 14. Empty state with action

One sentence naming the cause, one action.

```html
<div class="empty"><div class="empty__icon" aria-hidden="true">+</div><h3 class="t-h3">No invoices yet</h3><p class="t-sm t-muted">Create the first one and pick a reminder day.</p><button class="btn btn--primary btn--sm" type="button">New invoice</button></div>
```

## 15. Two-column FAQ

Questions in a single 48rem column beat side-by-side walls.

```html
<div style="max-width:48rem;margin-inline:auto">
  <details class="acc"><summary>How many reminders get sent?</summary><div class="acc__body"><p>Three at most. You choose the days, and the schedule stops when payment is recorded.</p></div></details>
  <details class="acc"><summary>Do emails come from my address?</summary><div class="acc__body"><p>Yes. Reminders are sent from your own account, signed with your name.</p></div></details>
</div>
```

## 16. Closing band variants

The band before the footer: one heading, one sentence, one primary action.

```html
<section class="section container"><div class="panel" style="text-align:center;padding:56px 24px">
  <h2 class="t-h2">ready to stop chasing late payers?</h2>
  <p class="t-lede" style="margin:12px auto 0;max-width:42ch">Three clients free, unlimited invoices, reminders included.</p>
  <div class="btn-row" style="justify-content:center;margin-top:22px"><a class="btn btn--primary" href="signin.html">Start free</a></div>
</div></section>
```

## 17. Footer columns

Description plus three link columns, legal row underneath.

```html
<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="landing.html">raseed<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:28ch">Invoicing for people who would rather not email about money.</p></div>
    <div><p class="footer__title">Product</p><ul class="footer__links"><li><a href="pricing.html">Pricing</a></li><li><a href="docs.html">Docs</a></li></ul></div>
    <div><p class="footer__title">Company</p><ul class="footer__links"><li><a href="about.html">About</a></li><li><a href="customers.html">Customers</a></li></ul></div>
    <div><p class="footer__title">Support</p><ul class="footer__links"><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 raseed.</span><span>Terms · Privacy · Security</span></div>
</div></footer>
```

## 18. Price anchor row

Two plans with a monthly note, used on a landing page when the full page has three.

```html
<div class="pricing grid grid-2">
  <article class="plan"><div class="plan__name">Starter</div><div class="plan__price">$0<span>forever</span></div><ul class="plan__list"><li>3 active clients</li><li>Unlimited invoices</li><li>3 reminders each</li></ul><a class="btn btn--secondary btn--block" href="signin.html">Start free</a></article>
  <article class="plan plan--featured"><div class="plan__name">Pro</div><div class="plan__price">$12<span>per month</span></div><ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li></ul><a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a></article>
</div>
```

## 19. Sticky mobile CTA

A bar that appears on mobile once the hero scrolls away. Hidden from desktop.

```html
<div class="sticky-cta" role="region" aria-label="Start free"><span class="t-sm"><strong>3 clients free</strong> · no card</span><a class="btn btn--primary btn--sm" href="signin.html">Start free</a></div>
<style>.sticky-cta{display:none}@media(max-width:640px){.sticky-cta{display:flex;gap:12px;justify-content:space-between;align-items:center;position:sticky;bottom:0;padding:12px 16px;background:var(--surface);border-top:1px solid var(--line)}}</style>
```

## 20. Search results

A search box above a results table with a count line and empty result message.

```html
<label class="search"><span class="sr-only">Search clients</span><input class="input" type="search" placeholder="Search clients"></label>
<p class="t-xs t-muted" style="margin:10px 0">3 of 12 clients shown</p>
<div class="table-wrap card"><table class="table"><thead><tr><th>Client</th><th>Open invoices</th></tr></thead><tbody><tr><td>Northline Coffee</td><td>1</td></tr><tr><td>Studio Oak</td><td>0</td></tr></tbody></table></div>
```

## 21. Article teaser row

Three teasers under a long-form article, each with category and date.

```html
<div class="grid grid-3">
  <a class="card" href="article.html" style="text-decoration:none"><p class="t-label">Method</p><p class="t-h3" style="margin-top:8px">The case for capping reminders at three</p><p class="t-xs t-muted" style="margin-top:10px">Mar 02 · 4 min read</p></a>
  <a class="card" href="article.html" style="text-decoration:none"><p class="t-label">Copy</p><p class="t-h3" style="margin-top:8px">What to write in the first reminder</p><p class="t-xs t-muted" style="margin-top:10px">Feb 21 · 5 min read</p></a>
  <a class="card" href="article.html" style="text-decoration:none"><p class="t-label">Product</p><p class="t-h3" style="margin-top:8px">Reading a ledger in under a minute</p><p class="t-xs t-muted" style="margin-top:10px">Feb 09 · 3 min read</p></a>
</div>
```

## 22. Everything broken page

When a page fails to load: what happened, what is safe, what to do next.

```html
<div class="container section" style="max-width:34rem;text-align:center">
  <p class="t-label">Something went wrong</p>
  <h1 class="t-h2">we could not load your invoices.</h1>
  <p class="t-sm t-muted" style="margin-top:10px">Nothing was sent or changed. Try again in a minute; if it keeps failing, write to help@raseed.app with the time.</p>
  <div class="btn-row" style="justify-content:center;margin-top:20px"><button class="btn btn--primary" type="button">Try again</button><a class="btn btn--secondary" href="status.html">Check status</a></div>
</div>
```

## Ordering rules

1. First screen: headline, one sentence, one primary action, one proof point.
2. Proof comes before features when the product is new.
3. Features never run longer than three cards on a row; a fourth goes to a second row with a heading.
4. Pricing summary on the landing page, full comparison on pricing.html.
5. FAQ has four items; more belongs on faq.html.
6. Closing band repeats the promise in one line and one button.
7. Footer links match the sitemap; no dead anchors.

