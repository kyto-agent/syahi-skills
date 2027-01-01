# Block library · lexo

41 complete compositions built from the lexo tokens and components. Each block is more than a single component: it is a piece of a page you can paste whole. Add the CSS given after the main stylesheet only when the block needs layout rules the components do not carry.

**Style:** linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero · **Tier:** pro

Rules of assembly: one primary action per block, all colours through semantic aliases, no new font sizes, all spacing from the token scale. When a block includes a script hook (dialog, copy, toast), include the matching snippet from `scripts.md`.

## Index

1. **Invoice status card**: One invoice at a glance on a dashboard or client page.
2. **Reminder timeline**: The history of sends and client replies for one invoice.
3. **Plan usage meter**: How much of a limit a workspace has used, with a path to upgrade.
4. **Stat row with deltas**: Four dashboard numbers, each with comparison text.
5. **Filter bar**: Search plus status filter above a table, with result count.
6. **Bulk action bar**: Appears when rows are selected in a table.
7. **Command palette**: Quick jump to pages or invoices with the keyboard.
8. **Confirm send dialog**: One decision before sending a reminder immediately.
9. **Empty filtered results**: When a filter matches nothing, unlike an account with no invoices.
10. **Inline form with error summary**: A form where several fields failed; summary at the top links to each field.
11. **Invoice line items + totals**: The core of an invoice detail page.
12. **Client summary card**: Contact facts and last reply for the client on an invoice.
13. **Split payment note**: Acknowledging a client's request without changing the schedule.
14. **Plan card with annual toggle**: Monthly and yearly prices for one plan.
15. **Comparison table header sticky**: A long plan comparison that keeps its header visible.
16. **Testimonial with result badge**: A quote tied to a measurable outcome.
17. **Team grid**: Three to six people with initials, role and one line.
18. **Feature comparison bullets**: What a plan includes, as a compact checklist.
19. **Onboarding checklist**: Three setup steps on a fresh workspace, each with a state.
20. **Banner with countdown**: A time-limited event with an explicit end date, not fake scarcity.
21. **Search no-results**: Docs or help search with nothing found.
22. **Verification badge panel**: Security page showing what is active.
23. **Accordion FAQ with schema note**: FAQ items with answers in plain text and a note that structured data is separate.
24. **Table footer totals**: A totals row under a ledger table.
25. **Toast stack**: Up to two toasts stacked at the bottom right on desktop, full width on mobile.
26. **Inline code sample with copy**: A command block with a copy button and a caption.
27. **Definition list into grid**: Compact key-value facts in two columns.
28. **Notice panel with icon**: A quiet informational note, not an alert.
29. **Step wizard footer**: Back and continue buttons with a step counter.
30. **Page header with actions**: Title, lede and actions on a product page.
31. **Two-panel preferences**: Simple on/off settings with explanations, no tabs.
32. **Support contact card**: Three ways to reach the team with expected reply times.
33. **Changelog entry**: One release with version, date, type badge and notes.
34. **Status page service card**: One service with live state and a short note.
35. **Error recovery panel**: When a send fails, the reason and next step.
36. **Copyable invite link**: Share a read-only link to one invoice with the client.
37. **Language and region settings**: Two selects that affect dates and currency.
38. **Data deletion confirmation**: A destructive flow that asks for the workspace name.
39. **Public roadmap column**: One column of roadmap items grouped by horizon.
40. **Press colour sheet**: Brand colours with names and values for press use.
41. **Newsletter form inline**: Email field and button in one row with a promise.

## 1. Invoice status card

One invoice at a glance on a dashboard or client page.

```html
<article class="card">
  <div class="card__head">
    <div><h3 class="card__title">Invoice #0411</h3><p class="card__meta">Northline Coffee · due March 28</p></div>
    <span class="status status--warn"><i class="dot dot--warn"></i>Overdue</span>
  </div>
  <div class="card__body">
    <dl class="dl"><dt>Amount due</dt><dd class="num mono">$1,250.00</dd><dt>Reminders sent</dt><dd class="mono">2 of 3</dd></dl>
    <div class="btn-row" style="margin-top:14px"><button class="btn btn--primary btn--sm" type="button">Send reminder</button><a class="btn btn--secondary btn--sm" href="invoice.html">Open invoice</a></div>
  </div>
</article>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 2. Reminder timeline

The history of sends and client replies for one invoice.

```html
<ol class="timeline">
  <li class="timeline__item"><span class="t-xs mono t-muted">Mar 19, 09:40</span><p class="t-sm"><strong>Reminder 2 of 3 sent</strong></p><p class="t-xs t-muted">From billing@studiaoak.com to billing@northline.coffee</p></li>
  <li class="timeline__item"><span class="t-xs mono t-muted">Mar 14, 09:40</span><p class="t-sm"><strong>Client replied</strong></p><p class="t-xs t-muted">“Can we split this into two payments?”</p></li>
  <li class="timeline__item"><span class="t-xs mono t-muted">Mar 12, 09:40</span><p class="t-sm"><strong>Reminder 1 of 3 sent</strong></p></li>
</ol>
```

```css
.timeline{list-style:none;margin:0;padding:0 0 0 18px;border-left:1px solid var(--line)}
.timeline__item{position:relative;padding:0 0 18px 14px}
.timeline__item::before{content:"";position:absolute;left:-22px;top:4px;width:9px;height:9px;border-radius:50%;background:var(--accent)}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 3. Plan usage meter

How much of a limit a workspace has used, with a path to upgrade.

```html
<section class="card">
  <div class="card__head"><h3 class="card__title">Active clients</h3><span class="badge badge--warn">3 of 3</span></div>
  <div class="card__body">
    <div class="progress progress--warn" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Active clients used"><div class="progress__bar" style="width:100%"></div></div>
    <p class="t-sm t-muted" style="margin-top:10px">You are at the Starter limit. Existing clients still get reminders; new clients need Pro.</p>
    <a class="btn btn--primary btn--sm" href="pricing.html" style="margin-top:12px">See Pro</a>
  </div>
</section>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 4. Stat row with deltas

Four dashboard numbers, each with comparison text.

```html
<div class="stat-row grid grid-4">
  <div class="card"><div class="stat__value">$18,420</div><p class="stat__label">Collected in March</p><p class="t-xs t-success">+12% on February</p></div>
  <div class="card"><div class="stat__value">$1,250</div><p class="stat__label">Outstanding</p><p class="t-xs t-muted">one client overdue</p></div>
  <div class="card"><div class="stat__value">6.2</div><p class="stat__label">Avg. days to pay</p><p class="t-xs t-success">down from 11.4</p></div>
  <div class="card"><div class="stat__value">3</div><p class="stat__label">Clients on free plan</p><p class="t-xs t-muted">limit 3</p></div>
</div>
```

```css
.t-success{color:var(--ok)}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 5. Filter bar

Search plus status filter above a table, with result count.

```html
<div class="filter-bar">
  <label class="search"><span class="sr-only">Search invoices</span><input class="input" type="search" placeholder="Search client or number"></label>
  <select class="select" aria-label="Filter by status"><option>All statuses</option><option>Overdue</option><option>Paid</option><option>Draft</option></select>
  <span class="t-xs t-muted">5 invoices</span>
</div>
```

```css
.filter-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.filter-bar .search{flex:1 1 220px}
.filter-bar .select{flex:0 0 auto;min-width:150px}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 6. Bulk action bar

Appears when rows are selected in a table.

```html
<div class="bulk-bar" role="region" aria-label="Selected invoices">
  <span class="t-sm"><strong>2 selected</strong></span>
  <div class="btn-row"><button class="btn btn--secondary btn--sm" type="button">Mark paid</button><button class="btn btn--primary btn--sm" type="button">Send reminders</button></div>
</div>
```

```css
.bulk-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 14px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 7. Command palette

Quick jump to pages or invoices with the keyboard.

```html
<div class="menu__panel palette" role="dialog" aria-label="Quick search">
  <label class="search"><span class="sr-only">Search</span><input class="input" type="search" placeholder="Jump to invoice, client or page"></label>
  <hr class="menu__sep">
  <button class="menu__item" type="button">Invoice #0411 · Northline Coffee</button>
  <button class="menu__item" type="button">Invoice #0410 · Mara Feld</button>
  <button class="menu__item" type="button">Settings · Reminders</button>
</div>
```

```css
.palette{max-width:32rem;padding:10px}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 8. Confirm send dialog

One decision before sending a reminder immediately.

```html
<dialog class="dialog" id="send-now" aria-labelledby="send-now-title">
  <div class="dialog__head"><h2 class="dialog__title" id="send-now-title">Send reminder now?</h2></div>
  <div class="dialog__body"><p>Northline Coffee gets reminder 2 of 3 from billing@studiaoak.com. The schedule pauses until the send completes.</p></div>
  <div class="dialog__foot"><button class="btn btn--secondary" type="button" data-close>Wait until 09:40</button><button class="btn btn--primary" type="button" data-close>Send now</button></div>
</dialog>
```

Script: Open with showModal; the data-close script in javascript.md closes and returns focus.

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 9. Empty filtered results

When a filter matches nothing, unlike an account with no invoices.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">⌕</div>
  <h3 class="t-h3">No invoices match “paid late”</h3>
  <p class="t-sm t-muted">Try a client name or invoice number, or clear the status filter.</p>
  <button class="btn btn--secondary btn--sm" type="button">Clear filters</button>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 10. Inline form with error summary

A form where several fields failed; summary at the top links to each field.

```html
<form class="form panel" novalidate>
  <div class="alert alert--danger" role="alert">
    <p class="alert__title">Two fields need attention</p>
    <ul><li><a href="#f-email">Billing email is not a full address</a></li><li><a href="#f-amount">Amount is empty</a></li></ul>
  </div>
  <div class="field"><label class="field__label" for="f-email">Billing email</label><input class="input is-invalid" id="f-email" type="email" value="billing@"></div>
  <div class="field"><label class="field__label" for="f-amount">Amount</label><input class="input is-invalid" id="f-amount" type="text" inputmode="decimal"></div>
  <button class="btn btn--primary" type="submit">Send invoice</button>
</form>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 11. Invoice line items + totals

The core of an invoice detail page.

```html
<section class="card card--flush">
  <div class="card__head" style="padding:16px 18px"><h3 class="card__title">Line items</h3></div>
  <div class="table-wrap">
    <table class="table">
      <thead><tr><th scope="col">Item</th><th scope="col" class="num">Qty</th><th scope="col" class="num">Rate</th><th scope="col" class="num">Amount</th></tr></thead>
      <tbody>
        <tr><td>Brand identity, phase 2</td><td class="num">1</td><td class="num">$3,200.00</td><td class="num">$3,200.00</td></tr>
        <tr><td>Packaging mockups</td><td class="num">1</td><td class="num">$1,400.00</td><td class="num">$1,400.00</td></tr>
        <tr><td>Type licence, one seat</td><td class="num">1</td><td class="num">$200.00</td><td class="num">$200.00</td></tr>
      </tbody>
    </table>
  </div>
  <div class="card__body"><dl class="dl"><dt>Subtotal</dt><dd class="num mono">$4,800.00</dd><dt>Late fee</dt><dd class="num mono">$0.00</dd><dt><strong>Total due</strong></dt><dd class="num mono"><strong>$4,800.00</strong></dd></dl></div>
</section>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 12. Client summary card

Contact facts and last reply for the client on an invoice.

```html
<section class="card">
  <div class="card__head"><h3 class="card__title">Northline Coffee</h3><span class="badge">Client since 2026</span></div>
  <div class="card__body">
    <dl class="dl"><dt>Billing email</dt><dd>billing@northline.coffee</dd><dt>Address</dt><dd>14 Mill Lane, Leeds</dd><dt>Invoices</dt><dd class="mono">6</dd><dt>Avg. days to pay</dt><dd class="mono">9.4</dd></dl>
    <p class="t-xs t-muted" style="margin-top:12px">Last reply: “Can we split this into two payments?” on Mar 14.</p>
  </div>
</section>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 13. Split payment note

Acknowledging a client's request without changing the schedule.

```html
<div class="alert alert--warn" role="status">
  <p class="alert__title">Client asked to split the payment</p>
  <p>Reminder 3 is paused until you answer. Reply on the invoice to keep the thread together.</p>
  <div class="btn-row" style="margin-top:10px"><a class="btn btn--secondary btn--sm" href="invoice.html">Answer on invoice</a><button class="btn btn--quiet btn--sm" type="button">Keep schedule</button></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 14. Plan card with annual toggle

Monthly and yearly prices for one plan.

```html
<article class="plan">
  <div class="plan__name">Pro</div>
  <div class="plan__price">$12<span>per month, billed monthly</span></div>
  <p class="t-xs t-muted">or $120 a year, two months free</p>
  <ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li><li>CSV import and export</li></ul>
  <a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
</article>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 15. Comparison table header sticky

A long plan comparison that keeps its header visible.

```html
<div class="table-wrap card compare">
  <table class="table">
    <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Studio</th></tr></thead>
    <tbody>
      <tr><th scope="row">Active clients</th><td>3</td><td>Unlimited</td><td>Unlimited</td></tr>
      <tr><th scope="row">Late fee lines</th><td>—</td><td>Included</td><td>Included</td></tr>
    </tbody>
  </table>
</div>
```

```css
.compare thead th{position:sticky;top:0;background:var(--surface);z-index:2}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 16. Testimonial with result badge

A quote tied to a measurable outcome.

```html
<figure class="card">
  <span class="badge badge--ok">Paid 2 days early</span>
  <blockquote class="quote" style="margin-top:12px">“I used to write the second email in my head for a week. Now I never think about it.”</blockquote>
  <figcaption class="t-xs t-muted" style="margin-top:12px">Priya Fernandes · Studio Oak, one person</figcaption>
</figure>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 17. Team grid

Three to six people with initials, role and one line.

```html
<div class="grid grid-3">
  <article class="card"><span class="avatar avatar--lg" aria-hidden="true">PF</span><h2 class="t-h3" style="margin-top:12px">Priya Fernandes</h2><p class="t-sm"><strong>Founder, product</strong></p><p class="t-sm t-muted" style="margin-top:8px">Built the first reminder script for her own invoices.</p></article>
  <article class="card"><span class="avatar avatar--lg" aria-hidden="true">TA</span><h2 class="t-h3" style="margin-top:12px">Tomás Almeida</h2><p class="t-sm"><strong>Engineering</strong></p><p class="t-sm t-muted" style="margin-top:8px">Keeps the schedules on time and the ledger fast.</p></article>
  <article class="card"><span class="avatar avatar--lg" aria-hidden="true">IC</span><h2 class="t-h3" style="margin-top:12px">Ines Costa</h2><p class="t-sm"><strong>Support and success</strong></p><p class="t-sm t-muted" style="margin-top:8px">Answers every email, often with a screenshot.</p></article>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 18. Feature comparison bullets

What a plan includes, as a compact checklist.

```html
<ul class="checklist">
  <li><span class="status status--ok"><i class="dot dot--ok"></i>Unlimited clients</span></li>
  <li><span class="status status--ok"><i class="dot dot--ok"></i>Custom reminder days</span></li>
  <li><span class="status status--ok"><i class="dot dot--ok"></i>Late fee lines</span></li>
  <li><span class="status"><i class="dot"></i>Shared inbox: Studio only</span></li>
</ul>
```

```css
.checklist{list-style:none;padding:0;margin:0;display:grid;gap:10px}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 19. Onboarding checklist

Three setup steps on a fresh workspace, each with a state.

```html
<section class="card">
  <div class="card__head"><h2 class="card__title">Finish setup</h2><span class="badge">1 of 3</span></div>
  <div class="card__body"><ul class="checklist">
    <li><span class="status status--ok"><i class="dot dot--ok"></i>Create your workspace</span></li>
    <li><span class="status status--warn"><i class="dot dot--warn"></i>Connect a sending mailbox</span></li>
    <li><span class="status"><i class="dot"></i>Add your first client</span></li>
  </ul>
  <a class="btn btn--primary btn--sm" href="settings.html" style="margin-top:14px">Connect mailbox</a></div>
</section>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 20. Banner with countdown

A time-limited event with an explicit end date, not fake scarcity.

```html
<div class="banner"><p><strong>March close</strong> · early pricing for Pro ends April 2</p><a href="pricing.html">See plans</a></div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 21. Search no-results

Docs or help search with nothing found.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">?</div>
  <h3 class="t-h3">No docs match “late fee”</h3>
  <p class="t-sm t-muted">Try “fee”, “reminder”, or browse the guide index.</p>
  <a class="btn btn--secondary btn--sm" href="docs.html">Open the guide</a>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 22. Verification badge panel

Security page showing what is active.

```html
<div class="facts">
  <div class="fact"><b>TLS 1.3</b><span>in transit</span></div>
  <div class="fact"><b>AES-256</b><span>at rest</span></div>
  <div class="fact"><b>30 days</b><span>backup retention</span></div>
  <div class="fact"><b>Monthly</b><span>restore tested</span></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 23. Accordion FAQ with schema note

FAQ items with answers in plain text and a note that structured data is separate.

```html
<section class="faq">
  <h2 class="t-h2">before you send the first one</h2>
  <details class="acc"><summary>How many reminders get sent?</summary><div class="acc__body"><p>Three at most, then the schedule stops.</p></div></details>
  <details class="acc"><summary>Do emails come from my address?</summary><div class="acc__body"><p>Yes, from your own account, signed with your name.</p></div></details>
</section>
```

```css
.faq{max-width:48rem;margin-inline:auto}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 24. Table footer totals

A totals row under a ledger table.

```html
<div class="table-wrap card">
  <table class="table">
    <thead><tr><th scope="col">Client</th><th scope="col" class="num">Amount</th><th scope="col" class="num">Days late</th></tr></thead>
    <tbody>
      <tr><td>Studio Oak</td><td class="num">$4,800.00</td><td class="num">0</td></tr>
      <tr><td>Northline Coffee</td><td class="num">$1,250.00</td><td class="num">9</td></tr>
    </tbody>
    <tfoot><tr><th scope="row">Outstanding</th><td class="num">$1,250.00</td><td class="num">9</td></tr></tfoot>
  </table>
</div>
```

```css
.table tfoot th,.table tfoot td{font-weight:600;border-top:1px solid var(--line-2)}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 25. Toast stack

Up to two toasts stacked at the bottom right on desktop, full width on mobile.

```html
<div class="toasts" role="region" aria-label="Notifications">
  <div class="toast" role="status"><div class="toast__body"><p class="toast__title">Reminder queued</p><p>Northline Coffee gets it at 09:40.</p></div><button class="toast__close" type="button" aria-label="Dismiss">×</button></div>
</div>
```

```css
.toasts{position:fixed;right:18px;bottom:18px;display:grid;gap:10px;z-index:var(--z-toast,60);max-width:min(360px,calc(100vw - 36px))}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 26. Inline code sample with copy

A command block with a copy button and a caption.

```html
<figure class="code-figure">
  <pre class="code"><code>raseed invoice new --client "Northline Coffee" --amount 1250 --due 2027-03-28</code></pre>
  <figcaption class="t-xs t-muted" style="margin-top:8px">Creates invoice #0411 as a draft. Add <code class="mono">--send</code> to email it now.</figcaption>
</figure>
```

```css
.copy-btn{position:absolute;top:8px;right:8px}
```

Script: Adds Copy button via javascript.md pattern.

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 27. Definition list into grid

Compact key-value facts in two columns.

```html
<div class="grid grid-2">
  <dl class="dl"><dt>Invoice</dt><dd class="mono">#0411</dd><dt>Issued</dt><dd>March 10, 2027</dd><dt>Due</dt><dd>March 28, 2027</dd></dl>
  <dl class="dl"><dt>Client</dt><dd>Northline Coffee</dd><dt>Currency</dt><dd>USD</dd><dt>Reminders</dt><dd>3 of 3</dd></dl>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 28. Notice panel with icon

A quiet informational note, not an alert.

```html
<div class="panel notice">
  <span class="notice__icon" aria-hidden="true">i</span>
  <div><p class="t-sm"><strong>Fees are charged only after the final reminder.</strong></p><p class="t-xs t-muted">Set the rate in Settings → Reminders.</p></div>
</div>
```

```css
.notice{display:flex;gap:12px;align-items:flex-start}.notice__icon{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line-2);font-size:12px;flex:none}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 29. Step wizard footer

Back and continue buttons with a step counter.

```html
<div class="wizard-foot">
  <button class="btn btn--secondary" type="button">Back</button>
  <span class="t-xs t-muted">Step 1 of 4</span>
  <button class="btn btn--primary" type="submit">Continue to review</button>
</div>
```

```css
.wizard-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:20px}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 30. Page header with actions

Title, lede and actions on a product page.

```html
<header class="page-head">
  <div><p class="t-label">March 2027</p><h1 class="t-h1" style="margin-top:6px">invoices</h1><p class="t-sm t-muted" style="margin-top:8px">5 invoices · one needs you today.</p></div>
  <div class="btn-row"><a class="btn btn--secondary btn--sm" href="invoice.html">Export CSV</a><a class="btn btn--primary btn--sm" href="onboarding.html">New invoice</a></div>
</header>
```

```css
.page-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 31. Two-panel preferences

Simple on/off settings with explanations, no tabs.

```html
<div class="grid grid-2">
  <div class="panel"><label class="switch"><span class="switch__track"><input type="checkbox" checked></span> <span class="check__text">Email me when a client replies</span></label><p class="t-xs t-muted" style="margin-top:8px">Only replies on invoices you own.</p></div>
  <div class="panel"><label class="switch"><span class="switch__track"><input type="checkbox"></span> <span class="check__text">Weekly summary on Monday</span></label><p class="t-xs t-muted" style="margin-top:8px">One email with paid, due and overdue.</p></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 32. Support contact card

Three ways to reach the team with expected reply times.

```html
<div class="grid grid-3">
  <div class="card"><p class="t-label">Email</p><p class="t-h3" style="margin-top:8px">hello@raseed.app</p><p class="t-sm t-muted" style="margin-top:8px">Replies within one working day.</p></div>
  <div class="card"><p class="t-label">Support</p><p class="t-h3" style="margin-top:8px">help@raseed.app</p><p class="t-sm t-muted" style="margin-top:8px">Include the invoice number.</p></div>
  <div class="card"><p class="t-label">Press</p><p class="t-h3" style="margin-top:8px">press@raseed.app</p><p class="t-sm t-muted" style="margin-top:8px">Logo, screenshots and bio.</p></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 33. Changelog entry

One release with version, date, type badge and notes.

```html
<article class="card">
  <div class="card__head"><div><h2 class="t-h3">Late fee lines</h2><p class="card__meta">v2.4.0 · March 18, 2027</p></div><span class="badge badge--accent">new</span></div>
  <div class="card__body"><ul><li>Add a 1.5% late fee after the final reminder, as a line on the invoice.</li><li>Fees show separately from the amount due and can be removed per invoice.</li><li>CSV export includes the fee column.</li></ul></div>
</article>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 34. Status page service card

One service with live state and a short note.

```html
<div class="card">
  <div class="card__head"><h2 class="card__title">Reminder scheduler</h2><span class="status status--ok"><i class="dot dot--ok"></i>Operational</span></div>
  <div class="card__body"><p class="t-sm t-muted">Next run 09:40 UTC. Average delay 0.4s over 30 days.</p></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 35. Error recovery panel

When a send fails, the reason and next step.

```html
<div class="card" role="alert">
  <div class="card__head"><h2 class="card__title">Reminder not sent</h2><span class="badge badge--danger">Failed</span></div>
  <div class="card__body">
    <p class="t-sm t-muted">Northline Coffee’s mail server rejected the message at 09:40. The schedule is paused.</p>
    <dl class="dl" style="margin-top:12px"><dt>Reason</dt><dd class="mono">550 mailbox unavailable</dd><dt>Attempts</dt><dd class="mono">1</dd></dl>
    <div class="btn-row" style="margin-top:12px"><button class="btn btn--primary btn--sm" type="button">Try again</button><a class="btn btn--secondary btn--sm" href="invoice.html">Check address</a></div>
  </div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 36. Copyable invite link

Share a read-only link to one invoice with the client.

```html
<div class="field">
  <label class="field__label" for="invite">Read-only invoice link</label>
  <div class="input-group"><input class="input mono" id="invite" type="url" value="https://raseed.app/i/0411/8f2c" readonly><button class="btn btn--secondary" type="button">Copy</button></div>
  <p class="field__hint">Anyone with this link can view the invoice and pay it. It expires when paid.</p>
</div>
```

```css
.input-group{display:flex;gap:8px}.input-group .input{flex:1}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 37. Language and region settings

Two selects that affect dates and currency.

```html
<div class="field-row">
  <div class="field"><label class="field__label" for="lang">Language</label><select class="select" id="lang"><option selected>English (UK)</option><option>English (US)</option><option>Português</option></select></div>
  <div class="field"><label class="field__label" for="region">Region</label><select class="select" id="region"><option selected>United Kingdom</option><option>United States</option><option>Portugal</option></select></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 38. Data deletion confirmation

A destructive flow that asks for the workspace name.

```html
<div class="panel" style="border-color:var(--danger)">
  <h2 class="t-h3">Delete workspace</h2>
  <p class="t-sm t-muted" style="margin-top:8px">This removes 5 invoices, 3 clients and all reminder history. Backups are cleared within 30 days.</p>
  <div class="field" style="margin-top:12px"><label class="field__label" for="ws-name">Type <strong>studio oak</strong> to confirm</label><input class="input" id="ws-name" type="text" autocomplete="off"></div>
  <button class="btn btn--danger" type="button" style="margin-top:12px">Delete workspace</button>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 39. Public roadmap column

One column of roadmap items grouped by horizon.

```html
<div>
  <h2 class="t-h2" style="font-size:1.5rem">Next</h2>
  <div class="card" style="margin-top:12px"><h3 class="t-h3">Partial payments</h3><p class="t-sm t-muted" style="margin-top:6px">Record a part payment and keep reminders on the remainder.</p></div>
  <div class="card" style="margin-top:12px"><h3 class="t-h3">Multi-currency invoices</h3><p class="t-sm t-muted" style="margin-top:6px">One invoice, one currency, clear conversion note.</p></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 40. Press colour sheet

Brand colours with names and values for press use.

```html
<div class="grid grid-3">
  <div class="card"><div style="height:56px;background:var(--fg);border-radius:var(--radius-ctl)"></div><p class="t-xs mono" style="margin-top:10px">Ink</p><p class="t-sm"><strong>#1d1d1f</strong></p></div>
  <div class="card"><div style="height:56px;background:var(--accent);border-radius:var(--radius-ctl)"></div><p class="t-xs mono" style="margin-top:10px">Action</p><p class="t-sm"><strong>var(--accent)</strong></p></div>
  <div class="card"><div style="height:56px;background:var(--bg);border:1px solid var(--line);border-radius:var(--radius-ctl)"></div><p class="t-xs mono" style="margin-top:10px">Ground</p><p class="t-sm"><strong>var(--bg)</strong></p></div>
</div>
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## 41. Newsletter form inline

Email field and button in one row with a promise.

```html
<form class="newsletter" novalidate>
  <div><h2 class="t-h3">Field notes, once a month</h2><p class="t-sm t-muted" style="margin-top:6px">One email on getting paid. No launch announcements.</p></div>
  <div class="btn-row"><label class="search"><span class="sr-only">Email address</span><input class="input" type="email" placeholder="you@studio.com"></label><button class="btn btn--primary" type="submit">Subscribe</button></div>
</form>
```

```css
.newsletter{display:flex;gap:24px;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:28px;border:1px solid var(--line);border-radius:var(--radius-panel);background:var(--bg-2)}
```

Check: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button. Keep the block's actions within the one-primary-per-view rule.

## Combining blocks on one page

- Maximum three blocks from this library on a single screen before a section heading separates them.
- A dashboard uses Filter bar, Invoice table, Stat row with deltas and Reminder timeline; no marketing blocks.
- An invoice page uses Page header with actions, Invoice line items + totals, Reminder timeline and Client summary card.
- A landing page uses none of the dashboard blocks; its blocks live in `page-patterns.md`.
- Feature toggles in settings use Two-panel preferences, not cards inside cards.

