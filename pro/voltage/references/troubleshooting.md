# Troubleshooting · voltage

Fifty common build problems and the smallest fix for each.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. text overflows a button

**Fix.** button white-space normal, max-width 100 percent, padding inline 18px.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 02. hero too wide

**Fix.** cap h1 measure and let container clip decorative layers.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 03. horizontal scroll on mobile

**Fix.** overflow hidden on hero and marquee wrappers, check transforms.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 04. font not loading

**Fix.** check href, preconnect, and display swap.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 05. icons misaligned

**Fix.** fixed 20px box, align center, stroke inherits currentColor.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 06. focus ring clipped

**Fix.** add offset and overflow visible on parent or outline-offset inside.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 07. modal content scrolls page

**Fix.** lock body scroll while open and restore.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 08. accordion jumps

**Fix.** animate grid-template-rows 0fr to 1fr, not height auto.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 09. table squashes on phone

**Fix.** stack rows into cards with data-label.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 10. status unreadable

**Fix.** pair colour with text and measure contrast.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 11. dark theme flash

**Fix.** inline the theme read script in head before css.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 12. theme ignores stored value

**Fix.** wrap storage in try catch and default to light.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 13. toast hides content

**Fix.** fixed bottom with safe area padding, max three.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 14. menu drifts off screen

**Fix.** flip placement when no space, keep 8px margin.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 15. long email breaks layout

**Fix.** overflow-wrap anywhere on that cell.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 16. number jumps width

**Fix.** tabular figures on all numeric styles.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 17. image stretches

**Fix.** height auto and width 100 percent with aspect ratio.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 18. skeleton differs from final

**Fix.** match exact heights and paddings.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 19. double submit

**Fix.** disable button on submit and show busy.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 20. form loses values on error

**Fix.** re-render from state, never reset.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 21. error message unclear

**Fix.** state field, problem and fix.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 22. validation fires too early

**Fix.** on blur and submit only.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 23. skip link invisible

**Fix.** position off screen until focus.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 24. active nav wrong

**Fix.** compute from filename and set aria-current.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 25. marquee stutters

**Fix.** duplicate track and translate -50 percent.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 26. glow card flickers

**Fix.** throttle pointermove with rAF and skip touch.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 27. shimmer unreadable

**Fix.** use low contrast range and solid fallback for reduced motion.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 28. charts not accessible

**Fix.** add summary and data table toggle.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 29. date formatting differs

**Fix.** use Intl and declare timezone.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 30. copy button fails on http

**Fix.** fallback to select and execCommand.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 31. dialog focus lost

**Fix.** store opener and restore on close.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 32. escape does not close

**Fix.** listen on document keydown while open.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 33. background scroll behind sheet

**Fix.** prevent touch move on body while open.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 34. z-index wars

**Fix.** use the z-index scale tokens only.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 35. sticky nav overlaps anchor

**Fix.** scroll-margin-top equal to nav height.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 36. font weight missing

**Fix.** load only weights used and declare fallback.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 37. line height clips in headings

**Fix.** use unitless line-height and allow descenders.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 38. input zoom on ios

**Fix.** keep font size 16px on mobile inputs.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 39. too many pills

**Fix.** limit to three facts per row.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 40. too many accents

**Fix.** one accent per screen, rest neutral.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 41. drop shadow heavy

**Fix.** remove shadow on cards, use border.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 42. card borders invisible in dark

**Fix.** raise border alpha to strong line on hover.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 43. icon-only button unnamed

**Fix.** aria-label equals tooltip.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 44. placeholder used as label

**Fix.** add visible label.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 45. required not announced

**Fix.** add required and aria-required.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 46. empty state has no action

**Fix.** one primary action and one sentence.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 47. loading flashes fast

**Fix.** delay skeleton 300ms.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 48. large page slow

**Fix.** split sections, lazy images and defer scripts.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.

## 49. console errors on load

**Fix.** fix missing assets and guard selects.
**Check first.** inspect the element, confirm the token exists, reproduce at 390px.
