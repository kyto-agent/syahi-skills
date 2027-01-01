# Motion cookbook · voltage

Every animation in this style as a table row with trigger, duration, property and the reduced-motion fallback, followed by the CSS for the important ones.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## Rules

- State changes use `var(--dur-state)` (160ms); entries use `var(--dur-enter)` (320ms); presses use `var(--dur-press)` (120ms).
- Animate only transform, opacity, background-color, border-color and filter; never width, height or top/left unless the element is a progress bar.
- No animation runs longer than 600ms except loops that a person can pause or that pause on hover.
- Every entry animation plays once. Nothing re-animates while scrolling back up.
- Under `prefers-reduced-motion: reduce` the element is already in its final state.

## Motion table

| motion | trigger | timing | property | reduced motion |
|---|---|---|---|---|
| button hover | pointer enters | 160ms ease-out | background or opacity change | instant state change |
| button press | pointer down | 90ms ease-out | scale .985 or brightness .95 | none |
| card hover lift | pointer enters card | 200ms ease-out | translateY(-2px) and border to strong line | border change only |
| row hover | pointer enters row | 120ms ease-out | background tint on the row | none |
| link underline | pointer hovers link | 120ms ease-out | underline thickness 1px to 2px | thicker underline at rest |
| input focus | keyboard or pointer focuses field | 150ms ease-out | border to accent plus focus ring | ring still shows |
| dialog enter | open inside dialog | 220ms cubic-bezier(.22,1,.36,1) | opacity 0 to 1 and scale .98 to 1 | appears instantly |
| dialog exit | close or Escape | 140ms ease-out | opacity to 0 | instant |
| drawer slide | open inside drawer | 260ms cubic-bezier(.22,1,.36,1) | translateX from the edge | appears instantly |
| sheet slide | open bottom sheet | 260ms cubic-bezier(.22,1,.36,1) | translateY from the bottom | appears instantly |
| dropdown open | trigger pressed | 140ms ease-out | opacity plus 4px rise | appears instantly |
| tooltip open | hover or focus delay 400ms | 120ms ease-out | opacity | shown without delay |
| toast enter | action confirmed | 220ms cubic-bezier(.22,1,.36,1) | slide from bottom 12px plus fade | shown statically |
| toast exit | timer ends or dismissed | 160ms ease-out | fade out | instant |
| accordion open | summary pressed | 200ms ease-out | grid rows 0fr to 1fr or max height | opens instantly |
| tab switch | tab selected | 160ms ease-out | active indicator slides between tabs | indicator jumps |
| segmented thumb | option selected | 200ms cubic-bezier(.22,1,.36,1) | thumb translates to option | thumb jumps |
| switch thumb | toggled | 160ms ease-out | thumb translates 16px | no slide |
| checkbox tick | checked | 120ms ease-out | tick draws in with opacity | tick appears |
| page section reveal | enters viewport once | 320ms cubic-bezier(.22,1,.36,1) | opacity plus 12px rise, staggered 60ms | final state at rest |
| hero artifact load | first load | 420ms cubic-bezier(.22,1,.36,1) | opacity plus 16px rise | final state |
| number count up | enters viewport or changes | 600ms ease-out | count from zero or previous value | final number |
| progress bar fill | value changes | 300ms cubic-bezier(.22,1,.36,1) | width transition | jumps |
| spinner | loading over 300ms | 900ms linear infinite | rotate | static ring with text |
| skeleton shimmer | loading over 300ms | 1.6s ease-in-out infinite | background position sweep | flat grey block |
| marquee strip | always on while visible | ctrl2 34s linear infinite | track translateX -50% | static row with fade |
| shimmer text | hero visible | 4.5s linear infinite | background position 200% | solid text |
| pointer glow | pointer moves over glow card | 300ms ease-out | radial rim opacity 0 to 1 | static border |
| pointer spotlight | pointer moves over spot card | 240ms ease-out | radial overlay opacity 0 to 1 | no overlay |
| aura drift | hero visible | 16s ease-in-out infinite alternate | slow translate and scale | static aura |
| banner dismiss | close pressed | 180ms ease-out | height collapses to zero | disappears |
| filter grid change | filter chosen | 180ms ease-out | removed items fade, new items rise 8px | instant reflow |
| step change | next or back | 220ms cubic-bezier(.22,1,.36,1) | slide 16px in the travel direction | instant swap |
| copy confirm | copy button pressed | 160ms ease-out | label swaps to copied for 1.5s | label swaps |
| menu item hover | pointer over item | 100ms ease-out | background surface-2 | underline |
| scroll bar fade | scrolling stops 800ms | 200ms ease-out | opacity of overlay scrollbar | scrollbar always visible |

## Reference CSS

```css
/* button hover */
.m-button-hover:hover, .m-button-hover:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* button press */
.m-button-press:hover, .m-button-press:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* card hover lift */
.m-card-hover-lift:hover, .m-card-hover-lift:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* row hover */
.m-row-hover:hover, .m-row-hover:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* link underline */
.m-link-underline:hover, .m-link-underline:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* input focus */
.m-input-focus:hover, .m-input-focus:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* dialog enter */
.m-dialog-enter:hover, .m-dialog-enter:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* dialog exit */
.m-dialog-exit:hover, .m-dialog-exit:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* drawer slide */
.m-drawer-slide:hover, .m-drawer-slide:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* sheet slide */
.m-sheet-slide:hover, .m-sheet-slide:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* dropdown open */
.m-dropdown-open:hover, .m-dropdown-open:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* tooltip open */
.m-tooltip-open:hover, .m-tooltip-open:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* toast enter */
.m-toast-enter:hover, .m-toast-enter:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* toast exit */
.m-toast-exit:hover, .m-toast-exit:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* accordion open */
.m-accordion-open:hover, .m-accordion-open:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* tab switch */
.m-tab-switch:hover, .m-tab-switch:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* segmented thumb */
.m-segmented-thumb:hover, .m-segmented-thumb:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* switch thumb */
.m-switch-thumb:hover, .m-switch-thumb:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* checkbox tick */
.m-checkbox-tick:hover, .m-checkbox-tick:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* page section reveal */
.m-page-section-reveal:hover, .m-page-section-reveal:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* hero artifact load */
.m-hero-artifact-load:hover, .m-hero-artifact-load:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* number count up */
.m-number-count-up:hover, .m-number-count-up:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* progress bar fill */
.m-progress-bar-fill:hover, .m-progress-bar-fill:focus-visible { transition: all var(--dur-state) var(--ease-state); }
/* spinner */
.m-spinner:hover, .m-spinner:focus-visible { transition: all var(--dur-state) var(--ease-state); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
```

## Testing motion

1. Open DevTools, Rendering, emulate `prefers-reduced-motion: reduce`, reload and confirm every element is visible with no loop.
2. Step through each motion row with the Animations panel and confirm duration within 20 percent of the token.
3. Confirm no hover state is required to read or operate anything.

### button hover

Trigger: pointer enters. Timing: 160ms ease-out. Property: background or opacity change.
Reduced motion: instant state change.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### button press

Trigger: pointer down. Timing: 90ms ease-out. Property: scale .985 or brightness .95.
Reduced motion: none.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### card hover lift

Trigger: pointer enters card. Timing: 200ms ease-out. Property: translateY(-2px) and border to strong line.
Reduced motion: border change only.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### row hover

Trigger: pointer enters row. Timing: 120ms ease-out. Property: background tint on the row.
Reduced motion: none.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### link underline

Trigger: pointer hovers link. Timing: 120ms ease-out. Property: underline thickness 1px to 2px.
Reduced motion: thicker underline at rest.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### input focus

Trigger: keyboard or pointer focuses field. Timing: 150ms ease-out. Property: border to accent plus focus ring.
Reduced motion: ring still shows.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### dialog enter

Trigger: open inside dialog. Timing: 220ms cubic-bezier(.22,1,.36,1). Property: opacity 0 to 1 and scale .98 to 1.
Reduced motion: appears instantly.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### dialog exit

Trigger: close or Escape. Timing: 140ms ease-out. Property: opacity to 0.
Reduced motion: instant.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### drawer slide

Trigger: open inside drawer. Timing: 260ms cubic-bezier(.22,1,.36,1). Property: translateX from the edge.
Reduced motion: appears instantly.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### sheet slide

Trigger: open bottom sheet. Timing: 260ms cubic-bezier(.22,1,.36,1). Property: translateY from the bottom.
Reduced motion: appears instantly.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### dropdown open

Trigger: trigger pressed. Timing: 140ms ease-out. Property: opacity plus 4px rise.
Reduced motion: appears instantly.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### tooltip open

Trigger: hover or focus delay 400ms. Timing: 120ms ease-out. Property: opacity.
Reduced motion: shown without delay.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### toast enter

Trigger: action confirmed. Timing: 220ms cubic-bezier(.22,1,.36,1). Property: slide from bottom 12px plus fade.
Reduced motion: shown statically.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### toast exit

Trigger: timer ends or dismissed. Timing: 160ms ease-out. Property: fade out.
Reduced motion: instant.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### accordion open

Trigger: summary pressed. Timing: 200ms ease-out. Property: grid rows 0fr to 1fr or max height.
Reduced motion: opens instantly.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### tab switch

Trigger: tab selected. Timing: 160ms ease-out. Property: active indicator slides between tabs.
Reduced motion: indicator jumps.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### segmented thumb

Trigger: option selected. Timing: 200ms cubic-bezier(.22,1,.36,1). Property: thumb translates to option.
Reduced motion: thumb jumps.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### switch thumb

Trigger: toggled. Timing: 160ms ease-out. Property: thumb translates 16px.
Reduced motion: no slide.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### checkbox tick

Trigger: checked. Timing: 120ms ease-out. Property: tick draws in with opacity.
Reduced motion: tick appears.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### page section reveal

Trigger: enters viewport once. Timing: 320ms cubic-bezier(.22,1,.36,1). Property: opacity plus 12px rise, staggered 60ms.
Reduced motion: final state at rest.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### hero artifact load

Trigger: first load. Timing: 420ms cubic-bezier(.22,1,.36,1). Property: opacity plus 16px rise.
Reduced motion: final state.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### number count up

Trigger: enters viewport or changes. Timing: 600ms ease-out. Property: count from zero or previous value.
Reduced motion: final number.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### progress bar fill

Trigger: value changes. Timing: 300ms cubic-bezier(.22,1,.36,1). Property: width transition.
Reduced motion: jumps.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### spinner

Trigger: loading over 300ms. Timing: 900ms linear infinite. Property: rotate.
Reduced motion: static ring with text.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### skeleton shimmer

Trigger: loading over 300ms. Timing: 1.6s ease-in-out infinite. Property: background position sweep.
Reduced motion: flat grey block.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### marquee strip

Trigger: always on while visible. Timing: ctrl2 34s linear infinite. Property: track translateX -50%.
Reduced motion: static row with fade.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### shimmer text

Trigger: hero visible. Timing: 4.5s linear infinite. Property: background position 200%.
Reduced motion: solid text.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### pointer glow

Trigger: pointer moves over glow card. Timing: 300ms ease-out. Property: radial rim opacity 0 to 1.
Reduced motion: static border.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### pointer spotlight

Trigger: pointer moves over spot card. Timing: 240ms ease-out. Property: radial overlay opacity 0 to 1.
Reduced motion: no overlay.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### aura drift

Trigger: hero visible. Timing: 16s ease-in-out infinite alternate. Property: slow translate and scale.
Reduced motion: static aura.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### banner dismiss

Trigger: close pressed. Timing: 180ms ease-out. Property: height collapses to zero.
Reduced motion: disappears.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### filter grid change

Trigger: filter chosen. Timing: 180ms ease-out. Property: removed items fade, new items rise 8px.
Reduced motion: instant reflow.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### step change

Trigger: next or back. Timing: 220ms cubic-bezier(.22,1,.36,1). Property: slide 16px in the travel direction.
Reduced motion: instant swap.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### copy confirm

Trigger: copy button pressed. Timing: 160ms ease-out. Property: label swaps to copied for 1.5s.
Reduced motion: label swaps.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### menu item hover

Trigger: pointer over item. Timing: 100ms ease-out. Property: background surface-2.
Reduced motion: underline.
Check: the element settles within one frame after the animation ends and causes no layout shift.

### scroll bar fade

Trigger: scrolling stops 800ms. Timing: 200ms ease-out. Property: opacity of overlay scrollbar.
Reduced motion: scrollbar always visible.
Check: the element settles within one frame after the animation ends and causes no layout shift.
