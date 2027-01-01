# Design handbook · voltage

The longer argument behind voltage: why the style makes the choices it does, where those choices came from, and how to extend it without breaking its character. Read this once when you adopt the skill; use the rulebook for daily work.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## 1. The idea in one page

Loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps.

That sentence is the whole brief. Everything in this handbook exists to protect it: the palette has one accent so the action never competes with itself; the type has a display face for claims and a reading face for evidence; the layout has one column rhythm so density cannot creep; the components have a single primary state so every screen answers what to do next.

Use this skill when a brief matches loud neo-brutalist commerce: pink ground, and especially when the alternative is a default template. The result should feel authored, not decorated: a reader should be able to describe the style in a sentence without looking at the logo.

## 2. Colour as a budget

Colour is spent, not chosen. The palette divides into three budgets: the ground (most of the screen), the surfaces (cards and panels), and the accent (the space you want the eye to jump to). A page that obeys the budget looks calm even when it is dense, because the eye always knows where the action is.

Status colours are a separate budget. Green, amber and red appear only when something is genuinely paid, warning or broken. They never decorate a feature card or a heading.

Contrast is measured, not judged by eye. Every text pair in this skill is computed by script and listed in `colours.md`. When you add a colour, add its measurement at the same time.

The most common failure is an accent that has multiplied: a coloured badge, a coloured icon, a coloured link and a coloured button on the same card. When everything is loud, nothing is. Return all but one to neutral or muted.

## 3. Typography carries the voice

The display face is "Archivo Black" and the body face is "Inter". That pairing sets the register: display for claims, body for proof, labels for structure. A fourth face is never a design decision; it is a leak in the system.

Size, weight and spacing do the work that colour is not allowed to do. One step up in size, one step in weight, or a change to a muted tone is enough to signal hierarchy in most cases.

Measure and leading matter more than the exact sizes. Lines longer than 75 characters tire the eye; lines under 45 break the rhythm of reading. Headings need air above them and less below, because a heading belongs to the text underneath it.

Numbers are typography too. Amounts use tabular figures so columns align, currency marks sit next to the number, and dates use one format per context: long in prose, short in tables.

## 4. Layout is an argument

A page is an argument in order: here is what it is, here is why you can trust it, here is how it works, here is what it costs, here is what could go wrong, here is the action. Each section should be able to say which sentence of the argument it is.

The grid exists to make alignment cheap. Twelve columns on desktop, one on mobile, a container that never grows past the token width. When something feels off in a layout, the cause is usually a padding value that came from nowhere or a section that skipped the rhythm.

Whitespace is not empty; it tells the reader where one thought ends. The rhythm token sets the distance between sections and halves on small screens so a phone does not have to scroll twice as far.

Mobile is the same page, stacked, not a shortened one. If a section cannot fit without being hidden, the section is wrong, not the phone.

## 5. Components are sentences

A button is a sentence with a verb: Send reminder, Start free, Delete workspace. A field is a question with a label. A table row is a fact with a status. Writing the words before styling the box prevents most design problems, because vague copy is usually a vague component.

Every component here has eight possible states and the important ones are error, loading and empty. Default designs forget those three, which is why default designs feel unfinished the moment they meet real data.

Dialogs are for one decision, not for whole pages. Menus are for secondary actions. Toasts confirm something that already happened; they never ask for permission.

When the library lacks what you need, extend the library: add the variant to `components.css` using tokens, document it in `components.md`, then use it twice before calling it a pattern.

## 6. Motion is explanation

Animation earns its place when it shows where a thing came from or where it went. A dialog scales in from the button that opened it; a toast rises from the edge that holds notifications; a row's status changes in place rather than flashing a new card.

The timing tokens are short on purpose: 160ms for a state change and 320ms for something entering. Anything longer delays the person using the page.

Reduced motion is not a courtesy; it is a requirement. Wrap every keyframe and transition, test with the setting on, and make sure a paused animation leaves the content visible and usable.

Loops are almost never right. A marquee or a pulsing dot needs a pause control, a slow speed and a static fallback.

## 7. Writing is design

Headlines state the fact. Ledes state the terms. Buttons say what will happen. Errors say what happened and what to do next. Empty states say why the space is empty and how to fill it.

Use concrete nouns from the product's world: invoices, clients, reminders, ledger, March. Avoid abstractions: solutions, workflows, experiences, platforms.

Prices, dates and limits are always specific. 'Three clients free, forever' beats 'a generous free tier'. 'Three reminders, then silence' beats 'smart follow-ups'.

The copy deck in `copy.md` exists so every page uses the same words for the same things. Inconsistency is the quietest form of sloppiness.

## 8. Accessibility is the floor

Keyboard, focus, contrast and labels are part of the style, not a pass after it. A beautifully muted placeholder that nobody can read is still a failure.

Focus is designed here: a visible ring in the accent colour, offset from the element, never removed with outline:none. Menus and dialogs manage focus and return it when closed.

Forms do the heaviest lifting. Label above, hint below, error below that with plain text, wired by aria-describedby. Disabled states explain themselves.

Screen reader users hear the heading order and the button names. One h1, no skipped levels, verbs on buttons, alt text on every image.

## 9. Working with existing code

Map this style's roles onto the project's tokens instead of adding a second palette. If the project has `--primary`, point it at this style's accent; if it has hard-coded hex in components, replace those with the mapping.

Do not import `components.css` next to an existing library that already does the same job. Apply the tokens, type utilities and spacing rules to the project's components instead.

Keep the scope of edits to what was asked. A request for a pricing page is not permission to restyle the navigation.

Record rejected options in the reply. A style decision that was turned down once should not return three screens later.

## 10. Extending the style

New colour: raw token with the prefix, semantic alias, measured contrast on every surface it sits on, documented in colours.md, added to the contrast script.

New type size: only if an existing step genuinely fails. Add to the scale, document clamp values, resolve at 390, 768 and 1280.

New component: build from tokens, cover eight states, add markup to components.md and patterns.html, add a rule to rules.md.

New page: choose the closest recipe in pages.md, write the four-line plan, build top to bottom, run the verification loop.

Retire old things in the same change: a replaced component is deleted from the library and the docs, not left beside the new one.

## 11. The verification loop

Contrast script, validate script, screenshots at 1280, 768, 390 and 320, keyboard pass, reduced-motion pass, 200% zoom. Six checks, about four minutes.

A page that was not screenshotted was not designed. Look at every screenshot; the errors that scripts miss are alignment, awkward line breaks and sections that lost their air.

Write down what remains unverified. Honest gaps are cheaper than surprises later.

When something fails, fix the rule or fix the page, not the test. If a rule no longer serves the style, change it deliberately and update the docs.

## Further reading inside this skill

- `foundations.md` for the short statement of the style.
- `rules.md` for the numbered, checkable rules.
- `colours.md`, `typography.md`, `layout.md`, `motion.md` for the measured values.
- `pages.md`, `recipes.md`, `blocks.md` for assemblies.
- `audit.md`, `checklist.md`, `qa.md` for verification.

