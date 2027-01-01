# Motion atlas · 40 named animations for mochi

Every keyframe worth having in this style, with the class that uses it, the duration and curve from `tokens.css`, and what happens under `prefers-reduced-motion`.

**The rules that apply to every entry:**

- Durations come from `--dur-press` (140ms), `--dur-state` (200ms) and `--dur-enter` (520ms). Where a number differs it is written out and explained.
- Curves come from `--ease-state` (ease-out), `--ease-enter` (cubic-bezier(.22,1.2,.36,1)) and `--mc-spring` (cubic-bezier(.34,1.56,.64,1)).
- Springs go on transforms of small objects. They never go on opacity, `height`, or a full-width container.
- Every entry names its reduced-motion outcome. The global block in `tokens.css` already cuts durations to 0.01ms; the per-animation notes below say what remains visible when it does.
- An animation that expresses a result must have a static word beside it. That word is listed in each entry as **backup**.

| # | name | used on | duration | curve |
|---|---|---|---|---|
| 1 | `mc-pop` | hero, first card | 480ms | spring |
| 2 | `mc-float` | auras | 9s alternate | spring-soft |
| 3 | `mc-mc-ticker` | word band | 26s linear | linear |
| 4 | `mc-micro-lift` | a mc-chip on hover | 420ms | spring-soft |
| 5 | `mc-bounce` | three dots | 1.2s | spring |
| 6 | `mc-spin` | busy button | 600ms | linear |
| 7 | `mc-press` | button down | 140ms | ease-out |
| 8 | `mc-settle` | button release | 260ms | spring |
| 9 | `mc-toast-in` | toast | 200ms | ease-out |
| 10 | `mc-toast-out` | toast leaving | 160ms | linear |
| 11 | `mc-row-out` | list row removed | 220ms | ease-out |
| 12 | `mc-dialog-in` | dialog | 220ms | spring-soft |
| 13 | `mc-dialog-out` | dialog closing | 140ms | ease-out |
| 14 | `mc-fade-up` | section heading | 320ms | ease-out |
| 15 | `mc-celebration ripple` | win burst | 1.1s | spring-soft |
| 16 | `mc-underline` | `.mc-mark` hover | 240ms | spring |
| 17 | `mc-lift` | `.mc-lift` | 240ms | spring |
| 18 | `mc-count` | a number rolling up | 700ms | ease-out |
| 19 | `mc-check` | a tick drawing in | 380ms | ease-out |
| 20 | `mc-typing` | typing dots | 1.4s | ease-out |
| 21 | `mc-shake` | wrong answer | 300ms | ease-out |
| 22 | `mc-heart` | reaction pressed | 320ms | spring |
| 23 | `mc-slide-in` | drawer | 260ms | spring-soft |
| 24 | `mc-sheet-up` | mobile sheet | 300ms | spring-soft |
| 25 | `mc-pulse` | live status dot | 1.8s | ease-out |
| 26 | `mc-skel` | skeleton shimmer | 1.4s | linear |
| 27 | `mc-progress` | bar filling | 600ms | ease-out |
| 28 | `mc-badge-in` | a new badge | 480ms | spring |
| 29 | `mc-mc-chip-pin` | a mc-chip landing | 380ms | spring |
| 30 | `mc-tilt-in` | a card arriving flat | 360ms | spring |
| 31 | `mc-drop` | a dropped item landing | 420ms | spring |
| 32 | `mc-reflow` | a column reflowing | 260ms | ease-out |
| 33 | `mc-focus-pulse` | a required field | 500ms once | ease-out |
| 34 | `mc-ripple` | a tap on a card | 380ms | ease-out |
| 35 | `mc-accordion` | a details panel | 200ms | ease-out |
| 36 | `mc-theme` | theme switch fade | 180ms | ease-out |
| 37 | `mc-shimmer` | loading bar under the nav | 1.6s | linear |
| 38 | `mc-hover-tilt` | a gallery photo | 300ms | spring |
| 39 | `mc-save` | a saved field tick | 260ms | spring |
| 40 | `mc-exit-up` | a page section leaving | 180ms | ease-out |

---

## 1 · `mc-pop` — the entrance

Shipped in `components.css` as `.pop-in`. The one entrance allowed per page, on the hero.

```css
@media (prefers-reduced-motion:no-preference){
  .pop-in{animation:mc-pop 480ms var(--mc-spring) both}
  .pop-in--2{animation-delay:60ms}
  .pop-in--3{animation-delay:120ms}
  @keyframes mc-pop{
    0%{opacity:0;transform:scale(.9) translateY(14px)}
    100%{opacity:1;transform:none}
  }
}
```

**Backup:** none needed — nothing is hidden after the animation ends, and `both` fill-mode means the end state equals the resting state.
**Reduced motion:** the animation is inside the `no-preference` query, so the element simply renders at rest. Do not stagger more than three children.

---

## 2 · `mc-float` — auras drifting

Shipped on `.aura`. Two auras get a negative delay so the three do not bob in sync.

```css
@media (prefers-reduced-motion:no-preference){
  .aura{animation:mc-float 9s var(--mc-spring-soft) infinite alternate}
  .mc-aura--b{animation-delay:-3s}
  .mc-aura--c{animation-delay:-5s}
  @keyframes mc-float{
    from{transform:translate3d(0,0,0) rotate(0deg)}
    to{transform:translate3d(10px,-18px,0) rotate(12deg)}
  }
}
```

**Backup:** the auras are `aria-hidden` decoration, so nothing is lost.
**Reduced motion:** auras sit still at their declared position. Never exceed 20px of travel or the text above them starts to fight the movement.

---

## 3 · `mc-mc-ticker` — the word band

Shipped on `.mc-ticker__track`. The track holds two identical spans and translates exactly −50%, so the loop is seamless.

```css
@media (prefers-reduced-motion:no-preference){
  .mc-ticker__track{animation:mc-mc-ticker 26s linear infinite}
  @keyframes mc-mc-ticker{to{transform:translateX(-50%)}}
}
@media (prefers-reduced-motion:reduce){
  .mc-ticker__track{animation:none;transform:none;flex-wrap:wrap;white-space:normal}
}
```

**Backup:** the band must be `aria-hidden` and must not carry a unique fact. If it does, repeat that fact in normal flow.
**Reduced motion:** on top of stopping the animation, wrap the words so the band is readable when static.

---

## 4 · `mc-micro-lift` — a mc-chip saying hello

Shipped as `.micro-lift:hover`. One waggle on hover, no loop.

```css
@media (prefers-reduced-motion:no-preference){
  .micro-lift:hover{animation:mc-micro-lift 420ms var(--mc-spring-soft)}
  @keyframes mc-micro-lift{
    0%,100%{transform:rotate(0)}
    25%{transform:rotate(-3deg)}
    75%{transform:rotate(3deg)}
  }
}
```

**Backup:** the mc-chip's text is already visible; the micro-lift adds nothing semantic.
**Reduced motion:** hover does nothing. Because the animation is on hover only, a touch device never triggers it.

---

## 5 · `mc-bounce` — the three dots

Shipped as `.mc-dots i`. Staggered by 120ms; used for "working on it" states, never longer than about six seconds before a message appears.

```css
@media (prefers-reduced-motion:no-preference){
  .mc-dots i{animation:mc-bounce 1.2s var(--mc-spring) infinite}
  .mc-dots i:nth-child(2){animation-delay:.12s}
  .mc-dots i:nth-child(3){animation-delay:.24s}
  @keyframes mc-bounce{
    0%,100%{transform:translateY(0)}
    40%{transform:translateY(-6px)}
  }
}
```

**Backup:** the dots are `aria-hidden`; the panel beside them carries `role="status"` and a sentence.
**Reduced motion:** dots sit still. Keep the text; that is what actually communicates.

---

## 6 · `mc-spin` — the busy button

Shipped as `.btn[aria-busy="true"]::before` and `.spinner`. Use only while a click result is under 2 seconds; past that use the dots and a sentence.

```css
@keyframes mc-spin{to{transform:rotate(360deg)}}
.btn[aria-busy="true"]::before{
  content:"";width:14px;height:14px;border:2px solid currentColor;
  border-right-color:transparent;border-radius:50%;
  animation:mc-spin 600ms linear infinite;
}
@media (prefers-reduced-motion:reduce){
  .btn[aria-busy="true"]::before{animation:none;border-right-color:currentColor}
}
```

**Backup:** the button label stays; change it to "Sending…" when busy.
**Reduced motion:** replace the spinner with a static ring, which is why the `border-right-color` reset is there.

---

## 7 · `mc-press` — the down stroke

Not a keyframe, a transition: the immediate part of a press.

```css
.btn:active{transform:scale(.975)}
.btn{transition:transform var(--dur-press) var(--ease-state),background-color var(--dur-state) var(--ease-state)}
@media (prefers-reduced-motion:reduce){.btn:active{transform:none}}
```

**Backup:** the hover colour change still shows the button is live; `:active` is only an acknowledgement.
**Reduced motion:** no scale. Keep a colour change on `:active` so the press still registers.

---

## 8 · `mc-settle` — the release

The spring back after a press. Asymmetric with `mc-press`, which is what makes a button feel alive.

```css
@media (prefers-reduced-motion:no-preference){
  .mc-press.mc-released{animation:mc-settle 260ms var(--mc-spring)}
  @keyframes mc-settle{
    0%{transform:scale(.96)}
    60%{transform:scale(1.03)}
    100%{transform:scale(1)}
  }
}
```

Script: on `pointerup`, remove the class, read `offsetWidth`, add it back. The full pattern is in `references/scripts-advanced.md`.

**Backup:** none needed.
**Reduced motion:** the class is added but nothing animates; the transform returns to none.

---

## 9 · `mc-toast-in` — a toast arriving

12px of travel, 200ms, ease-out. A toast should be noticed and then stop moving.

```css
@media (prefers-reduced-motion:no-preference){
  .toast{animation:mc-toast-in 200ms var(--ease-state)}
  @keyframes mc-toast-in{
    from{opacity:0;transform:translateY(12px)}
    to{opacity:1;transform:none}
  }
}
```

**Backup:** the toast has `role="status"` and text.
**Reduced motion:** the toast appears instantly. Do not stagger a stack of toasts by more than 40ms each.

---

## 10 · `mc-toast-out` — leaving quietly

Fade in place. Moving a toast away draws attention to a message that is no longer news.

```css
@media (prefers-reduced-motion:no-preference){
  .toast--out{animation:mc-toast-out 160ms linear forwards}
  @keyframes mc-toast-out{to{opacity:0}}
}
@media (prefers-reduced-motion:reduce){.toast--out{opacity:0}}
```

**Backup:** dismissal has a close button, so a person is never trapped.
**Reduced motion:** the class still hides it via `opacity:0`, with no transition.

---

## 11 · `mc-row-out` — removing a list row

Fade, lift, then collapse the gap. Three steps keep the scroll position calm.

```css
@media (prefers-reduced-motion:no-preference){
  .row-leaving{animation:mc-row-out 220ms var(--ease-state) forwards;overflow:hidden}
  @keyframes mc-row-out{
    0%{opacity:1;transform:none;max-height:120px}
    55%{opacity:0;transform:translateY(-6px);max-height:120px}
    100%{opacity:0;transform:translateY(-6px);max-height:0;padding-block:0;border-width:0}
  }
}
@media (prefers-reduced-motion:reduce){.row-leaving{display:none}}
```

**Backup:** the count in the section meta changes and is announced in a live region: "Invoice deleted, 11 remaining."
**Reduced motion:** the row disappears at once, and the announcement is the only feedback — which is why it must exist.

---

## 12 · `mc-dialog-in` — a dialog opening

Scale from 0.96 with a soft spring. Native `<dialog>` handles support; this only adds the entrance.

```css
@media (prefers-reduced-motion:no-preference){
  dialog.dialog[open]{animation:mc-dialog-in 220ms var(--mc-spring-soft)}
  @keyframes mc-dialog-in{
    from{opacity:0;transform:scale(.96) translateY(8px)}
    to{opacity:1;transform:none}
  }
}
```

**Backup:** focus moves into the dialog, which is the real "it opened" signal for a keyboard user.
**Reduced motion:** the dialog appears at once. Never animate `::backdrop` with a spring; opacity only if at all.

---

## 13 · `mc-dialog-out` — closing

Faster than the entrance, and only if you control the close with `close()` after the animation ends.

```css
@media (prefers-reduced-motion:no-preference){
  dialog.dialog.is-closing{animation:mc-dialog-out 140ms var(--ease-state) forwards}
  @keyframes mc-dialog-out{to{opacity:0;transform:scale(.98)}}
}
```

**Backup:** Escape closes natively; focus returns to the trigger.
**Reduced motion:** close immediately, no animation class added.

---

## 14 · `mc-fade-up` — a heading arriving

For a sub-section that arrives as you scroll, once. Not a scroll-reveal library: one IntersectionObserver, one class.

```css
@media (prefers-reduced-motion:no-preference){
  .fade-up{opacity:0;transform:translateY(10px)}
  .fade-up.is-seen{animation:mc-fade-up 320ms var(--ease-state) both}
  @keyframes mc-fade-up{
    from{opacity:0;transform:translateY(10px)}
    to{opacity:1;transform:none}
  }
}
```

**Backup:** if the observer never fires (a script error, a very tall viewport), the heading stays invisible. Keep the hidden base state inside the `no-preference` query and add a small script fallback that reveals everything after 1.5 seconds.
**Reduced motion:** no fade at all; the element is visible from first paint.

---

## 15 · `mc-celebration ripple` — the win burst

Shipped on `.celebration ripple-piece`. Pieces are created by script, given `--dx`, `--dy` and `--rot` inline, then removed.

```css
.celebration ripple-piece{
  position:fixed;width:10px;height:14px;border-radius:3px;pointer-events:none;z-index:999;
  animation:mc-celebration ripple 1.1s var(--mc-spring-soft) forwards;
}
@keyframes mc-celebration ripple{
  to{transform:translate(var(--dx,0),var(--dy,-160px)) rotate(var(--rot,360deg));opacity:0}
}
@media (prefers-reduced-motion:reduce){.celebration ripple-piece{display:none}}
```

**Backup:** the heading says the result — "Invoice sent" — before the celebration ripple fires. A burst alone is not a confirmation.
**Reduced motion:** no pieces are created at all; guard the creation call as well as the CSS.

---

## 16 · `mc-underline` — the berry underline growing

Shipped as `.mc-mark`. Height goes from 10px to 16px on hover in 240ms with spring overshoot.

```css
.mc-mark::after{
  content:"";position:absolute;left:-2px;right:-2px;bottom:2px;height:10px;
  border-radius:99px;background:var(--mc-yuzu);z-index:-1;
  transition:height 240ms var(--mc-spring);
}
.mc-mark:hover::after{height:16px}
@media (prefers-reduced-motion:reduce){.mc-mark::after{transition:none}}
```

**Backup:** the underline is decoration on a word that already reads fine without it.
**Reduced motion:** the mark stays at 10px, no growth, no jump.

---

## 17 · `mc-lift` — the chunky hover

Shipped as `.mc-lift`. Two directions: up 4px with a 10px shadow on hover, down 3px with a 2px shadow on press.

```css
.mc-lift{transition:transform 240ms var(--mc-spring),box-shadow 240ms var(--mc-spring)}
@media (hover:hover){
  .mc-lift:hover{transform:translate(-2px,-4px) rotate(-.6deg);box-shadow:0 10px 0 var(--mc-ink)}
}
.mc-lift:active{transform:translate(2px,3px);box-shadow:0 2px 0 var(--mc-ink)}
@media (prefers-reduced-motion:reduce){.mc-lift:hover,.mc-lift:active{transform:none}}
```

**Backup:** the card has a 1px hairline border and a 6px soft layered shadow at rest, so it is a card even with the motion off.
**Reduced motion:** the transform goes; the shadow change may stay because a shadow change is not motion. If in doubt, turn both off and rely on the border.

---

## 18 · `mc-count` — a number rolling up

Not a transform at all: the script interpolates the value and writes it into the element. The CSS just sets tabular figures so the width does not jitter.

```css
.count-up{font-variant-numeric:tabular-nums}
```

```js
function countUp(el, to, ms) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = to.toLocaleString(); return; }
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(to * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
```

**Backup:** the number ends at its true value, and the element carries an `aria-label` with the full figure so a screen reader does not hear the roll.
**Reduced motion:** the script sets the final number immediately.

---

## 19 · `mc-check` — a tick drawing in

A stroke-dashoffset animation on an SVG path inside a success alert.

```css
@media (prefers-reduced-motion:no-preference){
  .tick path{
    stroke-dasharray:24;stroke-dashoffset:24;
    animation:mc-check 380ms var(--ease-state) forwards;
  }
  @keyframes mc-check{to{stroke-dashoffset:0}}
}
@media (prefers-reduced-motion:reduce){
  .tick path{stroke-dasharray:none;stroke-dashoffset:0}
}
```

**Backup:** the word "Saved" beside the tick.
**Reduced motion:** the path shows fully drawn — set `stroke-dasharray:none`, otherwise a dash of 24 would hide it.

---

## 20 · `mc-typing` — someone is typing

Three dots in a chat or a comment thread. Slow and low contrast; it must never be mistaken for content.

```css
@media (prefers-reduced-motion:no-preference){
  .typing i{animation:mc-typing 1.4s var(--ease-state) infinite}
  .typing i:nth-child(2){animation-delay:.15s}
  .typing i:nth-child(3){animation-delay:.3s}
  @keyframes mc-typing{
    0%,60%,100%{opacity:.35;transform:translateY(0)}
    30%{opacity:1;transform:translateY(-2px)}
  }
}
```

**Backup:** `aria-live="polite"` text — "Mina is typing" — visually hidden but announced.
**Reduced motion:** the dots sit at 35%, or a static "typing…" label replaces them.

---

## 21 · `mc-shake` — a wrong answer in a quiz

Small horizontal shake, 300ms, no rotation. One shake, then stop; never loop it at someone.

```css
@media (prefers-reduced-motion:no-preference){
  .is-wrong{animation:mc-shake 300ms var(--ease-state)}
  @keyframes mc-shake{
    0%,100%{transform:translateX(0)}
    25%{transform:translateX(-4px)}
    75%{transform:translateX(4px)}
  }
}
```

**Backup:** the answer card also gets a danger border and the sentence "not that one. listen again for the sh sound."
**Reduced motion:** no shake; the border and the sentence carry the whole message, which is what they were there for anyway.

---

## 22 · `mc-heart` — a reaction pressed

A single overshoot pop on the icon. `aria-pressed` changes state at the same moment.

```css
@media (prefers-reduced-motion:no-preference){
  .react[aria-pressed="true"] .icon{animation:mc-heart 320ms var(--mc-spring)}
  @keyframes mc-heart{
    0%{transform:scale(1)}
    45%{transform:scale(1.28) rotate(-8deg)}
    100%{transform:scale(1)}
  }
}
```

**Backup:** the count changes and the button is `aria-pressed="true"`.
**Reduced motion:** the count changes; no pop.

---

## 23 · `mc-slide-in` — a side drawer opening

A dialog anchored to the right edge. Same curve as the modal, 260ms, translate only.

```css
@media (prefers-reduced-motion:no-preference){
  dialog.drawer[open]{animation:mc-slide-in 260ms var(--mc-spring-soft)}
  @keyframes mc-slide-in{
    from{transform:translateX(24px);opacity:.6}
    to{transform:none;opacity:1}
  }
}
```

**Backup:** focus moves to the drawer heading.
**Reduced motion:** appears instantly.

---

## 24 · `mc-sheet-up` — a bottom sheet on mobile

Only under 640px. Translate 100% of its own height, 300ms, spring-soft — the one case where a larger travel distance is fine, because the whole panel moves together.

```css
@media (max-width:640px) and (prefers-reduced-motion:no-preference){
  dialog.sheet[open]{animation:mc-sheet-up 300ms var(--mc-spring-soft)}
  @keyframes mc-sheet-up{
    from{transform:translateY(100%)}
    to{transform:translateY(0)}
  }
}
```

**Backup:** the sheet heading and the native close button.
**Reduced motion:** appears in place.

---

## 25 · `mc-pulse` — a live status dot

A soft ring that expands and fades every 1.8s. Only for "live" states; never for "overdue".

```css
@media (prefers-reduced-motion:no-preference){
  .dot--live::after{
    content:"";position:absolute;inset:-3px;border-radius:50%;
    border:2px solid var(--ok);
    animation:mc-pulse 1.8s var(--ease-state) infinite;
  }
  @keyframes mc-pulse{
    0%{transform:scale(.8);opacity:.7}
    100%{transform:scale(1.8);opacity:0}
  }
}
```

**Backup:** the word "Live" in the status text.
**Reduced motion:** the ring is not rendered; the text stands alone.

---

## 26 · `mc-skel` — skeleton shimmer

A very light horizontal sweep on `.skeleton`. Even this should be off under reduced motion; a static block is perfectly good.

```css
@media (prefers-reduced-motion:no-preference){
  .skeleton{
    background-image:linear-gradient(90deg,transparent,var(--bg) 50%,transparent);
    background-size:200% 100%;
    animation:mc-skel 1.4s linear infinite;
  }
  @keyframes mc-skel{
    from{background-position:200% 0}
    to{background-position:-200% 0}
  }
}
```

**Backup:** the container has `aria-busy="true"` and `aria-label="Loading invoice"`.
**Reduced motion:** the plain block remains, which is all a skeleton is.

---

## 27 · `mc-progress` — a bar filling

A transition on the `width` of `.progress__bar`. Widths come from inline styles like `style="width:64%"`.

```css
.progress__bar{transition:width 600ms var(--ease-state)}
@media (prefers-reduced-motion:reduce){.progress__bar{transition:none}}
```

**Backup:** the percentage written in the card head, and `role="progressbar"` with `aria-valuenow`.
**Reduced motion:** the bar jumps to its value at once.

---

## 28 · `mc-badge-in` — a badge earned

One pop-in on a new badge, plus a mc-chip-style rotation at rest. Do not bounce it twice.

```css
@media (prefers-reduced-motion:no-preference){
  .badge--new{animation:mc-badge-in 480ms var(--mc-spring)}
  @keyframes mc-badge-in{
    0%{transform:scale(.7) rotate(-6deg);opacity:0}
    70%{transform:scale(1.06) rotate(2deg);opacity:1}
    100%{transform:scale(1) rotate(0)}
  }
}
```

**Backup:** "New badge: first on-time payment" as text and in a live region.
**Reduced motion:** the badge appears at rest.

---

## 29 · `mc-mc-chip-pin` — a mc-chip landing

A mc-chip placed once, landing with a small bounce, as on a results screen.

```css
@media (prefers-reduced-motion:no-preference){
  .mc-chip--pinned{animation:mc-mc-chip-pin 380ms var(--mc-spring) both}
  @keyframes mc-mc-chip-pin{
    0%{transform:translateY(-14px) rotate(-8deg) scale(.9);opacity:0}
    100%{transform:translateY(0) rotate(-2deg) scale(1);opacity:1}
  }
}
```

**Backup:** the mc-chip's own text.
**Reduced motion:** the mc-chip sits at `rotate(-2deg)`, which is its rest rotation.

---

## 30 · `mc-tilt-in` — a card arriving at an angle

For a "because you liked" rail or a brown-paper card. It settles from 4° to its resting 0°.

```css
@media (prefers-reduced-motion:no-preference){
  .tilt-in{animation:mc-tilt-in 360ms var(--mc-spring) both}
  @keyframes mc-tilt-in{
    from{transform:translateY(10px) rotate(4deg);opacity:0}
    to{transform:none;opacity:1}
  }
}
```

**Backup:** none; the card content is readable at rest.
**Reduced motion:** appears at rest. Keep the rotation out of the base rule, or a reduced-motion user sees a crooked card.

---

## 31 · `mc-drop` — a file dragged into a drop zone

The drop zone gets a gentle scale and a border change while a file is over it, then a small drop when the file lands.

```css
@media (prefers-reduced-motion:no-preference){
  .dropzone.is-over{animation:mc-wobble 600ms var(--ease-state) infinite alternate}
  .dropzone.is-done{animation:mc-drop 420ms var(--mc-spring)}
  @keyframes mc-wobble{to{transform:scale(1.015)}}
  @keyframes mc-drop{
    0%{transform:scale(1.04)}
    100%{transform:scale(1)}
  }
}
```

**Backup:** the border goes 2px berry and the text changes to "drop to upload".
**Reduced motion:** only the border and the text change.

---

## 32 · `mc-reflow` — a column reflowing

When a filter changes the grid, leaving cards fade and the rest move with a transform transition. Keep it to one grid; a FLIP animation on a long list is a library's job.

```css
.grid-reflow > *{transition:transform 260ms var(--ease-state),opacity 160ms linear}
.grid-reflow.is-filtering > [data-out]{opacity:0;transform:scale(.98);pointer-events:none}
@media (prefers-reduced-motion:reduce){.grid-reflow > *{transition:none}}
```

**Backup:** the result count — "6 invoices match those filters" — announced in a live region.
**Reduced motion:** items disappear and reappear without movement.

---

## 33 · `mc-focus-pulse` — a required field that was missed

A single outward pulse on the first invalid field after a submit, plus the error text. Once, not infinite.

```css
@media (prefers-reduced-motion:no-preference){
  .needs-focus{animation:mc-focus-pulse 500ms var(--ease-state) 1}
  @keyframes mc-focus-pulse{
    0%{box-shadow:0 0 0 0 var(--danger)}
    100%{box-shadow:0 0 0 8px transparent}
  }
}
```

**Backup:** the error sentence under the field, and focus actually moving to the input.
**Reduced motion:** the pulse is skipped; focus and the message are the real signal.

---

## 34 · `mc-ripple` — a tap on a card

A quick ink circle that grows and fades from the pointer position. Optional; use only on large touch targets.

```css
@media (prefers-reduced-motion:no-preference){
  .ripple{
    position:absolute;border-radius:50%;background:var(--fg);opacity:.12;pointer-events:none;
    animation:mc-ripple 380ms var(--ease-state) forwards;
  }
  @keyframes mc-ripple{
    from{transform:scale(0);opacity:.16}
    to{transform:scale(1);opacity:0}
  }
}
```

**Backup:** the card's `:active` border change.
**Reduced motion:** no ripple element is created.

---

## 35 · `mc-accordion` — a details panel opening

Native `<details>` snaps; a small fade on the body softens it without animating height.

```css
@media (prefers-reduced-motion:no-preference){
  details.acc[open] .acc__body{animation:mc-fade-up 200ms var(--ease-state)}
}
```

**Backup:** the `+`/`–` marker already changes.
**Reduced motion:** the panel snaps open. Do not animate `height` on an accordion; it fights the native element and reflows the page.

---

## 36 · `mc-theme` — switching the theme

A 180ms transition on `background-color` and `color` for the body only. Everything else follows.

```css
body{transition:background-color 180ms var(--ease-state),color 180ms var(--ease-state)}
@media (prefers-reduced-motion:reduce){body{transition:none}}
```

**Backup:** the toggle button's `aria-pressed` and label change.
**Reduced motion:** the colours switch instantly. Do not add a cross-fade overlay; that is a flash, and it is the thing people complain about.

---

## 37 · `mc-shimmer` — a loading bar under the nav

A 3px berry bar that sweeps across the top of the page while a route loads. It appears only after 300ms of waiting so fast loads show nothing.

```css
@media (prefers-reduced-motion:no-preference){
  .load-bar{position:fixed;top:0;left:0;height:3px;background:var(--accent);width:40%;
    animation:mc-shimmer 1.6s linear infinite}
  @keyframes mc-shimmer{
    from{transform:translateX(-100%)}
    to{transform:translateX(350%)}
  }
}
```

**Backup:** `aria-busy="true"` on the main landmark, and the page title changes with the route.
**Reduced motion:** the bar is hidden; the `aria-busy` attribute and the disabled state of the destination link are the signal.

---

## 38 · `mc-hover-tilt` — a gallery photo

A slight 3D tilt following the pointer. Strictly optional and strictly decorative: never on a product photo where the tilt could misrepresent the item.

```css
@media (hover:hover) and (prefers-reduced-motion:no-preference){
  .photo-tilt{transition:transform 300ms var(--mc-spring);transform-style:preserve-3d}
  .photo-tilt:hover{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.01)}
}
```

```js
document.querySelectorAll('.photo-tilt').forEach(function (el) {
  el.addEventListener('pointermove', function (e) {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 6 + 'deg');
    el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - 0.5) * -6 + 'deg');
  });
  el.addEventListener('pointerleave', function () {
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  });
});
```

**Backup:** the photo is a photo without the tilt.
**Reduced motion:** no transition, no transform; the pointer handler still sets variables that do nothing.

---

## 39 · `mc-save` — a saved field tick

A small tick that pops beside an autosaved field, then fades. It replaces a save button, not a save action.

```css
@media (prefers-reduced-motion:no-preference){
  .saved-tick{animation:mc-save 260ms var(--mc-spring)}
  @keyframes mc-save{
    0%{transform:scale(.6);opacity:0}
    60%{transform:scale(1.12);opacity:1}
    100%{transform:scale(1);opacity:1}
  }
}
```

**Backup:** the text "Saved 14:02" stays visible for four seconds beside the tick, and the field is in a live region only when it fails.
**Reduced motion:** the text appears; no tick pop.

---

## 40 · `mc-exit-up` — a page section leaving

For a step change inside a wizard: the current step fades up and out before the next one arrives. 180ms, never longer.

```css
@media (prefers-reduced-motion:no-preference){
  .step-leaving{animation:mc-exit-up 180ms var(--ease-state) forwards}
  @keyframes mc-exit-up{
    to{opacity:0;transform:translateY(-8px)}
  }
}
```

**Backup:** the step counter changes: "step 3 of 3".
**Reduced motion:** the step swaps with no animation.

---

## Appendix · the reduced-motion block that covers all forty

`tokens.css` ships this globally, and it is what makes every entry safe by default:

```css
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important;
    animation-iteration-count:1!important;
    transition-duration:.01ms!important;
    scroll-behavior:auto!important;
  }
}
```

That block stops motion but does not undo a transformation that is *declared inside a keyframe*. If an animation's resting state is defined only in keyframes (as in `mc-mc-chip-pin`), restate the rest state in the base rule so the element looks right when the animation never runs.

## Appendix · choosing between two animations

| the question | the answer |
|---|---|
| is something arriving? | `mc-pop` once, or `mc-fade-up` for a sub-section |
| is something leaving? | `mc-toast-out`, `mc-row-out`, `mc-exit-up` — all under 220ms |
| is it a press? | `mc-press` + `mc-settle` |
| is it a hover on a card? | `mc-lift` (chunky) or `mc-micro-lift` (mc-chip) |
| does it mean "working"? | `mc-bounce` or `mc-spin` under 2s, then a sentence |
| did something succeed? | `mc-check`, `mc-badge-in`, `mc-celebration ripple` — one of the three, never all |
| did something fail? | `mc-shake` + a visible error, or nothing at all |
| is it decoration? | `mc-float`, `mc-mc-ticker` — both `aria-hidden` |
| is it a number? | `mc-count`, and it must land on the true value |
