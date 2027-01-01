# Accessibility atlas · the working reference for the luxe style

> Part of the luxe skill. `references/accessibility.md` is the summary; this atlas is the working version,
> with markup for each pattern and a checklist at the end of every section.
> The two facts that shape everything here: **gold #b08d57 on ivory is 2.75:1**, and **Cormorant Garamond has a
> small x-height and hairline stems**, so its size floor is 19px.

## Contents

| section | subject |
|---|---|
| 1 · the numbers | every pair, every threshold |
| 2 · the skip link and the landmarks | the page's first four tab stops |
| 3 · headings | one h1, and the order of the rest |
| 4 · links and buttons | which is which, and the names |
| 5 · images and plates | alt text, decorative, figures |
| 6 · the ornament and the drawing | aria-hidden and role=img |
| 7 · tables | caption, scope, dots, scroll |
| 8 · forms | label, hint, error, summary, focus |
| 9 · status messages | live regions, toasts, alerts |
| 10 · dialogs and menus | focus trap, return, Escape |
| 11 · tabs and accordions | the keyboard scripts |
| 12 · motion | the reduced-motion contract |
| 13 · zoom and reflow | 200% and 400% |
| 14 · focus visibility | two rings, one rule |
| 15 · colour independence | every colour has a word |
| 16 · the whole-page checklist | forty lines |

---

## 1 · the numbers

| pair | ratio | verdict | allowed use |
|---|---|---|---|
| ink on ivory | 16.1:1 | AAA | everything |
| ink-2 on ivory | 9.3:1 | AAA | lede, card body |
| muted on ivory | 5.2:1 | AA | labels, hints, captions |
| gold-ink on ivory | 5.4:1 | AA | links, accent text, focus ring |
| gold on ivory | 2.75:1 | fail | hairlines, ornament, large display only |
| ivory on green | 11.99:1 | AAA | band text |
| gold-on-green on green | 6.4:1 | AA | band label and lede |
| gold on green | 4.0:1 | AA large only | never at 10.5px |
| ok on ivory | 5.1:1 | AA | a status word |
| warn on ivory | 5.3:1 | AA | a status word |
| danger on ivory | 6.7:1 | AA | errors |
| muted on ivory-2 | 4.7:1 | AA | labels on a panel |
| gold on ivory-2 | 2.5:1 | fail | a hairline only |

### 1.1 the three thresholds

| threshold | who it applies to |
|---|---|
| 3:1 | large text (24px, or 18.66px bold — not this style), UI boundaries, focus indicators |
| 4.5:1 | all text below 24px, labels, hints, links |
| 7:1 | AAA; the style reaches it for ink and lede without trying |

### 1.2 the opacity rule

Opacity lowers contrast in a way the tokens do not record. A label at `opacity: .7` is no longer `--muted` in
the ledger. Never fade text; choose the token.

### 1.3 the section checklist

- every text colour is one of the measured tokens
- gold appears only as a hairline, an ornament, or at display size
- no text is faded with opacity
- no colour carries meaning alone

---

## 2 · the skip link and the landmarks

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav">…</header>
<main id="main">…</main>
<footer class="footer">…</footer>
```

| element | landmark | rule |
|---|---|---|
| `<header>` | banner | one per page, holds the nav |
| `<nav aria-label="Primary">` | navigation | one labelled primary nav; a second nav gets a second label |
| `<main id="main">` | main | one per page, the skip link's target |
| `<footer>` | contentinfo | one per page |

### 2.1 the skip link's CSS

```css
.skip-link{
  position: absolute;
  left: 8px;
  top: -60px;
  z-index: 100;
  background: var(--bg);
  color: var(--fg);
  border: 1px solid var(--line-2);
  padding: 8px 14px;
  transition: top var(--dur-state) var(--ease-state);
}
.skip-link:focus{ top: 8px; }
```

It is in `tokens.css`. Never replace it with `display: none`: a hidden element cannot receive focus.

### 2.2 a second nav needs a name

```html
<nav class="container" aria-label="Breadcrumb">…</nav>
<nav aria-label="Pages">…</nav>
<nav aria-label="On this page">…</nav>
```

A screen reader lists landmarks by name; three navs all called "navigation" is three identical doors.

### 2.3 the section checklist

- a skip link is the first focusable element
- `<main id="main">` exists and is the target
- every `<nav>` has an `aria-label` when there is more than one
- the header and footer are landmarks, not `div`s

---

## 3 · headings

| rule | why |
|---|---|
| one `<h1>` per page | the page's name |
| no level skipped | a screen reader builds a table of contents from them |
| the `h1` says the promise, not the brand | the brand is the nav |
| a card's title is an `h3` inside a section with an `h2` | the level comes from the document, not the size |
| the label above a head is a `<p>`, never a heading | it is not a title |

### 3.1 the levels in practice

```html
<h1 id="hero-h">pieces that stay in the family</h1>          <!-- the page -->
  <h2 id="feat-h" class="t-h2">three small promises, kept</h2>  <!-- a section -->
    <h3 class="t-h3">A short schedule</h3>                      <!-- a card -->
  <h2 id="price-h" class="t-h2">free until it earns its keep</h2>
    <h2 class="card__title">March invoices</h2>                 <!-- hmm: see below -->
```

A card title inside a section is an `h3`. When a card is the section's only heading, the card title may be the
`h2` itself:

```html
<section class="container" aria-labelledby="inv-h">
  <div class="card">
    <h2 id="inv-h" class="card__title">March invoices</h2>
    <p class="card__meta">5 invoices · 3 clients on the free plan</p>
  </div>
</section>
```

### 3.2 the heading that is a label and a heading at once

A section head has a label and an `h2`. The label is a `<p class="t-label">`, not an `h3` — it is a category,
not a title.

### 3.3 the section checklist

- exactly one `h1`
- no level skipped
- every section has an accessible name (`aria-labelledby` or a heading inside)
- labels are paragraphs

---

## 4 · links and buttons

### 4.1 which is which

| it… | element |
|---|---|
| goes to another page or a fragment | `<a href>` |
| does something on this page | `<button type="button">` |
| submits a form | `<button type="submit">` |
| does something destructive | `<button type="button" class="btn--danger">` |

Never a `div` or `span` with a click handler. The validator fails a `<div onclick>` on purpose.

### 4.2 the names

| control | name | how |
|---|---|---|
| a text link | its words | no `aria-label` needed |
| an icon-only button | what it does | `aria-label="Add a client"` |
| a link with an arrow | its words | the arrow is `aria-hidden="true"` |
| a row action | the verb and the row | `Send reminder` not `Send` |
| a pagination link | `Next`, `1`, `2` | the current page is a `<span aria-current="page">` |

### 4.3 repeated link text

"Read more" repeated four times is four identical links. The fix is in the words:

```html
<!-- four links, each one heard on its own -->
<a href="#sandy">Read about the Sandy House <span aria-hidden="true">→</span></a>
<a href="#melres">Read about House in Melres <span aria-hidden="true">→</span></a>

<!-- or an sr-only qualifier, if the visible text must stay short -->
<a href="#sandy">Read more <span class="sr-only">about the Sandy House</span></a>
```

### 4.4 the target size

| control | height | pass |
|---|---|---|
| `.btn` | 48 | yes |
| `.btn--sm` | 34 | below 44; not alone in a row on mobile |
| `.input` | 48 | yes |
| `.icon-btn` | 44 | yes |
| `.pager a` | 36 | below 44; acceptable where it is the only control |
| a footer link | 20px of text plus 44px of padding | the line-height must reach 44 |

### 4.5 the section checklist

- links navigate, buttons act
- every icon-only control has an `aria-label`
- no repeated ambiguous link text
- touch targets reach 44px on mobile
- a `target="_blank"` link says so in its text or `title`

---

## 5 · images and plates

```html
<figure style="margin:0">
  <div class="plate plate--portrait">
    <img src="img/signet.webp" width="800" height="1000"
         alt="An 18k gold signet ring resting on a folded ivory cloth.">
  </div>
  <figcaption class="luxe-label" style="margin-top:12px">The Signet · hand engraved</figcaption>
</figure>
```

| image | alt |
|---|---|
| a piece, a room, a plate | a sentence: the object, then the setting |
| decorative | `alt=""` and nothing else |
| the logo in the nav | the house name, or `alt=""` if the name sits beside it |
| a chart | the message, plus the data in a table nearby |
| a drawing | the `aria-label` on the svg, alt on a figure |

### 5.1 the alt text rules

1. eight to twenty words, one sentence.
2. never "image of", "photo of", "picture of".
3. never a price, a claim or a call to action.
4. never the caption repeated.
5. a portrait: `Ines Varga at her desk, holding a print to the light.`
6. a building: `A stone house facing south, two storeys, shutters open.`
7. a product: `An 18k gold signet ring resting on a folded ivory cloth.`

### 5.2 decorative images

```html
<img src="img/rule-ornament.svg" width="320" height="12" alt="">
```

`alt=""` is not "missing alt": the validator requires the attribute to exist, and an empty string is a decision.

### 5.3 the dimension rule

Every `<img>` carries `width` and `height`, so the page does not shift. A layout shift is a 2.2.4 issue when it
moves a control the reader is reaching for.

### 5.4 the section checklist

- every image has an `alt` attribute
- decorative images take `alt=""`
- every image has `width` and `height`
- no text baked into an image
- no information only in an image

---

## 6 · the ornament and the drawing

```html
<div class="ornament" aria-hidden="true"><i></i></div>
```

| thing | markup |
|---|---|
| the decorative ornament | `aria-hidden="true"`, no role |
| the house mark as a logo | `<svg role="img" aria-label="Maison Or">` |
| an icon beside a word | `aria-hidden="true"` on the svg |
| an icon alone | `aria-label` on the button, `aria-hidden` on the svg |
| a plan or a section | `role="img"` and a sentence `aria-label` |

### 6.1 the rule for decorative svg

Every `<svg>` that is not information takes `aria-hidden="true"` and `focusable="false"` (the second is for
Internet Explorer, but it costs nothing):

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 5v14M5 12h14"/>
</svg>
```

### 6.2 the section checklist

- no unnamed svg
- the ornament is `aria-hidden`
- drawings carry `role="img"` and a sentence label
- decorative icons are hidden, named by their button

---

## 7 · tables

See `references/tables-atlas.md` for the twelve recipes. The fourteen lines that matter:

1. every table has a `<caption>`.
2. every column header has `scope="col"`.
3. a row that names itself takes `<th scope="row">`.
4. an empty action header takes a `<span class="sr-only">` word.
5. every `.dot` has an `.sr-only` word beside it.
6. the caption explains what the dots mean.
7. the scrolling wrapper is a named `region` with `tabindex="0"`.
8. no `display: block` on the table.
9. sorting carries `aria-sort` on the `th`.
10. an empty table is an `.empty` state.
11. a row action is a link or a button, never a clickable `tr`.
12. numbers carry `.num`.
13. one link per row.
14. a filter announces its count with `aria-live="polite"`.

---

## 8 · forms

### 8.1 the field, complete

```html
<div class="field is-invalid">
  <label class="field__label" for="email">Email</label>
  <input class="input" type="email" id="email" name="email" autocomplete="email" required
         aria-invalid="true" aria-describedby="email-hint email-error">
  <p class="field__hint" id="email-hint">One reply, from the house, not a newsletter.</p>
  <p class="field__error is-shown" id="email-error">That email address does not look complete.</p>
</div>
```

### 8.2 the eight rules

| rule | why |
|---|---|
| a visible `<label for>` above every control | a placeholder is not a label |
| a hint wired with `aria-describedby` | it stays true when an error appears |
| the error is a separate element with an id | it is announced and it can be pointed at |
| `aria-invalid="true"` on the control | the state, not only the message |
| focus the first invalid field on submit | otherwise nothing is announced |
| a summary for forms over six fields, focusable | so the reader can jump |
| the success message is `role="status"` and takes focus | it replaced the form |
| the busy button uses `aria-busy`, never `disabled` | a disabled button gives no feedback |

### 8.3 the fieldset

```html
<fieldset style="border:0;padding:0;margin:0">
  <legend class="field__label" style="margin-bottom:6px">Which report</legend>
  <div class="radio-group">
    <label class="check">
      <input type="radio" name="report" value="homebuyer" checked>
      <span class="check__text"><span>Homebuyer report, $520</span><small>Two hours, a rating per element.</small></span>
    </label>
  </div>
</fieldset>
```

A radio group needs a `<fieldset>` and a `<legend>`; a checkbox group does too; a single checkbox does not.

### 8.4 the section checklist

- every control has a label, a name and an id
- every hint and error is wired by `aria-describedby`
- every required field carries `required`, not an asterisk alone
- errors name the fix and the alternative
- focus goes to the first invalid field or the summary
- the form works with keyboard only, in order
- autocomplete is set on name, email, address
- no time limit and no captcha

---

## 9 · status messages

```html
<div class="alert alert--ok" role="status">
  <div><p><strong>Thank you.</strong> The house has your dates and will reply by email within a day.</p></div>
</div>
```

| message | role | where |
|---|---|---|
| a form's success | `status` | in place of the form |
| a form's failure | `alert` | above the form or the summary |
| a toast about an action | `status` | in `.toasts` |
| a filter's count | `status` | beside the filter, `aria-live="polite"` |
| a validation error under a field | `alert` on the error paragraph | below the field |

### 9.1 the rule of one message

One outcome, one message. A toast and an inline alert for the same submit is two readings of the same event.

### 9.2 the live region that is present before it is needed

A live region that is inserted at the same moment it gets text is often missed. Put the container in the DOM,
empty, and fill it:

```html
<div class="toasts" aria-live="polite" id="toasts"></div>
```

### 9.3 the section checklist

- a form outcome is an inline alert, not a toast
- live regions exist before they carry text
- one outcome, one message
- an alert never disappears on a timer

---

## 10 · dialogs and menus

### 10.1 the dialog

```html
<dialog class="dialog" id="cancel-dialog" aria-labelledby="cancel-title">
  <div class="dialog__head">
    <h2 class="dialog__title" id="cancel-title">Cancel the three reminders?</h2>
  </div>
  <div class="dialog__body">
    <p>The invoice stays open. Nothing else is sent until you restart the schedule by hand.</p>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Keep them</button>
    <button class="btn btn--danger" type="button" data-confirm>Cancel the reminders</button>
  </div>
</dialog>
```

| requirement | how |
|---|---|
| a name | `aria-labelledby` pointing at the title |
| a description, if the consequence is not obvious | `aria-describedby` pointing at the body |
| focus lands inside | `showModal()` does it |
| Escape closes | native |
| focus returns to the opener | one line of script |
| a close control | the quiet button, or an `X` with `aria-label="Close"` |

### 10.2 the menu

A menu is a disclosure: a button with `aria-expanded` and `aria-controls`, and a panel of links.

```html
<button class="btn btn--secondary btn--icon" type="button" id="menu-btn"
        aria-expanded="false" aria-controls="menu-panel" aria-label="Account">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg>
</button>
<div class="menu__panel" id="menu-panel" role="menu" hidden>
  <a class="menu__item" role="menuitem" href="settings.html">Settings</a>
  <a class="menu__item" role="menuitem" href="signout.html">Sign out</a>
</div>
```

Escape closes the menu and returns focus to the button; the three-line script is in
`references/scripts-advanced.md`.

### 10.3 the section checklist

- every dialog has a name and a close path
- focus returns to the opener
- Escape closes the dialog and the menu
- `aria-expanded` reflects the state
- a menu is not a navigation; a long list of links is a nav

---

## 11 · tabs and accordions

### 11.1 the tabs

```html
<div class="tabs" role="tablist" aria-label="Settings">
  <button class="tab" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1" type="button">Profile</button>
  <button class="tab" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" type="button" tabindex="-1">Billing</button>
</div>
<div class="tabpanel" role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">…</div>
<div class="tabpanel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>…</div>
```

| key | behaviour |
|---|---|
| Tab | moves into the tab list, then into the panel |
| ArrowLeft / ArrowRight | moves to the previous or next tab and selects it |
| Home / End | first or last tab |
| Space / Enter | selects, if selection does not follow focus |

The script is in `scripts-advanced.md`, pattern 1.

### 11.2 the accordion

`<details>` and `<summary>` are keyboard-accessible natively: Tab to the summary, Enter or Space to open. No
`aria-expanded` is needed because the element carries its own state. Do not add `role="button"`.

### 11.3 the section checklist

- tabs carry `role`, `aria-selected`, `aria-controls` and one tab stop
- panels carry `role="tabpanel"`, `aria-labelledby` and `tabindex="0"`
- the arrow keys work
- accordions are native `<details>`

---

## 12 · motion

| rule | value |
|---|---|
| the default | no motion: every animation sits in `prefers-reduced-motion: no-preference` |
| resting state | the element is complete without the animation |
| durations | 240ms state, 650ms enter, 160ms press |
| curves | `ease-out` and `cubic-bezier(.22,1,.36,1)` |
| no scroll-jacking | the reader's scroll is theirs |
| no autoplay | nothing moves without the reader |
| no flashing | a blinking dot is banned |
| the reduced-motion block | already in `tokens.css` and `components.css` |

### 12.1 what must still work with motion off

- the hero is visible
- a plate's hover state is still an underline or a ring
- a spinner is legible through its label
- a toast still appears
- an accordion still opens

### 12.2 the section checklist

- every animation is inside the no-preference query
- no resting `opacity: 0` outside the query
- nothing autoplays, flashes or scrolls by itself
- the page is complete with reduced motion on

---

## 13 · zoom and reflow

| zoom | behaves like | must |
|---|---|---|
| 200% | 640px | no horizontal scroll, no clipped text |
| 400% | 320px | no horizontal scroll on body; tables scroll in their wrapper |
| text-spacing overrides | — | the layout holds with double line-height |

### 13.1 the text-spacing override test

A user stylesheet may set these; the layout must not break:

```css
* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
  paragraph-spacing: 2em !important;
}
```

The two places this breaks in this style are the label tracking (which is already 0.28em, so it is fine) and a
button with a fixed height. `.btn` uses `min-height`, which is why the button grows instead of clipping.

### 13.2 the section checklist

- 200% zoom at 1280 is a 640 layout and it collapses
- 400% zoom is a 320 layout and the body does not scroll sideways
- no fixed-height text containers
- nothing is clipped when the reader's text spacing doubles

---

## 14 · focus visibility

```css
:focus-visible{
  outline: var(--focus-w) solid var(--accent);
  outline-offset: var(--focus-offset);
}
.green-band :focus-visible{ outline-color: var(--lx-ivory); }
```

| surface | ring colour | ratio |
|---|---|---|
| ivory, panel, card | `--accent` gold-ink | 5.4:1 |
| green band | `--lx-ivory` | 11.99:1 |
| a plate's link | `--accent` | passes around the frame |

### 14.1 the rule

Never `outline: none` without a `:focus-visible` replacement. The validator fails a stylesheet that removes the
outline with no replacement.

### 14.2 the section checklist

- the ring is 2px at 3px offset
- the ring is visible on every surface
- no `outline: none`
- `:focus-visible` is used, not `:focus`

---

## 15 · colour independence

| signal | colour | the word that carries it |
|---|---|---|
| status | ok / warn / danger | `Paid`, `Overdue`, `Failed` |
| availability | gold dot / green dot | `.sr-only` `taken` / `free` |
| current nav | gold hairline | `aria-current="page"` |
| invalid field | red border | the error sentence |
| selected tab | accent rule | `aria-selected` and ink text |
| required field | red asterisk | `required` |

### 15.1 the greyscale test

Print the page in greyscale, or desaturate the screenshot. Every state must still be legible:

- the dots become two greys and the words are still there
- the gold hairlines become light greys and the layout is unchanged
- the green band becomes a dark grey and the ivory text is still 11:1
- the red error is a darker grey and the sentence is still there

### 15.2 the section checklist

- every colour-coded state has a word or a shape
- a greyscale screenshot still reads
- no information in a hover only

---

## 16 · the whole-page checklist

Forty lines. Paste into a pull request, tick, ship.

### Structure

1. `<html lang>` is set to the page's language.
2. one `<h1>`, no level skipped.
3. `<main id="main">` exists.
4. the skip link is the first focusable element.
5. every `<nav>` has a name.
6. the footer is a `<footer>`.

### Text

7. body copy is 19px or larger.
8. no paragraph in `--muted`.
9. no gold text under 24px.
10. no text with `opacity` below 1.
11. the headline fits in three lines at 320.
12. paragraphs stay within 65ch.

### Links and buttons

13. links navigate, buttons act.
14. every button has a `type`.
15. every icon-only control has an `aria-label`.
16. no ambiguous repeated link text.
17. targets reach 44px on mobile.
18. focus is visible on every control, including in the green band.

### Images

19. every image has `alt`.
20. decorative images take `alt=""`.
21. every image has width and height.
22. no text inside a photograph.
23. drawings carry `role="img"` and a label.

### Tables

24. every table has a caption.
25. every column header has `scope`.
26. every dot has a `.sr-only` word.
27. a scrolling wrapper is a named, focusable region.
28. an empty table is an `.empty` state.

### Forms

29. every control has a visible label.
30. every hint is wired by `aria-describedby`.
31. every error is wired, announced and names the fix.
32. focus moves to the first invalid field.
33. the success message is `role="status"` and takes focus.
34. the busy button uses `aria-busy`, never `disabled`.

### Motion and zoom

35. every animation is inside the no-preference query.
36. nothing autoplays, flashes or scrolls by itself.
37. the page is complete with reduced motion on.
38. 200% zoom does not clip or scroll the body sideways.
39. 400% zoom behaves like 320 and the tables scroll in their wrapper.
40. the page reads in greyscale with the same facts in the same order.

### The one question behind the forty

Could a reader who cannot see the gold hairlines, cannot use a mouse, cannot tolerate motion and reads at 400%
get the same facts in the same order? If yes, ship. If not, the page is decorative, not designed.
