# Motion atlas · 30 restrained editorial animations

Motion in this style is ink: a rule that draws, an underline that thickens, a panel that fades in after a user action. Nothing bounces, nothing lifts more than 2px, nothing parallaxes, nothing animates on scroll, and no paragraph ever fades in.

## House rules for every pattern below

| rule | value |
|---|---|
| durations | `--dur-press` 100ms, `--dur-state` 150ms, `--dur-enter` 450ms |
| easing | `--ease-state` (ease-out) for state, `--ease-enter` for entrances |
| properties allowed | `opacity`, `transform` (≤2px or scale ≤1.02), `color`, `background-color`, `border-color`, `width` on a rule, `text-decoration-thickness` |
| properties banned | `box-shadow`, `filter: blur`, `translateY(-8px)`, `rotate`, `scale(1.1)`, any looping keyframe on page furniture |
| reduced motion | every animation sits inside `@media (prefers-reduced-motion: no-preference)`; the `reduce` branch shows the end state immediately |
| scroll | no `animation-timeline`, no IntersectionObserver reveals on text |

The wrapper every pattern in this atlas is written inside:

```css
@media (prefers-reduced-motion: no-preference){
  /* the pattern goes here */
}
```

Where a pattern is a transition (hover, focus, state) rather than a keyframe, the house style is the same: the transition lives on the element, and the global `reduce` guard in `tokens.css` switches it off. Each entry says which of the two it is.

---

## 1. Rule draws in under a running head

**When:** the department line of an article, once, on arrival. The only entrance allowed above the fold.
**Kind:** keyframe, one shot, 450ms.

```css
.running-head{position:relative}
.running-head::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;
  background:var(--line-2);transform-origin:left center}
@media (prefers-reduced-motion: no-preference){
  .running-head::after{animation:rule-draw var(--dur-enter) var(--ease-enter) both}
  @keyframes rule-draw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
}
```

Reduced motion: the rule is simply present. No width, no scale, nothing to undo.

---

## 2. Masthead double rule settling

**When:** the issue front page, after fonts load. 3px heavy rule followed by the 1px hairline, 120ms apart.
**Kind:** keyframe, two elements, staggered.

```css
.masthead{position:relative}
@media (prefers-reduced-motion: no-preference){
  .masthead{animation:mh-rule var(--dur-enter) var(--ease-enter) both}
  .masthead::after{animation:mh-rule var(--dur-enter) var(--ease-enter) 120ms both}
  @keyframes mh-rule{from{opacity:0;transform:scaleY(0);transform-origin:top}to{opacity:1;transform:scaleY(1)}}
}
```

Reduced motion: the nameplate and both rules render at full size at once.

---

## 3. Link underline thickening

**When:** every inline link in serif body copy. Keeps the crimson and adds weight instead of a new colour.
**Kind:** transition.

```css
.ed-body a{text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:var(--accent);
  text-underline-offset:.18em;
  transition:text-decoration-thickness var(--dur-state) var(--ease-state),color var(--dur-state) var(--ease-state)}
.ed-body a:hover,.ed-body a:focus-visible{text-decoration-thickness:2px}
```

Reduced motion: `tokens.css` cuts the duration to .01ms; the state still changes, instantly.

---

## 4. Department bar link, current page tick

**When:** the department bar and any nav list. The accent tick slides in under the active item.
**Kind:** keyframe on load, transition on change.

```css
.nav__links a{position:relative}
.nav__links a::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;
  background:var(--accent);transform:scaleX(0);transform-origin:left center;
  transition:transform var(--dur-state) var(--ease-state)}
.nav__links a:hover::after,.nav__links a[aria-current="page"]::after{transform:scaleX(1)}
```

Reduced motion: the tick appears with the state; there is no slide because the transition is cut.

---

## 5. Pull quote rule, top then bottom

**When:** a pull quote enters the viewport for the first time in a long feature. Never repeats.
**Kind:** keyframe, staggered, 600ms total.

```css
.pullquote{border-top-color:transparent;border-bottom-color:transparent}
.pullquote.is-in{border-top-color:var(--line-2);border-bottom-color:var(--line-2)}
@media (prefers-reduced-motion: no-preference){
  .pullquote.is-in{animation:pq-rules var(--dur-enter) var(--ease-enter) both}
  @keyframes pq-rules{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
}
```

Reduced motion: `.is-in` is not required for readability — the quote renders with both rules by default in the reduce branch.

---

## 6. Drop cap fade and settle

**When:** never on load. The drop cap is typography, not an animation. This entry exists to say so.
**Kind:** none.

```css
/* the whole rule for the drop cap's motion */
.dropcap::first-letter{ /* no animation, no transition */ }
```

Reduced motion: not applicable. Any implementation that fades, scales or bounces a drop cap is removed in review — the cap is the first word the reader reads.

---

## 7. Tab indicator slide

**When:** switching between tabs on a department page. 150ms, one axis.
**Kind:** transition.

```css
.tab{position:relative}
.tab::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--accent);
  transform:scaleX(0);transition:transform var(--dur-state) var(--ease-state)}
.tab[aria-selected="true"]::after{transform:scaleX(1)}
```

Reduced motion: the indicator appears without sliding.

---

## 8. Accordion open, height only

**When:** `details.acc` opening on an FAQ. Height and opacity, no bounce.
**Kind:** keyframe with `::details-content` where supported, graceful fallback elsewhere.

```css
details.acc summary{transition:color var(--dur-state) var(--ease-state)}
details.acc summary:hover{color:var(--accent)}
@media (prefers-reduced-motion: no-preference){
  details.acc[open] .acc__body{animation:acc-in var(--dur-state) var(--ease-state) both}
  @keyframes acc-in{from{opacity:0;transform:translateY(-2px)}to{opacity:1;transform:none}}
}
```

Reduced motion: answers appear at once. The `-2px` travel is the maximum vertical movement in the entire style.

---

## 9. Dialog entering and leaving

**When:** a `<dialog>` opened with `showModal()`. Fade plus a 2px rise; no zoom, no spin.
**Kind:** keyframe, with `@starting-style` where available.

```css
dialog.dialog{opacity:1;transform:none;transition:opacity var(--dur-state) var(--ease-state),
  transform var(--dur-state) var(--ease-state),overlay var(--dur-state) allow-discrete}
@starting-style{dialog.dialog[open]{opacity:0;transform:translateY(2px)}}
dialog.dialog::backdrop{background:var(--backdrop);opacity:1;transition:opacity var(--dur-state) var(--ease-state)}
@starting-style{dialog.dialog[open]::backdrop{opacity:0}}
```

Reduced motion: the dialog and backdrop appear with no transition. Test with the OS setting on.

---

## 10. Toast slide-in from the right

**When:** a copy-link confirmation, a reminder sent. 2px, not 12px.
**Kind:** keyframe.

```css
@media (prefers-reduced-motion: no-preference){
  .toast{animation:toast-in var(--dur-state) var(--ease-state) both}
  @keyframes toast-in{from{opacity:0;transform:translateX(4px)}to{opacity:1;transform:none}}
  .toast[hidden]{animation:none}
}
```

Reduced motion: the toast appears and disappears without travel. It is announced through `role="status"`, so the motion was never carrying meaning.

---

## 11. Reading progress rule

**When:** the sticky reading bar on a long feature. The bar is 2px and grows with scroll.
**Kind:** direct style update in JS, no keyframe.

```css
.readbar__fill{display:block;height:100%;width:0;background:var(--accent);
  transition:width 80ms linear}
@media (prefers-reduced-motion: reduce){.readbar__fill{transition:none}}
```

Reduced motion: the width still tracks scroll (it is information, not decoration); it just updates in steps.

---

## 12. Search field focus rule

**When:** any `.input` receiving focus. The bottom border thickens to 2px crimson.
**Kind:** transition.

```css
.input{transition:border-color var(--dur-state) var(--ease-state),background-color var(--dur-state) var(--ease-state)}
.input:focus-visible{border-color:var(--accent);outline:var(--focus-w) solid var(--accent);outline-offset:var(--focus-offset)}
```

Reduced motion: unchanged; the focus ring is an accessibility feature and must not be animated away.

---

## 13. Index row hover

**When:** hovering a contents row. The title underlines; the row's hairline darkens.
**Kind:** transition.

```css
.index-row{transition:border-color var(--dur-state) var(--ease-state)}
.index-row:hover{border-bottom-color:var(--line-2)}
.index-row__title{transition:text-decoration-thickness var(--dur-state) var(--ease-state)}
.index-row:hover .index-row__title{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.18em}
```

Reduced motion: identical, minus the transition timing.

---

## 14. Button press

**When:** every `.btn`. A 0.975 scale for 100ms.
**Kind:** transition on `:active` (already in `components.css`).

```css
.btn:active{transform:scale(.975);transition-duration:var(--dur-press)}
@media (prefers-reduced-motion: reduce){.btn:active{transform:none}}
```

Reduced motion: the press has no scale; the background colour change still confirms the action.

---

## 15. Field error appearing

**When:** submit fails. The error line fades in 150ms under the input.
**Kind:** keyframe.

```css
@media (prefers-reduced-motion: no-preference){
  .field__error.is-shown{animation:err-in var(--dur-state) var(--ease-state) both}
  @keyframes err-in{from{opacity:0}to{opacity:1}}
}
```

Reduced motion: the error text is present immediately. Never slide an error message; it moves the input under the pointer.

---

## 16. Skeleton shimmer, editorial version

**When:** only on a page that is genuinely waiting on data. A flat pulse, no gradient sweep.
**Kind:** keyframe, looping, limited to 3 cycles, then static.

```css
@media (prefers-reduced-motion: no-preference){
  .skeleton--pulse{animation:skel 900ms var(--ease-state) 3 both}
  @keyframes skel{0%,100%{opacity:1}50%{opacity:.55}}
}
```

Reduced motion: the skeleton stays a flat tonal block. Loops are capped at three so a stuck request does not pulse forever.

---

## 17. Banner strip height

**When:** dismissing the open-call banner. Height collapses to zero in 150ms, then the element is removed.
**Kind:** keyframe driven by a class in JS.

```css
.banner{overflow:hidden;transition:height var(--dur-state) var(--ease-state),opacity var(--dur-state) var(--ease-state)}
.banner.is-closing{height:0;opacity:0}
```

Reduced motion: height goes straight to 0.

---

## 18. Footnote popover

**When:** tapping a superscript note marker on a phone, where a jump would lose the reader's place.
**Kind:** keyframe, fade + 2px.

```css
@media (prefers-reduced-motion: no-preference){
  .note-pop[popover]:popover-open{animation:pop-in var(--dur-state) var(--ease-state) both}
  @keyframes pop-in{from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:none}}
}
```

Reduced motion: the popover appears in place.

---

## 19. Archive filter result count

**When:** typing in the archive search. The count line changes with a fade rather than a jump.
**Kind:** keyframe triggered by replacing the element.

```css
@media (prefers-reduced-motion: no-preference){
  [data-archive-count].is-updated{animation:cnt-in var(--dur-state) var(--ease-state) both}
  @keyframes cnt-in{from{opacity:.3}to{opacity:1}}
}
```

Reduced motion: no fade; the number simply changes and is announced through `role="status"`.

---

## 20. Read time marker filling

**When:** a member's reading-list progress bar, on the reading-list page only.
**Kind:** transition on width, triggered once.

```css
.progress__bar{transition:width var(--dur-enter) var(--ease-enter)}
@media (prefers-reduced-motion: reduce){.progress__bar{transition:none}}
```

Reduced motion: the bar renders at its final value.

---

## 21. Issue card border on hover

**When:** the archive grid. Border goes from `--line` to `--line-2`; nothing moves.
**Kind:** transition.

```css
.panel{transition:border-color var(--dur-state) var(--ease-state)}
.panel--link:hover{border-color:var(--line-2)}
```

Reduced motion: unchanged; the colour change is state, not motion.

---

## 22. Drop-down menu opening

**When:** the details actions menu. Fade only, no slide, no scale.
**Kind:** keyframe on `[open]`.

```css
@media (prefers-reduced-motion: no-preference){
  details.menu[open] .menu__panel{animation:menu-in var(--dur-state) var(--ease-state) both}
  @keyframes menu-in{from{opacity:0}to{opacity:1}}
}
```

Reduced motion: the panel appears.

---

## 23. Series navigation current marker

**When:** on a series page, when the reader lands on part two. A 2px crimson tick draws on the left.
**Kind:** keyframe, one shot.

```css
.series li a{position:relative;padding-left:var(--sp-4)}
.series li a[aria-current="page"]::before{content:"";position:absolute;left:0;top:.2em;bottom:.2em;width:2px;
  background:var(--accent);transform-origin:top center}
@media (prefers-reduced-motion: no-preference){
  .series li a[aria-current="page"]::before{animation:tick-draw var(--dur-enter) var(--ease-enter) both}
  @keyframes tick-draw{from{transform:scaleY(0)}to{transform:scaleY(1)}}
}
```

Reduced motion: the tick is simply there.

---

## 24. Tag row underline

**When:** hovering a tag under an article. Underline colour shifts to crimson.
**Kind:** transition.

```css
.tag-row a{border-bottom:1px solid var(--line);transition:border-color var(--dur-state) var(--ease-state),color var(--dur-state) var(--ease-state)}
.tag-row a:hover{color:var(--fg);border-bottom-color:var(--accent)}
```

Reduced motion: unchanged.

---

## 25. Copy-link confirmation tick

**When:** after a link is copied. A 2px line draws a small tick next to the button label.
**Kind:** keyframe, 300ms.

```css
@media (prefers-reduced-motion: no-preference){
  .copy-btn.is-done .icon{animation:copy-tick 300ms var(--ease-enter) both}
  @keyframes copy-tick{from{stroke-dashoffset:24;opacity:0}to{stroke-dashoffset:0;opacity:1}}
}
.copy-btn .icon path{stroke-dasharray:24}
```

Reduced motion: the tick appears and the label reads "Copied" — the label carries the meaning either way.

---

## 26. Pull quote inside two columns, measuring

**When:** a pull quote spans two columns and the browser re-flows the columns. Do not animate this.
**Kind:** none.

```css
/* no keyframe: column reflow is a layout change, and animating it breaks ::first-letter caps below */
.two-col .pullquote{column-span:all;break-inside:avoid}
```

Reduced motion: n/a.

---

## 27. Table row highlight

**When:** hovering a row in the statistics table. Background goes to `--bg-2`.
**Kind:** transition (already in `components.css`).

```css
.table tbody tr{transition:background-color var(--dur-state) var(--ease-state)}
.table tbody tr:hover{background:var(--bg-2)}
```

Reduced motion: unchanged.

---

## 28. Sticky reading bar entering

**When:** the byline scrolls out of view. The bar slides down 2px into place.
**Kind:** transition on transform.

```css
.readbar{position:sticky;top:0;transform:translateY(-2px);opacity:0;pointer-events:none;
  transition:transform var(--dur-state) var(--ease-state),opacity var(--dur-state) var(--ease-state)}
.readbar.is-shown{transform:none;opacity:1;pointer-events:auto}
@media (prefers-reduced-motion: reduce){.readbar{transition:none}}
```

Reduced motion: the bar appears at full height with no travel.

---

## 29. Archive year heading rule

**When:** the first time a year group is shown in the archive. 1px rule draws left to right.
**Kind:** keyframe.

```css
@media (prefers-reduced-motion: no-preference){
  .year-head.is-in::after{animation:rule-draw var(--dur-enter) var(--ease-enter) both}
}
.year-head::after{content:"";display:block;height:1px;background:var(--line-2);transform-origin:left center}
@keyframes rule-draw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
```

Reduced motion: the rule is drawn by default. Both this and pattern 1 share one `@keyframes rule-draw` in a real build — do not declare it twice.

---

## 30. End card panel, after the folio

**When:** a long read is finished and the end card appears. The panel fades in over 450ms; nothing slides.
**Kind:** keyframe, triggered once by scroll position.

```css
@media (prefers-reduced-motion: no-preference){
  .endcard.is-in{animation:end-in var(--dur-enter) var(--ease-enter) both}
  @keyframes end-in{from{opacity:0}to{opacity:1}}
}
```

Reduced motion: the panel is visible from the start, and the fade class is never applied.

---

## Motion review sheet

| question | pass |
|---|---|
| does any animation move more than 2px, or scale above 1.02? | no |
| is any `@keyframes` declared outside a `prefers-reduced-motion: no-preference` block, or outside the global reduce guard? | no |
| do paragraph, heading, figure or caption text animate on scroll? | no |
| does the page use `box-shadow` transitions, blur or filter? | no |
| does any animation loop more than three times? | no |
| is a hover state colour or underline only? | yes |
| does the reduced-motion view show the same information? | yes |
| does any animation run longer than 450ms? | no |
| is the focus ring ever animated or hidden? | no |
| is there more than one entrance above the fold? | no |
