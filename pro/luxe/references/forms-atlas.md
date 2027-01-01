# Forms atlas · every field, state and rule for the luxe style

> Part of the luxe skill. Read `SKILL.md`, `references/tokens.css`, `references/components.css` first.
> Forms in this style are short, hand-answered, and never ask for a name on a first enquiry.
> Every class used here exists in `components.css`: `.field`, `.field__label`, `.field__hint`, `.field__error`,
> `.input`, `.textarea`, `.select`, `.field-row`, `.field-row--3`, `.input-group`, `.input-affix`, `.search`,
> `.check`, `.radio-group`, `.switch`, `.form-summary`.

## Contents

| section | subject |
|---|---|
| 1 · the anatomy of a field | five parts, in order |
| 2 · the twelve field types | markup for each, in this style |
| 3 · the field ladder | five fields is an enquiry, twelve is a form |
| 4 · validation rules | when to check, when to say nothing |
| 5 · error copy | the sentence bank |
| 6 · the states table | default, hover, focus, invalid, disabled, read-only |
| 7 · the multi-step form | three steps, a progress rule, and what not to do |
| 8 · file and image upload | one field, one sentence, no drop zone theatre |
| 9 · dates and times | the four date inputs and their hints |
| 10 · the form summary and focus | after a failed submit |
| 11 · the submit pipeline | what happens between click and confirmation |
| 12 · the accessibility checklist | thirteen lines |
| 13 · the CSS a project usually adds | six rules, all from tokens |

---

## 1 · the anatomy of a field

```html
<div class="field">
  <label class="field__label" for="arrive">Arrival</label>
  <input class="input" type="date" id="arrive" name="arrive" required aria-describedby="arrive-hint">
  <p class="field__hint" id="arrive-hint">The first night you would like.</p>
</div>
```

| part | class | size | colour | what it does |
|---|---|---|---|---|
| label | `.field__label` | 16px Inter 500 | `--fg` | names the field; always above, always visible |
| control | `.input` | 19px Cormorant | `--fg` | the thing you type in; 48px tall |
| hint | `.field__hint` | 15px | `--muted` | states the format, the unit, or what happens next |
| error | `.field__error` | 15px | `--danger` | revealed after a failed submit; never present at rest |
| wrapper | `.field` | gap 6px | — | a flex column so the four stack without margins |

### 1.1 the required marker

```html
<label class="field__label" for="email">Email<span class="req" aria-hidden="true">*</span></label>
```

The asterisk is `aria-hidden` because `required` already announces the field as required. Never write
`(required)` in the label text and never colour the whole label red.

### 1.2 the optional marker, which is the better habit

A form where most fields are required should mark the *optional* ones instead:

```html
<label class="field__label" for="note">Anything we should know <span class="t-xs t-muted">optional</span></label>
```

### 1.3 where the hint goes

| the hint is about | example | position |
|---|---|---|
| format | `A street and a postcode is enough.` | below the control |
| unit | `Per night, taxes shown separately.` | below the control |
| what happens next | `One reply, from the house, not a newsletter.` | below the control |
| a limit | `Six is the minimum; twenty is the terrace's limit.` | below the control |
| a privacy note | `Kept for the reply and the invoice.` | under the group, once |

Never put a hint above the label: it reads as a heading and the label loses its place.

---

## 2 · the twelve field types

### 2.1 text

```html
<div class="field">
  <label class="field__label" for="name">Your name</label>
  <input class="input" type="text" id="name" name="name" autocomplete="name" required>
</div>
```

`autocomplete` is not optional (pun intended): `name`, `email`, `street-address`, `postal-code`, `tel`,
`organization`. A form without it makes a phone user type an address by hand.

### 2.2 email

```html
<div class="field">
  <label class="field__label" for="email">Email</label>
  <input class="input" type="email" id="email" name="email" autocomplete="email"
         inputmode="email" required aria-describedby="email-hint">
  <p class="field__hint" id="email-hint">One reply, from the house, not a newsletter.</p>
</div>
```

### 2.3 textarea

```html
<div class="field">
  <label class="field__label" for="note">The occasion, the allergies, the speech</label>
  <textarea class="textarea" id="note" name="note" rows="3" aria-describedby="note-hint"></textarea>
  <p class="field__hint" id="note-hint">Three or four sentences is plenty.</p>
</div>
```

`rows="2"` for a one-sentence question, `rows="3"` for a paragraph, never more than four. A 200px textarea on
an enquiry form looks like homework.

### 2.4 select

```html
<div class="field">
  <label class="field__label" for="nights">Nights</label>
  <select class="select" id="nights" name="nights">
    <option value="2">Two</option>
    <option value="3">Three</option>
    <option value="4">Four</option>
    <option value="7">A week</option>
  </select>
</div>
```

Four to six options. Beyond six, the order is the design: put the most common first, never alphabetically, and
never start with a blank `<option value="">Choose…`.

### 2.5 date

```html
<div class="field">
  <label class="field__label" for="date">Night</label>
  <input class="input" type="date" id="date" name="date" required aria-describedby="date-hint">
  <p class="field__hint" id="date-hint">All dates are local to the house.</p>
</div>
```

### 2.6 number

```html
<div class="field">
  <label class="field__label" for="guests">Guests</label>
  <input class="input" type="number" id="guests" name="guests" min="6" max="20" value="12"
         inputmode="numeric" required aria-describedby="guests-hint">
  <p class="field__hint" id="guests-hint">Six is the minimum; twenty is the terrace's limit.</p>
</div>
```

A number input has spinner arrows in most browsers; if the number is a count of people, a select is often
kinder. Use a number field when the range is wide (an amount, a postcode's digits).

### 2.7 the input group

```html
<div class="input-group">
  <span class="input-affix" aria-hidden="true">$</span>
  <label class="sr-only" for="amount">Amount due</label>
  <input class="input" type="text" id="amount" name="amount" inputmode="decimal" placeholder="1,250.00">
  <button class="btn btn--secondary" type="button">Add a line</button>
</div>
```

The affix is a label-shaped thing; the real label is `.sr-only`, and the placeholder shows the format. This is
the one place a placeholder earns its keep.

### 2.8 checkbox

```html
<label class="check">
  <input type="checkbox" id="gp" name="gp">
  <span class="check__text">
    <span>I have seen my GP about this</span>
    <small>A mole that has changed, or anything bleeding, should be seen by a GP first.</small>
  </span>
</label>
```

### 2.9 radio group

```html
<fieldset style="border:0;padding:0;margin:0">
  <legend class="field__label" style="margin-bottom:6px">Which report</legend>
  <div class="radio-group">
    <label class="check">
      <input type="radio" name="report" value="homebuyer" checked>
      <span class="check__text"><span>Homebuyer report, $520</span><small>Two hours, a rating per element.</small></span>
    </label>
    <label class="check">
      <input type="radio" name="report" value="building">
      <span class="check__text"><span>Building survey, from $780</span><small>Four hours, a schedule of work.</small></span>
    </label>
  </div>
</fieldset>
```

A radio group is a `<fieldset>` with a `<legend>`. Two options is a radio group; five is a select.

### 2.10 switch

```html
<label class="switch">
  <input type="checkbox" role="switch" id="remind" name="remind" checked>
  <span class="switch__track" aria-hidden="true"></span>
  <span>Remind me three days before</span>
</label>
```

A switch is for a setting that takes effect at once. In a form that is submitted, use a checkbox: the visitor
expects a switch to have already done something.

### 2.11 search

```html
<div class="search">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
  <label class="sr-only" for="q">Search the ledger</label>
  <input class="input" type="search" id="q" name="q" placeholder="Client or invoice number">
</div>
```

### 2.12 hidden and honeypot

```html
<input type="hidden" name="source" value="hotel-visit">
<div class="sr-only" aria-hidden="true">
  <label for="website">Leave this empty</label>
  <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
</div>
```

A honeypot is the only spam defence this style allows. No captcha: a captcha on a booking form is a toll booth on
a quiet road. If spam is a real problem, the fix is a server-side check of the email domain and a rate limit.

---

## 3 · the field ladder

| fields | what it is | example |
|---|---|---|
| 3 | a note or a waitlist | date, email, note |
| 5 | a booking enquiry | arrival, nights, guests, room, email |
| 6 | a commission | what, budget, date, email, phone (optional), how heard |
| 8 | a private dining enquiry | date, guests, room, name, email, phone, occasion, note |
| 12 | a membership application | the eight above plus address, occupation, two proposers |
| 20+ | not this style | it is a government form |

### 3.1 the rule of the ladder

Every field added past five must be one the person on the other end cannot do the job without. Test with a
question: *could the house work this out from the reply?* If yes, the field is gone.

| field often added | keep or cut | why |
|---|---|---|
| first name and last name | cut one | one `name` field, then the reply uses the first name |
| phone | cut | a phone number is a demand for a call |
| company | cut unless it is B2B | a house books a person |
| how did you hear about us | cut | it is a survey, not a question |
| preferred contact method | cut | the reply is by email; say so |
| message (on top of a note) | cut | a message and a note are the same field |
| consent checkbox for marketing | cut | there is no marketing |
| budget | keep for a commission | it is the one thing a maker needs |

### 3.2 the two-form pattern

When a page needs both a short enquiry and a detailed one, it offers the short one and puts the long one behind
a link, never in a second column:

```html
<p class="t-sm t-muted" style="margin-top:14px">
  Planning a full renovation? <a href="visit.html#survey">The survey brief is on the visit page.</a>
</p>
```

---

## 4 · validation rules

| rule | when | where |
|---|---|---|
| never validate on the first keypress | a field is not wrong until it is finished | nowhere |
| validate on blur, quietly | after leaving the field | `blur` |
| re-validate on input once invalid | so the error clears as the reader fixes it | `input` |
| validate everything on submit | the one moment a form is allowed to complain | `submit` |
| move focus to the first invalid field | otherwise a screen reader hears nothing | `submit` |
| say nothing about fields that are correct | a green tick is noise | nowhere |

### 4.1 the three validators worth writing

```js
const emailOk = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim());
const dateOk  = (v) => Boolean(v) && !Number.isNaN(Date.parse(v));
const textOk  = (v, n = 2) => v.trim().length >= n;
```

A fourth validator — a phone pattern — is not needed because the style does not ask for a phone number. A
postcode pattern is not needed because the reply is read by a person who can look at the address.

### 4.2 the `novalidate` attribute

Every form in this style carries `novalidate` and does its own checking. The reason is the copy: a browser's
native bubble says `Please fill out this field.` and this style's voice would say
`Choose an arrival date, or write to the house instead.`

### 4.3 the server is the real validator

The script is a courtesy. The server checks the same five rules and answers with a 200 and a sentence, never a
400 page. If the server fails, the form shows one inline alert and keeps every value the visitor typed.

---

## 5 · error copy

### 5.1 the sentence bank

| field | the error |
|---|---|
| arrival date | `Choose an arrival date, or write to the house instead.` |
| email | `That email address does not look complete.` |
| guests | `Six is the minimum for the room; twenty is the terrace's limit.` |
| address | `A street or a postcode helps the surveyor quote without asking twice.` |
| what | `Tell us what it is, even in one sentence.` |
| budget | `Choose a range, or Not sure yet.` |
| consent | `Tick the box, or write to the house instead.` |
| server down | `The enquiry was not sent. The house is reachable by email until this is fixed.` |
| rate limited | `That is the third enquiry in an hour. The house has them all and will reply to the first.` |

### 5.2 the four rules of error copy

1. The fix is in the sentence: `does not look complete` implies a missing part.
2. The alternative is offered once: `or write to the house instead`.
3. The word `invalid`, `error` and `oops` never appears.
4. The length is one sentence, under eighteen words.

### 5.3 the copy that is banned

| banned | why |
|---|---|
| `Invalid input.` | names the fault without the fix |
| `This field is required.` | the asterisk and `required` already said it |
| `Please enter a valid email address.` | it repeats the label and says nothing |
| `Something went wrong.` | which thing? |
| `Error 422: unprocessable entity.` | a status code on a page about a dinner |
| `Oops! Try again!` | exclamation marks and no information |

---

## 6 · the states table

| state | border | background | text | ring | where in css |
|---|---|---|---|---|---|
| default | `--input-border` (`--lx-rule`) | transparent | `--fg` | none | `.input` |
| hover | `--line-2` (gold) | transparent | `--fg` | none | `.input:hover` |
| focus | `--accent` | transparent | `--fg` | 2px `--accent`, 3px offset | `.input:focus-visible` |
| invalid | `--danger` | transparent | `--fg` | focus rule | `[aria-invalid="true"]` |
| disabled | `--input-border` | `--bg-2` | 60% opacity | none | `.input[disabled]` |
| read-only | `--input-border` | `--bg-2` | `--fg-2` | focus rule | `.input[readonly]` |

### 6.1 the states that are missing on purpose

| state | why it is not there |
|---|---|
| success green border | a green border around a correct field is noise |
| a yellow "warning" field | there is no such thing as a warning field |
| a focused field with a shadow | no shadows in this style |
| an invalid field that shakes | motion never accompanies an error |

### 6.2 read-only versus disabled

A disabled input cannot be focused, so a screen reader user may skip it entirely — and a visitor cannot copy an
invoice number out of it. A read-only input can be focused and copied:

```html
<div class="field">
  <label class="field__label" for="ref">Reference</label>
  <input class="input" type="text" id="ref" name="ref" value="OR-24-114" readonly>
  <p class="field__hint" id="ref-hint">Given by the workshop. Not editable.</p>
</div>
```

---

## 7 · the multi-step form

Three steps is the maximum and each step is a screen of its own. Never a horizontal wizard with a number badge
for every field.

### 7.1 the step heading, using `.steps`

```html
<ol class="steps grid grid-3" style="margin-bottom:40px">
  <li class="is-done"><b>Step one</b><strong>Who you are</strong></li>
  <li class="is-current" aria-current="step"><b>Step two</b><strong>What you need</strong></li>
  <li><b>Step three</b><strong>Where to reply</strong></li>
</ol>
```

`.steps li.is-current` turns the top rule to the accent colour and `.is-done` to `--ok`. The current step also
carries `aria-current="step"` so a screen reader knows where it is.

### 7.2 the three screens

| step | fields | why it is this step |
|---|---|---|
| one · who you are | name, role | the easiest question first |
| two · what you need | the substantive question, the budget | the one that needs a minute |
| three · where to reply | email, note, the consent line | the shortest, so the form ends fast |

### 7.3 the buttons

```html
<div class="card__foot">
  <button class="btn btn--quiet" type="button" data-back>Back</button>
  <button class="btn btn--primary" type="submit">Send the enquiry</button>
</div>
```

One quiet back button, one primary forward. No `Next →` arrow, no step counter in the button label.

### 7.4 the rule for a multi-step form

A multi-step form is justified only when the *questions* are genuinely different in kind — a membership, a
commission, a survey. A booking with five fields is one screen; splitting it into three is a progress bar in
search of a reason.

---

## 8 · file and image upload

### 8.1 the markup

```html
<div class="field">
  <label class="field__label" for="drawing">A photograph or a drawing</label>
  <input class="input" type="file" id="drawing" name="drawing" accept="image/*,.pdf"
         aria-describedby="drawing-hint">
  <p class="field__hint" id="drawing-hint">One file, up to 8MB. A phone photograph is enough.</p>
</div>
```

### 8.2 the rules

| rule | why |
|---|---|
| no drop zone | a dashed rectangle with an icon is a file manager, not a form |
| one file | a multi-file uploader belongs in an app |
| a stated limit | `up to 8MB`, in the hint |
| a stated format | `accept="image/*,.pdf"` and a sentence naming the same |
| the filename is shown after choosing | the visitor needs to know which file was attached |

### 8.3 the chosen filename, in plain text

```html
<p class="t-sm" id="drawing-name" aria-live="polite"></p>
```

```js
const file = document.getElementById('drawing');
const out  = document.getElementById('drawing-name');
if (file && out) {
  file.addEventListener('change', () => {
    out.textContent = file.files.length ? 'Attached: ' + file.files[0].name : '';
  });
}
```

---

## 9 · dates and times

### 9.1 the four date inputs

| input | type | hint |
|---|---|---|
| a night | `date` | `The first night you would like.` |
| a deadline | `date` | `Twelve weeks is the usual lead.` |
| a time | `time` | `Between 18:00 and 22:00.` |
| a month | `month` | `We reply inside the month you pick.` |

### 9.2 the min and max attributes

```html
<input class="input" type="date" id="date" name="date" min="2027-01-05" max="2027-06-30" required>
```

`min` is the first *bookable* date, not today. A date picker that lets a visitor choose a night the house is
closed is a bug, and the closure table is the source for both.

### 9.3 never a custom calendar

A hand-built date picker is six hundred lines of code and a keyboard trap. The browser's `<input type="date">`
has a native picker on every phone, a text fallback, and a screen reader story that is already tested.

### 9.4 the date format in output

| place | format |
|---|---|
| an input value | `2027-03-14` |
| a confirmation | `Sunday, 14 March` |
| a record | `14 March 2027` |
| an email | `14 March` |

---

## 10 · the form summary and focus

### 10.1 when to use a summary

| fields in the form | summary? |
|---|---|
| 3–5 | no: the first invalid field gets focus and the error sits under it |
| 6–12 | yes, when more than one field is wrong |
| 13+ | always |

### 10.2 the summary

```html
<div class="form-summary" role="alert" tabindex="-1" id="form-summary" hidden>
  <h3>Two things to fix</h3>
  <ul>
    <li><a href="#email">The email address does not look complete.</a></li>
    <li><a href="#date">Choose an arrival date, or write to the house instead.</a></li>
  </ul>
</div>
```

### 10.3 the script

```js
function showSummary(errors) {
  const box  = document.getElementById('form-summary');
  const list = box.querySelector('ul');
  box.querySelector('h3').textContent = errors.length === 1 ? 'One thing to fix' : errors.length + ' things to fix';
  list.innerHTML = '';
  errors.forEach(({ id, message }) => {
    const li = document.createElement('li');
    const a  = document.createElement('a');
    a.href = '#' + id;
    a.textContent = message;
    li.appendChild(a);
    list.appendChild(li);
  });
  box.hidden = false;
  box.focus();
}
```

---

## 11 · the submit pipeline

### 11.1 the seven steps

| step | what happens | what the visitor sees |
|---|---|---|
| 1 | validate the fields | nothing yet |
| 2 | if invalid, show errors, focus the first | an error under a field, or a summary |
| 3 | set the button `aria-busy="true"` | a spinner in the button, the label stays |
| 4 | send the request | the spinner |
| 5 | on success, replace the form with an inline alert | a sentence that says what happens next |
| 6 | on failure, keep the values, show one alert | a sentence that says what to do |
| 7 | in both cases, move focus to the message | the reader lands on the outcome |

### 11.2 the complete script

```js
(function () {
  const form = document.getElementById('enquiry');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  const errorBox = form.querySelector('.field__error');

  const rules = [
    { el: form.elements.email, test: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v),
      message: 'That email address does not look complete.' },
    { el: form.elements.arrive, test: (v) => Boolean(v),
      message: 'Choose an arrival date, or write to the house instead.' }
  ];

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    let firstInvalid = null;

    rules.forEach(({ el, test, message }) => {
      if (!el) return;
      const ok = test(el.value.trim());
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = { el, message };
    });

    if (firstInvalid) {
      if (errorBox) { errorBox.textContent = firstInvalid.message; errorBox.classList.add('is-shown'); }
      firstInvalid.el.focus();
      return;
    }

    button.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(res.status);
      const ok = document.createElement('div');
      ok.className = 'alert alert--ok';
      ok.setAttribute('role', 'status');
      ok.setAttribute('tabindex', '-1');
      ok.innerHTML = '<div><p><strong>Thank you.</strong> The house has your dates and will reply by email within a day.</p></div>';
      form.replaceWith(ok);
      ok.focus();
    } catch (err) {
      if (errorBox) {
        errorBox.textContent = 'The enquiry was not sent. The house is reachable by email until this is fixed.';
        errorBox.classList.add('is-shown');
      }
    } finally {
      button.setAttribute('aria-busy', 'false');
    }
  });
})();
```

### 11.3 the three traps

| trap | what happens | fix |
|---|---|---|
| `preventDefault` on a form with no action | the enquiry goes nowhere | give the form a real `action` |
| a disabled submit during the request | the visitor loses the button and gets no feedback | `aria-busy` instead |
| replacing the form loses the values | a retry starts from zero | only replace on success |

---

## 12 · the accessibility checklist

1. every input has an `id`, and a `<label for>` points at it.
2. every input has a `name`, so the form can be posted.
3. every select has a label; every fieldset has a legend.
4. every button has a `type`; the submit is `type="submit"`.
5. every hint has an `id` and is in `aria-describedby`.
6. every error has an `id`, is in `aria-describedby`, and is announced by `role="alert"`.
7. `aria-invalid` is set on the field, not only the message.
8. the required fields carry `required`, not an asterisk alone.
9. focus moves to the first invalid field, or to the summary.
10. the form's success message is `role="status"` and takes focus.
11. the honeypot is `sr-only`, `aria-hidden`, and `tabindex="-1"`.
12. the form works with autofill: `autocomplete` on name and email.
13. the form has no time limit and no captcha.

---

## 13 · the CSS a project usually adds

All six rules read from tokens and belong in a page layer, not in `components.css`.

```css
/* 1 · a tighter field row on a wide card */
.form-tight .field-row{ gap: var(--sp-3); }

/* 2 · a read-only field that is visibly read-only */
.input[readonly]{ background: var(--bg-2); color: var(--fg-2); }

/* 3 · the required marker */
.req{ color: var(--danger); margin-left: 2px; }

/* 4 · a field group with a rule above it */
.form-group{ border-top: 1px solid var(--line); padding-top: var(--sp-4); }
.form-group > legend{ font-family: var(--font-label); font-size: var(--fs-label);
  letter-spacing: var(--label-tracking); text-transform: uppercase; color: var(--muted); }

/* 5 · the consent line, set apart */
.form-consent{ border-top: 1px solid var(--line); padding-top: var(--sp-4); }

/* 6 · an invalid field that keeps its focus ring */
.input[aria-invalid="true"]:focus-visible{ outline-color: var(--danger); }
```

### 13.1 what a page layer may never contain

- a raw hex, a shadow, a radius above 2px
- `outline: none` without a `:focus-visible` replacement
- a `transition` outside a reduced-motion query, if it moves anything but colour
- a font-size below 15px for a hint, or below 16px for a label
- a second token sheet
