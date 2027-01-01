# Accessibility and states of use · vizi

Accessibility is part of the style, not a pass at the end. Every rule below is verifiable in a browser: run the checks in section 7 before you call a page done. The target is WCAG 2.2 AA, with keyboard and screen reader behaviour treated as first-class.

## 1. Style-specific notes

- ink #0a0a0a on #fafafa is 18.97:1; ink-2 #52525b is 7.41:1; muted #6b6b73 is 4.81:1 on the panel and 5.06:1 on the ground.
- chili #cd1c18 on #fafafa is 5.33:1; link #b31613 is 6.62:1 on the ground and 6.91:1 on white; white on #cd1c18 is 5.56:1.
- dark mode: #f5f5f6 on #0a0a0b is 18.16:1, #a1a1aa is 7.72:1, #ff8a73 is 8.61:1 on ground and 8.20:1 on #111113.
- focus ring is 2px chili at 2px offset; never remove focus styling on pointer glow cards.
- the pointer glow is decoration only: all content and actions work with a keyboard and on touch.

## 2. Contrast contract

- Body text (under 24px or under 19px bold): 4.5:1 minimum. Large text (24px+ or 19px bold): 3:1 minimum.
- UI boundaries that carry meaning (input borders, checkbox outlines), icons that convey state, focus indicators: 3:1 minimum against adjacent colours.
- Decorative hairlines are exempt but should remain visible; never use a hairline as the only boundary of an input.
- Every pair in `references/colours.md` is measured from `tokens.json`. If you add a colour, measure it with the same formula and add it to the pair list.
- Never use colour alone: status is a dot or icon plus a word; required fields say required; errors say what is wrong.

Measure a new pair in one line of Node:

```js
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (h) => { const [r, g, b] = h.match(/\w\w/g).map((x) => parseInt(x, 16)); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
console.log(ratio('161513', 'f3eee3').toFixed(2));
```

## 3. Keyboard and focus

| control | keys | expected |
|---|---|---|
| links | Tab, Enter | focus visible, follow link |
| buttons | Tab, Enter, Space | activate, never submit a form when meant as a plain button (`type="button"`) |
| inputs | Tab, typing, Escape in dialogs | label announced, error linked with `aria-describedby` |
| checkbox / switch | Tab, Space | toggles, native checkbox under a styled label |
| tabs | Tab into list, ArrowLeft/Right, Home/End | roving focus, panel switches, active tab announced |
| accordion | Tab to summary, Enter/Space | toggles open state, content reachable |
| menu / dropdown | Enter/Space opens, Escape closes, arrows move | focus returns to trigger on close |
| dialog | opens with focus inside, Tab stays inside, Escape closes | focus returns to the element that opened it |
| toast | not focusable unless it contains an action | announced through a polite live region |

- The first focusable element on every page is the skip link: `<a class="skip-link" href="#main">Skip to content</a>`.
- Focus ring is never removed without a replacement. Use `:focus-visible`, not `:focus`, so mouse users do not see a ring but keyboard users always do.
- Tab order follows visual order. Do not use positive `tabindex` values.
- Every interactive element is a real `<button>` or `<a href>`. A clickable `<div>` or `<span>` is a defect.
- Disabled controls keep a reason visible nearby; if the reason cannot be shown, keep the button enabled and explain on click.
- Loading buttons set `aria-busy="true"` and keep their label readable or change it to a present participle ("Sending…").

## 4. Forms

```html
<div class="field">
  <label class="field__label" for="email">Billing email</label>
  <input class="input" id="email" name="email" type="email" autocomplete="email"
         aria-describedby="email-hint email-err" aria-invalid="true" required>
  <p class="field__hint" id="email-hint">Reminders are sent from this address.</p>
  <p class="field__error" id="email-err"><svg class="icon icon--sm" aria-hidden="true">…</svg>Enter a full email address, like billing@studiooak.com.</p>
</div>
```

- Visible label above every field; placeholder is a hint, never the label.
- Correct `type`, `inputmode` and `autocomplete` on every field (email, tel, url, name, street-address, postal-code, cc-number).
- Validate on submit; after the first error, validate on blur. Never shout while a person is still typing.
- On submit with errors: focus the error summary at the top of the form and link each item to its field. Messages name the field and the fix.
- Related fields sit in a `<fieldset>` with a `<legend>` (radio groups, address blocks).
- Do not auto-submit on input or on select change unless the effect is obvious and reversible.

## 5. Semantics, landmarks and language

- Page landmarks: `<header>` with `<nav>`, one `<main id="main">`, `<footer>`. Each `<nav>` distinguishes itself with `aria-label` when more than one exists.
- One `<h1>` per page, headings in order (no skipping from h2 to h4 for looks; style with classes instead).
- Set `<html lang="en">`; mark language changes with `lang` on the element.
- Decorative images and icons: `alt=""` or `aria-hidden="true"`. Informative images: concise alt describing the information, not the file.
- Icon-only buttons carry `aria-label`; visible text wins over aria when both exist (do not restate the visible word in aria-label unless it needs context).
- Live regions: polite for status and toasts, assertive only for urgent form errors; announce once, do not repeat.
- Page title is unique and descriptive: `Approve invoice #0411 · Raseed`.

## 6. Motion, zoom, targets

- Reduced motion block is in `tokens.css`; verify it with DevTools emulation.
- No content flashes more than three times per second.
- Content reflows at 320px width and at 200% zoom on a 1280px window without horizontal scroll.
- Touch targets are at least 44x44px on phones (WCAG 2.2 minimum is 24x24; this style goes higher). Spacing between adjacent targets at least 8px.
- Drag interactions (if any) have a keyboard or button alternative.

## 7. Test procedure

| check | how | pass |
|---|---|---|
| keyboard | unplug the mouse, Tab through every page | every action reachable, focus always visible, no trap |
| screen reader names | inspect accessible name in DevTools accessibility pane | every control has a meaningful name and role |
| contrast | `node scripts/contrast.mjs` plus spot-check with a picker | every text pair 4.5:1, large 3:1 |
| 200% zoom | browser zoom at 1280px | no clipping, no horizontal scroll, all controls usable |
| 320px | DevTools device width | reflows, no horizontal scroll |
| reduced motion | emulate `prefers-reduced-motion: reduce` | no loops, all content visible |
| form errors | submit empty, submit wrong, then fix | summary shown, focus moved, field errors linked, recovery works |
| dialog | open, Tab around, Escape | focus trapped, Escape closes, focus returns |
| target size | inspect at 390px | every target 44px or larger with gap |

## 8. Checklist

- [ ] Skip link, landmarks and one h1 in order.
- [ ] Every control is a real button, link or input with a visible label.
- [ ] Focus-visible ring present on every interactive element, both themes where a dark theme exists.
- [ ] All states from `states.md` exist for every control.
- [ ] Contrast measured, not guessed.
- [ ] Status never colour alone; errors include cause and fix.
- [ ] Reduced motion, 200% zoom and 320px checked.
- [ ] Dialog focus handling and Escape verified.
- [ ] Touch targets 44px with 8px gaps on phones.
- [ ] Page has a unique descriptive title.
