# Component reference · lexo

Every component in `components.css`, what it is for, the markup to copy and the rules that keep it on-style. Each snippet is complete enough to paste into an example page that already links `tokens.css` and `components.css`.

**Style:** linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero · **Tier:** pro

## How to read this page

Components read only semantic tokens (`--bg`, `--fg`, `--accent`, `--line`, ...). If a snippet needs a variation not listed here, add a token in `tokens.css`, measure it, then use it. Never add a hex value or a new font size inside a component.

| class family | purpose | variants |
|---|---|---|
| `.button` | Button | `.btn with --primary, --secondary, --quiet, --danger, --link, --sm, --lg, --block, --icon` |
| `.btn-group` | Button group | `.btn-group, .btn-group--end, .btn-row` |
| `.icon-btn` | Icon button | `.icon-btn, .icon, .icon--sm, .icon--lg` |
| `.link-arrow` | Arrow link | `.link-arrow` |
| `.input` | Text input | `.input, .field, .field__label, .field__hint, .field__error, .is-invalid` |
| `.select` | Select | `.select` |
| `.textarea` | Textarea | `.textarea` |
| `.check` | Checkbox and radio | `.check, .check__text, .radio-group` |
| `.switch` | Switch | `.switch, .switch__track` |
| `.search` | Search field | `.search` |
| `.input-affix` | Input with affix | `.input-affix, .input-group` |
| `.badge` | Badge | `.badge with --accent, --ok, --warn, --danger` |
| `.status` | Status with dot | `.status, .status--ok, --warn, --danger, .dot` |
| `.avatar` | Avatar | `.avatar, .avatar--sm, .avatar--lg, .avatar-group` |
| `.card` | Card | `.card, .card__head, .card__body, .card__foot, .card__title, .card__meta, .card--pad-sm, .card--pad-lg, .card--flush, .card--quiet` |
| `.panel` | Panel | `.panel, .panel--pad-sm, .facts, .fact` |
| `.table` | Table | `.table, .table--compact, .table--ruled, .table--flush, .table--top, .table-wrap` |
| `.tabs` | Tabs | `.tabs, .tab, .tabpanel` |
| `.accordion` | Accordion | `.acc, .acc__body` |
| `.crumbs` | Breadcrumbs | `.crumbs` |
| `.pager` | Pagination | `.pager` |
| `.steps` | Steps | `.steps` |
| `.progress` | Progress | `.progress, .progress__bar, .progress--ok, --warn, --danger` |
| `.alert` | Alert | `.alert, .alert--ok, --warn, --danger, .alert__title` |
| `.banner` | Banner | `.banner` |
| `.toast` | Toast | `.toast, .toast__body, .toast__title, .toast__close, .toasts` |
| `.dialog` | Dialog | `.dialog, .dialog__head, .dialog__body, .dialog__foot, .dialog__title` |
| `.menu` | Menu | `.menu__panel, .menu__item, .menu__item--danger, .menu__sep` |
| `.tooltip` | Tooltip | `.tip` |
| `.empty` | Empty state | `.empty, .empty__icon` |
| `.skeleton` | Skeleton and spinner | `.skeleton, .skeleton--title, --text, --block, --circle, --w-25, --w-50, --w-75, .spinner` |
| `.quote` | Quote and pullquote | `.quote, .pullquote` |
| `.code` | Code block and kbd | `.code, .copy-btn, .kbd, .mono` |
| `.plan` | Pricing card | `.pricing, .plan, .plan--featured, .plan__name, .plan__price, .plan__list` |
| `.stat` | Stat row | `.stat-row, .stat__value, .stat__label` |
| `.dl` | Definition list | `.dl` |
| `.divider` | Divider and label | `.divider-label, hr` |
| `.footer` | Footer | `.footer, .footer__grid, .footer__links, .footer__legal` |
| `.nav` | Navigation | `.nav, .nav__inner, .nav__brand, .nav__links, .nav__cta` |

## 1. Button

`.btn with --primary, --secondary, --quiet, --danger, --link, --sm, --lg, --block, --icon`

Buttons trigger an action. One primary button per visible view is the cap; everything else is secondary, quiet or a link.

```html
<button class="btn btn--primary" type="button">Send reminder</button>
<button class="btn btn--secondary" type="button">Save draft</button>
<a class="btn btn--quiet" href="docs.html">Read docs</a>
```

Rules:

- Every button carries `type="button"` unless it submits a form, where it is `type="submit"`.
- Label with a verb and the object: Send reminder, Start free, Delete workspace. Never OK or Submit alone.
- Icon-only buttons need an `aria-label`; the SVG inside is `aria-hidden="true"`.

In lexo: Keep the action within the single primary per view.

## 2. Button group

`.btn-group, .btn-group--end, .btn-row`

Groups two or three related actions. A row is left aligned by default; a group end aligns to the trailing edge of a card head or dialog foot.

```html
<div class="btn-row">
  <button class="btn btn--secondary" type="button">Discard</button>
  <button class="btn btn--primary" type="submit">Save schedule</button>
</div>
```

Rules:

- Order the row from least to most consequential, left to right.
- Two actions maximum in a dialog foot. A third action belongs in a quiet link or the menu.
- On mobile the row wraps; never shrink a button below the 40px control height.

In lexo: Spacing and radius come from the token sheet, never inline.

## 3. Icon button

`.icon-btn, .icon, .icon--sm, .icon--lg`

A square button holding one icon, used in navs, table rows and close corners. Always labelled for assistive tech.

```html
<button class="icon-btn" type="button" aria-label="Close dialog">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
</button>
```

Rules:

- The button is at least 40px square so a thumb can hit it.
- Icon stroke is `currentColor`; never hard-code a stroke colour.
- Do not use an icon button for a primary action that has room for words.

In lexo: Spacing and radius come from the token sheet, never inline.

## 4. Arrow link

`.link-arrow`

An inline text link that moves to a detail view. One per card or section at most.

```html
<a class="link-arrow" href="invoice.html">Open invoice <span aria-hidden="true">→</span></a>
```

Rules:

- The arrow is decorative, so it is hidden from screen readers.
- Link text names the destination: Open invoice, not Click here.
- Hover moves the arrow 2px; press removes the motion under reduced-motion.

In lexo: Spacing and radius come from the token sheet, never inline.

## 5. Text input

`.input, .field, .field__label, .field__hint, .field__error, .is-invalid`

A labelled field with optional hint and error. The label sits above the input and never becomes a placeholder.

```html
<div class="field">
  <label class="field__label" for="email">Billing email</label>
  <input class="input" id="email" type="email" autocomplete="email" aria-describedby="email-hint">
  <p class="field__hint" id="email-hint">Reminders go to this address only.</p>
</div>
```

Rules:

- Every input has a visible `<label for>`; placeholder is an example, never the label.
- Errors use `.is-invalid` plus `.field__error` with `aria-describedby` pointing at it.
- Input height matches the 40px control height and text is 16px on mobile to stop zoom.

In lexo: Spacing and radius come from the token sheet, never inline.

## 6. Select

`.select`

A native select styled to match inputs. Native wins on mobile and keyboard behaviour, so never rebuild it as a div dropdown for forms.

```html
<div class="field">
  <label class="field__label" for="cur">Currency</label>
  <select class="select" id="cur"><option>USD</option><option>EUR</option><option>GBP</option></select>
</div>
```

Rules:

- First option is a real choice, not an empty placeholder, unless the field is optional.
- Options stay short; if there are more than twelve, use a search input with a list.
- The chevron is drawn by CSS on the wrapper, never an emoji.

In lexo: Spacing and radius come from the token sheet, never inline.

## 7. Textarea

`.textarea`

Multi-line text for notes, signatures and invoice descriptions. Resizes vertically only.

```html
<div class="field">
  <label class="field__label" for="note">Note on the invoice</label>
  <textarea class="textarea" id="note" rows="4">Thanks for the work this month.</textarea>
  <p class="field__hint">Plain text. Links are kept as written.</p>
</div>
```

Rules:

- Short notes are one field; do not add a rich text toolbar for a sentence.
- Show a character count only when a hard limit exists.
- Default rows 3 to 5; auto-grow past that is optional.

In lexo: Spacing and radius come from the token sheet, never inline.

## 8. Checkbox and radio

`.check, .check__text, .radio-group`

Checkboxes for independent choices, radios for one of a small set. Both wrap the input and text in one label.

```html
<label class="check"><input type="checkbox" checked> <span class="check__text">Stop reminders after payment</span></label>
<fieldset class="radio-group"><legend class="field__label">Reminder tone</legend>
  <label class="check"><input type="radio" name="tone" checked> <span class="check__text">Gentle</span></label>
  <label class="check"><input type="radio" name="tone"> <span class="check__text">Firm</span></label>
</fieldset>
```

Rules:

- The whole row is the hit target, so the gap between label and box is inside the label.
- Radio groups always have a legend naming the choice.
- The checked state is carried by the native input; never paint a custom dot without the real input.

In lexo: Spacing and radius come from the token sheet, never inline.

## 9. Switch

`.switch, .switch__track`

A switch applies a setting immediately. For a choice that is saved with a form, use a checkbox instead.

```html
<label class="switch">
  <span class="switch__track"><input type="checkbox" checked></span>
  <span class="check__text">Send reminders automatically</span>
</label>
```

Rules:

- Label names the setting and, where useful, the effect: Send reminders automatically.
- State is visible without colour: the knob moves and the track changes tone.
- Keyboard space toggles it because the underlying control is a real checkbox.

In lexo: Spacing and radius come from the token sheet, never inline.

## 10. Search field

`.search`

A search input with a leading icon, used above tables and in docs sidebars.

```html
<label class="search">
  <span class="sr-only">Search invoices</span>
  <input class="input" type="search" placeholder="Search client or number">
</label>
```

Rules:

- Use `type="search"` for the clear affordance on mobile keyboards.
- Results update as the user types after two characters; show a count.
- An empty result explains what was searched and offers to clear the filter.

In lexo: Spacing and radius come from the token sheet, never inline.

## 11. Input with affix

`.input-affix, .input-group`

A fixed prefix or suffix such as a currency sign or a domain inside the field edge.

```html
<div class="input-affix"><span>$</span><input class="input" type="text" inputmode="decimal" value="1,250.00"></div>
```

Rules:

- The affix is not part of the value the user submits.
- Currency affix matches the invoice currency; change both together.
- Keep affixes to one or two characters so the input stays wide.

In lexo: Spacing and radius come from the token sheet, never inline.

## 12. Badge

`.badge with --accent, --ok, --warn, --danger`

A small non-interactive label for counts, plan names and states that are not live data.

```html
<span class="badge">Draft</span>
<span class="badge badge--accent">Pro</span>
<span class="badge badge--ok">Paid</span>
```

Rules:

- Badges are not buttons; never attach a click handler to one.
- For a live status such as overdue, use `.status` with a dot instead.
- Copy is one or two words, sentence case, no shouts.

In lexo: Spacing and radius come from the token sheet, never inline.

## 13. Status with dot

`.status, .status--ok, --warn, --danger, .dot`

A dot plus a word for live states: paid, overdue, draft, bounced. The word carries the meaning; the dot speeds scanning.

```html
<span class="status status--ok"><i class="dot dot--ok"></i>Paid 2 days early</span>
<span class="status status--warn"><i class="dot dot--warn"></i>Overdue, reminder 2 of 3</span>
```

Rules:

- Never colour alone: the dot always has a word beside it.
- When a reminder fires, replace the whole status text, not just the dot class.
- Dots are decorative; the container is not given role=status unless it updates live.

In lexo: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button.

## 14. Avatar

`.avatar, .avatar--sm, .avatar--lg, .avatar-group`

Initials in a circle to identify a person or a client. No photos in this system, so no broken images.

```html
<span class="avatar">PF</span>
<span class="avatar-group"><span class="avatar avatar--sm">SO</span><span class="avatar">NC</span><span class="avatar">+2</span></span>
```

Rules:

- Initials use the first letters of the name and are hidden from screen readers when the full name sits beside them.
- The group shows at most four faces and then a +N count.
- The circle uses a token tint; contrast of initials on the tint stays above 4.5:1.

In lexo: Spacing and radius come from the token sheet, never inline.

## 15. Card

`.card, .card__head, .card__body, .card__foot, .card__title, .card__meta, .card--pad-sm, .card--pad-lg, .card--flush, .card--quiet`

The default surface for one idea: a panel with a head, body and optional foot.

```html
<article class="card">
  <div class="card__head">
    <div><h2 class="card__title">March invoices</h2><p class="card__meta">5 invoices · 3 clients free</p></div>
    <a class="btn btn--secondary btn--sm" href="invoice.html">Open ledger</a>
  </div>
  <div class="card__body">Content</div>
</article>
```

Rules:

- One card holds one idea; if a head needs two buttons, it is a page section instead.
- Nest cards at most one level deep. Inside a card, use `.panel` or plain dividers.
- `.card--flush` removes body padding for tables so rows reach the edge.

In lexo: Spacing and radius come from the token sheet, never inline.

## 16. Panel

`.panel, .panel--pad-sm, .facts, .fact`

A quieter block than a card, used for settings groups, sidebars and facts strips.

```html
<div class="panel"><h3 class="t-h3">Sender identity</h3><p class="t-sm t-muted">Reminders go out from billing@studiaoak.com.</p></div>
```

Rules:

- Use a panel when the content is auxiliary to the main card on the page.
- Panels have no shadow; depth comes from a hairline and a tonal fill.
- Facts strips hold numbers with captions and align into equal cells.

In lexo: Spacing and radius come from the token sheet, never inline.

## 17. Table

`.table, .table--compact, .table--ruled, .table--flush, .table--top, .table-wrap`

The workhorse for invoices, clients and feature comparisons. Wrapped in `.table-wrap` so a narrow screen scrolls rather than breaking the page.

```html
<div class="table-wrap">
  <table class="table">
    <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th></tr></thead>
    <tbody><tr><td>Studio Oak</td><td>Paid</td><td class="num">$4,800.00</td></tr></tbody>
  </table>
</div>
```

Rules:

- Numbers are right aligned with `.num` and use tabular figures so columns line up.
- Header cells use scope=col; the first cell of a row may be a `<th scope="row">`.
- On screens under 640px the wrapper scrolls horizontally; never hide a column unless a detail view shows it.

In lexo: Spacing and radius come from the token sheet, never inline.

## 18. Tabs

`.tabs, .tab, .tabpanel`

Tabs switch between sibling views of the same object, such as settings sections. They do not navigate to another page.

```html
<div class="tabs" role="tablist" aria-label="Settings sections">
  <button class="tab" role="tab" id="t-rem" aria-selected="true" aria-controls="p-rem" type="button">Reminders</button>
  <button class="tab" role="tab" id="t-bill" aria-selected="false" aria-controls="p-bill" type="button">Billing</button>
</div>
<div class="tabpanel" id="p-rem" role="tabpanel" aria-labelledby="t-rem">Panel one</div>
<div class="tabpanel" id="p-bill" role="tabpanel" aria-labelledby="t-bill" hidden>Panel two</div>
```

Rules:

- Each tab points at its panel with aria-controls and each panel names its tab.
- Only the selected panel is visible; others carry hidden.
- Arrow keys move between tabs in a real implementation; keep the DOM order matching visual order.

In lexo: Spacing and radius come from the token sheet, never inline.

## 19. Accordion

`.acc, .acc__body`

Native details and summary for FAQs and help sections. No script needed.

```html
<details class="acc">
  <summary>How many reminders get sent?</summary>
  <div class="acc__body"><p>Three at most, then the schedule stops.</p></div>
</details>
```

Rules:

- Summary is the full question in plain words, sentence case, no chevron character.
- One open panel at a time is optional; if enforced, keep the first open on load.
- Content inside can hold paragraphs, lists and links; never another accordion.

In lexo: Spacing and radius come from the token sheet, never inline.

## 20. Breadcrumbs

`.crumbs`

A short trail above a page title, used on detail pages such as an invoice.

```html
<nav class="crumbs" aria-label="Breadcrumb"><a href="dashboard.html">Dashboard</a><span aria-hidden="true">/</span><span aria-current="page">Invoice #0411</span></nav>
```

Rules:

- Last item is current page text, not a link.
- Three levels maximum; if deeper, the product navigation is wrong.
- The separators are hidden from screen readers.

In lexo: Spacing and radius come from the token sheet, never inline.

## 21. Pagination

`.pager`

Previous and next under a long list, with the range stated in words.

```html
<nav class="pager" aria-label="Invoices pages">
  <span class="t-sm t-muted">1–25 of 104</span>
  <div class="btn-row"><button class="btn btn--secondary btn--sm" type="button" disabled>Previous</button><button class="btn btn--secondary btn--sm" type="button">Next</button></div>
</nav>
```

Rules:

- The range states what is on screen, not just the page number.
- Disabled ends keep their place so the row does not jump.
- Prefer a load-more button for feeds; pagination suits tables and results.

In lexo: Spacing and radius come from the token sheet, never inline.

## 22. Steps

`.steps`

A numbered progress trail for onboarding a new invoice or setting up a workspace.

```html
<ol class="steps"><li aria-current="step">Client</li><li>Amount</li><li>Reminders</li><li>Review</li></ol>
```

Rules:

- Mark the current step with aria-current=step; completed steps stay plain.
- Every step is short: one to two words, matching the heading of that step.
- Four steps is the practical maximum; beyond that use a single form.

In lexo: Spacing and radius come from the token sheet, never inline.

## 23. Progress

`.progress, .progress__bar, .progress--ok, --warn, --danger`

A horizontal bar for plan usage and collection progress, always with a text label nearby.

```html
<div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="March invoices paid">
  <div class="progress__bar" style="width:64%"></div>
</div>
<p class="t-xs t-muted">64% of March invoices paid</p>
```

Rules:

- Never rely on the bar alone; write the count or percent beside it.
- Width is the only inline style allowed on the bar; colour comes from tokens.
- Indeterminate work uses a spinner, not a fake percent.

In lexo: Spacing and radius come from the token sheet, never inline.

## 24. Alert

`.alert, .alert--ok, --warn, --danger, .alert__title`

A message inside the page flow: payment recorded, mailbox missing, send failure. The user does not dismiss it.

```html
<div class="alert alert--warn" role="status">
  <p class="alert__title">Mailbox not connected</p>
  <p>Reminders stay queued until you connect your sending address.</p>
</div>
```

Rules:

- Title states the event, body says what happens next. Two sentences at most.
- Danger alerts sit directly above the control that caused them.
- Use role=status for updates that arrive while the page is open.

In lexo: Spacing and radius come from the token sheet, never inline.

## 25. Banner

`.banner`

A slim full-width strip at the top of a page for a temporary note: a close, an incident, a new feature.

```html
<div class="banner"><p><strong>March close</strong> · 5 invoices, $18,420 collected</p><a href="dashboard.html">Open ledger</a></div>
```

Rules:

- One banner per page, and it must be dismissible when it is not an incident.
- Copy is one line on desktop, two at most on mobile.
- Do not put a second primary action in a banner.

In lexo: Spacing and radius come from the token sheet, never inline.

## 26. Toast

`.toast, .toast__body, .toast__title, .toast__close, .toasts`

A short confirmation that appears after an action, such as a reminder being queued. It announces itself and leaves.

```html
<div class="toast" role="status">
  <div class="toast__body"><p class="toast__title">Reminder queued</p><p>Northline Coffee gets it at 09:40.</p></div>
  <button class="toast__close" type="button" aria-label="Dismiss">×</button>
</div>
```

Rules:

- Auto-dismiss after about 5 seconds; pause while hovered or focused.
- The toast repeats what happened, never offers the only route to undo something destructive.
- One toast at a time; a new one replaces the old.

In lexo: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button.

## 27. Dialog

`.dialog, .dialog__head, .dialog__body, .dialog__foot, .dialog__title`

A modal for one decision, such as confirming a delete or inviting a seat. Built on the native dialog element.

```html
<dialog class="dialog" id="confirm" aria-labelledby="confirm-title">
  <div class="dialog__head"><h2 class="dialog__title" id="confirm-title">Delete invoice?</h2></div>
  <div class="dialog__body"><p>The reminder schedule is cancelled and the client can no longer pay this link.</p></div>
  <div class="dialog__foot"><button class="btn btn--secondary" type="button">Keep invoice</button><button class="btn btn--danger" type="button">Delete</button></div>
</dialog>
```

Rules:

- Title asks the question, body states the consequence, foot holds two buttons.
- Open with showModal so focus is trapped and Escape closes it.
- Return focus to the element that opened it when the dialog closes.

In lexo: Spacing and radius come from the token sheet, never inline.

## 28. Menu

`.menu__panel, .menu__item, .menu__item--danger, .menu__sep`

A small list of secondary actions for one row or card, opened from an icon button.

```html
<div class="menu__panel" role="menu">
  <button class="menu__item" role="menuitem" type="button">Edit client</button>
  <button class="menu__item" role="menuitem" type="button">Duplicate invoice</button>
  <hr class="menu__sep">
  <button class="menu__item menu__item--danger" role="menuitem" type="button">Delete</button>
</div>
```

Rules:

- The trigger names the row it controls: aria-label="Actions for Northline Coffee".
- Destructive items sit last, after a separator, in the danger tone.
- Escape closes the menu and returns focus to the trigger.

In lexo: Spacing and radius come from the token sheet, never inline.

## 29. Tooltip

`.tip`

A short clarification on hover or focus, never the only home for essential text.

```html
<button class="btn btn--secondary" type="button" aria-describedby="tip1">Reminder cap</button>
<p class="tip" id="tip1" role="tooltip">Three reminders per invoice, then silence.</p>
```

Rules:

- Shows on focus as well as hover and hides on Escape.
- One line, under 80 characters, no links or buttons inside.
- Essential information such as fees is written in the page, not only in a tip.

In lexo: Spacing and radius come from the token sheet, never inline.

## 30. Empty state

`.empty, .empty__icon`

What a list shows before its first item or when a filter matches nothing. It names the cause and offers one action.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">+</div>
  <h3 class="t-h3">No invoices yet</h3>
  <p class="t-sm t-muted">Create the first one and pick a reminder day.</p>
  <button class="btn btn--primary btn--sm" type="button">New invoice</button>
</div>
```

Rules:

- Two empty states differ: nothing yet (onboard) and nothing matches (offer clear filter).
- One action only; do not stack tutorials in the empty state.
- The icon is decorative and hidden from assistive tech.

In lexo: lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button.

## 31. Skeleton and spinner

`.skeleton, .skeleton--title, --text, --block, --circle, --w-25, --w-50, --w-75, .spinner`

Placeholders while data loads. Skeletons mirror the final layout; the spinner is for short unknown waits.

```html
<div class="card" role="status" aria-label="Loading invoices">
  <div class="skeleton skeleton--title"></div>
  <div class="skeleton skeleton--text"></div>
  <div class="skeleton skeleton--text skeleton--w-75"></div>
</div>
```

Rules:

- Show the skeleton only past 150ms so fast loads do not flash.
- The container announces loading once; individual blocks are hidden from screen readers.
- Skeletons shimmer only when motion is allowed; under reduced motion they are static.

In lexo: Spacing and radius come from the token sheet, never inline.

## 32. Quote and pullquote

`.quote, .pullquote`

A client quote in a card or a pullquote inside long-form copy. Attribution sits outside the quote element.

```html
<figure class="card">
  <blockquote class="quote">“Knowing the system stops after three means I never feel like the bad guy.”</blockquote>
  <figcaption class="t-xs t-muted" style="margin-top:10px">Northline Coffee</figcaption>
</figure>
```

Rules:

- Use real quotation marks in the text; do not style a giant decorative quote glyph as the only mark.
- Keep quotes to what the person actually said in the case study.
- A pullquote repeats a line already in the article body, never new facts.

In lexo: Spacing and radius come from the token sheet, never inline.

## 33. Code block and kbd

`.code, .copy-btn, .kbd, .mono`

Blocks for commands and API output, inline code for field names, kbd for shortcuts.

```html
<pre class="code"><code>raseed reminder list --invoice 0411</code></pre>
<p><kbd class="kbd">⌘</kbd> <kbd class="kbd">K</kbd> opens search.</p>
```

Rules:

- Copy button sits in the corner of the block and announces Copied for two seconds.
- Long lines scroll inside the block; the page never scrolls sideways.
- Inline code uses the mono face at 0.9em and no background box heavier than the line colour.

In lexo: Spacing and radius come from the token sheet, never inline.

## 34. Pricing card

`.pricing, .plan, .plan--featured, .plan__name, .plan__price, .plan__list`

Three plans in a row with one featured. Feature lists say what is included, not what is missing.

```html
<article class="plan plan--featured">
  <div class="plan__name">Pro</div>
  <div class="plan__price">$12<span>per month</span></div>
  <ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li></ul>
  <a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
</article>
```

Rules:

- One featured plan at most, marked by the border and badge, never by a louder colour alone.
- Price leads with the number and states the period in small text.
- Every card has the same list length where possible so buttons align.

In lexo: Spacing and radius come from the token sheet, never inline.

## 35. Stat row

`.stat-row, .stat__value, .stat__label`

Three or four headline numbers with captions and optional context, used once on a dashboard.

```html
<div class="stat-row">
  <div><div class="stat__value">$18,420</div><p class="stat__label">Collected in March</p></div>
  <div><div class="stat__value">$1,250</div><p class="stat__label">Outstanding</p></div>
</div>
```

Rules:

- Every number is real or clearly labelled as sample data in demos.
- A stat without context is decoration; add the comparison or what to do about it.
- Figures right-align inside tables but left-align in stat rows.

In lexo: Spacing and radius come from the token sheet, never inline.

## 36. Definition list

`.dl`

Label and value pairs for totals, invoice summaries and key details.

```html
<dl class="dl"><dt>Subtotal</dt><dd class="num mono">$4,800.00</dd><dt>Total due</dt><dd class="num mono">$4,800.00</dd></dl>
```

Rules:

- Labels read left, values right, aligned on the same baseline.
- Use a definition list rather than a two-column table for key-value pairs.
- Money is formatted with a currency mark and two decimals throughout.

In lexo: Spacing and radius come from the token sheet, never inline.

## 37. Divider and label

`.divider-label, hr`

A rule between groups, optionally with a word in the middle such as or.

```html
<hr class="divider-label" data-label="or">
```

Rules:

- Do not stack rules and card borders directly on top of each other.
- A labelled divider separates alternate sign-in methods.
- Spacing around a rule is part of the token scale; do not add inline margins.

In lexo: Spacing and radius come from the token sheet, never inline.

## 38. Footer

`.footer, .footer__grid, .footer__links, .footer__legal`

Closing navigation with a short description, three link columns and a legal row.

```html
<footer class="footer"><div class="container">
  <div class="footer__grid"><div><a class="nav__brand" href="landing.html">raseed<b>.</b></a></div>
  <div><p class="footer__title">Product</p><ul class="footer__links"><li><a href="pricing.html">Pricing</a></li></ul></div></div>
</div></footer>
```

Rules:

- Link columns stay under five items each; everything else belongs in a docs index.
- Legal row holds copyright and policy links only.
- The footer uses the same container width as the page.

In lexo: Spacing and radius come from the token sheet, never inline.

## 39. Navigation

`.nav, .nav__inner, .nav__brand, .nav__links, .nav__cta`

A single top bar with brand, four links and the primary action. Frosted only where the style allows it.

```html
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="landing.html">raseed<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="docs.html">Docs</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="signin.html">Start free</a></div>
</div></header>
```

Rules:

- Mark the current page link with aria-current=page.
- Four text links maximum; anything more moves into a menu or footer.
- On narrow screens the links collapse into the mobile panel; the primary action stays visible.

In lexo: Spacing and radius come from the token sheet, never inline.

## Composition rules

1. A page has one `h1`. Sections use `h2`, cards inside them use `h3`. Never skip a level for size.
2. Cards live inside a `.container` or a grid; a card never sits directly on the body edge.
3. Primary actions sit at the end of a row or the top right of a page, not both.
4. Feedback after an action is given with a toast or a status change in place, not an alert.
5. Every list has an empty state; every table has a wrapper; every form field has a label.

## Class index

```

```

