# Forms atlas · every control, its markup and its failure

Forms are where mochi pages lose people. The bounce and the cream ground get someone to the field; only the field design keeps them there. This atlas covers each control in the style, the exact markup, the error copy that goes with it, and the failure that makes people leave.

**Read it with:** `references/forms.md` for the short version, `references/playbook-a.md` §A1 for onboarding, and `references/scripts-advanced.md` for the validation and autosave scripts.

| part | covers | the one rule |
|---|---|---|
| F1 | the field model | label above, hint under the label, error under the field |
| F2 | text, email, number, money, date | `inputmode` and `autocomplete` are not optional |
| F3 | choice: radio, checkbox, switch, segmented | native inputs inside labels, always |
| F4 | select, combobox, search | one searchable list, keyboard first |
| F5 | file upload | a real drop zone with a text fallback |
| F6 | validation | say what is wrong and how to fix it, in words |
| F7 | multi-step | keep the answers, name the step |
| F8 | layouts | one column unless the pair is truly a pair |
| F9 | form copy | verbs, concrete nouns, no "invalid input" |
| F10 | five complete forms | sign in, invite, checkout, settings, report a bug |

---

## F1 · The field model

Every field is the same five parts, in this order:

```html
<div class="field">
  <label class="field__label" for="ex-name">Client name <span class="req" aria-hidden="true">*</span></label>
  <p class="field__hint" id="ex-name-hint">The name that appears on the invoice.</p>
  <input class="input" id="ex-name" name="client" aria-describedby="ex-name-hint" required>
  <p class="field__error" id="ex-name-err">Add a name so the invoice says who it is for.</p>
</div>
```

| part | class | what it must do |
|---|---|---|
| label | `.field__label` | always visible, always present, wired with `for` |
| required mark | `.req` | `aria-hidden` star plus the `required` attribute |
| hint | `.field__hint` | explains a decision, under 60 characters |
| control | `.input` / `.textarea` / `.select` | 48px tall, 14px radius, 1px border |
| error | `.field__error` | only visible when invalid; wired with `aria-describedby` |

The error paragraph is always in the DOM, hidden by `.field__error{display:none}` until the field has `.is-invalid`. That means a screen reader finds it the moment it appears, and the layout does not jump when the field goes from valid to invalid, because the space is reserved by the hint above it.

### F1.1 A field with an error, shown

```html
<div class="field is-invalid">
  <label class="field__label" for="ex-mail">Client email</label>
  <input class="input" id="ex-mail" name="email" type="email" value="dana@studio"
    aria-invalid="true" aria-describedby="ex-mail-err" autocomplete="email">
  <p class="field__error is-shown" id="ex-mail-err">That address is missing its ending. Try dana@studio.test.</p>
</div>
```

Three details carry the whole pattern:

- `aria-invalid="true"` so the reader announces the state, not just the message.
- `aria-describedby` points at the message id, so the message is read as part of the field.
- The message names the fix ("missing its ending") rather than the rule ("invalid email format").

### F1.2 A disabled field that explains itself

A disabled input with no reason looks like a broken form. Put the reason in the hint.

```html
<div class="field">
  <label class="field__label" for="ex-amt">Amount</label>
  <input class="input" id="ex-amt" name="amount" value="$4,800.00" disabled aria-describedby="ex-amt-hint">
  <p class="field__hint" id="ex-amt-hint">Locked because this invoice is part of a sent batch. Duplicate it to change the amount.</p>
</div>
```

---

## F2 · Text, email, number, money, date

| control | type | the attributes that matter | why |
|---|---|---|---|
| name | `type="text"` | `autocomplete="name"` | one tap fills it on a phone |
| email | `type="email"` | `autocomplete="email"`, `inputmode="email"`, `spellcheck="false"` | the right keyboard, no red underline |
| phone | `type="tel"` | `autocomplete="tel"`, `inputmode="tel"` | numeric keypad |
| URL | `type="url"` | `autocomplete="url"`, `inputmode="url"` | a `/` on the phone keyboard |
| one-line note | `type="text"` | `maxlength="120"` | matches the column |
| long note | `<textarea>` | `rows="4"` | the size of the expected text |
| money | `type="text" inputmode="decimal"` | an affix for the currency | two decimals, mono, no spinner |
| count | `type="number" inputmode="numeric"` | `min`, `max`, `step` | do not use for money |
| date | `type="date"` | `min` set to today | stops past dates at the picker, not after submit |
| time | `type="time"` | `step="900"` (15 min) | matches the picker |
| search | `type="search"` | a visible label, `autocomplete="off"` | the browser clears it |

### F2.1 Money input, done properly

Never use `type="number"` for money: it strips leading zeros, eats the decimal separator in some locales, and shows a spinner that invites clicking. Use text with `inputmode="decimal"`, an affix for the currency and mono type.

```html
<div class="field">
  <label class="field__label" for="ex-money">Invoice amount</label>
  <span class="input-group">
    <span class="input-affix" aria-hidden="true">$</span>
    <input class="input mono" id="ex-money" name="amount" type="text" inputmode="decimal"
      value="1250.00" aria-describedby="ex-money-hint" autocomplete="off">
  </span>
  <p class="field__hint" id="ex-money-hint">Two decimals. Tax is added on the next step.</p>
</div>
```

Parsing in the script is one line: `Number(value.replace(/[^0-9.]/g, ''))`, with a guard for `NaN`.

### F2.2 Date with a minimum and a warning

Set `min` to today so the picker cannot choose a past date, and write the error to match the rule.

```html
<div class="field">
  <label class="field__label" for="ex-due">Due date</label>
  <input class="input" id="ex-due" name="due" type="date" min="2027-01-01" value="2027-02-14"
    aria-describedby="ex-due-hint">
  <p class="field__hint" id="ex-due-hint">Reminders count from this date. The earliest is the same day.</p>
</div>
```

### F2.3 Textarea with a character count

Counts help when there is a real limit. Show the remaining number only after someone starts typing, so an empty field is not shouting "120 left".

```html
<div class="field">
  <label class="field__label" for="ex-note">Message to your client <span class="t-muted">(optional)</span></label>
  <textarea class="textarea" id="ex-note" name="note" rows="4" maxlength="280"
    aria-describedby="ex-note-count" placeholder="One line that goes on the invoice"></textarea>
  <p class="field__hint" id="ex-note-count" aria-live="polite">Up to 280 characters.</p>
</div>
```

### F2.4 Password with a reveal

The reveal is a real button with `aria-pressed`, inside the input group.

```html
<div class="field">
  <label class="field__label" for="ex-pass">Password</label>
  <span class="input-group">
    <input class="input" id="ex-pass" name="password" type="password" autocomplete="new-password"
      aria-describedby="ex-pass-hint" minlength="10">
    <button class="btn btn--secondary btn--sm" type="button" data-reveal aria-pressed="false"
      aria-controls="ex-pass">Show</button>
  </span>
  <p class="field__hint" id="ex-pass-hint">At least 10 characters. A phrase of three words is fine.</p>
</div>
```

---

## F3 · Choice controls

Choice controls have exactly one right markup: a native input inside a label. Everything else — chip groups, card radios, toggle switches — is styling around that.

### F3.1 Radio cards (choose one)

The whole card is the label, so the tap target is the card.

```html
<fieldset>
  <legend class="field__label">Reminder style</legend>
  <div class="stack" style="margin-top:8px">
    <label class="chunky-card chunky-hover" style="display:flex;gap:12px;align-items:flex-start;cursor:pointer">
      <input type="radio" name="style" id="st-1" value="friendly" checked>
      <span>
        <strong>Friendly</strong>
        <span class="t-sm t-muted" style="display:block">"Just a small nudge in case this slipped."</span>
      </span>
    </label>
    <label class="chunky-card chunky-hover" style="display:flex;gap:12px;align-items:flex-start;cursor:pointer">
      <input type="radio" name="style" id="st-2" value="plain">
      <span>
        <strong>Plain</strong>
        <span class="t-sm t-muted" style="display:block">"Invoice #0412 is due on Friday."</span>
      </span>
    </label>
  </div>
</fieldset>
```

The preview sentence inside each option is the difference between a guess and a choice.

### F3.2 Checkboxes (choose many)

Stacked with `min-height:44px` from `.check`. Group them in a fieldset with a legend that names the group.

```html
<fieldset>
  <legend class="field__label">Which days should the reminder send?</legend>
  <div class="cluster" style="margin-top:8px">
    <label class="check"><input type="checkbox" name="day" id="d-mon" value="mon" checked>
      <span class="check__text">Monday</span></label>
    <label class="check"><input type="checkbox" name="day" id="d-tue" value="tue" checked>
      <span class="check__text">Tuesday</span></label>
    <label class="check"><input type="checkbox" name="day" id="d-wed" value="wed">
      <span class="check__text">Wednesday<small>Most clients are paid by now</small></span></label>
    <label class="check"><input type="checkbox" name="day" id="d-thu" value="thu">
      <span class="check__text">Thursday</span></label>
  </div>
</fieldset>
```

### F3.3 A single checkbox with consequences

When ticking a box enables a field or changes what is sent, put the consequence in the small text.

```html
<label class="check">
  <input type="checkbox" id="ex-autofee" name="autofee" aria-describedby="autofee-note" checked>
  <span class="check__text">Add a 2% late fee line
    <small id="autofee-note">It appears on the second reminder only, never silently on the first.</small></span>
</label>
```

### F3.4 A switch for an immediate setting

A switch changes something now, with no save button. If a setting needs a save button, it is a checkbox, not a switch.

```html
<div class="row-between" style="max-width:34rem">
  <label class="switch" for="ex-quiet">
    <span class="switch__track" aria-hidden="true"></span>
    <span class="check__text">Quiet hours
      <small>Nothing sends between 19:00 and 07:00 in your client's timezone.</small></span>
  </label>
  <input type="checkbox" id="ex-quiet" name="quiet" checked>
</div>
```

### F3.5 A segmented choice

Use `.mc-pill-tab` for two or three exclusive options when the choice is visual (billing period, view mode). Under four options, radios beat a select.

```html
<fieldset>
  <legend class="sr-only">Billing period</legend>
  <div class="cluster">
    <label class="mc-pill-tab" style="cursor:pointer">
      <input type="radio" name="period" id="per-m" value="month" checked><span>Monthly</span>
    </label>
    <label class="mc-pill-tab" style="cursor:pointer">
      <input type="radio" name="period" id="per-y" value="year"><span>Yearly, saves $24</span>
    </label>
  </div>
</fieldset>
```

Add a style that fills the chosen pill; the shipped `.mc-pill-tab[aria-selected="true"]` targets buttons, so for radios add `input:checked + span{background:var(--fg);color:var(--bg);border-radius:999px}`.

---

## F4 · Select, combobox, search

### F4.1 Native select

A native select is boring and correct: full keyboard support, mobile wheels, screen reader state. Use it up to about fifteen options.

```html
<div class="field">
  <label class="field__label" for="ex-tz">Client timezone</label>
  <select class="select" id="ex-tz" name="timezone" aria-describedby="ex-tz-hint">
    <option value="UTC">UTC</option>
    <option value="Europe/London" selected>London</option>
    <option value="Europe/Dublin">Dublin</option>
    <option value="America/New_York">New York</option>
    <option value="Asia/Kolkata">Mumbai</option>
  </select>
  <p class="field__hint" id="ex-tz-hint">Reminders respect quiet hours in this timezone.</p>
</div>
```

### F4.2 A filterable list (combobox)

For more than fifteen options, a filter field above a list of real buttons. Not a custom ARIA combobox unless you can maintain it; a filter plus a list is honest, works with a keyboard and never traps focus.

```html
<div class="field">
  <label class="field__label" for="ex-filter">Find a client</label>
  <input class="input" id="ex-filter" type="text" placeholder="start typing a name"
    role="searchbox" aria-controls="ex-list" aria-describedby="ex-filter-hint">
  <p class="field__hint" id="ex-filter-hint">Lists update as you type. Six clients so far.</p>
  <ul id="ex-list" role="list" style="list-style:none;padding:0;margin:8px 0 0;max-height:220px;overflow:auto">
    <li><button class="menu__item" type="button">Hollis &amp; Grey</button></li>
    <li><button class="menu__item" type="button">Juniper Press</button></li>
    <li><button class="menu__item" type="button">Mara Feld</button></li>
    <li><button class="menu__item" type="button">Northline Coffee</button></li>
    <li><button class="menu__item" type="button">Studio Oak</button></li>
    <li><button class="menu__item" type="button">Tarn &amp; Co</button></li>
  </ul>
  <p class="t-xs muted" role="status" id="ex-count">6 clients match an empty filter.</p>
</div>
```

### F4.3 Search with a result count

The search field keeps a visible label (even if `.sr-only`), a typeahead result count, and a clear button that only appears when there is text.

```html
<div class="search" style="max-width:24rem">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M16 16l4 4"></path></svg>
  <label class="sr-only" for="ex-q">Search invoices</label>
  <input class="input" id="ex-q" type="search" name="q" placeholder="Search client or invoice number"
    aria-controls="ex-results" aria-describedby="ex-res-count">
</div>
<p class="t-xs muted" id="ex-res-count" role="status" aria-live="polite">12 invoices. Type to narrow.</p>
```

---

## F5 · File upload

A drop zone is a convenience; the input behind it must still work with a keyboard. The pattern is: a visually hidden `<input type="file">`, a `<label for>` styled as a drop zone, a list of chosen files and a remove button per file.

```html
<div class="field">
  <span class="field__label" id="ex-file-label">Attach a photo (optional)</span>
  <div class="dropzone card card--quiet" style="text-align:center;padding:26px;border-style:dashed">
    <input type="file" id="ex-file" name="file" accept="image/*" class="sr-only"
      aria-labelledby="ex-file-label" aria-describedby="ex-file-hint">
    <label for="ex-file" class="btn btn--secondary btn--sm squish" style="cursor:pointer">Choose a photo</label>
    <p class="t-xs t-muted" style="margin-top:8px">or drag one here. JPG or PNG, under 5 MB.</p>
  </div>
  <p class="field__hint" id="ex-file-hint">A photo helps your client recognise the invoice.</p>
</div>
```

The drop-zone styling is deliberately quiet: a dashed `--line-2` border rather than a big coloured box, because uploading is rarely the main action on a page.

---

## F6 · Validation

### F6.1 When to validate

| moment | validate | show |
|---|---|---|
| as they type | format hints only (a character count, a strength meter) | never an error while they are still typing |
| on blur | the field they just left | the error, once, if it is still wrong |
| on submit | everything | the summary at the top plus the first invalid field focused |

Never show an error on a field the person has not touched yet. That is the single most common way forms feel hostile.

### F6.2 Writing the message

The formula is **what is wrong + what to do**, in plain words, under twelve words.

| weak | mochi |
|---|---|
| Invalid input | Add a name so the invoice says who it is for. |
| Required field | Pick a day — the 3rd, the 10th or the 21st. |
| Invalid email | That address is missing its ending. Try dana@studio.test. |
| Value too short | A password needs at least 10 characters. Three short words is fine. |
| Date in the past | That date is in the past. Pick today or later. |
| Number out of range | The amount has to be more than $0. |
| File too large | That photo is 8 MB. Anything under 5 MB works. |
| Unexpected error | The reminder didn't send. Check the address and try again. |

### F6.3 The error summary

For a form with more than four fields, put one summary at the top with links to each field. `role="alert"` so it is announced; focus moves to it on submit.

```html
<div class="form-summary" role="alert" aria-labelledby="sum-h" tabindex="-1" id="ex-summary">
  <h3 id="sum-h">Two things need fixing before this sends</h3>
  <ul>
    <li><a href="#ex-mail">Client email</a> is missing its ending.</li>
    <li><a href="#ex-due">Due date</a> is in the past. Pick today or later.</li>
  </ul>
</div>
```

### F6.4 A field that turns valid

A small tick and a quiet border change — never a green border alone. The tick is decoration; the state is in `aria-invalid="false"`.

```html
<div class="field">
  <label class="field__label" for="ex-ok">Sending address</label>
  <input class="input" id="ex-ok" name="from" type="email" value="mara@studio.test" aria-invalid="false">
  <p class="field__hint" id="ex-ok-hint">Looks right — we'll send a test to confirm.</p>
</div>
```

### F6.5 What never to do

- Clearing a field on error. The value stays, always.
- Marking every field red after one failed submit.
- Moving focus to the first field on every keystroke.
- Using a colour alone to show invalid.
- Blocking paste in a confirmation field.
- Disabling a submit button with no reason beside it. If it must be disabled, write why: "Add a client name to continue".

---

## F7 · Multi-step forms

### F7.1 The rules

1. **Three steps at most,** four for an application with a review screen.
2. **Each step is a heading, not a page.** The step counter says "step 2 of 3".
3. **Back keeps the answers,** in a hidden field, in session storage, or in the DOM of an already-rendered panel.
4. **The last step is a review.** Show what will be sent in a `dl`, with an "Edit" link per section.
5. **Leaving and returning** restores the furthest step reached, not the first.

### F7.2 The step header

```html
<div class="row-between" style="margin-bottom:16px">
  <div>
    <p class="t-label">step 2 of 3 · invoice</p>
    <h2 class="t-h2" style="margin-top:6px">what are you owed?</h2>
  </div>
  <a class="btn btn--quiet btn--sm" href="dashboard.html">Save and finish later</a>
</div>
<ol class="steps" style="margin-bottom:20px">
  <li class="is-done"><b>Client</b>Studio Oak, accounts@studyoak.test</li>
  <li class="is-current" aria-current="step"><b>Invoice</b>Amount, due date, note</li>
  <li><b>Reminders</b>Three days to pick</li>
</ol>
```

Notice that the done step shows the *answer* ("Studio Oak, accounts@studyoak.test"), not just a tick. That is what makes a person trust that Back will not lose it.

### F7.3 The review step

```html
<section aria-labelledby="rev-h">
  <h2 id="rev-h" class="t-h3">Check this before it sends</h2>
  <dl class="dl" style="margin-top:12px">
    <dt>Client</dt><dd>Studio Oak · accounts@studyoak.test <a class="t-link" href="#step-1">Edit</a></dd>
    <dt>Amount</dt><dd class="mono">$4,800.00</dd>
    <dt>Due</dt><dd>20 February 2027</dd>
    <dt>Reminders</dt><dd>3, 10 and 21 days after · friendly style</dd>
  </dl>
  <div class="btn-row" style="margin-top:18px">
    <button class="btn btn--primary btn--lg squish" type="submit">Send invoice #0413</button>
    <button class="btn btn--quiet" type="button">Save as draft</button>
  </div>
</section>
```

### F7.4 Submitting state

The button is busy, then the result arrives in place. Never spin for more than two seconds without saying what is happening.

```html
<button class="btn btn--primary" type="submit" aria-busy="true" disabled>Sending invoice…</button>
<p class="t-xs t-muted" role="status">Talking to the mail server. Usually about a second.</p>
```

---

## F8 · Layout

| rule | why |
|---|---|
| one column, 34–44rem wide | the eye path is a straight line |
| two columns only for truly paired values (first/last, city/postcode) | otherwise the path zigzags |
| the submit button left-aligned under the last field on desktop | it is where the eye ends up |
| full-width primary on mobile | the thumb reaches the bottom |
| 24px between field groups, 6px inside a field | two clear levels of spacing |
| the form inside one `card` or `panel` only when it is a task | on a settings page, no outer card |

```html
<form class="card" style="max-width:36rem" action="#">
  <div class="stack">
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="l-first">First name</label>
        <input class="input" id="l-first" name="first" autocomplete="given-name">
      </div>
      <div class="field">
        <label class="field__label" for="l-last">Last name</label>
        <input class="input" id="l-last" name="last" autocomplete="family-name">
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="l-addr">Street address</label>
      <input class="input" id="l-addr" name="address" autocomplete="street-address">
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="l-city">City</label>
        <input class="input" id="l-city" name="city" autocomplete="address-level2">
      </div>
      <div class="field">
        <label class="field__label" for="l-post">Postcode</label>
        <input class="input" id="l-post" name="postcode" autocomplete="postal-code" inputmode="text">
      </div>
    </div>
    <div class="btn-row">
      <button class="btn btn--primary squish" type="submit">Save the address</button>
      <a class="btn btn--quiet" href="settings.html">Cancel</a>
    </div>
  </div>
</form>
```

---

## F9 · Form copy

### F9.1 Labels are nouns, buttons are verbs

| label / button | weak | mochi |
|---|---|---|
| field | Name | Client name |
| field | Date | Due date |
| hint | Enter date in DD/MM/YYYY | Pick a day; reminders count from it |
| button | Submit | Send the invoice |
| button | Save | Save the new reminder time |
| button | Next | Next: pick reminder days |
| button | Delete | Delete invoice #0412 |
| link | Go back | Back |
| link | Read more | See a reminder email |

### F9.2 Consent, written for a human

```html
<label class="check">
  <input type="checkbox" id="ex-consent" name="consent" required>
  <span class="check__text">Send me one email a month about new features
    <small>You can unsubscribe from any email. We never sell your address.</small></span>
</label>
```

Deselected by default for marketing, no pre-ticked boxes, and the sentence says what happens after.

### F9.3 Forms checklist

- [ ] Every input has an id and a matching `for` on its label.
- [ ] No field relies on a placeholder as its label.
- [ ] Errors are in the DOM, wired with `aria-describedby` and `aria-invalid`.
- [ ] Every `type` is right: email, tel, date, search; money is text with `inputmode="decimal"`.
- [ ] `autocomplete` is set on every personal field.
- [ ] No error appears before the field has been touched.
- [ ] A failed submit never clears a value.
- [ ] The submit button names what it does; disabled buttons say why.
- [ ] A multi-step form keeps answers on Back and restores the furthest step.
- [ ] Submitting shows progress and then the result in place.

---

## F10 · Five complete forms

### F10.1 Sign in

```html
<form class="card" style="max-width:26rem;margin-inline:auto" action="#">
  <h1 class="t-h3">Sign in to raseed</h1>
  <div class="field">
    <label class="field__label" for="si-email">Email</label>
    <input class="input" id="si-email" name="email" type="email" autocomplete="email" required>
  </div>
  <div class="field">
    <label class="field__label" for="si-pass">Password</label>
    <input class="input" id="si-pass" name="password" type="password" autocomplete="current-password" required>
  </div>
  <button class="btn btn--primary btn--block squish" type="submit">Sign in</button>
  <p class="t-sm t-muted" style="text-align:center">No account yet? <a class="t-link" href="signup.html">Start with three clients free</a></p>
</form>
```

### F10.2 Invite a teammate

```html
<form class="card" style="max-width:32rem" action="#">
  <h2 class="t-h3">Invite someone to this ledger</h2>
  <p class="t-sm t-muted">They will see invoices and replies. They cannot change reminder days unless you say so.</p>
  <div class="field">
    <label class="field__label" for="inv-mail">Their email</label>
    <input class="input" id="inv-mail" name="email" type="email" placeholder="accounts@studyoak.test">
  </div>
  <fieldset>
    <legend class="field__label">What they can do</legend>
    <label class="check"><input type="radio" name="role" id="role-view" value="view" checked>
      <span class="check__text">View only<small>Read invoices and replies</small></span></label>
    <label class="check"><input type="radio" name="role" id="role-edit" value="edit">
      <span class="check__text">Edit<small>Also change amounts and reminder days</small></span></label>
  </fieldset>
  <button class="btn btn--primary squish" type="submit">Send the invite</button>
</form>
```

### F10.3 Checkout address

```html
<form class="card" style="max-width:36rem" action="#">
  <div class="card__head">
    <h2 class="card__title">Delivery address</h2>
    <span class="badge badge--ok">Arrives Saturday</span>
  </div>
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
  <label class="check">
    <input type="checkbox" id="co-save" name="save" checked>
    <span class="check__text">Remember this address for next time
      <small>Stored on this device only.</small></span>
  </label>
  <button class="btn btn--primary btn--block squish" type="submit">Continue to payment</button>
  <p class="t-xs t-muted" style="text-align:center">You will not be charged until you press Pay.</p>
</form>
```

### F10.4 A settings form with sections

```html
<form class="stack" style="max-width:44rem" action="#">
  <section class="panel" aria-labelledby="s1-h">
    <h2 id="s1-h" class="t-h3">Sending details</h2>
    <div class="field">
      <label class="field__label" for="set-from">Send reminders from</label>
      <input class="input" id="set-from" name="from" type="email" value="mara@studio.test"
        aria-describedby="set-from-hint" autocomplete="email">
      <p class="field__hint" id="set-from-hint">Replies come back to this address too.</p>
    </div>
    <div class="field">
      <label class="field__label" for="set-sig">Sign-off</label>
      <input class="input" id="set-sig" name="signoff" value="— Mara, Studio Oak">
    </div>
  </section>

  <section class="panel" aria-labelledby="s2-h">
    <h2 id="s2-h" class="t-h3">Reminder days</h2>
    <div class="field-row field-row--3">
      <div class="field">
        <label class="field__label" for="set-d1">First</label>
        <input class="input" id="set-d1" name="d1" type="number" min="0" max="60" value="3">
      </div>
      <div class="field">
        <label class="field__label" for="set-d2">Second</label>
        <input class="input" id="set-d2" name="d2" type="number" min="0" max="60" value="10">
      </div>
      <div class="field">
        <label class="field__label" for="set-d3">Last</label>
        <input class="input" id="set-d3" name="d3" type="number" min="0" max="60" value="21">
      </div>
    </div>
    <p class="field__hint">Days after the due date. Three reminders is the maximum.</p>
  </section>

  <div class="btn-row">
    <button class="btn btn--primary squish" type="submit">Save settings</button>
    <span class="t-xs t-muted" role="status">Last saved 14:02</span>
  </div>
</form>
```

### F10.5 Report a bug

```html
<form class="card" style="max-width:34rem" action="#">
  <h2 class="t-h3">What went wrong?</h2>
  <div class="field">
    <label class="field__label" for="bug-where">Where were you?</label>
    <input class="input" id="bug-where" name="page" value="Invoices list" aria-describedby="bug-where-hint">
    <p class="field__hint" id="bug-where-hint">A page name is enough — we have the rest.</p>
  </div>
  <div class="field">
    <label class="field__label" for="bug-what">What happened</label>
    <textarea class="textarea" id="bug-what" name="what" rows="4"
      placeholder="I pressed Send reminder and the row stayed on Overdue"></textarea>
  </div>
  <fieldset>
    <legend class="field__label">How often does it happen?</legend>
    <label class="check"><input type="radio" name="freq" id="fr-1" value="once" checked>
      <span class="check__text">Once</span></label>
    <label class="check"><input type="radio" name="freq" id="fr-2" value="often">
      <span class="check__text">Most days</span></label>
      <label class="check"><input type="radio" name="freq" id="fr-3" value="always">
      <span class="check__text">Every time</span></label>
  </fieldset>
  <button class="btn btn--primary squish" type="submit">Send the report</button>
  <p class="t-xs t-muted">We read every report. Replies usually come within a day.</p>
</form>
```

### F10.6 The form that reports its own state

A pattern worth copying: after a successful submit, the form is replaced in place by a summary, and the summary has the action to go on. It prevents the double-submit and the back-button resubmission.

```html
<div id="form-wrap">
  <form class="card" action="#" data-replace>
    <div class="field">
      <label class="field__label" for="rs-mail">Client email</label>
      <input class="input" id="rs-mail" name="email" type="email" placeholder="dana@studio.test" required>
    </div>
    <button class="btn btn--primary" type="submit">Send the invite</button>
  </form>
</div>
<template id="sent">
  <div class="alert alert--ok" role="status">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"></path></svg>
    <div>
      <span class="alert__title">Invite sent to dana@studio.test</span>
      <span>They have 7 days to accept. <a href="team.html">See who has joined</a></span>
    </div>
  </div>
</template>
```
