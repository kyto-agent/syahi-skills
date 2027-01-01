# Rules · vizi

The numbered rulebook for vizi. Each rule is checkable on a rendered page. When two rules pull apart, the earlier group wins: accessibility first, then colour, type, layout, components, motion, content.

**Style:** a sharp, hairline product system with one chili-red accent and real UI on the page · **Tier:** pro

## 1. Non-negotiables (accessibility and honesty)

1. Text meets 4.5:1 against its own background at every theme; large display text and UI lines meet 3:1.
2. Every interactive element is reachable and operable by keyboard, in visual order.
3. Focus is always visible: `:focus-visible` gets a 2px ring using `--accent` with a 2px offset.
4. No meaning is carried by colour alone: status dots have words, errors have text, charts have labels.
5. Every image has `alt`; decorative SVG has `aria-hidden="true"` and no role.
6. Every form control has a label bound with `for` and `id`; placeholders are never labels.
7. Every button has a `type`; icon-only buttons have an `aria-label`.
8. Destructive actions name the object and the consequence before they run.
9. No invented data, logos, testimonials or telemetry appears in shipped pages.
10. All animation sits inside `@media (prefers-reduced-motion: no-preference)` or is disabled under reduced motion.

## 2. Colour rules

1. The page ground is always `var(--bg)`; in this style it resolves to the palette's own ground, never pure white unless the palette says so.
2. Surfaces step up in tone (`--bg` → `--bg-2` → `--surface`), never sideways into a new hue.
3. `--accent` is reserved for the primary action, focus and the active indicator. It is not a decoration.
4. Links in body text use `--link` and underline on hover; nav links may omit underline.
5. Status colours (`--ok`, `--warn`, `--danger`) appear only for real status.
6. A raw hex, rgb() or HSL value never appears outside `references/tokens.css`.
7. Hover states darken or lighten by at most one step; they never change hue.
8. Disabled controls drop to 55% opacity and say why in the surrounding text if the reason is not obvious.
9. Selection colour tints the accent at 25% with the text colour kept at `--fg`.
10. The 60-30-10 split applies to the page: ground dominates, surface next, accent is the ten or less.
11. Dark themes are designed values, not a filter; status colours are re-picked for contrast.
12. A gradient is allowed only where the style's colour page names one; never as a default hero background.

## 3. Typography rules

1. Display face: `"Cabinet Grotesk", "Satoshi", system-ui, sans-serif`. Body face: `"Satoshi", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Label face: `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Do not introduce a fourth face.
2. One h1 per page in `.t-h1` (or `.t-display` for landing heroes only).
3. Body text is at least 16px on mobile; nothing below 12px anywhere.
4. Line length stays between 45 and 75 characters; use a max-width on text blocks.
5. Body line-height is the body leading token; headings tighten as they grow.
6. Headlines use sentence case unless the style page says all caps for labels only.
7. Letter-spacing is negative on large headings and positive only on small caps labels.
8. Numbers in tables, totals and stats use tabular figures.
9. Links inside paragraphs are distinguishable without colour (underline or weight).
10. No orphaned one-word lines in headings: use `text-wrap: balance` on headings and `pretty` on paragraphs.
11. Avoid walls of bold; bold is for the phrase that changes the decision.
12. Curly quotes and proper dashes in visible copy.

## 4. Layout and spacing rules

1. Every section sits inside `.container` with a max width of 72rem and 24px side padding.
2. Section vertical padding uses the style's rhythm token at desktop; halve it under 640px.
3. Space between related items is smaller than space between groups (proximity).
4. Use the 12-column grid; a sidebar column is never narrower than 200px.
5. Nothing overflows horizontally at 320px. Tables scroll inside `.table-wrap`.
6. The first screen carries one idea and one action.
7. Touch targets are at least 44px tall and wide on mobile.
8. Cards in a row share equal height; actions align at the bottom.
9. No nested scroll areas inside a page scroll.
10. Page gutters stay symmetric; never centre one section and left-align the next on a landing page without a layout reason.

## 5. Component rules

1. One primary button per view; secondary, quiet and links carry the rest.
2. Buttons never wrap to two lines; if the label is long, shorten it.
3. Cards have a hairline border or a shadow from the token sheet, not both invented inline.
4. Tables: headers scoped, numbers right aligned, one status column.
5. Forms: labels above inputs, errors below in danger tone with an id referenced by aria-describedby.
6. Dialogs: title, consequence, two buttons. Never nest a dialog inside a dialog.
7. Toasts announce with role=status and disappear on their own.
8. Empty states have one action and one sentence.
9. Menus close on Escape and on outside click.
10. Disabled buttons include a hint beside them explaining the unblock.

## 6. Motion rules

1. State changes run in 200ms; enter transitions in 420ms.
2. Default curve is ease-out for state, cubic-bezier(.22,1,.36,1) for enter.
3. Motion explains where something came from; it never delays reading.
4. No element animates more than 400ms; loops like marquees pause on hover and under reduced motion.
5. Hover lift is at most 2px; no tilt, no parallax on product UI.
6. Every keyframe has a reduced-motion fallback.

## 7. Content and voice rules

1. Buttons are verb + object: Send reminder, Start free, Delete workspace.
2. Headings say the fact, not the category: 'three small promises, kept' beats 'Benefits'.
3. Prices state the number, the period and what happens on free.
4. Errors say what happened and what to do next, without blame.
5. Empty states say why the space is empty and offer one action.
6. No lorem ipsum, no John Doe, no Acme. Use Northline Coffee, Studio Oak, Priya Fernandes.
7. No exclamation marks in product copy; one at most in a playful banner.
8. Numbers always carry units and dates.
9. Links describe their destination.
10. Avoid AI-slop words: empower, supercharge, unlock, seamlessly, revolutionize, cutting-edge, game-changer.

## 8. Verification rules

1. Run `node scripts/contrast.mjs` and keep the exit code 0.
2. Run `node scripts/validate.mjs examples/landing.html` on every page before shipping.
3. Screenshot at 1280, 768, 390 and 320; look at each one.
4. Tab through the page once; the focus ring must always be visible.
5. Turn on reduced motion and reload; nothing should move.
6. Check the console is clean and no font failed to load.
7. Check the page at 200% zoom; no text clips or overlaps.

## 9. Style-specific prohibitions

1. use purple, indigo or blue gradients; the only hue is chili red
2. fill buttons with gradients or give cards 24px corners
3. use colour emoji, 3D blobs, stock photos or illustration characters
4. put glow cards in every section; one per page is the budget
5. set body text in Cabinet Grotesk or Geist Mono
6. use heavy drop shadows on ordinary cards; hairline borders do the work
7. let the shimmer, marquee or glow ignore prefers-reduced-motion
8. stop at a single landing page when the brief is a product site: build the supporting pages from the same tokens

## 10. Style-specific obligations

1. open with a mono eyebrow with a red dot, a Cabinet Grotesk h1 capped at 15ch, a Satoshi lede and two buttons: ink fill primary and hairline secondary
2. put one vz-glow-card or vz-terminal or vz-bento in the first or second screen, with real product rows and real numbers
3. use vz-pill with a red dot for small status and feature facts
4. use vz-bento with 12-column spans: one wide cell, one accent cell, two half cells
5. close pages with vz-band, the always-dark section with a single red glow from the bottom
6. run the logo strip as vz-marquee, 34s linear, edges fading, paused on hover
7. show numbers as vz-kpi in Geist Mono tabular, and code or commands in vz-terminal
8. keep one primary button per screen and let links carry the red

