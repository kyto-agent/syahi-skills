# Motion · mochi

Motion in this style is a small, named vocabulary: same durations, same curves, same jobs. Anything not in this file is not part of the style. If an interaction can be understood without animation, the animation is optional; if it cannot, the design is broken.

## 1. Stance

- hover lift: translateY(-3px) with the shadow deepening, 260ms cubic-bezier(.34,1.56,.64,1); press settles back to 0 and scale .992.
- hero auras drift on a 16s alternate loop with a soft curve; never faster than 12s.
- loading dots rise 4px and fade on a 1.2s loop, used only for waits under a second.
- button hover brightens 6 percent in 200ms ease-out; press is a 140ms scale .985.
- ticker moves 32s linear infinite and pauses on hover.
- reduced motion stops the auras, the ticker and the dots, and drops the hover lift.

## 2. Tokens

| token | value | used for |
|---|---|---|
| `--dur-press` | `140ms` | `:active` feedback only |
| `--dur-state` | `200ms` | hover, focus, colour and border changes |
| `--dur-enter` | `420ms` | panels, dialogs, menus, toasts entering |
| `--ease-state` | `ease-out` | state changes on colour or border |
| `--ease-enter` | `cubic-bezier(.22,1.2,.36,1)` | entering transforms and opacity |

Exit transitions run at about 70 to 80 percent of the enter duration. Never invent a fourth duration; if a moment needs to feel different, change the travel distance or the curve instead.

## 3. Named patterns

### press feedback

The click must feel physical on pointer-down. Scale down on `:active`, not on click release.

In mochi the press is soft and straight: a slight scale with no rotation, never a fade:

```css
.btn:active, .mc-lift:active { transform: scale(.985); transition: transform 140ms var(--mc-spring); }
```

```css
.btn:active { transform: scale(.975); transition: transform var(--dur-press) var(--ease-state); }
@media (prefers-reduced-motion: reduce) { .btn:active { transform: none; } }
```

### hover state

Colour, border or underline only; 120 to 200ms. Never move the target the pointer is trying to hit.

```css
.card-link:hover { border-color: var(--line-2); background: var(--bg-2); }
```

### focus-visible

Not motion, but part of the same interaction layer: 2 to 3px outline at offset, never removed.

```css
:focus-visible { outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset); }
```

### menu / popover entry

Open from the trigger, not from the screen centre. 160 to 260ms ease-out; exit at 70 percent.

```css
.menu__panel { animation: menu-in var(--dur-enter) var(--ease-enter); transform-origin: top right; }
@keyframes menu-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } to { opacity: 1; transform: none; } }
```

### native dialog

Use `<dialog>` for focus trapping and Escape. Animate opacity and a small translate only on entry.

```js
dialog.showModal();
// Escape closes natively; return focus to the trigger
const trigger = document.activeElement;
dialog.addEventListener('close', () => trigger?.focus());
```

### toast

Enter from its corner with 8px of travel; stays until dismissed or 6 seconds; a live region announces it.

```html
<div class="toasts" role="status" aria-live="polite">
  <div class="toast"><div class="toast__body"><span class="toast__title">Reminder sent</span>Northline Coffee, 3 of 3.</div>
    <button class="toast__close" aria-label="Dismiss">×</button></div>
</div>
```

### accordion

Use native `<details>` so keyboard and find-in-page work. Open instantly; no height animation needed.

```html
<details class="acc"><summary>Does it send from my own address?</summary>
  <div class="acc__body">Yes. Reminders go out from the address you connect.</div>
</details>
```

### tabs

Selection moves the panel immediately. Arrow keys move between tabs; an accent underline or fill marks the active tab.

```js
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => panel.show(tab));
  tab.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') tabs[(i + 1) % tabs.length].focus();
    if (e.key === 'ArrowLeft') tabs[(i - 1 + tabs.length) % tabs.length].focus();
  });
});
```

### loading state

A spinner only for waits under a second; skeletons that match the final layout for anything longer.

```html
<div class="card" aria-busy="true">
  <div class="skeleton skeleton--title"></div>
  <div class="skeleton skeleton--text"></div>
  <div class="skeleton skeleton--text skeleton--w-75"></div>
</div>
```

### scroll reveal (where allowed)

Once per section at most, 8 to 16px travel. Never on product UI. IntersectionObserver, not scroll listeners.

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    io.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -10% 0px' });
```

## 4. Sequencing and interruption

- Entering: lengthen from 0 to full over the enter token with opacity going faster than transform.
- Exiting: 70 to 80 percent of enter time, no bounce, no reverse of a fancy entry.
- If the user can interrupt (drag, reopen, close), the motion starts from the current on-screen value and never snaps back to a logical value first.
- Do not lock input while a transition plays; a second click during a 260ms entry must work immediately.
- Two elements moving together share the same curve and duration; stagger only when it communicates order (list items entering by index, max 40ms apart).

## 5. Performance

- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin` or `box-shadow` (unless the shadow is a small state change on hover).
- Keep any continuously running loop (marquee, float, blink) behind `prefers-reduced-motion` and pause on hover where it is readable content.
- Use CSS transitions and keyframes first; reach for `requestAnimationFrame` only for continuous pointer-driven motion.
- Avoid layout thrash: batch reads and writes; do not measure inside a scroll handler.
- Loops are transform-only and have a finite, real purpose; no background animation behind text that hurts reading.

## 6. Reduced motion

Every page includes this block verbatim in its stylesheet (it is already in `tokens.css`):

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Under reduced motion: the marquee, shimmer and glows stop and show their rest state, decorative auras stay still, reveals show final positions, typing output appears whole, smooth scroll is disabled. Nothing becomes unreachable.

## 7. Testing

| test | how | expected |
|---|---|---|
| press | hold mouse on the primary button on touch and desktop | visual feedback on pointer-down within one frame |
| hover | move across every control | colour or underline shifts, pointer target does not move |
| focus | Tab through the whole page | focus ring visible on every control, order logical |
| reduced motion | emulate `prefers-reduced-motion: reduce` in DevTools | all content visible, no loops or glow motion |
| slow network | throttle to Slow 3G and reload | skeletons match the final layout, text reflows without a jump |
| repeated clicks | click the primary action twice quickly | second click works or is visibly disabled with a reason, never a stuck spinner |

## 8. Checklist

- [ ] Only the duration and easing tokens from section 2 are used.
- [ ] `prefers-reduced-motion` block is present and tested.
- [ ] No animation runs on a property other than transform or opacity.
- [ ] Press feedback appears on pointer-down, not release.
- [ ] Dialog uses native `<dialog>` or proper focus trap and Escape.
- [ ] Skeletons and spinners follow the states file.
- [ ] No fade-up on every section, no hover lift on every card.
- [ ] Loops are rare, purposeful and pausable.
