# Forms atlas · editorial

Forms in this style are paper forms set in a magazine: a label above the line, the input as a ruled field, an error in words underneath, and one action at the foot. No floating labels, no placeholder-only inputs, no rounded pills, no shadowed cards.

Everything here uses `.field`, `.input`, `.textarea`, `.select`, `.check`, `.switch`, `.search`, `.alert`, `.btn` from `components.css`.

---

## 1. The anatomy of one field

```html
<div class="field">
  <label class="field__label" for="nl-email">Email address<span class="req" aria-hidden="true">*</span></label>
  <input class="input" id="nl-email" name="email" type="email" autocomplete="email" required aria-describedby="nl-hint">
  <p class="field__hint" id="nl-hint">Sent on Thursdays at 07:00. Unsubscribe link in every one.</p>
</div>
```

| part | class | voice | notes |
|---|---|---|---|
| label | `.field__label` | Inter 1rem 500, ink | above the input, always, even when empty-looking |
| required mark | `.req` | crimson asterisk | `aria-hidden` because `required` already announces it |
| input | `.input` | Source Serif 1.125rem | 44px minimum height, 2px radius |
| hint | `.field__hint` | Inter 13px muted | what the field is for, before the error |
| error | `.field__error` | Inter 13px danger | only after a failed submit, wired with `aria-describedby` |
| action | `.btn` | one primary per form | inside the form, at the foot, left aligned |

Rules that hold across the atlas:

1. A label is never a placeholder. If a form needs a placeholder as well, it repeats the format, not the name: `name@example.com`.
2. One column. A two-column `.field-row` is only for genuinely paired values (first and last name; city and postcode).
3. The hint sits above the error in the DOM so the error can replace nothing and push nothing.
4. The error text says what to do, not that the reader failed.
5. On submit failure, focus moves to a summary at the top of the form, which links down to each faulty field.
6. The submit button's label is the outcome: "Start print", "Send the letter", "Post the correction".
7. `autocomplete` attributes are set on every field a browser can fill.
8. A field is never disabled because of a validation error. Disabled means "you cannot use this", never "you made a mistake".

---

## 2. Text input types, keyboards and autofill

| field | type | autocomplete | inputmode | mobile keyboard |
|---|---|---|---|---|
| Email address | `email` | `email` | — | @ and . on the primary layer |
| Name | `text` | `name` | — | words |
| City | `text` | `address-level2` | — | words |
| Postcode | `text` | `postal-code` | `text` | capitals, no autocorrect |
| House number | `text` | `address-line1` | — | numbers then letters |
| Phone | `tel` | `tel` | `tel` | dial pad |
| Card number | `text` | `cc-number` | `numeric` | digits |
| Note count | `text` | — | `numeric` | digits |
| Search | `search` | — | — | search key |
| URL for a pitch | `url` | `url` | `url` | .com key |

```html
<div class="field-row">
  <div class="field">
    <label class="field__label" for="f-first">First name</label>
    <input class="input" id="f-first" name="first" type="text" autocomplete="given-name" required>
  </div>
  <div class="field">
    <label class="field__label" for="f-last">Last name</label>
    <input class="input" id="f-last" name="last" type="text" autocomplete="family-name" required>
  </div>
</div>
```

Never split a postcode into two boxes on the web. One box, `autocomplete="postal-code"`, and let the reader type it as they know it.

---

## 3. Textarea, with a character count

Letter submissions and corrections use a textarea with a count in the hint line. The count is announced politely and never turns crimson until the limit is exceeded.

```html
<div class="field">
  <label class="field__label" for="letter-text">Your letter</label>
  <textarea class="textarea" id="letter-text" name="letter" rows="6" maxlength="150" required aria-describedby="letter-hint letter-count"></textarea>
  <p class="field__hint" id="letter-hint">Letters run to 150 words. We edit for length and certainty.</p>
  <p class="t-xs t-muted" id="letter-count" data-count-for="letter-text" role="status">0 of 150 words</p>
</div>
```

```css
.textarea{min-height:140px;line-height:1.55}
[data-count-for].is-over{color:var(--danger)}
```

Word count script, in full, because counting words is not counting characters:

```js
document.querySelectorAll('[data-count-for]').forEach((out) => {
  const field = document.getElementById(out.dataset.countFor);
  const max = Number(field.getAttribute('maxlength')) || 150;
  const update = () => {
    const words = field.value.trim().split(/\s+/).filter(Boolean).length;
    out.textContent = words + ' of ' + max + ' words';
    out.classList.toggle('is-over', words > max);
  };
  field.addEventListener('input', update);
  update();
});
```

---

## 4. Select and the custom issue switcher

The native select is kept. It is set in Source Serif, 44px tall, 2px radius, with the platform arrow. A custom listbox is only justified when options need a second line of description.

```html
<div class="field">
  <label class="field__label" for="plan-select">Plan</label>
  <select class="select" id="plan-select" name="plan" required>
    <option value="">Choose a plan</option>
    <option value="digital">Digital · £4 a month</option>
    <option value="print">Print and digital · £36 a year</option>
    <option value="inst">Institution · £180 a year</option>
  </select>
  <p class="field__hint">Institutions are invoiced; the other two are paid by card or direct debit.</p>
</div>
```

```css
.select{min-height:var(--ctl-h);padding:10px 14px;border:1px solid var(--line-2);background:var(--bg);color:var(--fg)}
.select:focus-visible{border-color:var(--accent)}
```

Never put a placeholder `<option value="">` in a list that is not required; give the field a default that is a real value.

---

## 5. Checkboxes, radios and switches

| control | class | use | never |
|---|---|---|---|
| checkbox | `.check` | multiple independent choices, consent | a single yes/no where a switch reads better |
| radio group | `.radio-group` | one of two to five | one of eight, which is a select |
| switch | `.switch` | a setting that applies immediately | a form choice that needs a submit |

```html
<fieldset>
  <legend>Where should issues be posted?</legend>
  <div class="radio-group">
    <label class="check"><input type="radio" name="delivery" value="uk" checked><span class="check__text">United Kingdom<span class="t-xs t-muted">Included in £36</span></span></label>
    <label class="check"><input type="radio" name="delivery" value="eu"><span class="check__text">Mainland Europe<span class="t-xs t-muted">£44 a year, at cost</span></span></label>
    <label class="check"><input type="radio" name="delivery" value="row"><span class="check__text">Rest of the world<span class="t-xs t-muted">£52 a year, at cost</span></span></label>
  </div>
</fieldset>
```

```html
<fieldset>
  <legend>Letters to the editor</legend>
  <label class="check"><input type="checkbox" name="consent" value="edit" checked><span class="check__text">You may edit my letter for length and certainty.</span></label>
  <label class="check"><input type="checkbox" name="consent" value="publish" required><span class="check__text">You may publish it with my name and city.<span class="t-xs t-muted">We never publish an address.</span></span></label>
</fieldset>
```

A consent checkbox is never pre-ticked unless it is an editorial note the publication already applies to all letters. A marketing checkbox is never pre-ticked at all.

```html
<label class="switch">
  <input type="checkbox" role="switch" id="thu-letter" checked>
  <span class="switch__track" aria-hidden="true"></span>
  <span>Send the Thursday letter</span>
</label>
```

---

## 6. Search: page search and archive search

Two different jobs. Page search submits a query; archive search filters in place and announces the count.

```html
<form class="search" role="search" action="search.html" method="get">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
  <label class="sr-only" for="site-q">Search this publication</label>
  <input class="input" id="site-q" name="q" type="search" placeholder="Title, author or issue">
</form>
```

```html
<div class="search" style="max-width:320px">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
  <label class="sr-only" for="arc-q">Filter the archive</label>
  <input class="input" id="arc-q" type="search" placeholder="Winter, steel, bus" data-archive-search aria-describedby="arc-count">
</div>
<p class="t-sm t-muted" id="arc-count" role="status" data-archive-count>7 issues in the archive</p>
```

```css
.search .input{padding-left:40px}
.search .icon{color:var(--muted)}
input[type="search"]::-webkit-search-cancel-button{filter:grayscale(1)}
```

The filter itself is pattern 11 in `scripts-advanced.md`. Its behaviour: case-insensitive match on title, issue number and `data-keywords`; empty state replaces the grid with a sentence and a reset button; count is announced through `role="status"`.

---

## 7. Error handling: the summary and the wiring

On a failed submit the form shows a summary at the top, moves focus to it, and each field carries its own inline message.

```html
<div class="form-summary" role="alert" tabindex="-1" data-summary hidden>
  <h3>There are two problems with this form</h3>
  <ul>
    <li><a href="#sub-email">Email address: that address is missing the part after the @.</a></li>
    <li><a href="#sub-postcode">Postcode: enter five characters, for example SR1 1AA.</a></li>
  </ul>
</div>
```

```html
<div class="field is-invalid">
  <label class="field__label" for="sub-email">Email address</label>
  <input class="input" id="sub-email" name="email" type="email" aria-invalid="true" aria-describedby="sub-email-msg" value="r.sen@evenmag">
  <p class="field__error is-shown" id="sub-email-msg">That address is missing the part after the @.</p>
</div>
```

| rule | detail |
|---|---|
| timing | validate on submit, re-validate on blur after the first submit |
| never | validate on every keystroke; it scolds a reader mid-word |
| first field | focus moves to the summary, not to the first input |
| wiring | `aria-invalid="true"` plus `aria-describedby` pointing at the message id |
| colour | the message is `--danger`; the input border is `--danger`; no red background |
| wording | what to do: "enter five characters, for example SR1 1AA" |

### 7.1 Error copy library

| situation | never write | write |
|---|---|---|
| empty required field | "This field is required" | "Enter the email address we should send the letter to." |
| email missing part | "Invalid email" | "That address is missing the part after the @." |
| postcode too short | "Invalid postcode" | "Enter five characters, for example SR1 1AA." |
| word count over | "Too long" | "This letter is 212 words. Cut it to 150 to send it." |
| card expired | "Payment failed" | "That card expired in 2024. Try the one you used last time." |
| server error | "Something went wrong" | "The form did not save. Nothing was lost; press send again." |
| rate limited | "Error 429" | "Three attempts in a minute. Wait sixty seconds and try once more." |

---

## 8. The six field states

| state | visual | attribute | assistive tech |
|---|---|---|---|
| default | 1px `--line-2` border, transparent background | — | label and hint |
| hover | border `--line-2`, unchanged | — | — |
| focus | 2px crimson outline, offset 2px | `:focus-visible` | announced on focus |
| invalid | 1px `--danger` border, message shown | `aria-invalid="true"` | "invalid entry", message read |
| disabled | opacity .6, `--bg-2` fill | `disabled` | "dimmed" / unavailable |
| readonly | no border, tonal background, text selectable | `readonly` | "read only" |

```css
.input[readonly]{background:var(--bg-2);border-color:var(--line);color:var(--fg-2)}
.input[disabled]{opacity:.6;cursor:not-allowed;background:var(--bg-2)}
```

A disabled submit button is allowed only with a visible reason in the hint line: "Fill in the address to continue".

---

## 9. Ten form patterns with full markup

### 9.1 Newsletter signup, one field

```html
<form class="stack" action="subscribe.html" method="get" novalidate>
  <div class="field">
    <label class="field__label" for="p-nl">Email address</label>
    <input class="input" id="p-nl" name="email" type="email" autocomplete="email" required aria-describedby="p-nl-hint">
    <p class="field__hint" id="p-nl-hint">The Thursday letter, 07:00, about 600 words.</p>
  </div>
  <button class="btn btn--primary" type="submit">Send me the letter</button>
</form>
```

### 9.2 Corrections form, two fields and a select

```html
<form class="stack" action="corrections.html" method="post" novalidate>
  <div class="field">
    <label class="field__label" for="c-url">Address of the article</label>
    <input class="input" id="c-url" name="article" type="url" autocomplete="url" required aria-describedby="c-url-hint">
    <p class="field__hint" id="c-url-hint">Paste the address from your browser.</p>
  </div>
  <div class="field">
    <label class="field__label" for="c-kind">What needs correcting?</label>
    <select class="select" id="c-kind" name="kind" required>
      <option value="">Choose one</option>
      <option value="fact">A fact or a number</option>
      <option value="name">A name or a title</option>
      <option value="quote">A quotation</option>
      <option value="context">Missing context</option>
    </select>
  </div>
  <div class="field">
    <label class="field__label" for="c-note">What is wrong, and what is right?</label>
    <textarea class="textarea" id="c-note" name="note" rows="5" required aria-describedby="c-note-hint"></textarea>
    <p class="field__hint" id="c-note-hint">If you have the document, say where it is held and we will look.</p>
  </div>
  <button class="btn btn--primary" type="submit">Send the correction</button>
</form>
```

### 9.3 Address form for print delivery

```html
<form class="stack" action="checkout.html" method="post" novalidate>
  <div class="field">
    <label class="field__label" for="a-name">Full name</label>
    <input class="input" id="a-name" name="name" type="text" autocomplete="name" required>
  </div>
  <div class="field">
    <label class="field__label" for="a-line1">Address</label>
    <input class="input" id="a-line1" name="line1" type="text" autocomplete="address-line1" required>
  </div>
  <div class="field">
    <label class="field__label" for="a-line2">Flat or building name <span class="t-xs t-muted">(optional)</span></label>
    <input class="input" id="a-line2" name="line2" type="text" autocomplete="address-line2">
  </div>
  <div class="field-row">
    <div class="field">
      <label class="field__label" for="a-city">Town or city</label>
      <input class="input" id="a-city" name="city" type="text" autocomplete="address-level2" required>
    </div>
    <div class="field">
      <label class="field__label" for="a-post">Postcode</label>
      <input class="input" id="a-post" name="postcode" type="text" autocomplete="postal-code" autocapitalize="characters" required>
    </div>
  </div>
  <button class="btn btn--primary" type="submit">Post four issues</button>
</form>
```

### 9.4 Submissions form with a file field

```html
<form class="stack" action="submissions.html" method="post" enctype="multipart/form-data" novalidate>
  <div class="field">
    <label class="field__label" for="s-name">Your name</label>
    <input class="input" id="s-name" name="name" type="text" autocomplete="name" required>
  </div>
  <div class="field">
    <label class="field__label" for="s-kind">What are you sending?</label>
    <select class="select" id="s-kind" name="kind" required>
      <option value="">Choose one</option>
      <option value="feature">A feature pitch</option>
      <option value="review">A review</option>
      <option value="photos">Photographs</option>
      <option value="letter">A letter</option>
    </select>
  </div>
  <div class="field">
    <label class="field__label" for="s-file">File <span class="t-xs t-muted">(PDF or DOCX, under 8 MB)</span></label>
    <input class="input" id="s-file" name="file" type="file" accept=".pdf,.docx" aria-describedby="s-file-hint">
    <p class="field__hint" id="s-file-hint">Ten frames of photography, captioned in the file name.</p>
  </div>
  <button class="btn btn--primary" type="submit">Send the pitch</button>
</form>
```

### 9.5 Sign-in, two fields and one link

```html
<form class="stack" action="account.html" method="post" novalidate>
  <div class="field">
    <label class="field__label" for="si-email">Email address</label>
    <input class="input" id="si-email" name="email" type="email" autocomplete="username" required>
  </div>
  <div class="field">
    <label class="field__label" for="si-pass">Password</label>
    <input class="input" id="si-pass" name="password" type="password" autocomplete="current-password" required>
    <p class="field__hint"><a href="reset.html">Forgotten the password?</a></p>
  </div>
  <button class="btn btn--primary btn--block" type="submit">Sign in</button>
</form>
```

### 9.6 Inline input group: email plus button

```html
<div class="input-group" style="max-width:440px">
  <label class="sr-only" for="ig-email">Email address</label>
  <input class="input" id="ig-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" required>
  <button class="btn btn--primary" type="submit">Join</button>
</div>
```

The placeholder carries the format; the visible label is supplied by the section heading above it. The `.sr-only` label is required.

### 9.7 Gift subscription with a message

```html
<form class="stack" action="gift.html" method="post" novalidate>
  <div class="field">
    <label class="field__label" for="g-to">Their email address</label>
    <input class="input" id="g-to" name="recipient" type="email" autocomplete="off" required aria-describedby="g-to-hint">
    <p class="field__hint" id="g-to-hint">They get the first issue and one line saying who sent it.</p>
  </div>
  <div class="field">
    <label class="field__label" for="g-note">A line for the card <span class="t-xs t-muted">(optional, 60 characters)</span></label>
    <input class="input" id="g-note" name="note" type="text" maxlength="60">
  </div>
  <label class="switch"><input type="checkbox" role="switch" name="delay" checked><span class="switch__track" aria-hidden="true"></span><span>Start with the next issue in June</span></label>
  <button class="btn btn--primary" type="submit">Send the gift</button>
</form>
```

### 9.8 Cancellation, with the reason as optional

```html
<form class="stack" action="account.html" method="post" novalidate>
  <div class="field">
    <label class="field__label" for="x-why">Why are you cancelling? <span class="t-xs t-muted">(optional)</span></label>
    <select class="select" id="x-why" name="reason">
      <option value="">Prefer not to say</option>
      <option value="cost">£36 is more than I spend on magazines</option>
      <option value="move">I am moving abroad</option>
      <option value="time">I have not read the last two issues</option>
      <option value="other">Something else</option>
    </select>
  </div>
  <div class="btn-row">
    <button class="btn btn--danger" type="submit">Cancel after the issue on press</button>
    <a class="btn btn--secondary" href="account.html">Keep the subscription</a>
  </div>
</form>
```

### 9.9 Search filters for the archive, as a fieldset of checkboxes

```html
<form class="filters" aria-label="Filter the archive">
  <fieldset>
    <legend class="t-label">Department</legend>
    <label class="check"><input type="checkbox" name="dept" value="features"><span class="check__text">Features</span></label>
    <label class="check"><input type="checkbox" name="dept" value="reviews"><span class="check__text">Reviews</span></label>
    <label class="check"><input type="checkbox" name="dept" value="letters"><span class="check__text">Letters</span></label>
  </fieldset>
  <button class="btn btn--secondary btn--sm" type="reset">Clear filters</button>
</form>
```

```css
.filters{display:flex;flex-direction:column;gap:var(--sp-4);border:1px solid var(--line);border-radius:var(--radius-panel);padding:var(--sp-4)}
.filters fieldset{display:flex;flex-direction:column;gap:0}
.filters legend{margin-bottom:var(--sp-2)}
```

### 9.10 A single action with confirmation inline

```html
<form class="row-between" data-confirm-form>
  <p class="t-sm t-fg2">Mark all seven issues as read.</p>
  <button class="btn btn--secondary" type="submit" data-confirm-label="Mark them read" data-confirm-ask="Mark all seven?">Mark as read</button>
</form>
```

The two-step confirmation lives in pattern 10 of `scripts-advanced.md`: the first press changes the label and reveals a quiet cancel, the second press submits. No modal for a one-line action.

---

## 10. Form checklist

| check | pass |
|---|---|
| every input has an `id` and a `<label for>` (or `.sr-only` label inside an input group) | yes |
| no input relies on a placeholder instead of a label | yes |
| `type`, `autocomplete` and `inputmode` set for mobile | yes |
| required fields marked with `required` and a visible mark | yes |
| errors wired with `aria-invalid` and `aria-describedby` | yes |
| summary `role="alert"` with focus on failure | yes |
| one primary action; a secondary is never the same weight | yes |
| submit button label names the outcome | yes |
| no field disabled because of validation | yes |
| consent checkboxes not pre-ticked | yes |
| word counts announced politely | yes |
| form usable at 320px: one column, 44px targets | yes |
| every control passes 200% zoom without clipping | yes |
