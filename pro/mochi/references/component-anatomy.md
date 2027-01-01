# Component anatomy · every class in `components.css`, inside out

One entry per component: the parts, the required markup, the variant table, and the two ways people usually break it. This is the reference you keep open while building, because it answers "which class carries that" without opening the stylesheet.

**Reading the entries:** `required` parts are in the shipped CSS and have no defaults you can omit. `optional` parts are documented in the comments of `components.css`. `never` is the misuse the validator or the review will catch.

| group | components |
|---|---|
| A · actions | `.btn` and its eight modifiers, `.icon-btn`, `.link-arrow`, `.spinner`, `.copy-btn` |
| B · forms | `.field`, `.input`, `.textarea`, `.select`, `.field-row`, `.input-group`, `.search`, `.check`, `.switch`, `.form-summary` |
| C · data | `.table-wrap`, `.table`, `.dot`, `.status`, `.badge`, `.mono`, `.dl` |
| D · structure | `.card`, `.panel`, `.facts`, `.fact`, `.stat-row`, `.avatar`, `.avatar-group`, `.quote` |
| E · navigation | `.nav`, `.nav__links`, `.nav-mobile`, `.tabs`, `.tab`, `.tabpanel`, `details.acc`, `.crumbs`, `.pager`, `.steps` |
| F · feedback | `.alert`, `.banner`, `.toast`, `.toasts`, `dialog.dialog`, `.tip`, `details.menu`, `.empty`, `.skeleton`, `.progress` |
| G · content | `.code`, `.kbd`, `.quote`, `.pricing`, `.plan`, `.footer`, `.divider-label` |
| H · signature | `.chunky-card`, `.chunky-hover`, `.sticker`, `.blob-field`, `.hero-pop`, `.berry-underline`, `.marquee`, `.squish`, `.pop-in`, `.wiggle`, `.mochi-dots`, `.mc-pill-tab`, `.confetti-piece` |

---

## A · Actions

### `.btn`

**Parts:** none — a button, a link or a label with `class="btn"`.
**Required:** the element is a `<button type="…">` or an `<a href="…">`. Never a `div`.
**Variants:**

| class | what it changes | when |
|---|---|---|
| `.btn--primary` | berry fill, white text | the one action on the view |
| `.btn--secondary` | white fill, 2px ink border | the alternative |
| `.btn--quiet` | no border, no fill | the third option, links inside forms |
| `.btn--danger` | danger fill | destructive confirmation only |
| `.btn--link` | bare link, underlined | inline, in a sentence |
| `.btn--sm` | 34px tall | inside tables and cards |
| `.btn--lg` | 56px tall | the hero action |
| `.btn--icon` | square, 48px | icon-only, needs `aria-label` |
| `.btn--block` | full width | a card's action, a mobile submit |

**Broken two ways:** two `.btn--primary` in one view; a `<button>` with no `type`, which defaults to submit inside a form and silently posts the wrong thing.

### `.icon-btn`

**Parts:** an `<svg class="icon">` inside.
**Required:** an `aria-label` naming the action (not "button").
**Broken two ways:** using it as the only control for something important (a 44px icon is a small target on a phone); forgetting that the icon needs `aria-hidden="true"` so the label is the only thing announced.

### `.link-arrow`

**Parts:** text plus `<span aria-hidden="true">→</span>`.
**Broken two ways:** the arrow inside the link text without `aria-hidden` (a reader says "rightwards arrow"); a label that says "Read more" instead of the destination.

### `.spinner`

**Parts:** a single element, 18px.
**Broken two ways:** using it for anything longer than two seconds (a spinner with no sentence looks broken); forgetting reduced motion, which leaves the ring frozen mid-spin.

---

## B · Forms

### `.field`

**Parts, in order:** `.field__label` → `.field__hint` → the control → `.field__error`.
**Required:** `for` and `id` matching; `aria-describedby` pointing at the hint and the error.
**Never:** a hint below the input; a label only on the left; a required field marked with colour alone.

```html
<div class="field">
  <label class="field__label" for="f-name">Client name</label>
  <p class="field__hint" id="f-name-hint">The name that appears on the invoice.</p>
  <input class="input" id="f-name" name="client" aria-describedby="f-name-hint">
  <p class="field__error" id="f-name-err">Add a name so the invoice says who it is for.</p>
</div>
```

### `.input`, `.textarea`, `.select`

| control | height | notes |
|---|---|---|
| `.input` | 48px | `type` matters: email, tel, date, search |
| `.textarea` | 120px, resize vertical | `rows` sets the first height |
| `.select` | 48px, native arrow | use below fifteen options |

**Broken two ways:** `type="number"` for money; a placeholder used as the label.

### `.field-row` and `.field-row--3`

Two or three equal columns above 640px, one column below.
**Never:** a pair that is not a pair (first and last name yes; email and a note no).

### `.input-group` and `.input-affix`

Use for a currency symbol, a unit, or a reveal button.
**Broken two ways:** the affix read aloud (needs `aria-hidden="true"`); the group wrapping on a narrow screen because the input has no `min-width:0`.

### `.search`

**Parts:** the `.icon` (positioned), the input with 38px left padding, a label (often `.sr-only`).
**Never:** no label at all. A magnifier is not a label.

### `.check`

**Parts:** the native checkbox, then `.check__text` (optionally with a `small`).
**Never:** a checkbox inside a `div` with a click handler; a coloured square pretending to be a checkbox.

### `.switch`

**Parts:** a label carrying `.switch__track` and `.check__text`, plus the checkbox addressed by `for`. The track is `aria-hidden`.
**Never:** a switch for a setting that needs a save button — that is a checkbox.

### `.form-summary`

A bordered summary at the top of a long form, `role="alert"`, focusable with `tabindex="-1"`, with one link per field.
**Never:** a summary that does not link to its fields.

---

## C · Data

### `.table-wrap` + `.table`

**Parts:** the wrapper is the scroll container; the table holds a `<caption>`, `thead`, `tbody`, optional `tfoot`.
**Required:** `scope="col"` on every header; `scope="row"` on row headers.
**Variants:** `.table--top` (aligned to top), `.table--flush` (no last border), `.table--compact` (tight padding), `.table--ruled` (top rule), `.table--stack` (phone layout).
**Broken two ways:** no caption the reader can announce; `colspan` that does not match the column count in the empty row.

### `.dot`, `.status`

**Parts:** `.status` contains the dot and the word, in that order.
**Variants:** `.dot--ok`, `.dot--warn`, `.dot--danger`, and matching `.status--…`.
**Never:** a dot with no word next to it.

### `.badge`

A small uppercase pill with a 1px border.
**Variants:** `.badge--accent` (berry), `.badge--ok`, `.badge--warn`, `.badge--danger`.
**Broken two ways:** a badge that repeats the heading; a badge used as a button.

### `.dl`

A two-column definition list that stacks under 900px.
**Broken two ways:** a long value without a break (use a `word-break` on URLs); `dt` and `dd` inside a `div` without a wrapping `dl`.

---

## D · Structure

### `.card`

**Parts, all optional:** `.card__head` → `.card__title` + `.card__meta` + `.card__body` → `.card__foot`.
**Variants:** `.card--flush` (no padding, for media), `.card--quiet` (transparent, bordered), `.card--pad-sm`, `.card--pad-lg`.
**Rule:** one idea per card and one action in the footer.
**Broken two ways:** a card inside a card; six cards with no heading in the first one.

### `.panel`

A `--bg-2` surface with a 1px border and a 24px radius. Cheaper-looking than a card on purpose: use it for groups, filters and side content, and reserve `.card` for the one thing on the page you want read.

### `.facts` and `.fact`

**Parts:** `.facts` with three `.fact`s; each `.fact` has a `<b>` (the number) and a `<span>` (the label).
**Broken two ways:** a number with no unit; four facts in a three-column grid (the fourth wraps to a second row alone).

### `.stat-row`

For a dashboard header. `.stat__value` in the display face, `.stat__label` in the label face. No card around it.

### `.avatar` and `.avatar-group`

Initials in a circle, 36px (`.avatar--sm` 28, `.avatar--lg` 48). The group overlaps with a 2px ring in the page ground.
**Never:** an avatar as the only label for a person.

### `.quote`

Blockquote with the display face at `--fs-lede`, max 34ch, and a `<cite>` in the label face.
**Never:** a quote with no attribution; a quote longer than three lines (that is a section, not a pull quote).

---

## E · Navigation

### `.nav`

`min-height:72px`, a bottom rule, `.nav__inner` in a container with brand, links, CTA.
**Parts:** `.nav__brand` (the wordmark with a berry dot), `.nav__links` (with `aria-label`), `.nav__cta`.
**Broken two ways:** `aria-current="page"` missing on the current link (no berry underline); a nav with six links between 721 and 900px, where it has no room.

### `.nav-mobile`

A `<details>` that shows under 720px, with a summary carrying `.icon-btn` and `aria-label="Menu"`, and a `.nav-mobile__panel`.
**Never:** a hamburger that needs JavaScript and does nothing with JS off — `<details>` works for free.

### `.tabs`, `.tab`, `.tabpanel`

**Parts:** a tablist with `role="tablist"` and an `aria-label`; buttons with `role="tab"`, `aria-selected`, `aria-controls` and `tabindex`; panels with `role="tabpanel"`, `aria-labelledby` and `hidden`.
**Never:** a tab without `aria-controls`; a panel without `hidden`; arrows that do not move (the script is in `scripts-advanced.md` §1).

### `details.acc`

Native accordion with a `+`/`–` marker from CSS. **Never:** a `div` that looks like an accordion; a script that hides the summary.

### `.crumbs`

An `ol` with links and a final non-link item carrying `aria-current="page"`. Start at the section, not the site name.
**Broken two ways:** `/` separators drawn with characters instead of the CSS pseudo-element; the current page as a link.

### `.pager`

Square chips with the current page inverted (`[aria-current="page"]`). Keep the words Previous and Next alongside the numbers.

### `.steps`

A three-column ordered list with a counter: `01`, `02`, `03` in mono above the label, then the text.
**Variants:** `.is-current` (berry top rule), `.is-done` (matcha top rule).
**Broken two ways:** four steps in a three-column grid; a step label that does not name the answer.

---

## F · Feedback

### `.alert`

**Parts:** an inline `.icon`, then a `div` with `.alert__title` and a sentence.
**Variants:** `.alert--ok`, `.alert--warn`, `.alert--danger`.
**Never:** a floating alert; an alert that says "Error" with no sentence.

### `.banner`

A full-width ink strip for one site-wide message, inside a container with a dismiss button.
**Never:** a banner that sells a second product on every page.

### `.toast` and `.toasts`

**Parts:** `.toast__body` (with `.toast__title`), a `.toast__close` button with an `aria-label`.
**Container:** `.toasts` is fixed bottom-right, `aria-live="polite"`, `pointer-events:none` (children re-enable).
**Broken two ways:** a toast with no `role="status"`; a toast that never dismisses.

### `dialog.dialog`

**Parts:** `.dialog__head` (title + close), `.dialog__body`, `.dialog__foot` (quiet cancel, then the action).
**Required:** `aria-labelledby` pointing at the title; `showModal()` in the script.
**Never:** a `div` modal; a footer where cancel and confirm have the same weight.

### `.tip`

`[data-tip]` on a focusable element, the tooltip drawn from the attribute. **Never:** a tooltip that holds the only copy of a price or a rule.

### `details.menu`

A `<details>` with a summary (`.icon-btn` or `.btn`), then `.menu__panel` containing `.menu__item` rows and `.menu__sep` dividers. The destructive item is last with `.menu__item--danger`. The summary's `aria-label` names the row.

### `.empty`

**Parts:** `.empty__icon`, an `h3`, a `p` (max 38ch), one `.btn`.
**Variants by state:** first run, cleared, no results, broken. Every one names what will appear.

### `.skeleton`

Height variants: `.skeleton--text`, `--title`, `--block`, `--circle`; width helpers `--w-75`, `--w-50`, `--w-25`. Match the shape being replaced. Container gets `aria-busy="true"`.

### `.progress`

A `.progress__bar` inside, width from an inline style like `style="width:64%"`.
**Variants:** `.progress--ok`, `--warn`, `--danger`.
**Required:** `role="progressbar"` with `aria-valuenow` on the outer element, and the percentage written out.

---

## G · Content

### `.code`

A `figure` or `pre` with a `.copy-btn` in the corner. The button needs a label and a state change; the script is `scripts-advanced.md` §8.
**Never:** a code block wider than the card without horizontal scroll; inline code in a heading.

### `.kbd`

A small bordered key. `<span class="kbd">Esc</span>` — always beside the word explaining the action, not instead of it.

### `.pricing` and `.plan`

Three `.plan` cards in `.pricing`, one `.plan--featured` (2px border, ordered first under 900px).
**Parts:** `.plan__name`, `.plan__price` (with a `small` unit), `.plan__list`, a `.btn`.
**Broken two ways:** a fourth plan; features that also appear in a comparison table below.

### `.footer`

`.footer__grid` with the brand block and up to four link groups, then `.footer__legal`.
**Never:** twelve links in two columns; a legal line that omits the year.

### `.divider-label`

A rule with a word in the middle (`or use your card`). Use it once per form.

---

## H · Signature parts

### `.chunky-card`

White, 2px ink border, 24px radius, 6px hard offset shadow.
**Colour variants:** `--yellow`, `--mint`, `--blush`, `--sky`. All of them take **ink text**.
**Rule:** one chunky card per screen that is not a feature grid. A page of them is exhausted.
**Broken two ways:** white or grey text on a pastel card; a chunky card inside a chunky card.

### `.chunky-hover`

The lift (up 4px, 10px shadow) and the press (down 3px, 2px shadow) in the spring curve. Put it on a chunky card, not on a plain card — a plain card is 1px, so the shadow jump looks wrong.

### `.sticker`

A pill in a fruit colour with a 2px ink border, a hard shadow and a −2° rest rotation. Variants `--pink`, `--mint` (and the default yuzu).
**Never:** more than one sticker row per screen; a sticker used as a button (a rotated target has a smaller hit area than it looks).

### `.blob-field` + `.blob`

Three blobs (`--1`, `--2`, `--3`) in a field that is `position:absolute; inset:0; pointer-events:none; z-index:0`. The field is `aria-hidden`. Text columns sit in `position:relative` above it, ideally inside a solid card if any blob crosses them.
**Broken two ways:** a blob behind paragraph text (blur muddies small type); four or more blobs.

### `.hero-pop`

The hero wrapper: 96px top padding, a display h1 at up to 4.8rem, an `em` with a yuzu underline drawn behind it. Under 720px the padding drops to 60/52.
**Never:** two `hero-pop` sections on a page.

### `.berry-underline`

The hoverable yuzu highlight behind words. Use it on one phrase per headline, never on a whole heading.

### `.marquee`

A band with a track holding two identical spans that translates −50% for a seamless loop.
**Required:** `aria-hidden="true"` on the band, and the same content somewhere in normal flow if it matters.
**Broken two ways:** a unique price inside it; a reduced-motion block that stops the animation but leaves the words half-visible (add `flex-wrap:wrap`).

### `.squish`

Scale 1.05 and tilt −1.5° on hover, scale .93 on press, 260ms spring. Use on the primary button and on play tiles.
**Never:** `.squish` and `.wiggle` on the same element.

### `.pop-in`, `.wiggle`, `.mochi-dots`

`.pop-in` is the single entrance animation (`480ms`, stagger with `--2` and `--3` at 60ms). `.wiggle` is a hover-only 420ms waggle. `.mochi-dots` is three dots, orbited by 120ms delays, aria-hidden, for a working state.

### `.mc-pill-tab`

A pill with a 2px ink border. Selected state is berry fill and white text via `[aria-selected="true"]`; as a toggle, use `aria-pressed` and the selected look is yours to add.

### `.confetti-piece`

A 10×14 rectangle created by script with `--dx`, `--dy`, `--rot`, removed after about a second. Guard the creation with the reduced-motion check.

---

## The anatomy checklist

- [ ] Every interactive element is a `button` or an `a`, never a `div`.
- [ ] Every `svg.icon` is `aria-hidden`, every icon-only button has a label.
- [ ] Every field has a label, a hint and a wired error.
- [ ] Every table has a caption and scoped headers.
- [ ] Every status is a word plus a dot.
- [ ] Every `dialog` is a `<dialog>` with `aria-labelledby` and a returning focus.
- [ ] Every empty state has one action.
- [ ] Every chunky card carries ink text.
- [ ] One chunky card family per screen, one primary button per view, one hero.
- [ ] Every signature part's reduced-motion behaviour is checked.
