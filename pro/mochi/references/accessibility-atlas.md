# Accessibility atlas · the checks that catch real bugs

A practical atlas for mochi pages: the contrast pairs that are already safe, the ones that are traps, keyboard behaviour for every component, the screen reader story, motion and zoom. It is written as tests you can run, not principles you can agree with.

**Read it with:** `references/accessibility.md` for the floor, `references/playbook-c.md` §C1 for motion, `references/keyboard.md` for the key map, and `scripts/contrast.mjs` for the automated pass.

| part | what it covers | the test |
|---|---|---|
| A1 | contrast pairs | run `node scripts/contrast.mjs` and read the output |
| A2 | focus | tab through the page once, no mouse |
| A3 | keyboard | every control reachable and operable |
| A4 | screen reader | headings, landmarks, live regions |
| A5 | motion | toggle reduced motion, reload |
| A6 | zoom and reflow | 200% at 390px, nothing clipped |
| A7 | forms | labels, errors, autocomplete |
| A8 | images and colour | alt text, meaning not carried by colour |
| A9 | touch | 44px targets, hover-only content |
| A10 | the audit script | a 20-minute pass with a fixed order |

---

## A1 · Contrast, the pairs that are already checked

`scripts/contrast.mjs` prints these. The numbers here are the ones that matter when you are choosing a colour by eye at 11pm.

| foreground | background | ratio | use it for | verdict |
|---|---|---|---|---|
| `--fg` ink `#241b2f` | `--bg` cream `#fff9f2` | 15.6:1 | body text on the page | AAA |
| `--fg-2` `#5b4b6b` | cream | 7.4:1 | secondary text | AAA |
| `--muted` `#75637f` | cream | 5.3:1 | hints, captions | AA normal |
| `--muted` on `--bg-2` paper `#fff3e6` | | 5.0:1 | hints on panels | AA, do not go lighter |
| `--accent` berry `#c41f45` | cream | 5.53:1 | links, banner labels | AA |
| `--accent` on paper | | 5.29:1 | links inside panels | AA |
| white on `--mc-berry-fill` `#e11d48` | | 4.70:1 | the primary button | AA, the darkest grading it gets |
| ink on yuzu `#ffc93c` | | 10.1:1 | text on yellow cards and the marquee | AAA |
| ink on mint `#8ee0c0` | | 11.7:1 | text on mint cards | AAA |
| ink on blush `#ffd6e0` | | 12.9:1 | text on pink cards | AAA |
| white on yuzu | | 1.4:1 | **never** | fail |
| white on mint | | 1.3:1 | **never** | fail |
| berry text on yuzu | | 2.0:1 | **never** | fail |
| `--ok` `#17804f` on cream | | 4.9:1 | status words | AA |
| `--warn` `#a1550a` on cream | | 4.6:1 | status words | AA |
| `--danger` `#c9243f` on cream | | 4.6:1 | error text | AA |

### A1.1 The three rules this table produces

1. **Pastels take ink.** Yellow, mint, blush and sky cards use `--fg` for text. Never white, never grey.
2. **Berry fill takes white; berry text takes cream.** The fill (`--mc-berry-fill`) is the button; the text colour (`--mc-berry`) is for links. They are different tokens for this reason.
3. **Muted is the floor.** `--muted` on paper is 5.0:1. Anything lighter fails. If a caption needs to feel quieter, make it smaller or shorter, not lighter.

### A1.2 Checking a new pair

Before adding a colour, compute the ratio and write the pair down. The check is a three-line script and there is one in `scripts/contrast.mjs`:

```js
const lin = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = lin((n >> 16) & 255), g = lin((n >> 8) & 255), b = lin(n & 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return ((x + 0.05) / (y + 0.05)).toFixed(2);
};
```

4.5:1 for normal text, 3:1 for large text (24px regular, or 19px bold) and 3:1 for non-text things like focus rings and input borders.

---

## A2 · Focus

The ring is `outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset)` — 3px berry, 3px out — on `:focus-visible`.

### A2.1 The four places the default ring fails

| place | what happens | the fix |
|---|---|---|
| primary berry button | berry ring on berry fill | `outline-color: var(--fg)` |
| a selected `.mc-pill-tab` | berry fill, berry ring | `outline-color: var(--fg)` |
| a link inside a berry banner | berry ring on dark ink | `outline-color: var(--banner-fg)` |
| a radio card | the input is the focused thing but the card has no ring | style `input:focus-visible + span` |

```css
.btn--primary:focus-visible,
.btn--danger:focus-visible,
.mc-pill-tab[aria-selected="true"]:focus-visible,
.mc-pill-tab input:checked + span:focus-visible{
  outline-color:var(--fg);
}
.banner a:focus-visible{outline-color:var(--banner-fg)}
.size-chip input:focus-visible + span{
  outline:var(--focus-w) solid var(--accent);
  outline-offset:var(--focus-offset);
}
```

### A2.2 Where focus should go

| action | focus lands on | why |
|---|---|---|
| opening a dialog | the first interactive element, or the dialog heading if the content is long | the reader starts at the top of the new context |
| closing a dialog | the button that opened it | the person resumes where they were |
| submitting a form with errors | the error summary, then the first invalid field | announced once, then fixable |
| deleting a row | the row below, or the table heading if the list is empty | focus never falls into a hole |
| changing a tab | the newly selected tab | `tabindex="-1"` on inactive tabs, arrow keys move |
| expanding a details | the summary stays focused | native behaviour, do not change it |
| after a toast | focus stays where it was | toasts are `role="status"`, never `alert` dialogs |

### A2.3 The focus-order test

Press Tab from the top of the page and count the presses to reach the main action. If it is more than eight, something is in the way: a nav with twelve links, a skip link that is not first, or a cookie banner with a link before it.

---

## A3 · Keyboard

Every control in `components.css` is native, which is why the keyboard story is short.

| component | keys it must support | where it comes from |
|---|---|---|
| `.btn` | Enter, Space | native button / link |
| `.input`, `.textarea`, `.select` | typing, Tab out, arrows in select | native |
| `.check`, `.switch` | Space toggles | native input |
| `details.acc` | Enter or Space opens; Tab moves on | native summary |
| `details.menu`, `.nav-mobile` | Enter or Space opens | native summary |
| `.tabs` | arrows between tabs, Home/End, Tab into the panel | script (see `scripts-advanced.md`) |
| `<dialog>` | Escape closes, Tab cycles inside | native `showModal()` |
| `.table` sort buttons | Enter or Space sorts | native button |
| a list that can be dragged | not keyboard only: offer move-up / move-down buttons | script |

### A3.1 The two keyboard bugs that keep coming back

1. **A `div` with a click handler.** The validator flags it (`div-onclick`), and the fix is always the same: make it a `<button type="button">`, or a link if it navigates.
2. **A hover menu that only opens on hover.** `details.menu` avoids this entirely. If a custom dropdown is used, it must open on Enter, close on Escape and not close when focus moves inside it.

### A3.2 Order and tabindex

- `tabindex` values above 0 are banned. They break the visual order.
- `tabindex="0"` on a scrollable region that has no focusable children (a wide table wrapper).
- `tabindex="-1"` on a heading you want to move focus to programmatically, and on inactive tabs.
- The skip link is the first element in the body and becomes visible on focus.

```html
<a class="skip-link" href="#main">Skip to content</a>
```

---

## A4 · Screen reader: headings, landmarks, live regions

### A4.1 The heading outline

A page needs exactly one `h1`, then no skipped levels. A typical landing page reads like this:

```
h1  invoices that chase late payers for you
  h2  three small promises, kept
  h2  set it once, then leave it alone
    h3  a nudge that knows when to stop
    h3  every reply in one thread
  h2  free until it earns its keep
  h2  before you send the first one
```

`t-label` paragraphs are visual eyebrows, not headings. Do not use `<h6>` for them.

### A4.2 Landmarks

| landmark | element | one per page? |
|---|---|---|
| banner | `header` (outside `main`) | yes |
| navigation | `nav aria-label="Primary"` | yes, one named primary |
| main | `main id="main"` | yes |
| complementary | `aside` | optional |
| contentinfo | `footer` | yes |
| search | `role="search"` or `input type="search"` in a form | optional |

Two `<nav>` elements need different labels: "Primary" and "Footer", or a screen reader's landmark menu shows two links called "navigation".

### A4.3 Live regions: the three that do all the work

```html
<!-- a result or count that changes without a page load -->
<p class="sr-only" role="status" aria-live="polite" id="res-count"></p>

<!-- an error that appears after a submit -->
<div class="form-summary" role="alert" aria-labelledby="sum-h" tabindex="-1"></div>

<!-- a toast -->
<div class="toasts" aria-live="polite" aria-atomic="false"><!-- toast nodes --></div>
```

Rules:

- `role="alert"` interrupts; use it only for errors.
- `role="status"` waits for the reader to finish; use it for counts, saves and results.
- The container exists in the DOM from first paint. Inserting a live region and its text in the same tick often reads nothing.
- Keep messages under about 100 characters. "Invoice 0411 reminded to Northline Coffee" is right; a paragraph is not.

### A4.4 The screen reader story for a bouncy page

What the reader hears, in order, on a product page — and what would ruin it:

| element | when it works | when it fails |
|---|---|---|
| hero headline | h1, one line, under 12 words | an h1 broken into five spans with `aria-label` nowhere |
| sticker row | decorative stickers `aria-hidden` | three stickers read twice each |
| blobs | `aria-hidden` on `.blob-field` | "graphic" announced nine times |
| marquee | `aria-hidden` | the same four words read four times, forever |
| stat strip | `.facts` with a `b` and a `span` | numbers with no units |
| a card | heading, text, one link | a card that is a `div` with `onclick` |

---

## A5 · Motion and vestibular safety

The global reduce block handles durations. The three things it does **not** handle, and how to finish them:

| pattern | what the global block leaves | the extra fix |
|---|---|---|
| an element hidden at `opacity:0` until an animation runs | stuck invisible at 0.01ms | keep the hidden state inside `@media (prefers-reduced-motion:no-preference)` |
| an SVG path hidden with `stroke-dasharray` | an invisible tick | set `stroke-dasharray:none;stroke-dashoffset:0` in the reduce query |
| a marquee that is only readable while moving | a horizontal band of half-read words | `flex-wrap:wrap` and normal white-space in the reduce query |

```css
@media (prefers-reduced-motion:reduce){
  .tick path{stroke-dasharray:none;stroke-dashoffset:0}
  .marquee__track{animation:none;transform:none;flex-wrap:wrap;white-space:normal}
  .confetti-piece{display:none}
}
```

### A5.1 The three-movement test

1. Turn on "Reduce motion" in the OS.
2. Reload the page. Nothing should move except a scroll as a result of your own action.
3. Hover the main cards and the primary button. Border and colour may change; nothing should translate, scale or rotate.

If the page has a JS confetti, a carousel or a `scrollIntoView`, guard those too: `matchMedia('(prefers-reduced-motion: reduce)').matches` at the call site.

---

## A6 · Zoom and reflow

At 200% zoom on a 390px viewport (an effective 195px of CSS width, which is aggressive) the page must still scroll in one direction, and every control must still be reachable. The practical tests are at 400% on a desktop (1280/4 = 320px) and 200% on a phone.

| element | what breaks at 320px | fix |
|---|---|---|
| two-column form rows | fields shrink to unreadable | `.field-row` already stacks under 640px |
| the nav | links overflow | `.nav__links` hides under 720px; check the CTA fits |
| a long button label | horizontal scroll | buttons wrap under 420px in `components.css` |
| a table | sideways page scroll | `.table-wrap` scrolls, not the page |
| a fixed-width card | clipped | use `max-width`, never `width` with px |
| the sticky buy bar | covers the last row | pad `main` by its height |
| an absolutely positioned sticker | overflows the viewport | hide under 640px or move it inline |

Text should be readable without pinch-zoom: browser text-size at 200% must not clip a heading inside a fixed-height hero. `hero-pop` uses padding and auto height, which is why it survives.

---

## A7 · Forms accessibility, the short list

- Labels are `for`/`id` pairs and always visible.
- `aria-describedby` carries the hint and the error.
- `aria-invalid="true"` on the field when the message is shown.
- Error text says what to do, not what rule was broken.
- Required fields use `required` plus a visible mark; never colour alone.
- `autocomplete` on every personal field: `name`, `email`, `tel`, `street-address`, `postal-code`, `current-password`, `new-password`.
- `inputmode` for numeric input so the phone shows a number pad.
- The submit button is a real `<button type="submit">`.
- A failed submit moves focus to the summary, and the summary links to the fields.
- Disabled buttons explain themselves in visible text.

---

## A8 · Images, icons and colour

### A8.1 Alt text in four flavours

| image | alt | example |
|---|---|---|
| informative | a sentence describing what it shows | "cream cotton cardigan folded on a pale wood table" |
| decorative | `alt=""` | a divider shape, a background pattern |
| a logo in a link | the destination, not the logo | `alt=""` on the image, `aria-label="raseed home"` on the link |
| a chart | the conclusion plus the numbers | "Bar chart: 42 invoices in January, 58 in February" |

An `<svg>` that carries meaning gets `role="img"` and a `<title>`; an `<svg>` that decorates gets `aria-hidden="true"`.

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"></path></svg>
```

### A8.2 Colour is never the message

| colour-coded | the second signal that must exist |
|---|---|
| card colour in a feature grid | a heading and a `t-label` |
| the status dot | the status word |
| the featured plan | "Most chosen" badge and a thicker border |
| the invalid field border | the error sentence and `aria-invalid` |
| the selected tab | the underline, and `aria-selected` |
| a chunky card's pink vs yellow | they are interchangeable decoration; nothing depends on it |

### A8.3 The grey test

Screenshot the page and convert it to greyscale. Every state must still be distinguishable. If the featured plan, the primary button and the primary button's disabled state all become the same grey, the design depends on colour.

---

## A9 · Touch

| target | minimum | where it comes from |
|---|---|---|
| buttons | 48px (`--btn-h`) | `components.css` |
| icon buttons | 44px (`--touch-min`) | `.icon-btn` |
| checkboxes and switches | 44px row height | `.check`, `.switch` |
| radio cards | the whole card | `<label class="chunky-card">` |
| table row actions | 32px inside a 44px row | `.cell-actions .btn` |
| nav links on mobile | 44px in the mobile panel | `.nav-mobile__panel a` (add padding if shorter) |

Two rules beyond size:

1. **Hover must not hide content.** Anything shown on hover only (a tooltip, an edit button) must also be visible on focus and on touch. The clean way is a `details.menu`, which needs neither hover nor a hack.
2. **Rotated things are not targets.** A sticker at `rotate(-2deg)` used as a button has a smaller hit area than it looks. Keep stickers decorative; if a sticker must act, remove the rotation.

---

## A10 · The 20-minute audit

Run this in order on every page before shipping. It is deliberately mechanical.

| minute | check | tool |
|---|---|---|
| 0–2 | `node scripts/validate.mjs <file>` — zero errors | terminal |
| 2–4 | `node scripts/contrast.mjs` — exit code 0 | terminal |
| 4–6 | Tab through the whole page; focus visible on every stop; skip link first | keyboard |
| 6–8 | Open every dialog and menu with the keyboard; Escape closes; focus returns | keyboard |
| 8–10 | Toggle reduce motion, reload, check nothing moves or stays hidden | OS setting |
| 10–12 | Zoom 200% at 390px; no horizontal page scroll; all controls reachable | browser |
| 12–14 | Read the heading outline (or the accessibility tree); one h1; no skipped levels | devtools |
| 14–16 | Screenshot greyscale; every state still distinguishable | image tool |
| 16–18 | Check every form: label, hint, error, autocomplete, error summary | source |
| 18–20 | Check every `aria-live` region actually updates; check every alt text | source |

### A10.1 Accessibility checklist

- [ ] Every text pair is at least 4.5:1; muted on paper is the floor.
- [ ] Pastels carry ink text; berry fill carries white.
- [ ] Focus rings are visible on berry, on selected pills and on dark banners.
- [ ] Focus returns after every dialog, menu and row deletion.
- [ ] No `tabindex` above 0 anywhere.
- [ ] One h1, no skipped heading levels, labelled landmarks.
- [ ] Live regions exist before they speak, and stay short.
- [ ] Reduce motion stops everything, including JS confetti.
- [ ] 200% zoom at 390px clips nothing.
- [ ] Every state is distinguishable in greyscale.
- [ ] Every target is 44px or larger; nothing important is hover-only.
- [ ] Every image has the right kind of alt text; every decorative SVG is hidden.
