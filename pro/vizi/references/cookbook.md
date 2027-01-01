# Cookbook · vizi

Twenty-four copy-paste blocks built only from the tokens and components in this skill. Each recipe says when to reach for it, gives the markup, and notes the style details to watch. Replace sample copy with real content; never ship the sample names.

## 01. Top bar with action

Use when: Any page header, compact.

```html
<header class="nav"><div class="nav__inner container"><a class="nav__brand" href="/">raseed<b>.</b></a><nav class="nav__links" aria-label="Primary"><a href="#ledger" aria-current="page">Ledger</a><a href="#clients">Clients</a><a href="#settings">Settings</a></nav><div class="nav__cta"><a class="btn btn--primary btn--sm" href="#new">New invoice</a></div></div></header>
```

Style note: sticky vz-nav with mono links and an ink primary button.

## 02. Hero split with a real artifact

Use when: Landing first screen.

```html
<section class="section container"><div class="grid"><div class="span-7 stack"><p class="t-label">Invoicing for freelancers</p><h1 class="t-display">invoices that chase late payers for you.</h1><p class="t-lede">Reminders on the day you pick, from your own address.</p><div class="btn-group"><a class="btn btn--primary" href="#start">Send your first invoice</a><a class="btn btn--secondary" href="#how">See a reminder email</a></div></div><div class="span-5 card">…working ledger card…</div></div></section>
```

Style note: grid-lit vz-hero with mono eyebrow, shimmer phrase and a vz-app or vz-terminal.

## 03. Three facts

Use when: Proof after hero, real numbers only.

```html
<div class="facts"><div class="fact"><b>3</b><span>clients free, no card</span></div><div class="fact"><b>$18,420</b><span>collected this March</span></div><div class="fact"><b>1,250</b><span>overdue, chased once</span></div></div>
```

Style note: vz-bento: one wide cell, one accent cell, two half cells.

## 04. Ledger table

Use when: The core product view.

```html
<div class="table-wrap"><table class="table table--stack"><thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="cell-actions">Action</th></tr></thead><tbody><tr><td data-label="Client">Studio Oak <span class="mono t-muted">#0412</span></td><td data-label="Status"><span class="status"><i class="dot dot--ok"></i>Paid</span></td><td data-label="Amount" class="num">$4,800.00</td><td data-label="Action" class="cell-actions"></td></tr><tr><td data-label="Client">Northline Coffee <span class="mono t-muted">#0411</span></td><td data-label="Status"><span class="status status--warn"><i class="dot dot--warn"></i>Reminder 2 of 3</span></td><td data-label="Amount" class="num">$1,250.00</td><td data-label="Action" class="cell-actions"><button class="btn btn--secondary btn--sm" type="button">Send reminder</button></td></tr></tbody></table></div>
```

Style note: vz-band always-dark closing with a white button.

## 05. Feature row of three

Use when: Capabilities without identical cards.

```html
<div class="grid grid--3"><article class="stack stack--sm"><h3 class="t-h3">Scheduled reminders</h3><p class="t-sm t-fg2">Pick a date. Raseed sends on that day from your own address and stops when the payment lands.</p></article><article class="stack stack--sm"><h3 class="t-h3">Payments</h3><p class="t-sm t-fg2">One link on every invoice. Card, bank and UPI.</p></article><article class="stack stack--sm"><h3 class="t-h3">Replies on the invoice</h3><p class="t-sm t-fg2">Every reply sits on the invoice, so nobody has to remember what was promised.</p></article></div>
```

Style note: vz-marquee logo strip with fading edges, paused on hover.

## 06. Pricing trio

Use when: Three plans, one recommended.

```html
<div class="pricing"><div class="plan"><span class="plan__name">Starter</span><div class="plan__price">$0</div><ul class="plan__list"><li>Up to 3 clients</li><li>Scheduled reminders</li><li>CSV export</li></ul><a class="btn btn--primary" href="#start">Start free</a></div><div class="plan plan--featured"><span class="plan__name">Pro</span><div class="plan__price">$12<small> / month</small></div><ul class="plan__list"><li>Up to 50 clients</li><li>3 reminders per invoice</li><li>Card, bank and UPI</li></ul><a class="btn btn--primary" href="#start">Start 14 days free</a></div><div class="plan"><span class="plan__name">Studio</span><div class="plan__price">$29<small> / month</small></div><ul class="plan__list"><li>Unlimited clients</li><li>4 team seats</li><li>Custom reminder dates</li></ul><a class="btn btn--secondary" href="#talk">Talk to us</a></div></div>
```

Style note: sticky vz-nav with mono links and an ink primary button.

## 07. FAQ block

Use when: Real questions, native details.

```html
<div style="max-width:65ch"><details class="acc"><summary>Does it send from my own email address?</summary><div class="acc__body">Yes. Reminders go out from the address you connect, so replies come back to you and stay on the invoice.</div></details><details class="acc"><summary>What happens if a client pays between reminders?</summary><div class="acc__body">The moment the payment lands, the schedule stops. No apology email goes out.</div></details></div>
```

Style note: grid-lit vz-hero with mono eyebrow, shimmer phrase and a vz-app or vz-terminal.

## 08. Closing call to action

Use when: End the page with the same primary action.

```html
<section class="section container center"><h2 class="t-h2">stop being your own collections department.</h2><p class="t-lede center-x" style="max-width:48ch;margin-top:12px">Three clients free. No card. Set up the first reminder in a day.</p><div class="btn-group" style="justify-content:center;margin-top:24px"><a class="btn btn--primary" href="#start">Send your first invoice</a></div></section>
```

Style note: vz-bento: one wide cell, one accent cell, two half cells.

## 09. Footer

Use when: Links, legal, product name.

```html
<footer class="footer"><div class="container footer__grid"><div><a class="nav__brand" href="/">raseed<b>.</b></a><p class="footer__legal">© 2027 Raseed. Invoices in USD.</p></div><nav class="footer__links" aria-label="Footer"><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="mailto:hello@raseed.app">hello@raseed.app</a></nav></div></footer>
```

Style note: vz-band always-dark closing with a white button.

## 10. Stat card

Use when: One number with context.

```html
<div class="card"><span class="t-label">Collected this March</span><div class="stat__value">$18,420</div><span class="stat__label">12 invoices, 3 clients</span></div>
```

Style note: vz-marquee logo strip with fading edges, paused on hover.

## 11. Form field with error

Use when: Any form, validated.

```html
<div class="field is-invalid"><label class="field__label" for="c-email">Billing email</label><input class="input" id="c-email" type="email" value="northline" aria-invalid="true" aria-describedby="c-email-err"><p class="field__error" id="c-email-err">Enter a full email address, like billing@northline.coffee.</p></div>
```

Style note: sticky vz-nav with mono links and an ink primary button.

## 12. Search input

Use when: Filter a list.

```html
<form class="search" role="search"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><label class="sr-only" for="q">Search invoices</label><input class="input" id="q" type="search" placeholder="Search clients or invoice numbers"></form>
```

Style note: grid-lit vz-hero with mono eyebrow, shimmer phrase and a vz-app or vz-terminal.

## 13. Toast after an action

Use when: Confirm without a modal.

```html
<div class="toasts" role="status" aria-live="polite"><div class="toast"><div class="toast__body"><span class="toast__title">Reminder sent</span>Northline Coffee, 3 of 3.</div><button class="toast__close" type="button" aria-label="Dismiss message">×</button></div></div>
```

Style note: vz-bento: one wide cell, one accent cell, two half cells.

## 14. Confirm dialog

Use when: Destructive actions.

```html
<dialog class="dialog" id="c-del"><div class="dialog__head"><h2 class="dialog__title">Delete invoice #0411?</h2><button class="icon-btn" type="button" aria-label="Close" onclick="c-del.close()">×</button></div><div class="dialog__body"><p>This removes the invoice and stops its reminders. This cannot be undone.</p></div><div class="dialog__foot"><button class="btn btn--secondary" type="button" onclick="c-del.close()">Cancel</button><button class="btn btn--danger" type="button">Delete invoice</button></div></dialog>
```

Style note: vz-band always-dark closing with a white button.

## 15. Empty state

Use when: A list with nothing in it yet.

```html
<div class="empty"><div class="empty__icon"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></div><h3>No invoices yet</h3><p>Send your first invoice and it will appear here, with its reminders scheduled.</p><a class="btn btn--primary" href="#new">Send your first invoice</a></div>
```

Style note: vz-marquee logo strip with fading edges, paused on hover.

## 16. Error banner

Use when: Something failed, with a way out.

```html
<div class="alert alert--danger" role="alert"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><div><span class="alert__title">Reminder did not send</span>The sender address is not verified. Verify it in Settings, then try again. <a href="#settings">Open settings</a></div></div>
```

Style note: sticky vz-nav with mono links and an ink primary button.

## 17. Tabs with panels

Use when: Two views of one dataset.

```html
<div class="tabs" role="tablist" aria-label="Ledger views"><button class="tab" role="tab" id="ct-all" aria-controls="cp-all" aria-selected="true" type="button">All</button><button class="tab" role="tab" id="ct-due" aria-controls="cp-due" aria-selected="false" tabindex="-1" type="button">Due</button></div><div class="tabpanel" role="tabpanel" id="cp-all" aria-labelledby="ct-all">…</div><div class="tabpanel" role="tabpanel" id="cp-due" aria-labelledby="ct-due" hidden>…</div>
```

Style note: grid-lit vz-hero with mono eyebrow, shimmer phrase and a vz-app or vz-terminal.

## 18. Skeleton block

Use when: While the ledger loads.

```html
<div class="card" aria-busy="true"><div class="skeleton skeleton--title"></div><div class="skeleton skeleton--text"></div><div class="skeleton skeleton--text skeleton--w-75"></div></div>
```

Style note: vz-bento: one wide cell, one accent cell, two half cells.

## 19. Keyboard hint

Use when: Shortcuts next to a command.

```html
<span class="t-sm t-muted">Search</span> <span class="kbd">⌘</span><span class="kbd">K</span>
```

Style note: vz-band always-dark closing with a white button.

## 20. Code block with copy

Use when: Install command or API sample.

```html
<div class="code"><button class="copy-btn" type="button">Copy</button>npm i -g raseed</div>
```

Style note: vz-marquee logo strip with fading edges, paused on hover.

## 21. Badge row

Use when: Statuses and categories.

```html
<div class="cluster"><span class="badge">Draft</span><span class="badge badge--ok">Paid</span><span class="badge badge--warn">Due</span><span class="badge badge--danger">Overdue</span></div>
```

Style note: sticky vz-nav with mono links and an ink primary button.

## 22. Progress bar

Use when: A completion meter.

```html
<div class="progress" role="progressbar" aria-valuenow="6" aria-valuemin="0" aria-valuemax="10" aria-label="Setup complete"><div class="progress__bar" style="width:60%"></div></div>
```

Style note: grid-lit vz-hero with mono eyebrow, shimmer phrase and a vz-app or vz-terminal.

## 23. Pagination

Use when: Lists with pages.

```html
<nav class="pager" aria-label="Ledger pages"><a href="#p" rel="prev">← Prev</a><a href="#p1" aria-current="page">1</a><a href="#p2">2</a><a href="#p3">3</a><a href="#p2" rel="next">Next →</a></nav>
```

Style note: vz-bento: one wide cell, one accent cell, two half cells.

## 24. Button group with menu

Use when: Overflow actions.

```html
<details class="menu"><summary class="btn btn--secondary">More actions</summary><div class="menu__panel"><button class="menu__item" type="button">Duplicate</button><button class="menu__item" type="button">Download PDF</button><div class="menu__sep"></div><button class="menu__item menu__item--danger" type="button">Delete invoice</button></div></details>
```

Style note: vz-band always-dark closing with a white button.

## Wiring notes

- Tabs: move focus with ArrowLeft / ArrowRight and toggle hidden plus aria-selected. Close menus on Escape and outside click.
- Dialog: open with `showModal()`, return focus to the trigger on close, never trap focus by hand.
- Toast: append to `.toasts`, remove after 6 seconds or on close, keep the region polite so it is not read twice.
- Copy buttons: use the Clipboard API inside a click handler and change the label to "Copied" for two seconds.
- Forms: prevent default, validate on submit, focus the first invalid field or a summary at the top.
- Tables: sorting updates aria-sort on the header; filtering updates a visible result count in a polite live region.

