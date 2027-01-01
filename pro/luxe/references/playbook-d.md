# Playbook D · accessibility, critique and responsive behaviour

> Part of the luxe skill. Read `SKILL.md`, `references/tokens.css`, `references/components.css` first.
> Three parts: **accessibility for gold hairlines and serif faces**, **the critique library (60 entries)**,
> **responsive behaviour at 320, 390, 768 and 1280**.
> Every number in the contrast tables is measured against the palette in `tokens.css`.

## Contents

| part | section | subject |
|---|---|---|
| one | 1 · the contrast ledger | every pair, measured, with a verdict |
| one | 2 · gold: where it is legible | ornament and large sizes, and nothing else |
| one | 3 · hairlines are not decoration only | the 3:1 non-text rule and which lines qualify |
| one | 4 · serif faces need a size floor | 19px body, 16px small, never 14 |
| one | 5 · focus on ivory and on green | two rings, one rule |
| one | 6 · text on photographs | why it is never allowed here |
| one | 7 · accessible names for ornament and drawing | aria-hidden, role=img, sr-only |
| one | 8 · tables a screen reader can read | scope, caption, the empty header |
| one | 9 · forms: label, hint, error | the order that works |
| one | 10 · motion, and the reduced-motion contract | what turns off, and what must still work |
| one | 11 · the tab order of an atelier page | what a keyboard sees |
| one | 12 · a test script you can run in ten minutes | contrast, zoom, keyboard, reader |
| two | 13–72 · the critique library | sixty entries: looks like, fails because, fix |
| three | 73 · 320 | the smallest surviving layout |
| three | 74 · 390 | the phone the style is designed for |
| three | 75 · 768 | the tablet and the two-column collapse |
| three | 76 · 1280 | the laptop and the full measure |
| three | 77 · the responsive checklist | one sheet per width |

---

# Part one · accessibility for gold hairlines and serif faces

## 1 · the contrast ledger

Every pair the style relies on, measured. `--lx-gold` is the ornament colour and it is the one that fails;
that is the whole reason it is confined to lines.

| foreground | background | ratio | verdict | use |
|---|---|---|---|---|
| `--lx-ink` #14120f | `--lx-ivory` #f6f1e7 | 16.1:1 | AAA | body text |
| `--lx-ink-2` #4a463d | `--lx-ivory` | 9.3:1 | AAA | lede, secondary |
| `--lx-mute` #6d6657 | `--lx-ivory` | 5.2:1 | AA | labels, hints, captions |
| `--lx-gold-ink` #7a5c31 | `--lx-ivory` | 5.4:1 | AA | links, accent text |
| `--lx-gold` #b08d57 | `--lx-ivory` | 2.75:1 | **fail** | hairlines and ornament only |
| `--lx-ivory` | `--lx-green` #14342b | 11.99:1 | AAA | band body text |
| `--lx-gold-on-green` #c9a66b | `--lx-green` | 6.4:1 | AA | band label, band lede |
| `--lx-gold` | `--lx-green` | 4.0:1 | AA large | never at 10.5px |
| `--lx-ok` #2f6b4f | `--lx-ivory` | 5.1:1 | AA | status word |
| `--lx-warn` #7d5f1a | `--lx-ivory` | 5.3:1 | AA | status word |
| `--lx-danger` #8a2f23 | `--lx-ivory` | 6.7:1 | AA | errors |
| `--lx-mute` | `--lx-ivory-2` #efe7d8 | 4.7:1 | AA | labels on a panel |
| `--lx-gold` on `--lx-ivory-2` | | 2.5:1 | **fail** | still a hairline only |

### 1.1 how each figure was measured

```js
// relative luminance, then contrast — the same arithmetic as WCAG 2.1
const lum = (hex) => {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};
ratio('#b08d57', '#f6f1e7');   // "2.75", the gold failure
ratio('#7a5c31', '#f6f1e7');   // "5.40", gold-ink, the fix
```

### 1.2 the four verdicts

| verdict | threshold | what it covers |
|---|---|---|
| AAA | 7:1 | nothing requires it, but ink and ivory give it free |
| AA | 4.5:1 | every text under 24px, and every label |
| AA large | 3:1 | text at 24px or 18.66px bold; this style is 400, so 24px |
| fail | under 3:1 | gold on ivory, gold on panel |

### 1.3 the ledger is the argument

The style's restraint is not a mood; it is a consequence of the numbers. Gold is the most attractive colour in
the palette and the least legible, so the designer gave it the two roles that do not need reading: a hairline and
an ornament. Everything else is ink.

---

## 2 · gold: where it is legible

Three legitimate uses of the ornament gold, and the exact CSS for each.

### 2.1 the three uses

```css
/* 1 · the ornament, 1px lines and a 7px rotated square */
.ornament::before, .ornament::after{ background: var(--lx-gold); opacity: .7; }
.ornament i{ border: 1px solid var(--lx-gold); }

/* 2 · the section hairline, 1px on ground */
.rule--strong{ border-top: 1px solid var(--line-2); }

/* 3 · the featured plan's 2px border */
.plan--featured{ border: 2px solid var(--line-2); }
```

### 2.2 the four uses that fail

| looks like | fails because | use instead |
|---|---|---|
| a gold label at 10.5px | 2.75:1, below AA for text | `--muted` |
| a gold link | 2.75:1 | `--link` which is gold-ink at 5.4:1 |
| a gold button fill | a fill would be 2.75:1 against ivory and it violates the style | `.btn--primary`, ink |
| gold body text in a psalm | unreadable below 24px | `--fg-2` |

### 2.3 gold as a large display flourish

Gold at 40px or above is 3:1 against ivory, which is the AA-large threshold. The style still does not use it for
headlines — an atelier headline is ink — but a single large numeral in a portfolio or an anniversary page is
legal:

```css
.luxe-numeral{
  font-family: var(--font-display);
  font-size: clamp(3rem, 9vw, 7rem);
  line-height: 1;
  color: var(--line-2);          /* the gold, at display size only */
  font-variant-numeric: tabular-nums;
}
```

If a numeral in gold is used, it is decorative: the same number appears again somewhere in ink, or in the
sentence below, so nobody has to read the gold to get the fact.

### 2.4 gold on the green band

On the band, gold-on-green measures 4.0:1 and the component therefore uses `--lx-gold-on-green` (#c9a66b, 6.4:1)
for the label and lede. Never use the ornament gold on the band at small sizes.

### 2.5 the opacity trap

`opacity: .7` on a hairline is fine; `opacity: .7` on text is not, because it lowers the contrast in a way the
tokens do not record. If a label looks too loud, change its token to `--muted`; do not fade it.

```css
/* wrong: a label at 70% opacity, now 3.4:1 */
.bad-label{ color: var(--fg); opacity: .7; }
/* right: a token that is already measured */
.good-label{ color: var(--muted); }
```

---

## 3 · hairlines are not decoration only

WCAG 1.4.11 requires 3:1 for the visual information needed to identify a component or its state. A hairline that
is the only separator between a table's rows is decorative (rows are also separated by whitespace); a hairline
that is the boundary of an input is load-bearing and needs 3:1.

### 3.1 the hairline audit

| hairline | colour | ratio | load-bearing? | verdict |
|---|---|---|---|---|
| section rule | `--line` rgba ink 18% | 1.9:1 | no, whitespace separates too | fine |
| table row rule | `--line` | 1.9:1 | no | fine |
| card border | `--line` | 1.9:1 | no, the card's tonal fill identifies it | fine |
| input border | `--lx-rule` | 1.9:1 | yes, it is the field's boundary | **borderline** |
| input hover border | `--line-2` gold | 2.75:1 | yes | **still under 3** |
| input focus border | `--accent` gold-ink | 5.4:1 | yes | good |
| button secondary border | `--lx-gold` | 2.75:1 | yes | **under 3** |
| `.plan--featured` border | `--line-2` | 2.75:1 | no, the price and its position carry it | fine |
| `.acc` summary rule | `--line` | 1.9:1 | no | fine |
| the focus ring | `--accent` 2px | 5.4:1 | yes | good |

### 3.2 the input border fix

The input's boundary must be identifiable. The style's answer is a 1px rule plus the field's background change
on focus and a 2px focus ring; both together satisfy the criterion, because the ring is what a keyboard and a
low-vision reader use. If a stricter audit insists on the resting border alone:

```css
.input, .textarea, .select{
  border-color: var(--muted);        /* 5.2:1 against ivory, measured */
}
.input:hover{ border-color: var(--accent); }
.input:focus-visible{ border-color: var(--accent); outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset); }
```

`--muted` is a token already in the ledger and it passes. This is the one place the style prefers a darker line.

### 3.3 the secondary button

`.btn--secondary` has a gold border at 2.75:1. The button itself is identified by its ink label — the text is
5.4:1 and inside the target area — so the border is not the only signal. If an audit disagrees:

```css
.btn--secondary{
  border-color: var(--accent);   /* gold-ink, 5.4:1 */
}
```

Both are legal; the second is slightly heavier. Choose per project and write the choice down.

### 3.4 the dot in a status

`.dot` is 7px, filled with `--line-2` (gold) by default. As a colour-only signal it fails 1.4.1, so every
status carries a word beside it:

```html
<span class="status"><i class="dot" aria-hidden="true"></i>Due in 6 days</span>
<span class="status status--ok"><i class="dot dot--ok" aria-hidden="true"></i>Paid 2 days early</span>
```

The word carries the meaning; the dot is decoration and takes `aria-hidden`. That is the rule, and it is
written into every example in this skill.

### 3.5 the hairline that must not be the only thing

| signal | hairline alone | needs |
|---|---|---|
| which tab is current | no | `aria-selected` plus a 2px accent rule and ink text |
| which row is selected | no | a background tint and `aria-selected` |
| which page is current in the nav | no | `aria-current="page"` plus ink text |
| which step is current | no | `aria-current="step"` plus ink text and a top rule |

---

## 4 · serif faces need a size floor

Cormorant Garamond has a small x-height and very fine hairlines. At 16px on a 1x screen it reads as grey dust.
The floor is therefore a rule with a number in it.

### 4.1 the size floor table

| role | token | px | why |
|---|---|---|---|
| body | `--fs-body` | 19 | x-height of Cormorant at 19 ≈ Inter at 14 |
| lede | `--fs-lede` | 22 | one step up, line-height 1.5 |
| small | `--fs-sm` | 16 | the absolute floor for any sentence |
| extra small | `--fs-xs` | 15 | hints and captions; never a paragraph |
| label | `--fs-label` | 10.5 | Inter uppercase only, never Cormorant |

### 4.2 never in Cormorant

| size | use Inter instead |
|---|---|
| 10.5px | `.luxe-label`, `.t-label`, `th` |
| 12px | never — the scale has nothing at 12 |
| 14px | a table cell, a nav link, a button: all Inter in this style |
| 16px | allowed for body, but 19 is the standard |

### 4.3 the contrast-plus-size rule

A small serif needs more contrast than a large one, not less. So `--fg-2` (9.3:1) is for ledes and cards, and
`--muted` (5.2:1) is for labels and hints only. Never set a paragraph in `--muted`.

```css
/* right: a 15px hint in muted, a sentence no, a phrase yes */
.field__hint{ font-size: var(--fs-xs); color: var(--muted); }
/* right: a card body in fg-2, 16px */
.card__body{ font-size: var(--fs-sm); color: var(--fg-2); line-height: 1.55; }
```

### 4.4 line-height as an accessibility feature

A high-contrast serif at 1.7 line-height is legible; the same at 1.35 is a carpet. Never drop `--lh-body` below
1.6, and never set a paragraph in `letter-spacing` other than 0.

### 4.5 the paragraph-in-caps ban

Uppercase Cormorant is unreadable at any size below 32px because the hairlines vanish. Uppercase belongs to
Inter only, at the label sizes in the table above.

---

## 5 · focus on ivory and on green

Two rings, one rule: a 2px line at 3px offset, in a colour with 3:1 or better against whatever is behind it.

### 5.1 the global ring

```css
:focus-visible{
  outline: var(--focus-w) solid var(--accent);
  outline-offset: var(--focus-offset);
}
```

`--accent` is gold-ink at 5.4:1 on ivory. It is visible on a card, a plan, a link and a button.

### 5.2 the ring on the green band

On the band the ink ring disappears. The components re-colour the ring there:

```css
.green-band :focus-visible{
  outline-color: var(--lx-ivory);
}
.green-band .btn--primary:focus-visible{
  outline-color: var(--lx-ivory);
  outline-offset: 4px;
}
```

### 5.3 the ring on an input

An input has a border and a ring, and they overlap. Use the ring at 3px and let the border stay:

```css
.input:focus-visible{
  border-color: var(--accent);
  outline: var(--focus-w) solid var(--accent);
  outline-offset: var(--focus-offset);
}
```

### 5.4 the ring on a gold-bordered control

The ring is the same colour as the border on `.btn--secondary`, so it must sit *outside* it. `outline-offset:3px`
does that. Never set `outline: none` anywhere; the validator fails a stylesheet that does.

### 5.5 focus order, not just focus style

A ring is useless if the tab order is wrong. The atelier page's order is: skip link, brand, nav links, nav CTA,
main content in document order, footer links. Anything that changes that order — a positive `tabindex`, a
visually reordered grid, a sticky panel inserted after the content — is a bug.

---

## 6 · text on photographs

This style puts no text over a photograph. Not a caption inside the frame, not a headline over the hero, not a
price over a product shot.

### 6.1 the three reasons

1. **Contrast cannot be guaranteed.** A photograph changes under the text; a 19px serif over an image is a
   failure waiting for a different crop.
2. **The style has no gradients**, and without one there is no reliable scrim.
3. **The ivory margin is the composition.** Text on a plate wastes the 60/40.

### 6.2 what to do instead, three options

| want | do |
|---|---|
| a caption | `<figcaption class="luxe-label">` under the plate |
| a headline beside a photograph | the 7/5 grid: plate on one side, text on ground on the other |
| a hero with an image | the plate sits under the head block, never behind it |

### 6.3 the one exception, stated narrowly

A single line of ink text on a **solid `--bg` panel** that covers part of the plate is legal — it is a panel, not
text on a photograph. The panel is opaque, so contrast is exact.

```html
<div class="plate plate--land" style="position:relative">
  <img src="img/house.webp" width="1200" height="800" alt="A stone house at dusk, two windows lit.">
  <div style="position:absolute;left:0;bottom:0;background:var(--bg);padding:10px 14px">
    <p class="luxe-label">The house at dusk · 19:40</p>
  </div>
</div>
```

Note the panel has no shadow, no radius above 2px, and no border: it is simply the ground, laid on top.

### 6.4 the alt text, again

Text-on-image also breaks screen readers. With no text in the image, the `alt` is the only reading, and it is
written as a sentence (see playbook A, section 18).

---

## 7 · accessible names for ornament and drawing

### 7.1 the ornament is decoration

```html
<div class="ornament" aria-hidden="true"><i></i></div>
```

`aria-hidden` is the default in every example. An ornament with no `aria-hidden` is announced as a graphic with
no name, which is worse than silence.

### 7.2 the ornament that is a mark

If a house's ornament is the logo, it is not decoration. Then it is an `<img alt="Maison Or">` or an inline SVG
with `role="img"` and an `aria-label`.

```html
<svg class="mark" viewBox="0 0 24 24" role="img" aria-label="Maison Or" fill="none" stroke="currentColor" stroke-width="1.2">
  <circle cx="12" cy="12" r="8"/>
  <path d="M12 4v16M4 12h16"/>
</svg>
```

### 7.3 the drawing is information

A plan or a section is content, so it takes `role="img"` and a sentence label:

```html
<svg viewBox="0 0 200 160" role="img" aria-label="Plan of three rooms in a row, with a door from the hall into the kitchen.">
```

If the drawing carries facts that do not fit in a label, they go in a hidden list underneath:

```html
<svg viewBox="0 0 200 160" role="img" aria-label="Plan of three rooms in a row.">…</svg>
<ul class="sr-only">
  <li>The kitchen is on the south side, 24 square metres.</li>
  <li>The stair is in the middle room and turns once.</li>
  <li>The front door opens into the hall, not the kitchen.</li>
</ul>
```

### 7.4 the icon is decoration beside a word, or a name on its own

```html
<!-- with a word: hide the icon -->
<button class="btn btn--secondary" type="button">
  <svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
  Add a client
</button>

<!-- alone: name it -->
<button class="btn btn--secondary btn--icon" type="button" aria-label="Add a client">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
</button>
```

### 7.5 the em dash and the middot

A middot in a label (`Maison Or · fine jewellery`) is read as a separator by most screen readers and as nothing
by a few. It is fine as punctuation. Never use a middot where a sentence has to connect two clauses.

---

## 8 · tables a screen reader can read

An atelier page has more tables than most styles. Every one of them carries a caption, scoped headers and, on a
money column, `.num`.

### 8.1 the minimum table

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Prices per night, breakfast included.</caption>
    <thead>
      <tr><th scope="col">Room</th><th scope="col" class="num">Quiet</th><th scope="col" class="num">Summer</th></tr>
    </thead>
    <tbody>
      <tr><td>The river room</td><td class="num">$190</td><td class="num">$240</td></tr>
    </tbody>
  </table>
</div>
```

### 8.2 the checklist

| check | why |
|---|---|
| a `<caption>` | it is the table's name, and it is read before the cells |
| `<th scope="col">` on every head | without scope the reader guesses |
| `<th scope="row">` when a row's first cell names the row | the room name is a header, not data |
| an `.sr-only` word in an empty action header | a column with no name is read as a guess |
| no `role="table"` on a real table | the element already has it |
| no `display:block` on a `<table>` | it destroys the table semantics for a screen reader |
| the wrapper's `overflow-x` | a phone scrolls the table sideways, the page does not |

### 8.3 the row header

```html
<tr>
  <th scope="row">The river room</th>
  <td class="num">$190</td>
  <td class="num">$240</td>
</tr>
```

In `lexe-table` styling, a `th` inside `tbody` keeps the label font unless a class overrides it; the common fix
is a `t-sm` cell. If a row header takes the label styling, it reads as a column of uppercase labels, which is
also legal but heavier. Choose one and be consistent.

### 8.4 the dot needs a word

Covered in playbook B, section 5.2. The rule is repeated here because it is the most common accessibility bug
in this style's tables: every `.dot` is followed by an `.sr-only` word, and the caption explains the rule.

### 8.5 the table that is really a list

A two-column table with no headers and no numbers is a list in a table's clothes. Convert it to a `.dl`.

```html
<!-- a table for a list: wrong -->
<table class="table"><tbody><tr><td>Ring sizes</td><td>L to V</td></tr></tbody></table>

<!-- a definition list: right -->
<dl class="dl"><dt>Ring sizes</dt><dd>L to V</dd></dl>
```

---

## 9 · forms: label, hint, error

The order in the DOM is the order in the reading, and the reading is the form's whole design.

### 9.1 the four-part field

```html
<div class="field">
  <label class="field__label" for="arrive">Arrival</label>
  <input class="input" type="date" id="arrive" name="arrive" required aria-describedby="arrive-hint">
  <p class="field__hint" id="arrive-hint">The first night you would like.</p>
</div>
```

| part | element | what it answers |
|---|---|---|
| label | `<label for>` | what is this for |
| control | `<input id>` | where to type |
| hint | `<p class="field__hint" id>` | what format, what happens next |
| error | `<p class="field__error" id>` | what to fix, revealed after a submit |

### 9.2 the error wiring

```html
<div class="field is-invalid">
  <label class="field__label" for="email">Email</label>
  <input class="input" type="email" id="email" name="email" aria-invalid="true"
         aria-describedby="email-hint email-error" required>
  <p class="field__hint" id="email-hint">One reply, from the house.</p>
  <p class="field__error" id="email-error">That email address does not look complete.</p>
</div>
```

| rule | detail |
|---|---|
| the error is a separate element with an id | so `aria-describedby` can point at it |
| `aria-invalid="true"` on the input | so the reader says "invalid" once, not twice |
| both hint and error in `aria-describedby` | the hint stays true after the error |
| the error is revealed by `.is-invalid` or `.is-shown` | components.css already has that rule |
| focus moves to the first invalid field | otherwise a screen reader user hears nothing |

### 9.3 the form summary

When a form has more than six fields, put a summary at the top after a failed submit:

```html
<div class="form-summary" role="alert" tabindex="-1" id="form-summary">
  <h3>Two things to fix</h3>
  <ul>
    <li><a href="#email">The email address does not look complete.</a></li>
    <li><a href="#arrive">Choose an arrival date.</a></li>
  </ul>
</div>
```

The list items are links, so a keyboard user can jump to the field. The container is focusable so the script can
move focus to it.

### 9.4 the four things a label may never be

| never | why |
|---|---|
| a placeholder instead of a label | it disappears when typing and fails the validator |
| a label at 10.5px | it is read, not admired; use `--fs-sm` Inter 500 |
| a label inside the input | impossible to style reliably, and it breaks autofill |
| `aria-label` when a visible label is possible | a visible label is better for everyone |

### 9.5 the required marker

```html
<label class="field__label" for="email">Email<span class="req" aria-hidden="true">*</span></label>
```

The asterisk is `aria-hidden` because the input already carries `required`, which a screen reader announces. An
asterisk plus "required" is announced twice.

---

## 10 · motion, and the reduced-motion contract

### 10.1 what turns off

```css
@media (prefers-reduced-motion: reduce){
  *, *::before, *::after{
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

That block is already in `tokens.css` and repeated in `components.css`. A page that adds its own animation should
not need to repeat it; it should *not fight it*.

### 10.2 the contract for new motion

| the rule | why |
|---|---|
| every animation is wrapped in `@media (prefers-reduced-motion: no-preference)` | the default is no motion |
| the content is visible without the animation | an opacity-0 that animates to 1 must start visible if reduced |
| no animation runs on the page load except one hero entrance | the page has nothing to prove |
| no motion triggered by scroll | it disorients a reader with vestibular disorder |
| a hover transform stops at 1.02 or 2px | above that is a bounce |

### 10.3 the reduced-motion trap

The classic bug: a hero that starts at `opacity: 0` and animates to 1. Under reduced motion the animation
duration becomes 0.01ms — fine — but the `animation-fill-mode` is `both` and the delay still applies, so the
element sits invisible for the delay. Fix it by starting visible and animating *from* a class, or by zeroing the
delay:

```css
@media (prefers-reduced-motion: reduce){
  .hero-enter{ animation: none; opacity: 1; transform: none; }
}
```

### 10.4 the scroll-behaviour trap

`smooth` scrolling is a motion preference in its own right (`scroll-behavior: smooth` on `html`). It is in
`tokens.css` and neutralised under reduced motion. A page that needs to scroll to a form should use:

```js
el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
```

### 10.5 the autoplay ban

No autoplaying video, no carousel, no rotating testimonial. A moving element that the visitor did not start is a
2.2.2 failure in most readings, and in this style it is simply bad manners.

---

## 11 · the tab order of an atelier page

### 11.1 the order, in words

1. the skip link (visible on focus)
2. the brand link
3. the five nav links
4. the nav call to action
5. the hero action button
6. the first body section's links
7. the ledger table's links and buttons
8. the pricing plans' three buttons
9. the four accordion summaries
10. the closing band's button
11. the footer's link columns

### 11.2 the skip link

```html
<a class="skip-link" href="#main">Skip to content</a>
<main id="main">
```

`tokens.css` positions it off-screen and brings it in on focus. Do not remove it and do not replace it with a
`display:none` element — a hidden skip link cannot be focused.

### 11.3 the accordions are natively keyboard-accessible

`<details>` and `<summary>` are focusable and toggle on Enter and Space. Do not build an accordion out of `div`s;
if you must, the summary is a `<button aria-expanded>` with `aria-controls`.

### 11.4 the tabs need three attributes

```html
<div class="tabs" role="tablist" aria-label="Settings">
  <button class="tab" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1" type="button">Profile</button>
  <button class="tab" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" type="button" tabindex="-1">Billing</button>
</div>
<div class="tabpanel" role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">…</div>
<div class="tabpanel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>…</div>
```

| attribute | why |
|---|---|
| `role="tablist"` + `aria-label` | the group needs a name |
| `aria-selected` | the state |
| `aria-controls` | the panel |
| `tabindex="-1"` on the unselected tab | only one tab stop for the group |
| `tabindex="0"` on the panel | so a keyboard user can scroll it |

The full keyboard script (ArrowLeft, ArrowRight, Home, End) is in `references/scripts-advanced.md`.

### 11.5 the dialog's focus return

A native `<dialog>` traps focus by itself. What it does not do is return focus to the button that opened it.
That is one line of script, and it is in scripts-advanced, pattern 2.

---

## 12 · a test script you can run in ten minutes

### 12.1 the six steps

| step | how | pass |
|---|---|---|
| contrast | `node scripts/contrast.mjs` | exit code 0 |
| banned patterns | `node scripts/validate.mjs <page>` | no errors |
| keyboard | tab through the page and press Enter on everything | every control reachable, ring visible |
| zoom | browser zoom to 200%, then 400% | no horizontal scroll, no clipped text |
| reduced motion | devtools: emulate `prefers-reduced-motion: reduce` | page fully visible, nothing moving |
| screen reader | one pass with VoiceOver or NVDA | the form reads label, hint, error in that order |

### 12.2 the zoom test, in numbers

At 200% zoom a 1280 viewport behaves like 640: the grid collapses to one column and the type stops shrinking
because the clamp floors are absolute. At 400% the page behaves like 320 and the only horizontal scroll is inside
a `.table-wrap`.

### 12.3 the three quick checks in the console

```js
// 1 · find any element with a raw hex style
[...document.querySelectorAll('[style]')].filter(e => /#[0-9a-f]{3}/i.test(e.getAttribute('style')));

// 2 · find any button without a type
[...document.querySelectorAll('button')].filter(b => !b.hasAttribute('type'));

// 3 · find any image without an alt
[...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt'));
```

### 12.4 what a passing page looks like

An atelier page that passes all six steps is not "accessible" in the abstract; it is a page on which a reader who
cannot see gold hairlines, cannot use a mouse, or cannot tolerate motion still gets the same facts in the same
order. That is the standard the rest of this playbook is written to.

---

# Part two · the critique library

Sixty entries. Each one names what a broken luxe page looks like, why it fails against this skill, and the single
change that fixes it. Entries are ordered by how often they appear in real drafts.

## 13 · the sixteen most common failures

**1 · gold body text** — looks like: an intro sentence or a price set in the ornament gold because it feels like
the brand. Fails because: 2.75:1 on ivory, below AA at every size under 24px. Fix: `--fg-2` for the sentence,
`--line-2` for the hairline above it.

**2 · a gold background** — looks like: a gold-filled badge, a gold band, a gold progress bar. Fails because:
gold is a hairline colour, and 2.75:1 makes anything on it unreadable. Fix: ink fill for a badge, `--bg-2` for a
band, `--accent` for a bar.

**3 · a card with a shadow** — looks like: a `box-shadow: 0 8px 24px` on every card. Fails because: this style
separates with hairlines and tonal ivory; a shadow says "floating". Fix: `border: 1px solid var(--line)` and
`background: var(--bg-2)`.

**4 · a rounded card at 12px** — looks like: `border-radius: 12px` on cards and 999px on buttons. Fails because:
the style's radius is 2px at most. Fix: `--radius-panel`, `--radius-ctl`.

**5 · a hero with two buttons** — looks like: `Get started` in ink beside `Learn more` in outline. Fails because:
one primary per view. Fix: one button; the second action becomes an underlined link under the lede.

**6 · centred body copy** — looks like: a four-line paragraph centred under the hero. Fails because: centred prose
above 40 characters is hard to read and it looks like a poster. Fix: centre the *block*, keep the text left.

**7 · a headline in Inter** — looks like: a 48px sans headline above a serif paragraph. Fails because: Cormorant is
the display face; Inter is for 10.5px labels. Fix: `font-family: var(--font-display)`.

**8 · an italic phrase** — looks like: a whole clause in italics for emphasis. Fails because: one italic *word* per
headline, and the lede is the only italic line. Fix: italicise one word, or none.

**9 · three feature cards that are all the same** — looks like: three shadowed cards, each a title and two lines.
Fails because: it is the default shape of the whole internet. Fix: an `.atelier-grid` of three numbers, or one
card and two sentences.

**10 · a stock handshake** — looks like: a wide plate of two people shaking hands over a desk. Fails because: it
is a stock photograph of a company with nothing to show. Fix: the room, the tool, the material, a plate from the
shot list.

**11 · lorem ipsum in the second paragraph** — looks like: `Lorem ipsum dolor sit amet`. Fails because: it is
placeholder text on a finished page. Fix: write the sentence or delete the block.

**12 · emoji as a bullet** — looks like: a list where every item starts with a tick or a sparkle emoji. Fails
because: emoji as icons are banned and the type never matches. Fix: a hairline-separated list, no marker.

**13 · a toast for a form result** — looks like: a reservation confirmation that slides in at the bottom right and
disappears. Fails because: a form outcome is not a notification. Fix: an inline `.alert.alert--ok` where the form
was.

**14 · a pill badge on a hero** — looks like: `New collection` in a rounded gold-outlined pill above the h1. Fails
because: a pill is a shop badge and the style's first child is a `luxe-label`. Fix: `<p class="luxe-label">`.

**15 · a section with no seam and no space** — looks like: two sections touching, separated by 32px. Fails
because: the rhythm is 144 or 84. Fix: `.section`, or a hairline, never both.

**16 · a 16px serif paragraph** — looks like: a long FAQ answered in 16px Cormorant. Fails because: the size floor
is 19px for body. Fix: `--fs-body`, or split the answer into two sentences.

## 14 · colour and line

**17 · gold at 40% opacity on a panel** — looks like: a faded gold rule used as a section separator. Fails
because: opacity muddies the one measured colour in the palette; the gold already carries `.7` in `.ornament`. Fix:
use `--line` for a separator and `--line-2` only where the style says so.

**18 · pure white inside a card** — looks like: `#fff` on the one card that should "pop". Fails because: ivory is
the ground, never white; a white card on ivory is a hole. Fix: `--bg-2` for a panel, `--bg` for a hole.

**19 · a gradient button** — looks like: an ink button that fades to green on the right. Fails because: no
gradients anywhere in this style. Fix: one flat ink fill; hover is `--lx-green`.

**20 · a dark theme toggle** — looks like: a moon icon in the nav that swaps the palette. Fails because: luxe has
no dark mode; the green band is the dark moment. Fix: delete the toggle and the `prefers-color-scheme` block.

**21 · an accent-coloured italic word** — looks like: the one italic word in the headline, set in gold. Fails
because: emphasis is italic and gold is not a text colour. Fix: italic only, same ink.

**22 · a neon accent** — looks like: a teal `#00d2b8` dot on a status. Fails because: status colours are `--ok`,
`--warn`, `--danger` and nothing else. Fix: `--ok` (5.1:1) and a word.

**23 · a hairline that is 2px** — looks like: a heavy rule under the nav. Fails because: rules are 1px; the only 2px
line in the style is the featured plan border and the current-step marker. Fix: `1px solid var(--line)`.

**24 · a border on both sides of a divider** — looks like: a section with `border-top` and `border-bottom`. Fails
because: one seam per boundary. Fix: delete one.

**25 · an ornament repeated** — looks like: the diamond ornament above every section head. Fails because: one
ornament per page, at the head block. Fix: `.section-head` without the ornament.

**26 · a gold dot and nothing else** — looks like: a legend of two coloured dots with no words. Fails because: a
colour-only signal fails 1.4.1. Fix: `.sr-only` words plus a caption that explains the rule.

---

## 15 · type and copy

**27 · a headline over sixteen characters per line** — looks like: a one-line hero at 900px wide. Fails because:
the measure is 16ch and three lines is the maximum. Fix: `max-width:16ch`, cut the words.

**28 · bold Cormorant** — looks like: `font-weight: 700` on an h2. Fails because: the hairlines vanish; stay at
400 and 500. Fix: remove the weight; add space instead.

**29 · a drop cap on a landing page** — looks like: a 72px initial on the first paragraph of a hero. Fails
because: a drop cap belongs to an article page. Fix: no drop cap; the lede already has the emphasis.

**30 · an exclamation mark** — looks like: `Questions? We're here to help!`. Fails because: no exclamation marks in
this voice. Fix: a full stop, or a question mark.

**31 · a contraction in a headline** — looks like: `We don't do subscriptions`. Fails because: no contractions in
headlines. Fix: `We do not do subscriptions`.

**32 · `Get Started`** — looks like: the primary button. Fails because: the voice names the action specifically.
Fix: `Send your first invoice`, `Ask about a night`, `Arrange a viewing`.

**33 · `Oops! Something went wrong.`** — looks like: a red toast after a failed submit. Fails because: the voice
names the fault and the fix. Fix: `The reminder was not sent. Check the address.`

**34 · `No data yet.`** — looks like: an empty table. Fails because: an empty state is one sentence and one
action. Fix: `No invoices yet. The first one will appear here.`

**35 · `Loading...`** — looks like: a skeleton with a three-word caption. Fails because: the sentence is
`Loading your invoices…`. Fix: finish the sentence.

**36 · `Error 500`** — looks like: a bare code on a 500 page. Fails because: the page says what happened and what
to do. Fix: `This page is unavailable. Reload to try again.`

**37 · `Contact for pricing`** — looks like: POA on every plan. Fails because: a page that cannot name a number
cannot be decided on. Fix: a real figure, or `quoted` with a sentence that says how the quote is made.

**38 · `market price`** — looks like: a menu with a blank column. Fails because: a menu that cannot name a price
cannot be booked. Fix: name the price or take the dish off.

**39 · a fake testimonial** — looks like: `"Absolutely brilliant service." — John D., CEO`. Fails because: no
invented testimonials. Fix: delete it, or quote a real one with permission.

**40 · a number with no source** — looks like: `trusted by 2,000 clients`. Fails because: invented telemetry. Fix:
a number the business can count, e.g. `two surveyors, nine days`.

**41 · an em dash in every sentence** — looks like: three em dashes in a paragraph. Fails because: one per page,
maximum. Fix: commas or a full stop.

**42 · a semicolon in a headline** — looks like: `Eight rooms; one river`. Fails because: a headline is one breath.
Fix: a comma or the middot.

---

## 16 · layout and blocks

**43 · a six-card grid of rooms** — looks like: the standard booking-site grid. Fails because: a room is a
paragraph, not a card. Fix: the stacked room article with a plate and four lines.

**44 · a pricing table with twenty ticks** — looks like: a comparison matrix with check marks. Fails because: a
plan is four lines. Fix: three plans, four items each, one featured.

**45 · a carousel of testimonials** — looks like: a slide that advances every 4 seconds. Fails because: nothing
moves unless the visitor caused it. Fix: one quote, static, in a `.quote`.

**46 · a `Related products` row** — looks like: four small cards under a product. Fails because: the piece page has
one enquiry and no sideways selling. Fix: a single link back to the collection table.

**47 · a sticky bar with `Book now`** — looks like: a fixed bar on the bottom of the mobile page. Fails because:
one action per screen, and the head already has it. Fix: delete the bar; the nav CTA is enough.

**48 · a newsletter popup** — looks like: a modal after 8 seconds. Fails because: nothing may interrupt the page.
Fix: a footer link, one field, optional.

**49 · a green band in the middle of a page** — looks like: a dark section between two body sections. Fails
because: the band ends the page. Fix: move it to the end of `<main>`.

**50 · a card inside a card** — looks like: a bordered panel inside a card. Fails because: one surface per idea.
Fix: a `.stack` or a `.dl` inside the card.

**51 · a card on a tonal band** — looks like: a `.card` inside `.section--band`. Fails because: the card's fill is
the band's fill, so the border is all that is left. Fix: a plain `div` with no border.

**52 · a three-column footer with a logo wall** — looks like: eight partner logos under the links. Fails because:
fake logos, and the footer is three short columns. Fix: delete the logos.

**53 · a hero photograph behind the headline** — looks like: white serif type over a darkened interior. Fails
because: text on photographs, and no gradients to make it legible. Fix: the plate moves under the head block.

**54 · a 120px section followed by a 60px section** — looks like: two sections with invented spacing. Fails
because: the rhythm is 144 and 84. Fix: `.section` and `.section--tight`.

**55 · an image with no dimensions** — looks like: a plate that jumps when it loads. Fails because: layout shift.
Fix: `width`, `height`, `aspect-ratio` on the wrapper.

**56 · a gallery of thirty plates** — looks like: an endless masonry wall. Fails because: six to twelve plates, and
the ivory between them is the composition. Fix: cut to twelve; take out a plate.

**57 · a before-and-after slider** — looks like: a draggable comparison on a clinic page. Fails because: two
photographs cannot prove a cause, and the patient's consent does not extend to the web. Fix: the treatment table's
`Decided by` column.

**58 · a masonry grid with five card heights** — looks like: a Pinterest board. Fails because: an atelier page is a
single column of ideas. Fix: the lookbook's 7/5 pairs.

**59 · a form with twelve fields** — looks like: name, company, phone, budget, timeline, source, message, consent.
Fails because: five fields is the enquiry. Fix: address, age, date, worry, email.

**60 · a toast and an alert for the same event** — looks like: an inline success message and a toast that both say
`Sent`. Fails because: one outcome, one message. Fix: keep the inline alert, delete the toast.

## 17 · how to use the critique library

### 17.1 as a pull-request checklist

Paste the numbers that apply into the review, one line each. A reviewer who writes `4, 12, 15, 33` gives the
author four concrete edits in four seconds.

### 17.2 as a design-review opening

In a review, go in this order: colour and line (17–26), then type and copy (27–42), then layout (43–60). The first
group is measured, the second is written, the third is structural; fixing them out of order means rewriting copy
twice.

### 17.3 as a teaching list

The sixteen entries in section 13 are the ones a new designer meets on day one. If a draft passes those sixteen,
it is a luxe page with a few refinements left. If it fails four of them, the draft is a different style wearing
the palette.

---

# Part three · responsive behaviour

Four widths matter: **320** (the oldest small phone, and the 400% zoom equivalent), **390** (the phone the style
is designed for), **768** (tablet portrait), **1280** (laptop). Every number below comes from `tokens.css`:
breakpoints are literal 640, 900 and 1200 because custom properties do not work in media queries.

## 73 · 320

### 73.1 what the tokens do at 320

| token | value | note |
|---|---|---|
| `--gutter-x` | 16px | set in the 640 block |
| `--space-section` | 100.8px | `84 × 1.2` |
| `--container` | 100% | the container is fluid |
| inner width | 288px | 320 − 32 gutters |
| `--fs-display` | 41.6px | clamp floor |
| `--fs-h1` | 35.2px | clamp floor |
| `--fs-h2` | 28.8px | clamp floor |
| `--fs-body` | 19px | fixed |

### 73.2 the head block at 320

```css
@media (max-width: 420px){
  .luxe-head h1{ font-size: 2.2rem; line-height: 1.08; }
  .luxe-head .t-lede{ font-size: 1.125rem; line-height: 1.55; }
  .atelier-grid b{ font-size: 1.6rem; }
  .atelier-grid > div{ padding: 24px 16px; }
}
```

At 288px of inner width a 16ch headline is four lines if the words are long. Three lines is still the target, so
the headline for the smallest screen has to be short — there is no CSS fix for a long headline.

### 73.3 the four things that overflow at 320

| element | why | fix |
|---|---|---|
| a five-column table | 288px cannot hold five columns | `.table-wrap` scrolls it; the page does not |
| a button label of three words | `.btn` sets `white-space: nowrap` by default | components.css already allows wrapping below 420 |
| a long email address | no break opportunity | `overflow-wrap: anywhere` on the cell |
| `.atelier-grid` | three columns of numbers | stacks to one column at 720 (component rule) |

### 73.4 the table at 320

```html
<div class="table-wrap" role="region" aria-label="Rates by season" tabindex="0">
  <table class="table luxe-table table--compact">
    <thead><tr><th scope="col">Room</th><th scope="col" class="num">Quiet</th><th scope="col" class="num">Summer</th></tr></thead>
    <tbody>
      <tr><td>River</td><td class="num">$190</td><td class="num">$240</td></tr>
    </tbody>
  </table>
</div>
```

A `tabindex="0"` and a `role="region"` with a label make the scrollable wrapper reachable by keyboard, which is
what 2.1.1 asks for when a region scrolls. Add it whenever a table is expected to scroll.

### 73.5 the three-cell `.atelier-grid` at 320

The component collapses to one column at 720, which means the three facts become three full-width rows of 24px
padding. That reads well, and the hairlines turn from vertical dividers into horizontal ones. No page-level CSS
is needed.

### 73.6 the 320 checklist

- no horizontal scroll on `body`
- the headline is three lines or fewer
- buttons wrap rather than clip
- the nav collapses to the mobile `<details>` menu
- nothing is smaller than 10.5px (the label floor)

---

## 74 · 390

### 74.1 what 390 looks like

| measure | value |
|---|---|
| inner width | 358px |
| head block | 34rem = 544px, so it fills the width |
| `--fs-display` | 41.6px (floor), 2–3 lines |
| lede | 18px, italic, two lines |
| ornament | 320px max, fills the width |
| atelier-grid | one column, three rows |
| nav | brand + a single icon button on the right |

### 74.2 the nav at 390

```css
@media (max-width: 640px){
  .nav__links{ display: none; }
  .nav__cta .btn:not(.btn--icon){ display: none; }
}
```

The components file collapses the nav below 640 and shows only `.nav__brand` plus any `.btn--icon`. So a page
that needs a mobile menu adds the `details.nav-mobile` element beside the CTA:

```html
<details class="nav-mobile">
  <summary class="btn btn--secondary btn--icon" aria-label="Menu">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </summary>
  <nav class="nav-mobile__panel" aria-label="Menu">
    <a href="hotel-items.html">Rooms</a>
    <a href="hotel-visit.html">Visit</a>
    <a href="hotel-story.html">Story</a>
    <a href="hotel-faq.html">Questions</a>
    <a class="btn btn--primary btn--sm" href="hotel-visit.html" style="margin-top:6px">Ask about a night</a>
  </nav>
</details>
```

`<details>` gives keyboard support, and Escape-to-close needs three lines of script (scripts-advanced, pattern 3).

### 74.3 the hero at 390

```html
<div class="luxe-head" style="padding:40px 0 16px">
  <p class="luxe-label">Casa do Rio · eight rooms</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1>eight rooms on the <em>river</em></h1>
  <p class="t-lede">A stone house from 1908. Breakfast at the long table.</p>
  <div class="ctas"><a class="btn btn--primary" href="visit.html">Ask about a night</a></div>
</div>
```

Note the head padding drops from 64 to 40 at 390: the ornament and the label already give the top space, and 64
of ground above them is 100px of nothing before the first word.

### 74.4 the 44px target

Every control is 44px minimum: `.btn` is `--btn-h` 48, `.input` is `--ctl-h` 48, `.icon-btn` is 44. Below 640
the `.btn--sm` is 34px — which is under the guideline — so a `btn--sm` should never be the only control in a
row at this width. Use the full-size button in a mobile CTA.

### 74.5 the table at 390

A three-column table at 358px is comfortable: 60px for the name, 60px for each number with `.num`. A four-column
table still scrolls, and that is fine with the `.table-wrap`.

### 74.6 the form at 390

```css
@media (max-width: 640px){
  .field-row{ grid-template-columns: 1fr; }
  .field-row--3{ grid-template-columns: 1fr; }
}
```

Two fields per row collapses to one, which is the right reading order on a phone: label, input, label, input.

### 74.7 the 390 checklist

- one primary button is visible without scrolling
- the nav is the brand and one icon button
- every field is full width, labels above
- the atelier-grid is one column
- the green band has 72px padding (component rule at 720)
- the footer stacks to one column

---

## 75 · 768

### 75.1 what 768 looks like

| measure | value |
|---|---|
| inner width | 720px (768 − 48 gutters) |
| `--fs-display` | 49.9px (6.5vw) |
| `--fs-h1` | 38.4px (5vw) |
| `--fs-h2` | 28.8px (clamp floor, since 3.5vw = 26.9) |
| grid | `.grid--3` still three columns (collapse is at 900) |
| `.span-*` | still spans (collapse is at 900) |
| nav | `.nav__links` hidden (collapse is at 640 — so hidden) |
| atelier-grid | still three columns (collapse is at 720) |

Wait: at 768 the atelier-grid is three columns and the nav links are hidden. That is the one awkward width in the
style, and the fix is to move the nav collapse point up to 900 in a page layer if a site is mostly tablets:

```css
@media (max-width: 900px){
  .nav__links{ display: none; }
  .nav__cta .btn:not(.btn--icon){ display: none; }
}
```

### 75.2 the tablet's two-column collapse

```css
@media (max-width: 900px){
  .grid--3, .grid--4{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .span-3, .span-4, .span-5, .span-6, .span-7, .span-8{ grid-column: 1 / -1; }
}
```

A three-card row becomes two plus one; a 5/7 story becomes a stack. Both are readable, but the orphan card is the
one thing to check. Either write four cards (2×2 at 768) or accept the orphan.

### 75.3 the orphan card

| cards | at 900–1200 | at 768 |
|---|---|---|
| 3 | 2 + 1 | 2 + 1 |
| 4 | 2 + 2 | 2 + 2 |
| 6 | 2 + 2 + 2 | 2 + 2 + 2 |

If a section has three cards, consider the `.atelier-grid` of three numbers at 768 instead — it stays one row
until 720. That is what the component was made for.

### 75.4 the pricing at 768

`.pricing` is three columns until components.css collapses it at its own breakpoint (the file has a 308-line block
setting `.pricing{grid-template-columns:1fr}`). At 768 three plans of 224px each are tight: the plan name wraps
and the price sits at 1.9rem. The page can move the collapse earlier:

```css
@media (max-width: 900px){
  .pricing{ grid-template-columns: 1fr; }
  .plan--featured{ order: -1; }
}
```

Feature first on a tablet is right: the reader sees the recommended plan before scrolling.

### 75.5 the plate at 768

A 3:2 plate at 720px is 480px tall. That is a comfortable size, and the 7/5 pair collapses to one plate above the
other, which is the reading order the caption expects.

### 75.6 the 768 checklist

- the orphan card is either accepted or avoided
- the plans stack, featured first
- the nav has a visible menu
- the head block is 34rem centred inside a 720px measure
- the tables fit without scrolling except the five-column ones

---

## 76 · 1280

### 76.1 what 1280 looks like

| measure | value |
|---|---|
| container | 70rem = 1120px, 24px gutters, inner 1072px |
| `--fs-display` | 80px (5rem cap) |
| `--fs-h1` | 57.6px (3.6rem cap) |
| `--fs-h2` | 41.6px (2.6rem cap) |
| grid | twelve columns of 60px with 32px gaps |
| section | 144px padding top and bottom |
| nav | full links and one CTA |

### 76.2 the full desktop head block

At 1280 the head block is 544px (34rem) centred inside 1072px, so there is 264px of ground on each side. That
margin is the atelier: the eye reads a single column and the page breathes.

```css
.luxe-head{
  max-width: 34rem;
  margin-inline: auto;
  text-align: center;
}
```

### 76.3 the wide composition

| composition | widths | use |
|---|---|---|
| centred head | 544px in 1072 | the hero, always |
| 7/5 pair | 612 / 428 | plate and copy, a piece page |
| 5/7 pair | 428 / 612 | copy and plate |
| three cards | 336 × 3 | a section of three ideas |
| `.atelier-grid` | 357 × 3 | three numbers, hairline divided |
| table card | 1072 | the ledger, the collection |
| centred list | 768 (48rem) | questions, an empty state |

### 76.4 the line length at 1280

A 1072px table row is a table, which is fine. A 1072px *paragraph* is not: 19px Cormorant at 1072px is roughly
110 characters. That is why every prose block carries a measure. Check with:

```js
// log the character count of every paragraph that has no measure class
[...document.querySelectorAll('p')]
  .filter(p => !p.closest('.measure,.measure-sm,.measure-lg,.luxe-head,.card,.panel'))
  .forEach(p => console.log(p.textContent.length, p));
```

### 76.5 the 1280 checklist

- the head block is 544px and centred
- no paragraph longer than 75ch
- the grid uses spans, not fixed pixel widths
- sections are 144px apart
- the green band is the last child of main

---

## 77 · the responsive checklist

One sheet, printed, for every page. Tick each line at each width.

| check | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| no horizontal scroll on body | · | · | · | · |
| headline is three lines or fewer | · | · | · | · |
| one primary button per viewport | · | · | · | · |
| nav reachable and menu works | · | · | · | · |
| every field full width, label above | · | · | · | · |
| tables scroll inside `.table-wrap` only | · | · | · | · |
| the atelier-grid reads down, not across | · | · | · | n/a |
| the green band padding is 72px | · | · | · | n/a |
| the plans stack, featured first | · | · | · | n/a |
| footer stacks to one column | · | · | · | n/a |
| paragraphs stay within their measure | n/a | · | · | · |
| the span grid holds at 12 columns | n/a | · | n/a | · |

### 77.1 the three breakpoint traps

| trap | what happens | fix |
|---|---|---|
| a custom property inside `@media` | the query is ignored | write `640px`, `900px`, `1200px` literally |
| a fixed pixel width on a grid item | the column cannot shrink | `minmax(0, 1fr)` or a span |
| a `min-width` on a table cell | the table overflows the page | let the wrapper scroll |

### 77.2 testing the four widths

```
1280 → laptop, the full measure
 900 → the grid collapse (the invisible fifth width)
 768 → tablet, plans stacked
 640 → the gutter change and the nav collapse
 390 → the phone
 320 → the floor
```

Six widths, four of them in the brief. The two extra — 900 and 640 — are where the tokens change, so they are the
ones that break.

### 77.3 the last line

A luxe page that survives 320, 390, 768 and 1280 has been designed by someone who never needed to say the word
"responsive". It has one head block, three measures, two spacing values and a grid that gives way in the right
order. That is the whole responsive strategy.
