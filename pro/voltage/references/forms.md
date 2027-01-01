# Form patterns · voltage

How forms are built and laid out in voltage: one column by default, labels above, errors under the field, and a clear difference between primary and secondary actions.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Defaults

- One column. Two columns only for short pairs that belong together (amount and currency, from and to dates, reminder day one and two).
- Label above input, hint below input, error below hint position (replacing the hint when both exist).
- Inputs full width up to 32rem for single fields, 44rem for a two-column row.
- Primary button left-aligned under the last field, secondary or discard beside it as a quiet or secondary button.
- Never disable the submit button to signal errors; let the user submit and show what failed.

## Anatomy of a field

```html
<div class="field">
  <label class="field__label" for="billing-email">Billing email</label>
  <input class="input" id="billing-email" name="billing_email" type="email" autocomplete="email" aria-describedby="billing-email-hint">
  <p class="field__hint" id="billing-email-hint">Reminders go to this address only.</p>
</div>
```

Invalid state: add `.is-invalid`, replace the hint with a `.field__error` paragraph with an id, and point `aria-describedby` at it. Keep the hint when it is still useful by listing both ids separated by a space.

```html
<div class="field">
  <label class="field__label" for="billing-email">Billing email</label>
  <input class="input is-invalid" id="billing-email" name="billing_email" type="email" value="billing@" aria-describedby="billing-email-error">
  <p class="field__error" id="billing-email-error">Enter a full email address, like billing@northline.coffee.</p>
</div>
```

## Field groups

| group | layout | notes |
|---|---|---|
| Client name and email | `.field-row` two columns | collapses to one column under 640px |
| Amount and currency | `.field-row`, amount with prefix | prefix matches currency select |
| Reminder days | three selects in `.field-row--3` | each option is a real day, no placeholder |
| Choice with consequences | `fieldset` with `legend` and radio `.check` rows | the legend names the choice |
| On/off setting | `.switch` | applies immediately; saved toast confirms |
| Independent options | `.check` checkbox rows | whole row is the hit area |

## Error copy

| situation | copy |
|---|---|
| Empty required field | This field is required. |
| Email missing domain | Enter a full email address, like billing@northline.coffee. |
| Amount not a number | Enter an amount like 1,250.00. |
| Date in the past | Choose today or a later date. |
| Wrong password | That password does not match. Check it or use the sign-in link. |
| Server failure on save | We could not save the schedule. Your changes are still on this page; try again. |

## Multi-step forms

1. Show `.steps` with `aria-current="step"` on the current one.
2. One card per step, title as the h1 of that step, short lede under it.
3. Back is a secondary button, Continue is primary; place them at the bottom of the card.
4. Save drafts on every step so a reload keeps progress.
5. On the last step, the primary button says what happens: Send invoice, not Submit.

## Validation script

Use the inline validation script in `scripts.md`. It checks required and email on submit and blur, adds error paragraphs and focuses the first invalid field. It does not reject a form on every keystroke.

