# Primitives atlas · voltage

Every reusable primitive in the voltage system: what it is for, its variants, a markup skeleton that uses the shared classes, the states to build, and the accessibility contract. Components are the vocabulary; this atlas is the dictionary.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## How to read an entry

- **Purpose** says when the primitive earns its place on a page. If the job is not listed, use a simpler element.
- **Variants** are the only variants allowed without adding a token. Anything else is a page-level decision.
- **Markup** uses semantic elements first and classes only for looks. Copy it, then replace the sample words.
- **States** must all exist before the primitive ships. A control without hover, focus, pressed, disabled and error states is unfinished.
- **Keyboard and screen reader** lines are the minimum behaviour; test them with a keyboard and a screen reader.

## Shared rules for every primitive

- Surfaces use `var(--surface)` on `var(--bg)` with a `1px solid var(--line)` border. Focus rings use `var(--accent)` at `var(--focus-w)` with offset `var(--focus-offset)`.
- Text uses `var(--fg)` for primary, `var(--fg-2)` for secondary and `var(--muted)` only at the sizes listed in typography.md.
- Radii come from `--radius-ctl` (4px) for controls and `--radius-panel` (6px) for panels. Never invent a third radius.
- Motion uses `--dur-state` for state changes and `--dur-enter` for entries; everything respects `prefers-reduced-motion`.
- Every interactive element is reachable by Tab in a logical order and has a visible focus state.

---

## 01. accordion

**Purpose.** progressive disclosure of long answers or grouped settings.

**Variants.** `single-open`, `multi-open`, `bordered`, `flush`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.accordion` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="accordion" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">accordion label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** summary is a button with aria-expanded; content region labelled by the trigger.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.accordion` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 02. alert

**Purpose.** a message that needs the person to notice it before moving on.

**Variants.** `info`, `success`, `warning`, `danger`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.alert` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="alert" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">alert label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** role=alert only for urgent errors; static warnings use role=status or plain text.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.alert` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 03. avatar

**Purpose.** a person or workspace identity in a small square or circle.

**Variants.** `image`, `initials`, `icon`, `stack`, `with-status-dot`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.avatar` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="avatar" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">avatar label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** alt text is the person's name; decorative stacks are aria-hidden with a count label.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.avatar` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 04. badge

**Purpose.** a short status or category label attached to content.

**Variants.** `neutral`, `accent`, `success`, `warning`, `danger`, `outline`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.badge` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="badge" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">badge label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** never colour alone; the word carries the meaning and contrast meets 4.5:1.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.badge` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 05. breadcrumb

**Purpose.** shows where a page sits in a hierarchy and offers a way up.

**Variants.** `with-home`, `with-separator-icons`, `collapsed-mobile`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.breadcrumb` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="breadcrumb" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">breadcrumb label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** nav aria-label=Breadcrumb and aria-current=page on the last item.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.breadcrumb` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 06. button

**Purpose.** the single action of a block or a secondary path.

**Variants.** `primary`, `secondary`, `ghost`, `danger`, `link`, `icon-only`, `loading`, `disabled`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.button` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="button" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">button label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** icon-only buttons need aria-label; loading keeps the label and sets aria-busy.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.button` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 07. button-group

**Purpose.** related actions that belong together, such as view switches.

**Variants.** `segmented`, `split`, `toolbar`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.button-group` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="button-group" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">button-group label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** a group uses role=group with aria-label; roving tabindex only for toolbars.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.button-group` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 08. calendar

**Purpose.** picks a date in a visible month grid.

**Variants.** `single`, `range`, `with-events`, `compact`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.calendar` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="calendar" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">calendar label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** grid role with row and column headers; arrows move day by day; Enter selects.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.calendar` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 09. card

**Purpose.** groups one object or idea with a title and an action.

**Variants.** `default`, `interactive`, `media-top`, `stat`, `selectable`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.card` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="card" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">card label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** if the whole card is clickable use one real link with ::after overlay, not a div onclick.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.card` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 10. carousel

**Purpose.** a series of slides the person can move through.

**Variants.** `peek`, `dots`, `arrows`, `autoplay-off-by-default`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.carousel` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="carousel" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">carousel label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** previous and next buttons name their target; autoplay needs pause and stops under reduced motion.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.carousel` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 11. chart

**Purpose.** a small data picture inside a card or dashboard.

**Variants.** `line`, `bar`, `area`, `donut`, `sparkline`, `stacked`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.chart` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="chart" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">chart label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** always pair with a table or summary text; never rely on colour alone to separate series.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.chart` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 12. checkbox

**Purpose.** an independent on or off choice, or a multi-select list.

**Variants.** `single`, `indeterminate`, `row-clickable`, `with-description`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.checkbox` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="checkbox" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">checkbox label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** label wraps input; indeterminate sets aria-checked=mixed on the parent.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.checkbox` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 13. collapsible

**Purpose.** a single region that expands in place without accordion rules.

**Variants.** `default`, `with-icon`, `controlled`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.collapsible` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="collapsible" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">collapsible label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** button with aria-expanded and aria-controls; hidden content uses hidden attribute.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.collapsible` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 14. color-picker

**Purpose.** chooses a colour from swatches, a field or a spectrum.

**Variants.** `swatches`, `hex-input`, `with-alpha`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.color-picker` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="color-picker" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">color-picker label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** hex field has a visible label; swatches are buttons with aria-label naming the colour.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.color-picker` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 15. combobox

**Purpose.** a text field with a filtered list of suggestions.

**Variants.** `searchable-select`, `multi`, `async`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.combobox` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="combobox" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">combobox label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** role=combobox, aria-expanded, aria-controls listbox; active option marked with aria-activedescendant.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.combobox` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 16. command

**Purpose.** a searchable list of actions opened from a keyboard shortcut.

**Variants.** `dialog`, `inline`, `grouped`, `with-recents`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.command` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="command" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">command label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** opens with a shortcut and a visible button; focus is trapped; Escape closes and returns focus.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.command` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 17. context-menu

**Purpose.** actions for one item, opened from right click or a kebab button.

**Variants.** `right-click`, `kebab`, `nested`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.context-menu` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="context-menu" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">context-menu label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** always provide the kebab button route for touch and keyboard; menu role with typeahead.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.context-menu` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 18. data-table

**Purpose.** dense rows with sorting, selection and pagination.

**Variants.** `sortable`, `selectable`, `paginated`, `sticky-header`, `column-menu`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.data-table` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="data-table" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">data-table label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** use a real table with scope on headers; aria-sort on the sorted column; row selection has a label.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.data-table` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 19. date-picker

**Purpose.** a date field with a calendar popover.

**Variants.** `single`, `range`, `presets`, `inline`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.date-picker` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="date-picker" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">date-picker label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** the text field accepts typed dates; the popover returns focus on close; format shown in helper text.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.date-picker` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 20. dialog

**Purpose.** a modal question, confirmation or focused task.

**Variants.** `default`, `confirm`, `destructive`, `full-mobile-sheet`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.dialog` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="dialog" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">dialog label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** role=dialog aria-modal=true, labelled by its title, focus trapped then returned to the opener.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.dialog` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 21. drawer

**Purpose.** a panel that slides from an edge for filters or details.

**Variants.** `left`, `right`, `bottom-sheet`, `non-modal`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.drawer` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="drawer" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">drawer label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** focus moves into the drawer; non-modal drawers keep the page reachable and announce changes.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.drawer` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 22. dropdown-menu

**Purpose.** a list of actions or links under a trigger.

**Variants.** `actions`, `links`, `with-sections`, `checkbox-items`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.dropdown-menu` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="dropdown-menu" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">dropdown-menu label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** trigger has aria-haspopup and aria-expanded; menu items are buttons or links, arrows move.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.dropdown-menu` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 23. empty-state

**Purpose.** explains why a list is empty and what to do next.

**Variants.** `first-use`, `no-results`, `error`, `cleared`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.empty-state` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="empty-state" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">empty-state label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** heading names the state, one sentence explains, one primary action and at most one link.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.empty-state` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 24. field

**Purpose.** a label, control, helper text and error wrapped as one unit.

**Variants.** `text`, `with-prefix`, `with-suffix`, `required`, `optional`, `disabled`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.field` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="field" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">field label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** label for points at the control; helper and error ids are wired with aria-describedby.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.field` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 25. form-field

**Purpose.** a complete form row with validation timing.

**Variants.** `inline-error`, `summary`, `grouped`, `sectioned`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.form-field` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="form-field" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">form-field label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** validate on blur and submit, never on every keystroke; error text names the fix.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.form-field` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 26. hover-card

**Purpose.** extra detail shown on hover or focus of a link.

**Variants.** `profile`, `preview`, `with-actions`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.hover-card` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="hover-card" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">hover-card label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** must also open on focus and Escape closes it; never the only place information exists.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.hover-card` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 27. input

**Purpose.** single-line text entry.

**Variants.** `default`, `with-icon`, `password-with-toggle`, `search`, `numeric`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.input` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="input" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">input label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** always has a label; placeholder is an example, not the label; autocomplete is set.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.input` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 28. input-otp

**Purpose.** short one-time code entry split into boxes.

**Variants.** `four`, `six`, `with-separator`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.input-otp` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="input-otp" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">input-otp label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** one real input under the boxes or per-box with aria-label; paste fills all; autocomplete=one-time-code.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.input-otp` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 29. kbd

**Purpose.** names a keyboard key inline in help or shortcuts.

**Variants.** `single`, `combo`, `inline-in-text`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.kbd` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="kbd" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">kbd label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** wraps the key name in text; symbols like ⌘ carry a title or adjacent word.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.kbd` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 30. label

**Purpose.** the visible name of a control or field.

**Variants.** `default`, `with-optional`, `with-tooltip`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.label` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="label" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">label label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** always visible; placeholders never replace it; optional and required are spelled out in words.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.label` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 31. marker

**Purpose.** a highlighted phrase inside body copy.

**Variants.** `highlight`, `underline`, `code`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.marker` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="marker" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">marker label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** decorative; never a substitute for emphasis or a link.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.marker` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 32. navigation-menu

**Purpose.** the primary site navigation with grouped panels.

**Variants.** `simple`, `mega`, `with-icons`, `mobile-sheet`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.navigation-menu` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="navigation-menu" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">navigation-menu label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** nav landmark with aria-label; current page uses aria-current=page; mobile menu returns focus.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.navigation-menu` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 33. number-input

**Purpose.** a numeric value with steppers and bounds.

**Variants.** `steppers`, `currency`, `percent`, `quantity`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.number-input` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="number-input" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">number-input label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** type=number or role=spinbutton; min max step set; arrow keys increment; errors name the range.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.number-input` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 34. pagination

**Purpose.** moves through pages of a long result set.

**Variants.** `numbered`, `prev-next`, `load-more`, `compact`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.pagination` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="pagination" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">pagination label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** nav aria-label=Pagination; current page has aria-current=page; result count is announced.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.pagination` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 35. popover

**Purpose.** small floating content anchored to a button.

**Variants.** `info`, `form`, `menu-like`, `positioned`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.popover` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="popover" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">popover label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** trigger aria-expanded and aria-controls; Escape closes; click outside closes without losing data.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.popover` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 36. progress

**Purpose.** shows how far a task has got.

**Variants.** `bar`, `steps`, `indeterminate`, `with-label`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.progress` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="progress" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">progress label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** role=progressbar with aria-valuenow, min and max; a visible text label repeats the value.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.progress` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 37. radio-group

**Purpose.** one choice from a small set of visible options.

**Variants.** `vertical`, `horizontal-cards`, `with-descriptions`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.radio-group` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="radio-group" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">radio-group label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** fieldset and legend wrap the group; arrows move within the group; none preselected by default.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.radio-group` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 38. resizable

**Purpose.** splits a workspace into panels the person can drag.

**Variants.** `split-horizontal`, `split-vertical`, `with-keyboard`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.resizable` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="resizable" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">resizable label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** separator role with aria-valuenow; arrow keys resize; double click resets.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.resizable` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 39. scroll-area

**Purpose.** a scrollable region with a styled scrollbar.

**Variants.** `vertical`, `horizontal`, `both`, `fade-edges`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.scroll-area` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="scroll-area" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">scroll-area label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** keyboard scrolling works on the focusable region; never hide scrollbars entirely on desktop.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.scroll-area` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 40. select

**Purpose.** chooses one option from a native or custom list.

**Variants.** `native`, `custom`, `grouped`, `with-placeholder`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.select` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="select" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">select label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** native select is the default; custom select follows the combobox pattern.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.select` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 41. separator

**Purpose.** a hairline or groove between groups.

**Variants.** `horizontal`, `vertical`, `labelled`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.separator` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="separator" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">separator label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** decorative separators are aria-hidden; a labelled separator uses role=separator and aria-label.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.separator` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 42. sheet

**Purpose.** a modal panel from the screen edge on small viewports.

**Variants.** `bottom`, `side`, `with-form`, `confirm`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.sheet` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="sheet" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">sheet label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** same rules as dialog; drag handle is not the only close control.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.sheet` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 43. sidebar

**Purpose.** persistent navigation for an app area.

**Variants.** `expanded`, `collapsed`, `mobile-drawer`, `with-sections`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.sidebar` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="sidebar" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">sidebar label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** current item uses aria-current=page; collapse toggle has aria-expanded; skip link reaches main.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.sidebar` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 44. skeleton

**Purpose.** a placeholder shaped like the content that is loading.

**Variants.** `text`, `card`, `table-row`, `chart`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.skeleton` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="skeleton" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">skeleton label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** aria-hidden on the shimmer; the region sets aria-busy=true and a polite status says what loads.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.skeleton` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 45. slider

**Purpose.** picks a number from a continuous range.

**Variants.** `single`, `range`, `with-ticks`, `with-input`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.slider` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="slider" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">slider label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** input type=range or role=slider with aria-valuetext; arrow and page keys change value.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.slider` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 46. spinner

**Purpose.** a small busy indicator inside a button or row.

**Variants.** `inline`, `button`, `page`, `with-text`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.spinner` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="spinner" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">spinner label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** the button keeps its label and adds aria-busy; delayed 300ms so fast actions do not flash.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.spinner` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 47. switch

**Purpose.** applies an immediate on or off setting.

**Variants.** `default`, `with-description`, `with-status-text`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.switch` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="switch" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">switch label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** role=switch with aria-checked; the setting name is the label; change is announced.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.switch` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 48. table

**Purpose.** a simple data table without the data-table features.

**Variants.** `default`, `compact`, `ruled`, `stacked-mobile`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.table` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="table" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">table label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** real table, th scope, caption or aria-label; headers stay visible when scrolling sideways.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.table` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 49. tabs

**Purpose.** switches between sibling panels in the same context.

**Variants.** `underline`, `segmented`, `vertical`, `with-icons`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.tabs` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="tabs" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">tabs label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** tablist, tab and tabpanel roles; arrows move, Home and End jump, panel labelled by its tab.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.tabs` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 50. text-area

**Purpose.** multi-line text entry with optional counter.

**Variants.** `default`, `auto-grow`, `with-counter`, `resizable`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.text-area` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="text-area" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">text-area label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** label visible; counter uses aria-live=polite and only near the limit.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.text-area` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 51. time-picker

**Purpose.** picks a time of day in the person's locale.

**Variants.** `hour-minute`, `with-seconds`, `presets`, `inline`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.time-picker` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="time-picker" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">time-picker label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** accepts typed input; shows the format example; arrow keys step values.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.time-picker` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 52. toast

**Purpose.** confirms an action without blocking the page.

**Variants.** `success`, `error`, `with-action`, `stacked`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.toast` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="toast" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">toast label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** region aria-live=polite; errors use assertive; never the only report of a failure.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.toast` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 53. toggle

**Purpose.** a two-state button for formatting or filters.

**Variants.** `default`, `with-icon`, `pressed-group`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.toggle` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="toggle" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">toggle label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** aria-pressed reflects state; label describes the action, not the icon.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.toggle` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 54. tooltip

**Purpose.** names an icon or explains a control on hover and focus.

**Variants.** `plain`, `with-shortcut`, `rich`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.tooltip` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="tooltip" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">tooltip label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** never holds essential information; opens on focus, closes on Escape, linked with aria-describedby.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.tooltip` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names

---

## 55. typography

**Purpose.** the type scale applied as ready-made text styles.

**Variants.** `display`, `h1`, `h2`, `h3`, `body`, `lede`, `small`, `label`, `mono`.

**Anatomy.**

| part | element | notes |
|---|---|---|
| root | `<div>` or semantic element | carries `.typography` and state data attributes |
| label | `<label>` or heading | visible text; never a placeholder alone |
| control | `<button>`, `<input>` or `<a>` | the real interactive element |
| helper | `<p id="...-help">` | one sentence, wired with aria-describedby |
| error | `<p id="...-error">` | appears only when invalid; names the fix |

**Markup skeleton.**

```html
<div class="typography" style="padding:16px;border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface)">
  <p class="t-label">typography label</p>
  <p class="t-sm" style="margin-top:6px;color:var(--fg-2)">Replace this sentence with the real content.</p>
</div>
```

**States to build.**

| state | visual | check |
|---|---|---|
| rest | hairline border, surface fill | readable and aligned |
| hover | border to `var(--line-2)` or surface tint | 150 to 200ms, no layout shift |
| focus-visible | ring in `var(--accent)` | visible on every background |
| active | slight ink or brightness change | press feels immediate |
| disabled | muted text, no pointer, aria-disabled | not reachable by accident |
| loading | keeps size, shows busy | no double submit |
| error | danger border and message | message names the fix |
| selected | accent mark or tint plus text | never colour alone |

**Keyboard and screen reader.** use real heading elements in order; classes change looks, not meaning.

**Motion.** Use `var(--dur-state)` for state transitions and `var(--dur-enter)` only when the primitive enters the page. Under reduced motion the rest state is shown immediately.

**Do not.**

- do not restyle `.typography` inline with a raw hex; add a token if a new colour is truly needed
- do not nest another interactive element inside a clickable root
- do not use it for decoration without content a person can read

**Done when.**

- [ ] all eight states exist and were checked in the browser
- [ ] keyboard order and focus ring verified at 320px and 1280px
- [ ] contrast of text and icon against its surface measured at 4.5:1
- [ ] reduced motion path verified
- [ ] copy is real, specific and free of placeholder names
