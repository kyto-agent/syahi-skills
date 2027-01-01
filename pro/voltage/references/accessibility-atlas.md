# Accessibility atlas · voltage

Forty checks across semantics, keyboard, focus, forms, contrast, motion, zoom and screen readers, each with how to test and what passes.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

1. **page language.** html has lang set to the content language.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

2. **document title.** every page has a unique title that names the page.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

3. **one h1.** each page has exactly one h1 matching its purpose.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

4. **heading order.** headings descend without skipping levels.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

5. **landmarks.** header, nav, main and footer are real elements.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

6. **skip link.** first Tab reveals a skip link to main.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

7. **nav current.** the active destination uses aria-current=page.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

8. **button names.** every button has a visible label or aria-label.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

9. **link purpose.** link text describes the destination out of context.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

10. **image alt.** meaningful images have alt; decorative ones alt empty.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

11. **icon buttons.** icon-only controls have aria-label.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

12. **form labels.** every field has a visible label wired with for.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

13. **required fields.** required is stated in words and aria-required.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

14. **error messages.** errors name the field and the fix, wired by aria-describedby.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

15. **error focus.** focus moves to the error summary on failed submit.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

16. **autocomplete.** email, name and one-time-code fields set autocomplete.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

17. **focus visible.** focus ring shows on every interactive element.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

18. **focus order.** tab order follows visual order.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

19. **no trap.** focus never gets trapped outside a modal.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

20. **modal escape.** dialogs close on Escape and return focus.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

21. **dialog label.** dialogs are labelled by their title.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

22. **live regions.** async results announced in a polite region.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

23. **status colour.** status never relies on colour alone.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

24. **contrast text.** all text meets 4.5:1 at its size.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

25. **contrast large.** large text meets 3:1.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

26. **contrast controls.** input and button borders meet 3:1 against their surface.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

27. **target size.** pointer targets are at least 44px or have 24px spacing.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

28. **zoom reflow.** 200 percent zoom reflows to one column without scroll.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

29. **text spacing.** line height 1.5 and spacing overrides do not clip.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

30. **reduced motion.** prefers-reduced-motion removes loops and lifts.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

31. **autoplay.** nothing auto-plays or auto-scrolls without a pause.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

32. **video captions.** any media has captions or a transcript.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

33. **table headers.** tables use th scope and a caption or aria-label.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

34. **table sort.** sorted columns set aria-sort.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

35. **tabs keyboard.** tabs follow arrow keys and Home and End.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

36. **accordion state.** accordion triggers set aria-expanded.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

37. **menu keyboard.** menus support arrows, Escape and typeahead.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

38. **toast role.** toasts use role=status except urgent errors.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

39. **time zones.** dates state the zone or show a local hint.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.

40. **plain language.** sentences stay under 25 words on instructions.
   - test: inspect the element, operate it with keyboard only, confirm the name and state in the accessibility tree.
   - pass: the behaviour matches the line above in both desktop and 390px layouts.
