# Components and their states · lexo

A component without all eight states is unfinished. This file is the contract for every interactive part of the kit: what each state looks like, how it is wired, and the exact markup to use. The class rules live in `references/components.css`; this file explains behaviour and edge cases.

## 1. The eight states

| state | visual | wired as |
|---|---|---|
| default | resting appearance from tokens only | real element, correct role, no appearance on a div |
| hover | colour, border or underline shifts in 120 to 200ms | pointer media only; never the only signal |
| focus-visible | 2 to 3px outline at offset, accent colour | keyboard only ring, never removed |
| active | pressed feedback on pointer-down (scale, opacity, fill) | instant, under the press token |
| disabled | lowered opacity on real tokens plus a reason nearby | `disabled` attribute or aria-disabled, reason in text |
| loading | spinner inside the control or skeleton matching layout | aria-busy, label changes to verb-ing, controls locked once |
| error | danger border and text with an icon and message | aria-invalid, aria-describedby, role=alert for summary |
| success | ok text with dot or check plus word; optional toast | live region polite, no success only in colour |

lexo loading uses hairline skeleton rows shaped like the list it replaces and a small indigo spinner for actions under a second; empty states are a bordered panel with a mono label, one sentence and one button.

## 2. Per component

| component | state behaviour |
|---|---|
| button | hover fill change, press scale, focus ring, disabled opacity .55 with a visible reason, busy spinner swaps the icon and keeps width |
| link | always underlined in body copy, hover thickens the underline, focus ring, visited left default colour unless the product needs it |
| input | hover border strong, focus border accent plus ring, invalid danger border, disabled lowered opacity, readonly a quiet panel fill |
| select | same states as input; native control kept for mobile and keyboard; opens with the system menu |
| checkbox / switch | native input under a styled label; Space toggles; focus ring visible on the label or track; checked state never colour alone |
| table row | hover background bg-2; selected row raised surface; actions in last cell; row never clickable without a real button or link inside |
| card | hover raises the border only (or the style's allowed lift); whole-card link uses a real anchor inside the heading for keyboard users |
| tabs | selected tab marked by accent underline or fill and aria-selected; hover colour change; arrow keys move focus |
| accordion | native details and summary; open state marks with a +/– change; hover summary colour; focus ring on summary |
| toast | enters with 8px travel; close button is a real button; auto-dismiss 6s unless focused or error; role status polite |
| dialog | native dialog element; backdrop from tokens; focus trapped inside by the browser; Escape closes and returns focus |
| form summary | shown at top after failed submit, receives focus, lists each error as a link that moves to the field |

## 3. Markup: buttons

```html
<button class="btn btn--primary" type="button">Send reminder</button>
<button class="btn btn--secondary" type="button">Cancel</button>
<button class="btn btn--quiet" type="button">Skip</button>
<button class="btn btn--danger" type="button">Delete invoice</button>
<button class="btn btn--primary" type="button" disabled aria-describedby="why-disabled">Send reminder</button>
<p class="t-xs t-muted" id="why-disabled">Already sent 3 reminders. This invoice is at the cap.</p>
<button class="btn btn--primary" type="button" aria-busy="true">Sending…</button>
```

## 4. Markup: inputs and errors

```html
<div class="field">
  <label class="field__label" for="amount">Amount <span class="req" aria-hidden="true">*</span></label>
  <input class="input" id="amount" name="amount" inputmode="decimal" value="1250.00"
         aria-describedby="amount-hint amount-err" aria-invalid="true" required>
  <p class="field__hint" id="amount-hint">In USD. Two decimals.</p>
  <p class="field__error" id="amount-err"><svg class="icon icon--sm" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>Enter an amount above 0, like 1250.00.</p>
</div>
```

## 5. Markup: table row with status and action

```html
<div class="table-wrap">
  <table class="table table--stack">
    <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="cell-actions">Action</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="Client">Northline Coffee <span class="mono t-muted">#0411</span></td>
        <td data-label="Status"><span class="status status--warn"><i class="dot dot--warn"></i>Reminder 2 of 3</span></td>
        <td data-label="Amount" class="num">$1,250.00</td>
        <td data-label="Action" class="cell-actions"><button class="btn btn--secondary btn--sm" type="button">Send reminder</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

## 6. Markup: dialog, toast, tabs, accordion

```html
<dialog class="dialog" id="d1" aria-labelledby="d1-t">
  <div class="dialog__head"><h2 class="dialog__title" id="d1-t">Delete invoice #0411?</h2>
    <button class="icon-btn" type="button" aria-label="Close" onclick="d1.close()">×</button></div>
  <div class="dialog__body"><p>This removes the invoice and stops its reminders. This cannot be undone.</p></div>
  <div class="dialog__foot"><button class="btn btn--secondary" type="button" onclick="d1.close()">Cancel</button>
    <button class="btn btn--danger" type="button">Delete invoice</button></div>
</dialog>

<div class="toasts" role="status" aria-live="polite">
  <div class="toast"><div class="toast__body"><span class="toast__title">Reminder sent</span>Northline Coffee, 3 of 3.</div>
    <button class="toast__close" type="button" aria-label="Dismiss message">×</button></div>
</div>

<div class="tabs" role="tablist" aria-label="Ledger views">
  <button class="tab" role="tab" id="tab-all" aria-controls="panel-all" aria-selected="true" type="button">All</button>
  <button class="tab" role="tab" id="tab-due" aria-controls="panel-due" aria-selected="false" tabindex="-1" type="button">Due</button>
</div>
<div class="tabpanel" role="tabpanel" id="panel-all" aria-labelledby="tab-all">…</div>
<div class="tabpanel" role="tabpanel" id="panel-due" aria-labelledby="tab-due" hidden>…</div>

<details class="acc"><summary>Does it send from my own address?</summary>
  <div class="acc__body">Yes. Reminders go out from the address you connect.</div>
</details>
```

## 7. Loading patterns

- Inline action under 1s: button shows its spinner and the label in present participle, width stays fixed so layout does not jump.
- Page or panel over 1s: replace content with skeletons matching the final block heights; add `aria-busy="true"` on the container.
- Background sync: a quiet status line with a timestamp; never a blocking overlay unless the user action cannot proceed.
- Never stack two spinners. Never show a spinner for longer than 10 seconds without an explanation and a way to retry.

## 8. Empty and error example copy

| surface | empty | error |
|---|---|---|
| ledger | No invoices yet. Send your first invoice and it will appear here. | This ledger could not load. Reload the page. |
| search | No clients match "oak". Try a shorter search. | Search is unavailable right now. Try again in a minute. |
| reminders | No reminders scheduled. Pick a date on any open invoice. | The reminder did not send. Check the sender address in settings. |
| payment | No payments received this month. | Payment failed, card not charged. Ask the client to try another card. |

## 9. Component checklist

- [ ] All eight states exist for every interactive component.
- [ ] Disabled has a visible reason; error has cause plus fix; loading keeps layout stable.
- [ ] Focus-visible present and obvious on every surface, including dark bands.
- [ ] Buttons declare `type`; forms never submit from a secondary control.
- [ ] Icons are `aria-hidden` unless they carry meaning, then labelled.
- [ ] Toast has close button and polite live region.
- [ ] Dialog manages focus and Escape.
- [ ] Table rows have scoped headers and stack on phones via data-label.
