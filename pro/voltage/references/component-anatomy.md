# Component anatomy · voltage

Thirty shared components taken apart: slots, token roles, sizing, state map and the mistakes that break them.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

---

## 01. nav

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 02. footer

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 03. card

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 04. plan card

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 05. table frame

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 06. field

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 07. form summary

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 08. dialog

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 09. drawer

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 10. toast

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 11. alert

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 12. tabs

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 13. accordion

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 14. breadcrumb

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 15. pagination

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 16. badge

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 17. status dot

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 18. avatar

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 19. tooltip

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 20. dropdown

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 21. command palette

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 22. empty state

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 23. skeleton

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 24. stat row

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 25. quote block

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 26. code block

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 27. timeline

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 28. timeline item

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 29. filter bar

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.

---

## 30. search field

**Job.** One clear role on the page: show or act on a single kind of information.

**Slots.**

| slot | required | token roles |
|---|---|---|
| root | yes | surface, line, radius |
| label | yes | fg or muted label size |
| body | yes | fg-2, body size |
| action | optional | accent or ink fill |
| meta | optional | muted, xs |

**Sizing.**

- padding: 16 to 24px on desktop, 16px on phone; control height `var(--ctl-h)` (46px).
- radius: `var(--radius-panel)` for the frame, `var(--radius-ctl)` inside.
- gap between rows: 12px; between groups: 24px.

**State map.** rest, hover, focus-visible, active, disabled, loading, error, selected where it applies.

**Common mistakes.**

- a div with a click handler instead of a button or link
- placeholder as the only label
- status colour without a word
- raw pixel gap that differs from the 4px scale

**Test.** keyboard only, 200 percent zoom, 320px width, reduced motion, screen reader name check.
