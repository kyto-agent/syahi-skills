# Section recipes · editorial

Twelve drop-in HTML sections for editorial. Each is complete HTML that relies on `tokens.css` and `components.css`; paste inside a page that links both directly (paths `../references/...` from `examples/`).

**Style:** a printed magazine spread that happens to be a website · **Tier:** free

Every recipe follows the same container, heading and spacing tokens as the example pages. Swap the copy; keep the class structure.

## 1. Hero, split with proof

Two columns: headline, lede and actions on the left; a card with three real facts on the right.

```html
<section class="section container">
  <div class="grid grid-2" style="align-items:center;gap:40px">
    <div>
      <p class="t-label">Invoicing for freelancers</p>
      <h1 class="t-display" style="margin-top:12px">invoices that chase late payers for you.</h1>
      <p class="t-lede" style="margin-top:16px;max-width:44ch">One reminder on the day you pick. It stops the moment the client pays.</p>
      <div class="btn-row" style="margin-top:22px">
        <a class="btn btn--primary" href="signin.html">Start free</a>
        <a class="btn btn--secondary" href="docs.html">See how it works</a>
      </div>
    </div>
    <div class="card">
      <div class="card__head"><h2 class="card__title">This month</h2><span class="badge badge--ok">On track</span></div>
      <div class="card__body">
        <div class="facts">
          <div class="fact"><b>$18,420</b><span>collected</span></div>
          <div class="fact"><b>$1,250</b><span>outstanding</span></div>
          <div class="fact"><b>6.2 days</b><span>average to pay</span></div>
        </div>
      </div>
    </div>
  </div>
</section>
```

Notes for editorial: deck is Source Serif italic 20px, 45 characters to a line or wider only on phones Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 2. Logo-free trust strip

A facts strip of three numbers instead of borrowed logos.

```html
<section class="container" style="padding:8px 0 32px">
  <div class="panel"><div class="facts">
    <div class="fact"><b>3 clients</b><span>free, no card</span></div>
    <div class="fact"><b>3 reminders</b><span>then silence</span></div>
    <div class="fact"><b>1 minute</b><span>to first invoice</span></div>
  </div></div>
</section>
```

Notes for editorial: hyphens: auto on columns with lang set on html Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 3. Feature grid

Three feature cards with a label, heading and two-line description.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">Why it works</p><h2 class="t-h2">three small promises, kept</h2></div>
  <div class="grid grid-3">
    <article class="card"><p class="t-label">01</p><h3 class="t-h3" style="margin-top:10px">Reminder that stops itself</h3><p class="t-sm t-muted" style="margin-top:8px">The schedule checks payment first. A paid invoice never gets another email.</p></article>
    <article class="card"><p class="t-label">02</p><h3 class="t-h3" style="margin-top:10px">Replies live on the invoice</h3><p class="t-sm t-muted" style="margin-top:8px">Client answers land under the invoice, so nobody hunts through inboxes.</p></article>
    <article class="card"><p class="t-label">03</p><h3 class="t-h3" style="margin-top:10px">One screen for March</h3><p class="t-sm t-muted" style="margin-top:8px">Paid, due and overdue in a single list sorted by what needs you today.</p></article>
  </div>
</section>
```

Notes for editorial: oldstyle off: tabular lining numerals in tables and folios Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 4. Steps band

A three-step explanation of the product in plain verbs.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">How it works</p><h2 class="t-h2">set it once, then leave it alone</h2></div>
  <ol class="steps grid grid-3">
    <li><strong>Add a client</strong><p class="t-sm t-muted" style="margin-top:4px">Name, email, amount due. One form, about forty seconds.</p></li>
    <li><strong>Pick a day</strong><p class="t-sm t-muted" style="margin-top:4px">Raseed sends the first reminder on the day you choose.</p></li>
    <li><strong>Get paid, stop</strong><p class="t-sm t-muted" style="margin-top:4px">When payment lands, the remaining reminders are cancelled.</p></li>
  </ol>
</section>
```

Notes for editorial: curly quotes, apostrophes and ellipsis characters in all copy Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 5. Invoice table

A table of five invoices inside a flush card with one action.

```html
<section class="container">
  <div class="card">
    <div class="card__head"><div><h2 class="card__title">March invoices</h2><p class="card__meta">5 invoices · 3 clients on the free plan</p></div><a class="btn btn--secondary btn--sm" href="invoice.html">Open ledger</a></div>
    <div class="card__body">
      <div class="table-wrap"><table class="table">
        <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="num">Action</th></tr></thead>
        <tbody>
          <tr><td><strong>Studio Oak</strong></td><td><span class="status status--ok"><i class="dot dot--ok"></i>Paid 2 days early</span></td><td class="num">$4,800.00</td><td class="num"><span class="t-xs t-muted">Closed</span></td></tr>
          <tr><td><strong>Northline Coffee</strong></td><td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, reminder 2 of 3</span></td><td class="num">$1,250.00</td><td class="num"><button class="btn btn--primary btn--sm" type="button" data-reminder>Send reminder</button></td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</section>
```

Notes for editorial: rubrics are 12px Inter 600 uppercase with .14em tracking; never more than one line Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 6. Quote card

One client quote with a name and a result.

```html
<section class="container"><div class="grid grid-2">
  <figure class="card" style="margin:0">
    <blockquote class="quote">“I used to write the second email in my head for a week before sending it. Now I never think about it.”</blockquote>
    <figcaption class="t-xs t-muted" style="margin-top:12px">Priya Fernandes · Studio Oak</figcaption>
  </figure>
  <div class="panel"><p class="t-label">Result</p><p class="t-h3" style="margin-top:8px">$4,800 collected two days early after one reminder.</p><p class="t-sm t-muted" style="margin-top:8px">Studio Oak, design studio, one person.</p></div>
</div></section>
```

Notes for editorial: pull quotes carry no giant quotation glyphs Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 7. Pricing summary

Three plans with one featured and the same list length.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">Pricing</p><h2 class="t-h2">free until it earns its keep</h2></div>
  <div class="pricing grid grid-3">
    <article class="plan"><div class="plan__name">Starter</div><div class="plan__price">$0<span>forever</span></div><ul class="plan__list"><li>3 active clients</li><li>Unlimited invoices</li><li>3 reminders per invoice</li></ul><a class="btn btn--secondary btn--block" href="signin.html">Start free</a></article>
    <article class="plan plan--featured"><div class="plan__name">Pro</div><div class="plan__price">$12<span>per month</span></div><ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li></ul><a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a></article>
    <article class="plan"><div class="plan__name">Studio</div><div class="plan__price">$29<span>per month</span></div><ul class="plan__list"><li>Everything in Pro</li><li>5 seats included</li><li>Shared reply inbox</li></ul><a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a></article>
  </div>
</section>
```

Notes for editorial: folio numbers appear at the outer edge of every spread block and hide under 640px Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 8. FAQ

Four questions as native accordion items.

```html
<section class="section container">
  <div class="section-head"><p class="t-label">Questions</p><h2 class="t-h2">before you send the first one</h2></div>
  <div style="max-width:48rem;margin-inline:auto">
    <details class="acc"><summary>How many reminders get sent?</summary><div class="acc__body"><p>Three at most. You choose the days, and the schedule stops when payment is recorded.</p></div></details>
    <details class="acc"><summary>Do emails come from my address?</summary><div class="acc__body"><p>Yes. Reminders are sent from your own account, signed with your name.</p></div></details>
    <details class="acc"><summary>What happens after three reminders?</summary><div class="acc__body"><p>The invoice stays overdue and nothing else is sent. You can restart by hand.</p></div></details>
  </div>
</section>
```

Notes for editorial: drop cap is Playfair 900, three lines tall, only on a paragraph that starts with a letter Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 9. Call to action band

Closing band with one primary action.

```html
<section class="section container">
  <div class="panel" style="text-align:center;padding:56px 24px">
    <h2 class="t-h2">ready to stop chasing late payers?</h2>
    <p class="t-lede" style="margin:12px auto 0;max-width:42ch">Three clients free, unlimited invoices, reminders included.</p>
    <div class="btn-row" style="justify-content:center;margin-top:22px"><a class="btn btn--primary" href="signin.html">Start free</a></div>
  </div>
</section>
```

Notes for editorial: deck is Source Serif italic 20px, 45 characters to a line or wider only on phones Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 10. Settings form

Two-column form with selects, textarea and save row.

```html
<form class="form panel" novalidate>
  <div class="field-row">
    <div class="field"><label class="field__label" for="r1">First reminder</label><select class="select" id="r1"><option selected>2 days before due date</option><option>On the due date</option></select></div>
    <div class="field"><label class="field__label" for="r2">Second reminder</label><select class="select" id="r2"><option selected>7 days after first</option><option>14 days after first</option></select></div>
  </div>
  <div class="field"><label class="field__label" for="sig">Signature on every reminder</label><textarea class="textarea" id="sig" rows="3">Thanks,
Priya Fernandes · Studio Oak</textarea><p class="field__hint">Plain text only.</p></div>
  <label class="check"><input type="checkbox" checked> <span class="check__text">Stop reminders as soon as payment is recorded</span></label>
  <div class="btn-row"><button class="btn btn--primary" type="submit">Save schedule</button><button class="btn btn--secondary" type="reset">Discard</button></div>
</form>
```

Notes for editorial: hyphens: auto on columns with lang set on html Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 11. Empty state

A helpful empty state with one action.

```html
<div class="empty"><div class="empty__icon" aria-hidden="true">+</div><h3 class="t-h3">No invoices yet</h3><p class="t-sm t-muted">Create the first one and pick a reminder day.</p><button class="btn btn--primary btn--sm" type="button">New invoice</button></div>
```

Notes for editorial: oldstyle off: tabular lining numerals in tables and folios Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

## 12. Closing news band

A wide closing band above the footer.

```html
<section class="container" style="padding:48px 0"><div class="card card--pad-lg" style="text-align:center">
  <p class="t-label">Field notes</p>
  <h2 class="t-h2" style="margin-top:10px">how one freelancer stopped chasing late invoices</h2>
  <p class="t-sm t-muted" style="margin:10px auto 0;max-width:44ch">Three reminders, sent from your own address, and then the schedule stops.</p>
  <div class="btn-row" style="justify-content:center;margin-top:18px"><a class="btn btn--primary" href="article.html">Read the notes</a></div>
</div></section>
```

Notes for editorial: curly quotes, apostrophes and ellipsis characters in all copy Keep the spacing tokens from the snippet; do not tighten the section padding to fit more.

