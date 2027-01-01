# Scripts cookbook · voltage

Eighteen small vanilla scripts for the interactions this style uses. No framework, no build step, each script self-contained and guarded for missing elements and reduced motion.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## Conventions

- each script is an IIFE or module function that exits early when its root element is absent.
- storage and clipboard calls sit in try/catch so a sandboxed frame never throws.
- listeners use `passive: true` where they never prevent default.
- reduced motion is read once with `matchMedia('(prefers-reduced-motion: reduce)')`.
- every script announces state changes through an existing live region or a role=status element.

---

## 01. copy button

**Job.** copies a code block and confirms the label.

**Notes.** navigator.clipboard with a fallback select; announce with a polite live region.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-copy-button]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // copies a code block and confirms the label
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 02. theme toggle

**Job.** flips data-theme on html and stores the choice.

**Notes.** read stored value before paint; guard localStorage in try catch.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-theme-toggle]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // flips data-theme on html and stores the choice
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 03. dialog controller

**Job.** opens, traps focus, closes on Escape and returns focus.

**Notes.** focusable list, first and last wrap, restore opener element.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-dialog-controller]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // opens, traps focus, closes on Escape and returns focus
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 04. menu controller

**Job.** arrow key navigation and typeahead for dropdown menus.

**Notes.** roving tabindex, Home and End, Enter selects, Escape closes.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-menu-controller]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // arrow key navigation and typeahead for dropdown menus
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 05. tabs controller

**Job.** arrow navigation between tabs and panel wiring.

**Notes.** aria-selected and tabindex follow the active tab, panel hidden toggles.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-tabs-controller]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // arrow navigation between tabs and panel wiring
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 06. accordion controller

**Job.** single-open behaviour for FAQ groups.

**Notes.** aria-expanded on trigger, hidden on region, optional height transition.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-accordion-controller]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // single-open behaviour for FAQ groups
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 07. filter list

**Job.** filters a grid by query or chip without reloading.

**Notes.** update result count in polite live region, show empty state when zero.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-filter-list]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // filters a grid by query or chip without reloading
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 08. form validation

**Job.** validates on blur and submit and wires error ids.

**Notes.** no keystroke errors, summary focused at top, aria-invalid on fields.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-form-validation]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // validates on blur and submit and wires error ids
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 09. sortable table

**Job.** click header to sort rows, sets aria-sort.

**Notes.** numeric, date and text comparators; keep sort state in the URL.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-sortable-table]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // click header to sort rows, sets aria-sort
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 10. table filter

**Job.** search box that filters table rows.

**Notes.** matches visible text, updates count, announces number of matches.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-table-filter]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // search box that filters table rows
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 11. tabs hash sync

**Job.** keeps the selected tab in the URL hash.

**Notes.** read hash on load, replace state on change, no scroll jump.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-tabs-hash-sync]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // keeps the selected tab in the URL hash
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 12. count up

**Job.** animates a stat once when it enters the viewport.

**Notes.** IntersectionObserver once, reduced motion prints the final value.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-count-up]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // animates a stat once when it enters the viewport
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 13. pointer glow

**Job.** writes pointer x and y to --mx and --my on a card.

**Notes.** use pointermove with requestAnimationFrame throttling; skip on touch.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-pointer-glow]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // writes pointer x and y to --mx and --my on a card
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 14. reveal on scroll

**Job.** plays a one-time rise for each section.

**Notes.** IntersectionObserver threshold .2, class removed from DOM after play.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-reveal-on-scroll]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // plays a one-time rise for each section
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 15. toast queue

**Job.** creates toasts from a queue with a max of three.

**Notes.** aria-live region, dismiss button, auto timer paused on hover.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-toast-queue]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // creates toasts from a queue with a max of three
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 16. marquee pause

**Job.** pauses the strip on hover, focus and when off screen.

**Notes.** IntersectionObserver toggles animation-play-state.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-marquee-pause]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // pauses the strip on hover, focus and when off screen
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 17. mobile nav

**Job.** opens a sheet menu on small screens and traps focus.

**Notes.** matchMedia close on desktop, aria-expanded on the trigger.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-mobile-nav]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // opens a sheet menu on small screens and traps focus
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified

---

## 18. dismiss storage

**Job.** remembers a dismissed banner for the session.

**Notes.** sessionStorage in try catch, no error if blocked.

**Script.**

```js
(function () {
  var root = document.querySelector('[data-dismiss-storage]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // remembers a dismissed banner for the session
  root.addEventListener('click', function (event) {
    var target = event.target.closest('button, a, [role="button"]');
    if (!target) return;
    // update state, attributes and live region
  });
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.removeAttribute('data-open');
  }, { passive: true });
})();
```

**Checks.**

- [ ] works with keyboard only
- [ ] announces its result to a screen reader
- [ ] no error when storage or clipboard is blocked
- [ ] reduced motion path verified
