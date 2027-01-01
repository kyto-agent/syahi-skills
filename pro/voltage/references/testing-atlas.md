# Testing atlas · voltage

Thirty tests in four groups with exact steps and the evidence to capture for each.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. no horizontal scroll

**Steps.** load at 320, 390, 768, 1280 and check document scrollWidth equals innerWidth.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 02. fonts loaded

**Steps.** document.fonts check confirms display and body faces loaded.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 03. headline measure

**Steps.** hero h1 wraps to two or three lines at 1280 and does not orphan one word.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 04. contrast pairs

**Steps.** node scripts/contrast.mjs reports all pairs above floor.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 05. banned patterns

**Steps.** node scripts/validate.mjs reports zero errors.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 06. focus ring

**Steps.** Tab through the page and screenshot focus on every control.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 07. keyboard modal

**Steps.** open dialog, Tab cycles inside, Escape returns focus.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 08. form errors

**Steps.** submit empty and wrong values, confirm summary and inline messages.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 09. reduced motion

**Steps.** emulate reduce and confirm no animation runs.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 10. touch targets

**Steps.** measure every button height and spacing on 390px.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 11. link destinations

**Steps.** click every nav and CTA and confirm the target exists.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 12. status semantics

**Steps.** confirm every status pill carries a word.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 13. table stacking

**Steps.** 390px table cards show labelled values.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 14. empty states

**Steps.** force zero rows for each list and confirm guidance.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 15. loading states

**Steps.** throttle to slow 3g and check skeletons match layout.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 16. error states

**Steps.** block the submit endpoint and confirm retry copy.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 17. long text

**Steps.** replace a title with 120 characters and check truncation or wrap.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 18. missing image

**Steps.** break an image URL and confirm alt shows cleanly.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 19. zoom 200

**Steps.** reflow at 1280 with 200 percent zoom.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 20. print

**Steps.** print preview hides nav and actions and keeps black on white.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 21. dark theme

**Steps.** toggle data-theme where available and re-check contrast.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 22. heading outline

**Steps.** list headings and confirm order.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 23. landmark outline

**Steps.** list landmarks and confirm one main.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 24. accessible names

**Steps.** list buttons and links with their computed names.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 25. tab order

**Steps.** confirm order matches visual order.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 26. copy pass

**Steps.** read every string aloud and fix awkward wording.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 27. data realism

**Steps.** confirm amounts, dates and names are consistent across pages.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 28. console

**Steps.** confirm zero console errors on load and interaction.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 29. network

**Steps.** confirm no blocked or 404 resources.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.

## 30. performance

**Steps.** confirm no layout shift after fonts load.
**Evidence.** Screenshot or command output saved beside the build.
**Fail if.** any viewport shows the problem or any console error appears.
