# Variant gallery · voltage

Twenty-five variants of voltage components that are not separate components: states, layouts and small additions built from the same tokens. Use these when the basic component is right but the context asks for a different shape.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

Each variant is plain HTML that relies on `components.css`. Where a layout style is needed it is written inline with token variables; promote it to a class if it repeats three times.

## 1. Button with leading icon

When the icon helps recognition (add, download, copy) and the label still says the action.

```html
<button class="btn btn--secondary" type="button"><svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg> Add client</button>
<button class="btn btn--primary" type="button"><svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg> Download PDF</button>
```

## 2. Icon-only button with tooltip

In tight rows; aria-label is required and the tip repeats the label on hover.

```html
<button class="icon-btn" type="button" aria-label="Edit invoice" aria-describedby="tip-edit"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg></button>
<p class="tip" id="tip-edit" role="tooltip">Edit invoice</p>
```

## 3. Loading button

While an action runs; the label switches to a present-tense verb and aria-busy is set.

```html
<button class="btn btn--primary" type="button" aria-busy="true" disabled>Sending reminder…</button>
```

## 4. Danger button in a row

Delete beside neutral actions in a row of cards or a settings list.

```html
<div class="btn-row"><button class="btn btn--primary btn--sm" type="button">Save</button><button class="btn btn--secondary btn--sm" type="button">Duplicate</button><button class="btn btn--danger btn--sm" type="button">Delete</button></div>
```

## 5. Input with prefix and suffix

Domain or unit hints; neither is part of the submitted value.

```html
<div class="input-group"><span class="t-sm t-muted">raseed.app/i/</span><input class="input mono" type="text" value="0411/8f2c" aria-label="Invoice path"><button class="btn btn--secondary" type="button">Copy</button></div>
```

## 6. Field with char counter

Only when a hard limit exists.

```html
<div class="field"><label class="field__label" for="vc">Note on the invoice</label><textarea class="textarea" id="vc" rows="3" maxlength="140">Thanks for the work this month.</textarea><p class="field__hint">22 of 140 characters</p></div>
```

## 7. Date range fields

Two date inputs in a row with a clear range label.

```html
<div class="field-row"><div class="field"><label class="field__label" for="from">From</label><input class="input" id="from" type="date" value="2027-03-01"></div><div class="field"><label class="field__label" for="to">To</label><input class="input" id="to" type="date" value="2027-03-31"></div></div>
```

## 8. Card with footer actions

A card whose actions sit in a separated footer.

```html
<article class="card"><div class="card__head"><h3 class="card__title">Northline Coffee</h3><span class="badge badge--warn">Overdue</span></div><div class="card__body"><p class="t-sm t-muted">Invoice #0411, $1,250.00 due March 28.</p></div><div class="card__foot"><span class="t-xs t-muted">Reminder 2 of 3</span><button class="btn btn--primary btn--sm" type="button">Send reminder</button></div></article>
```

## 9. Horizontal card

A card with a small visual or avatar on the left and text on the right.

```html
<article class="card" style="display:flex;gap:14px;align-items:flex-start"><span class="avatar" aria-hidden="true">NC</span><div><h3 class="t-h3">Northline Coffee</h3><p class="t-sm t-muted" style="margin-top:4px">3 open invoices · last paid 12 days ago</p></div></article>
```

## 10. Table with checkboxes

Bulk selection; the header checkbox selects visible rows.

```html
<div class="table-wrap"><table class="table"><thead><tr><th scope="col"><span class="sr-only">Select</span><input type="checkbox" aria-label="Select all invoices"></th><th scope="col">Client</th><th scope="col" class="num">Amount</th></tr></thead><tbody><tr><td><input type="checkbox" aria-label="Select invoice 0411 for Northline Coffee"></td><td>Northline Coffee</td><td class="num">$1,250.00</td></tr></tbody></table></div>
```

## 11. Compact list rows

A dense list of clients with name, meta and status.

```html
<ul style="list-style:none;margin:0;padding:0"><li style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><div><p class="t-sm"><strong>Northline Coffee</strong></p><p class="t-xs t-muted">#0411 · due Mar 28</p></div><span class="status status--warn"><i class="dot dot--warn"></i>Overdue</span></li></ul>
```

## 12. Tabs with counts

When each tab has a count that matters.

```html
<div class="tabs" role="tablist" aria-label="Invoices"><button class="tab" role="tab" aria-selected="true" type="button">Open <span class="badge">2</span></button><button class="tab" role="tab" aria-selected="false" type="button">Paid <span class="badge badge--ok">3</span></button></div>
```

## 13. Accordion with groups

Several accordion groups with headings.

```html
<div><h3 class="t-h3" style="margin-bottom:8px">Reminders</h3><details class="acc"><summary>How many reminders get sent?</summary><div class="acc__body"><p>Three at most.</p></div></details></div>
```

## 14. Dialog with form

A small form inside a dialog; errors stay inside the dialog.

```html
<dialog class="dialog" id="add-client" aria-labelledby="add-client-title"><div class="dialog__head"><h2 class="dialog__title" id="add-client-title">Add a client</h2></div><div class="dialog__body"><div class="field"><label class="field__label" for="ac-name">Name</label><input class="input" id="ac-name" type="text" placeholder="Northline Coffee"></div><div class="field"><label class="field__label" for="ac-email">Billing email</label><input class="input" id="ac-email" type="email"></div></div><div class="dialog__foot"><button class="btn btn--secondary" type="button">Cancel</button><button class="btn btn--primary" type="button">Add client</button></div></dialog>
```

## 15. Sheet-style mobile menu

The nav links on small screens, inside a full-width panel.

```html
<div class="nav-mobile" id="nav-mobile"><div class="nav-mobile__panel"><a href="landing.html">Product</a><a href="pricing.html">Pricing</a><a href="dashboard.html">Dashboard</a><a href="docs.html">Docs</a><a class="btn btn--primary" href="signin.html">Start free</a></div></div>
```

## 16. Breadcrumbs with home icon

Three levels maximum; the icon replaces the word Home.

```html
<nav class="crumbs" aria-label="Breadcrumb"><a href="dashboard.html" aria-label="Dashboard home"><svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg></a><span aria-hidden="true">/</span><a href="dashboard.html">Invoices</a><span aria-hidden="true">/</span><span aria-current="page">#0411</span></nav>
```

## 17. Pagination numbered

For search results where jumping matters.

```html
<nav class="pager" aria-label="Results pages"><span class="t-sm t-muted">1–25 of 104</span><div class="btn-row"><button class="btn btn--secondary btn--sm" type="button" aria-current="page">1</button><button class="btn btn--quiet btn--sm" type="button">2</button><button class="btn btn--quiet btn--sm" type="button">3</button><button class="btn btn--secondary btn--sm" type="button">Next</button></div></nav>
```

## 18. Stat card with sparkline placeholder

When trend matters; the chart has a text summary for screen readers.

```html
<div class="card"><p class="t-label">Collected in March</p><div class="stat__value">$18,420</div><div class="progress" style="margin-top:10px"><div class="progress__bar" style="width:72%"></div></div><p class="t-xs t-muted" style="margin-top:8px">72% of goals met this month</p></div>
```

## 19. Toast with action

An action beside the message, never the only route to undo something destructive.

```html
<div class="toast" role="status"><div class="toast__body"><p class="toast__title">Invoice duplicated</p><p>Draft #0412 was created for Northline Coffee.</p></div><button class="btn btn--quiet btn--sm" type="button">Open draft</button></div>
```

## 20. Empty state inline

Inside a card on a dashboard, smaller than a full-page empty state.

```html
<div class="empty" style="padding:28px 16px"><h3 class="t-h3" style="font-size:1rem">No replies yet</h3><p class="t-sm t-muted">Answers land here when clients write back.</p></div>
```

## 21. Skeleton for cards grid

Loading state for a grid of cards.

```html
<div class="grid grid-3"><div class="card" role="status" aria-label="Loading"><div class="skeleton skeleton--circle"></div><div class="skeleton skeleton--title"></div><div class="skeleton skeleton--text"></div></div></div>
```

## 22. Quote inside a long form

A pullquote repeating one line from the body.

```html
<blockquote class="pullquote">Three reminders is the cap, so nobody gets chased forever.</blockquote>
```

## 23. Code block with filename

A command block whose language or file is named above it.

```html
<p class="t-xs mono t-muted" style="margin-bottom:6px">raseed.config.toml</p><pre class="code"><code>[reminders]
days = [2, 7, 14]
max = 3</code></pre>
```

## 24. Alert with dismiss

A dismissible notice that is not an incident.

```html
<div class="alert alert--ok" role="status"><p class="alert__title">Export ready</p><p>march-2027.csv has 5 invoices.</p><button class="btn btn--quiet btn--sm" type="button">Dismiss</button></div>
```

## 25. Footer with newsletter

Footer that carries the newsletter form at the top.

```html
<footer class="footer"><div class="container"><form class="btn-row" novalidate style="margin-bottom:28px"><label class="search"><span class="sr-only">Email</span><input class="input" type="email" placeholder="you@studio.com"></label><button class="btn btn--primary" type="submit">Subscribe</button></form><div class="footer__legal"><span>© 2027 raseed.</span><span>Terms · Privacy</span></div></div></footer>
```

## When to promote a variant to a component

A variant becomes a component when it appears three times, needs states beyond hover, or carries behaviour (a dialog, a filter, a form). Promotion means: add the class to `components.css`, document it in `components.md`, add it to `patterns.html`, and add a rule to `rules.md` if it constrains usage.

Keep every variant inside the voltage character: the tokens above stay unchanged, and no variant introduces a new radius, shadow or font size.

