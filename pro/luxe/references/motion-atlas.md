# Motion atlas · 30 restrained animations for the luxe style

> Part of the luxe skill. Read `SKILL.md` and `references/motion.md` first.
> Rules that every entry obeys: state 240ms, enter 650ms, press 160ms; curves `ease-out` for state and
> `cubic-bezier(.22,1,.36,1)` for enter; nothing bounces; everything sits inside
> `@media (prefers-reduced-motion: no-preference)` and carries a reduced-motion note.
> Durations and easings come from `tokens.css`: `--dur-state`, `--dur-enter`, `--dur-press`, `--ease-state`,
> `--ease-enter`.

## Contents

| group | entries | subject |
|---|---|---|
| A | 1–8 | entrances: the hero, a plate, a section |
| B | 9–14 | hairlines and rules that draw |
| C | 15–20 | state changes: buttons, links, inputs, switches |
| D | 21–25 | crossfades: panel swaps, tab panels, image swaps |
| E | 26–30 | the small ones: spinners, dots, progress, skeletons, dialog |

---

## A · entrances

### 1 · the hero entrance
The only page-load animation allowed. Label, ornament, headline and lede arrive as one block, 650ms, no bounce.

```css
@keyframes luxe-rise {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-enter {
    animation: luxe-rise var(--dur-enter) var(--ease-enter) both;
  }
  .hero-enter--2 { animation-delay: 90ms; }
  .hero-enter--3 { animation-delay: 180ms; }
}
```

Reduced motion: no rule runs, and because the element's natural state is `opacity: 1`, nothing has to be undone.
Never set `opacity: 0` outside the media query.

### 2 · the ornament's line draw
The two hairlines of `.ornament` grow out from the centre, the diamond arrives last.

```css
@keyframes luxe-line {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes luxe-diamond {
  from { opacity: 0; transform: rotate(45deg) scale(.6); }
  to   { opacity: 1; transform: rotate(45deg) scale(1); }
}

@media (prefers-reduced-motion: no-preference) {
  .ornament::before,
  .ornament::after {
    transform-origin: center;
    animation: luxe-line 900ms var(--ease-enter) both;
  }
  .ornament i {
    animation: luxe-diamond 650ms var(--ease-enter) 180ms both;
  }
}
```

Reduced motion: the hairline is already `flex: 1` and visible, and the diamond is a rotated square with no
opacity of its own. Nothing else needed.

### 3 · the plate that settles
A plate fades up by 8px inside its own wrapper, never the whole section.

```css
@media (prefers-reduced-motion: no-preference) {
  .plate--settle > img {
    animation: luxe-rise 650ms var(--ease-enter) both;
  }
}
```

Reduced motion: the image is visible at rest; the animation only adds the settle. Do not combine this with a
`loading="lazy"` plate above the fold — the animation would run before the image exists.

### 4 · the stagger that is a list, not a wave
Four cards arrive 70ms apart. Above about 120ms apart the stagger reads as a slideshow.

```css
@media (prefers-reduced-motion: no-preference) {
  .grid--3 > .card:nth-child(1) { animation: luxe-rise var(--dur-enter) var(--ease-enter) 0ms both; }
  .grid--3 > .card:nth-child(2) { animation: luxe-rise var(--dur-enter) var(--ease-enter) 70ms both; }
  .grid--3 > .card:nth-child(3) { animation: luxe-rise var(--dur-enter) var(--ease-enter) 140ms both; }
}
```

Reduced motion: every card is visible at rest. Keep the stagger to a maximum of four items; a nine-item stagger
is 630ms of nothing.

### 5 · the section that fades on first view
One fade, once, when a section crosses 85% of the viewport. No translate, no scale.

```css
@keyframes luxe-fade {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@media (prefers-reduced-motion: no-preference) {
  .fade-in {
    animation: luxe-fade 650ms var(--ease-enter) both;
    animation-timeline: view();
    animation-range: entry 10% cover 35%;
  }
}
```

Reduced motion: `.fade-in` has no opacity of its own outside the query, so it is simply visible. `animation-timeline`
is progressive enhancement: browsers without it show the element at rest.

### 6 · the table row that appears
A new ledger row fades in over 240ms after a reminder is sent.

```css
@media (prefers-reduced-motion: no-preference) {
  .row-enter { animation: luxe-fade var(--dur-state) var(--ease-state) both; }
}
```

Reduced motion: the row appears at once. The JavaScript that adds the class does not need to check the media
query — the animation simply does nothing.

### 7 · the dialog's entrance
A dialog scales from .98 and fades, 240ms. No slide from the edge, no spring.

```css
@keyframes luxe-dialog {
  from { opacity: 0; transform: scale(.98); }
  to   { opacity: 1; transform: scale(1); }
}

@media (prefers-reduced-motion: no-preference) {
  dialog.dialog[open] {
    animation: luxe-dialog var(--dur-state) var(--ease-enter);
  }
  dialog.dialog::backdrop {
    animation: luxe-fade var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the dialog opens instantly with the same focus behaviour. The backdrop needs no animation at all
when motion is off.

### 8 · the band that arrives without moving
`.green-band` gets no animation. If a page wants one, it is a fade on the h2 only — never on the whole band.

```css
@media (prefers-reduced-motion: no-preference) {
  .green-band h2 {
    animation: luxe-fade 650ms var(--ease-enter) both;
    animation-timeline: view();
    animation-range: entry 20% cover 40%;
  }
}
```

Reduced motion: the h2 is ink on green at rest, so nothing has to be rewritten.

---

## B · hairlines that draw

### 9 · the rule under a section head
A single 1px rule draws from the left over 650ms, once, when the head enters.

```css
@keyframes luxe-rule {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

@media (prefers-reduced-motion: no-preference) {
  .rule-draw {
    transform-origin: left center;
    animation: luxe-rule var(--dur-enter) var(--ease-enter) both;
    animation-timeline: view();
    animation-range: entry 20% cover 40%;
  }
}
```

Reduced motion: the rule is a `border-top` on the same element; a border cannot be scaled, so the animation only
applies to a pseudo-element variant. If the rule is the actual border, skip the animation.

### 10 · the nav underline on hover
The current-page hairline in `.nav__links` grows from the centre in 240ms.

```css
@media (prefers-reduced-motion: no-preference) {
  .nav__links a {
    position: relative;
  }
  .nav__links a::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 0;
    height: 1px;
    background: var(--accent);
    transform: translateX(-50%);
    transition: width var(--dur-state) var(--ease-state);
  }
  .nav__links a:hover::after,
  .nav__links a:focus-visible::after,
  .nav__links a[aria-current="page"]::after {
    width: 100%;
  }
}
```

Reduced motion: the component's own `border-bottom-color` rule still marks the current page, so the state does
not depend on the animation.

### 11 · the input's underline that fills
The field's border darkens and a 1px gold line draws across on focus.

```css
@media (prefers-reduced-motion: no-preference) {
  .field--underline .input {
    border-width: 0 0 1px;
    border-radius: 0;
  }
  .field--underline .input:focus-visible {
    outline: none;
    box-shadow: none;
    border-bottom-color: var(--accent);
  }
}
```

Reduced motion: the border colour still changes, which is the state. `box-shadow: none` is only there to remove
any inherited focus shadow; the focus ring is drawn by `outline`, not by this rule. (A stylesheet that sets
`outline: none` on the input must restore the ring on `:focus-visible`; see playbook D section 5.)

### 12 · the accordion's rule
`details.acc` draws its top rule as the summary opens; the `+` turns to a `–` in place.

```css
@media (prefers-reduced-motion: no-preference) {
  details.acc[open] > summary::after {
    transition: transform var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the marker changes character (`+` to `–`) rather than rotating, so the state is legible without
motion. That is why the component uses a character and not a rotating chevron.

### 13 · the progress bar's fill
The bar fills over 650ms when it first appears; on update it moves in 240ms.

```css
@media (prefers-reduced-motion: no-preference) {
  .progress__bar {
    transition: width var(--dur-state) var(--ease-state);
  }
  .progress--enter .progress__bar {
    animation: luxe-bar 650ms var(--ease-enter) both;
  }
}
@keyframes luxe-bar {
  from { width: 0; }
}
```

Reduced motion: the bar sits at its final width, because the width is an inline style and the keyframe only
restates the start. `@keyframes { from { width: 0 } }` is safe: with no animation the element keeps its width.

### 14 · the tab indicator that slides
Only if the tabs are equal width; otherwise it jumps. 240ms, ease-out, no overshoot.

```css
@media (prefers-reduced-motion: no-preference) {
  .tabs__indicator {
    transition: transform var(--dur-state) var(--ease-state), width var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the indicator is positioned by the script at the active tab; with transitions off it simply
appears there. State is also carried by `aria-selected` and ink text, never by the indicator alone.

---

## C · state changes

### 15 · the button's hover
Background moves to the green, 240ms, no lift in this style except 1px on the secondary.

```css
@media (prefers-reduced-motion: no-preference) {
  .btn {
    transition: background-color var(--dur-state) var(--ease-state),
                color var(--dur-state) var(--ease-state),
                border-color var(--dur-state) var(--ease-state);
  }
  .btn--secondary:hover { transform: translateY(-1px); }
}
```

Reduced motion: the colour change is the state and still happens; the transform is dropped. Note the press state
(`transform: scale(.975)` in components.css) is not motion in the vestibular sense but it is dropped too by the
global reduced-motion block — that is fine, the button still shows its hover colour.

### 16 · the link's underline thickening
`text-decoration-thickness` from 1px to 2px, 240ms. No colour change.

```css
@media (prefers-reduced-motion: no-preference) {
  a {
    transition: text-decoration-thickness var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the underline is already there at 1px; hover still thickens it instantly.

### 17 · the card's hairline on hover
A card that is a link: the border shifts from `--line` to `--line-2`, and nothing moves.

```css
@media (prefers-reduced-motion: no-preference) {
  a .card {
    transition: border-color var(--dur-state) var(--ease-state),
                background-color var(--dur-state) var(--ease-state);
  }
  a:hover .card,
  a:focus-visible .card {
    border-color: var(--line-2);
    background: var(--surface);
  }
}
```

Reduced motion: the border colour still changes on hover; only the transition is cut.

### 18 · the plate's two percent zoom
The only transform allowed on an image: 1.02 over 650ms.

```css
@media (prefers-reduced-motion: no-preference) {
  .plate > img {
    transition: transform var(--dur-enter) var(--ease-enter);
  }
  a:hover .plate > img,
  a:focus-visible .plate > img {
    transform: scale(1.02);
  }
}
```

Reduced motion: the image does not move. The link still has a ring and an underline, so the affordance survives.

### 19 · the switch's track
The knob slides 18px in 240ms; the track's background moves to the accent at the same time.

```css
@media (prefers-reduced-motion: no-preference) {
  .switch__track {
    transition: background-color var(--dur-state) var(--ease-state),
                border-color var(--dur-state) var(--ease-state);
  }
  .switch__track::after {
    transition: transform var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the knob jumps and the colour changes. The state is also carried by the input's checked state
and its visible word label, so nothing is lost.

### 20 · the copy button's confirmation
A copy button swaps its word to `Copied` for 1,200ms, then back. No tick icon, no colour flash.

```css
@media (prefers-reduced-motion: no-preference) {
  .copy-btn__label { transition: opacity var(--dur-press) var(--ease-state); }
}
```

```js
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const label = btn.querySelector('.copy-btn__label');
    await navigator.clipboard.writeText(btn.dataset.copy || location.href);
    const old = label ? label.textContent : btn.textContent;
    if (label) label.textContent = 'Copied';
    else btn.textContent = 'Copied';
    setTimeout(() => { if (label) label.textContent = old; else btn.textContent = old; }, 1200);
  });
});
```

Reduced motion: the word still changes; it is a text swap, not an animation.

---

## D · crossfades

### 21 · the panel swap
Two tab panels, one visible: the outgoing fades to 0 in 160ms, the incoming fades in over 240ms.

```css
@keyframes luxe-out {
  from { opacity: 1; }
  to   { opacity: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .tabpanel[data-leaving="true"] { animation: luxe-out var(--dur-press) var(--ease-state) both; }
  .tabpanel:not([hidden]) { animation: luxe-fade var(--dur-state) var(--ease-state) both; }
}
```

Reduced motion: the swap is instant; `hidden` does the work. The script must not wait for `animationend` when
motion is off — check the media query, or use a timeout that is zero under reduced motion.

### 22 · the image crossfade in a gallery
A looked-at plate fades to its second crop in 650ms. No zoom, no parallax.

```css
@media (prefers-reduced-motion: no-preference) {
  .plate--swap > img {
    transition: opacity var(--dur-enter) var(--ease-enter);
  }
  .plate--swap.is-swapping > img { opacity: .0; }
}
```

Reduced motion: the image swaps without the fade. An opacity of 0 for a few frames is invisible to a screen
reader and harmless to a sighted reader, but it must not be the resting state.

### 23 · the colour crossfade on a theme-less panel
There is no dark mode; the only colour crossfade is a panel going from ground to tonal when selected.

```css
@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition: background-color var(--dur-state) var(--ease-state),
                border-color var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the tonal change happens at once, which is the whole state.

### 24 · the accordion body opening
`<details>` has no animation by default and that is the house style. If one is wanted, fade the body only.

```css
@media (prefers-reduced-motion: no-preference) {
  details.acc[open] > .acc__body {
    animation: luxe-fade var(--dur-state) var(--ease-state) both;
  }
}
```

Reduced motion: the body appears at once. Note the height is never animated: animating `height: auto` needs a
JavaScript measurement and it makes the page jump while the reader is reading.

### 25 · the modal backdrop
Half a second of ink at 50%, fading in over 240ms.

```css
@media (prefers-reduced-motion: no-preference) {
  dialog.dialog::backdrop {
    background: var(--backdrop);
    animation: luxe-fade var(--dur-state) var(--ease-state);
  }
}
```

Reduced motion: the backdrop is present with no fade. Never animate the backdrop's colour toward a gradient —
there are no gradients in this style.

---

## E · the small ones

### 26 · the spinner
650ms linear, infinite, one border side transparent. The only looping animation in the style.

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid var(--line);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 650ms linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .spinner { animation: none; opacity: .6; border-top-color: var(--muted); }
}
```

Reduced motion: the spinner stops and dims. The word beside it (`Sending your reminder…`) carries the meaning,
so a stopped spinner is still a status.

### 27 · the busy button's spinner
The button's `::before` becomes a spinner; the label stays.

```css
@media (prefers-reduced-motion: no-preference) {
  .btn[aria-busy="true"]::before { animation: spin 650ms linear infinite; }
}
@media (prefers-reduced-motion: reduce) {
  .btn[aria-busy="true"]::before { animation: none; opacity: .5; }
}
```

Reduced motion: the button is `aria-busy="true"`, so a screen reader announces the state and a sighted reader
sees the dimmed mark. Nothing depends on the rotation.

### 28 · the skeleton's shimmer, removed
A skeleton in this style does not shimmer. It is a tonal block, and if it must move, it pulses opacity between
.55 and 1 over 1.6s.

```css
@keyframes luxe-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: .55; }
}
@media (prefers-reduced-motion: no-preference) {
  .skeleton--pulse { animation: luxe-pulse 1600ms var(--ease-state) infinite; }
}
```

Reduced motion: the block sits still at full opacity. A skeleton that pulses is a placeholder; one that sits
still is a placeholder too, and quieter.

### 29 · the status dot that does not blink
No blinking dots, ever. If a status needs to read as live, its word changes and the dot is static.

```css
.dot--live {
  background: var(--ok);
  /* no animation: a blinking dot is banned in this style */
}
```

Reduced motion: not applicable — there is nothing to reduce. This entry exists to say "no" for a pattern that
every dashboard library offers.

### 30 · the focus ring that appears
The ring itself appears in 160ms rather than snapping.

```css
@media (prefers-reduced-motion: no-preference) {
  :focus-visible {
    transition: outline-color var(--dur-press) var(--ease-state),
                outline-offset var(--dur-press) var(--ease-state);
  }
}
```

Reduced motion: the ring is there at once. The ring must never fade in from transparent: a keyboard user needs it
on the same frame as the focus change. If this transition delays visibility even by a frame, delete the entry.

---

## F · what is banned

| pattern | why it is banned |
|---|---|
| a bounce or elastic curve | the page has nothing to prove |
| a scroll-jacking parallax | it fights the reader's own scrolling |
| an element that animates on scroll every time it re-enters | the second viewing is a stutter |
| a drawer that slides from the right | a slide implies an app; this is a page |
| a number that counts up | the number is a fact, not a slot machine |
| a marquee, a ticker, a rotating word | moving text is unreadable at 19px serif |
| a shimmer on a skeleton | a shimmer says "loading"; the word already says it |
| a blinking status dot | fails 2.2.2 and looks like a server rack |
| a carousel | advances without permission |
| a page transition (fade between pages) | it makes navigation feel slower than it is |
| a hover zoom above 1.02 | a bounce in disguise |
| a confetti, a sparkle, a celebration | the style does not celebrate; it confirms |

---

## G · the motion table

| motion | duration | easing | reduced motion | where |
|---|---|---|---|---|
| hero entrance | 650ms | `--ease-enter` | no rule; visible at rest | 1 |
| ornament draw | 900ms | `--ease-enter` | no rule; visible at rest | 2 |
| plate settle | 650ms | `--ease-enter` | no rule | 3 |
| three-card stagger | 650ms + 70ms | `--ease-enter` | no rule | 4 |
| section fade on view | 650ms | `--ease-enter` | visible at rest | 5 |
| ledger row enter | 240ms | `--ease-state` | no rule | 6 |
| dialog open | 240ms | `--ease-enter` | instant | 7 |
| nav underline | 240ms | `--ease-state` | border still marks state | 10 |
| progress fill | 240ms / 650ms | both | final width | 13 |
| button hover | 240ms | `--ease-state` | colour still changes | 15 |
| card hairline | 240ms | `--ease-state` | colour still changes | 17 |
| plate zoom | 650ms | `--ease-enter` | no transform | 18 |
| switch knob | 240ms | `--ease-state` | jumps | 19 |
| copy label | 160ms | `--ease-state` | text still swaps | 20 |
| panel crossfade | 160 / 240ms | both | instant `hidden` | 21 |
| spinner | 650ms linear | linear, infinite | stopped and dimmed | 26 |
| skeleton pulse | 1600ms | `--ease-state` | still | 28 |

---

## H · how to add a new motion

1. **Write the reduced-motion state first.** Decide what the element looks like with no animation. If that is not
   a complete design, the animation is not decoration — it is a dependency, and it has to go.
2. **Put the animation inside `@media (prefers-reduced-motion: no-preference)`.** Never outside it, never with an
   `opacity: 0` resting state outside it.
3. **Choose a duration from the table.** State 240ms, enter 650ms, press 160ms. There are no other durations.
4. **Choose a curve.** `--ease-state` for a change, `--ease-enter` for an arrival. There are no other curves.
5. **Animate opacity and transform only.** Width, height, top and left cause layout; a progress bar's width is the
   one exception because it is a single element.
6. **Check it at 320px and at 200% zoom.** A translate of 10px is a quarter of a 40px block; the same number is
   nothing at 1280.
7. **Check it with the reduced-motion toggle on.** The page must be complete and readable.

### The three questions before shipping an animation

- Does the page still say everything if this animation never plays?
- Does the movement mean something (an arrival, a state), or is it a mood?
- Would a reader who has asked their system for less motion see the same facts in the same order?

If the three answers are yes, the animation may ship. If any is no, delete it and add the space instead — the
style has never needed a bounce to say a thing is there.
