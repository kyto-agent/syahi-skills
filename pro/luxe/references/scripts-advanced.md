# Scripts advanced · fifteen vanilla JavaScript patterns for the luxe style

> Part of the luxe skill. Zero dependencies, no framework, no build step. Every script is a single IIFE so it
> can be dropped at the end of `<body>`. Every script degrades: with the script removed, the page still works.
> Nothing here writes a raw hex, a shadow, or a theme. There is no dark mode to switch.

## Contents

| # | pattern | lines |
|---|---|---|
| 1 | tabs with a roving tabindex | 36 |
| 2 | dialog with focus return | 30 |
| 3 | the mobile menu that closes | 26 |
| 4 | booking dates with nights counted | 38 |
| 5 | enquiry validation with a summary | 44 |
| 6 | the gallery viewer | 34 |
| 7 | filter a long list, announce the count | 30 |
| 8 | the copy button and its label | 22 |
| 9 | one accordion open at a time | 16 |
| 10 | a sortable table with `aria-sort` | 34 |
| 11 | row actions by event delegation | 24 |
| 12 | the toast helper | 30 |
| 13 | the reading hairline | 18 |
| 14 | smooth scroll that respects motion | 16 |
| 15 | remembering the last panel | 20 |

---

## 1 · tabs with a roving tabindex

The markup is in `accessibility-atlas.md` section 11. The script moves selection with the arrow keys, Home and
End, and keeps exactly one tab in the tab order.

```js
(function () {
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    if (!tabs.length) return;

    function select(tab, focus) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }

    list.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab, false);
    });

    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft')  next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home')       next = tabs[0];
      if (e.key === 'End')        next = tabs[tabs.length - 1];
      if (!next) return;
      e.preventDefault();
      select(next, true);
    });
  });
})();
```

Reduced motion: nothing moves, so nothing to reduce. Panel swapping is `hidden`, which is instant.

---

## 2 · dialog with focus return

`showModal()` traps focus and closes on Escape. It does not return focus to the button that opened it.

```js
(function () {
  document.querySelectorAll('[data-open-dialog]').forEach((opener) => {
    const dialog = document.getElementById(opener.dataset.openDialog);
    if (!dialog) return;

    opener.addEventListener('click', () => dialog.showModal());

    dialog.addEventListener('close', () => {
      opener.focus();
    });

    dialog.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });

    // a click on the backdrop closes; a click inside the panel does not
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });
})();
```

Reduced motion: the dialog's 240ms fade lives in `motion-atlas.md` entry 7 and is already switched off by the
global reduced-motion block.

---

## 3 · the mobile menu that closes

`<details class="nav-mobile">` is keyboard accessible by default. Three lines make it behave: Escape closes it,
a click outside closes it, and following a link closes it.

```js
(function () {
  const menu = document.querySelector('details.nav-mobile');
  if (!menu) return;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });

  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => { menu.open = false; });
  });
})();
```

---

## 4 · booking dates with nights counted

Two fields: the arrival date and the nights. The script sets the minimum arrival date to today, and prints the
departure date in a sentence so the visitor never has to count.

```html
<p class="field__hint" id="stay-summary" aria-live="polite"></p>
```

```js
(function () {
  const date = document.getElementById('arrive');
  const nights = document.getElementById('nights');
  const out = document.getElementById('stay-summary');
  if (!date || !nights || !out) return;

  const pad = (n) => String(n).padStart(2, '0');
  const today = new Date();
  date.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  function write() {
    if (!date.value) { out.textContent = ''; return; }
    const start = new Date(date.value + 'T12:00:00');
    const end = new Date(start);
    end.setDate(start.getDate() + Number(nights.value));
    const fmt = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    out.textContent = `Arrive ${fmt.format(start)}, leave ${fmt.format(end)} — ${nights.value} nights.`;
  }

  date.addEventListener('change', write);
  nights.addEventListener('change', write);
  write();
})();
```

The sentence is `aria-live="polite"`, so a screen reader hears the stay restated when the date changes.

---

## 5 · enquiry validation with a summary

The complete pipeline for a form of six or more fields: validate, list the errors, focus the summary, and
replace the form on success.

```js
(function () {
  const form = document.getElementById('enquiry');
  if (!form) return;
  const summary = document.getElementById('form-summary');
  const button = form.querySelector('button[type="submit"]');

  const rules = [
    { name: 'email',  test: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim()),
      message: 'The email address does not look complete.' },
    { name: 'arrive', test: (v) => Boolean(v),
      message: 'Choose an arrival date, or write to the house instead.' },
    { name: 'note',   test: (v) => v.trim().length >= 2,
      message: 'Tell us what it is, even in one sentence.' }
  ];

  function show(errors) {
    const list = summary.querySelector('ul');
    summary.querySelector('h3').textContent =
      errors.length === 1 ? 'One thing to fix' : errors.length + ' things to fix';
    list.innerHTML = '';
    errors.forEach(({ el, message }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + el.id;
      a.textContent = message;
      a.addEventListener('click', (e) => { e.preventDefault(); el.focus(); });
      li.appendChild(a);
      list.appendChild(li);
    });
    summary.hidden = false;
    summary.focus();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = [];
    rules.forEach((rule) => {
      const el = form.elements[rule.name];
      if (!el) return;
      const ok = rule.test(el.value);
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok) errors.push({ el, message: rule.message });
    });

    if (errors.length) { show(errors); return; }
    button.setAttribute('aria-busy', 'true');
    const ok = document.createElement('div');
    ok.className = 'alert alert--ok';
    ok.setAttribute('role', 'status');
    ok.setAttribute('tabindex', '-1');
    ok.textContent = 'Thank you. The house has your dates and will reply by email within a day.';
    form.replaceWith(ok);
    ok.focus();
  });
})();
```

---

## 6 · the gallery viewer

A native `<dialog>` with the plate inside. Arrow keys move between plates; the counter is text, not dots.

```html
<dialog class="dialog" id="viewer" aria-labelledby="viewer-title">
  <div class="dialog__head">
    <h2 class="dialog__title" id="viewer-title">The Signet</h2>
    <button class="btn btn--quiet btn--sm" type="button" data-close>Close</button>
  </div>
  <div class="dialog__body" style="text-align:center">
    <div class="plate plate--portrait" style="max-width:420px;margin:0 auto">
      <img id="viewer-img" src="img/signet.webp" width="800" height="1000" alt="">
    </div>
  </div>
  <div class="dialog__foot">
    <span class="t-xs t-muted" id="viewer-count">1 of 12</span>
    <div class="btn-row">
      <button class="btn btn--secondary btn--sm" type="button" data-prev>Previous</button>
      <button class="btn btn--secondary btn--sm" type="button" data-next>Next</button>
    </div>
  </div>
</dialog>
```

```js
(function () {
  const items = [...document.querySelectorAll('[data-viewer-item]')];
  const dialog = document.getElementById('viewer');
  if (!items.length || !dialog) return;

  const img = dialog.querySelector('#viewer-img');
  const title = dialog.querySelector('#viewer-title');
  const count = dialog.querySelector('#viewer-count');
  let index = 0;

  function render() {
    const item = items[index];
    img.src = item.dataset.src;
    img.alt = item.dataset.alt || '';
    title.textContent = item.dataset.title || '';
    count.textContent = (index + 1) + ' of ' + items.length;
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => { index = i; render(); dialog.showModal(); });
  });

  dialog.querySelector('[data-prev]').addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length; render();
  });
  dialog.querySelector('[data-next]').addEventListener('click', () => {
    index = (index + 1) % items.length; render();
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  dialog.querySelector('[data-prev]').click();
    if (e.key === 'ArrowRight') dialog.querySelector('[data-next]').click();
  });
})();
```

---

## 7 · filter a long list, announce the count

A search field above a table or a list. The script hides non-matching rows and writes the count into a
`aria-live` paragraph.

```js
(function () {
  const input = document.getElementById('q');
  const rows = [...document.querySelectorAll('[data-filter-row]')];
  const count = document.getElementById('count');
  const empty = document.getElementById('filter-empty');
  if (!input || !rows.length) return;

  function apply() {
    const term = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((row) => {
      const hit = !term || row.dataset.filterRow.toLowerCase().includes(term);
      row.hidden = !hit;
      if (hit) shown++;
    });
    if (count) count.textContent = shown + ' of ' + rows.length;
    if (empty) empty.hidden = shown !== 0;
  }

  input.addEventListener('input', apply);
  apply();
})();
```

---

## 8 · the copy button and its label

The label swaps to `Copied` for 1,200ms. No tick icon, no colour flash, no toast.

```js
(function () {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('.copy-btn__label') || btn;
      const original = label.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy || location.href);
        label.textContent = 'Copied';
      } catch (err) {
        label.textContent = 'Select and copy';
      }
      setTimeout(() => { label.textContent = original; }, 1200);
    });
  });
})();
```

---

## 9 · one accordion open at a time

`<details name="faq">` does this natively in current browsers. For older ones, three lines:

```js
(function () {
  document.querySelectorAll('details.acc').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      d.closest('.stack, section')
        ?.querySelectorAll('details.acc[open]')
        .forEach((other) => { if (other !== d) other.open = false; });
    });
  });
})();
```

If the native `name` attribute is available, prefer it and delete the script:

```html
<details class="acc" name="faq"><summary>What does a survey cost?</summary>…</details>
<details class="acc" name="faq"><summary>How long does it take?</summary>…</details>
```

---

## 10 · a sortable table with `aria-sort`

Click a header to sort, and the `aria-sort` attribute moves with it. Amounts sort as numbers, dates as dates.

```js
(function () {
  document.querySelectorAll('table[data-sortable]').forEach((table) => {
    const body = table.tBodies[0];
    const headers = [...table.querySelectorAll('thead th')];

    headers.forEach((th, col) => {
      const button = th.querySelector('button');
      if (!button) return;
      button.addEventListener('click', () => {
        const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        headers.forEach((h) => h.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', dir);

        const rows = [...body.rows];
        const numeric = th.dataset.type === 'number';
        rows.sort((a, b) => {
          const x = a.cells[col].textContent.trim();
          const y = b.cells[col].textContent.trim();
          const vx = numeric ? parseFloat(x.replace(/[^0-9.-]/g, '')) : x;
          const vy = numeric ? parseFloat(y.replace(/[^0-9.-]/g, '')) : y;
          if (vx < vy) return dir === 'ascending' ? -1 : 1;
          if (vx > vy) return dir === 'ascending' ? 1 : -1;
          return 0;
        });
        rows.forEach((row) => body.appendChild(row));
      });
    });
  });
})();
```

The header markup:

```html
<th scope="col" data-type="number" aria-sort="ascending">
  <button class="btn btn--quiet btn--sm" type="button">Amount <span aria-hidden="true">↑</span></button>
</th>
```

---

## 11 · row actions by event delegation

One listener on the table body. Works for rows added later.

```js
(function () {
  const table = document.getElementById('ledger');
  if (!table) return;

  table.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-remind]');
    if (!button) return;
    const row = button.closest('tr');
    const id = row.dataset.id;

    button.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch('/api/invoices/' + encodeURIComponent(id) + '/remind', { method: 'POST' });
      if (!res.ok) throw new Error(res.status);
      const status = row.querySelector('.status');
      if (status) {
        status.className = 'status status--ok';
        status.innerHTML = '<i class="dot dot--ok" aria-hidden="true"></i>Reminder sent just now';
      }
      button.disabled = true;
      button.textContent = 'Sent';
    } catch (err) {
      button.setAttribute('aria-busy', 'false');
      button.textContent = 'Try again';
    }
  });
})();
```

---

## 12 · the toast helper

One function, no library. Toasts live in a `.toasts` container with `aria-live="polite"` and dismiss themselves
after five seconds; a toast is for an app action, never for a form outcome.

```js
window.luxeToast = (function () {
  let host;
  function ensure() {
    if (!host) {
      host = document.querySelector('.toasts');
      if (!host) {
        host = document.createElement('div');
        host.className = 'toasts';
        host.setAttribute('aria-live', 'polite');
        document.body.appendChild(host);
      }
    }
    return host;
  }
  return function toast(title, body, ms) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    const wrap = document.createElement('div');
    wrap.className = 'toast__body';
    const h = document.createElement('p');
    h.className = 'toast__title';
    h.textContent = title;
    const p = document.createElement('p');
    p.textContent = body;
    wrap.append(h, p);
    const close = document.createElement('button');
    close.className = 'toast__close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '×';
    close.addEventListener('click', () => el.remove());
    el.append(wrap, close);
    ensure().appendChild(el);
    setTimeout(() => el.remove(), ms || 5000);
  };
})();
```

Usage: `luxeToast('Reminder queued', 'Northline Coffee gets it at 09:40. It stops if they pay first.');`

---

## 13 · the reading hairline

A 1px gold hairline at the top of an article that fills as the reader scrolls. It is the one scroll-linked
element allowed — it moves nothing.

```js
(function () {
  const bar = document.getElementById('reading-bar');
  if (!bar) return;
  const article = document.getElementById('article');
  if (!article) return;

  function update() {
    const rect = article.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const done = total <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / total));
    bar.style.transform = 'scaleX(' + done + ')';
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
```

```html
<div id="reading-bar" aria-hidden="true"
     style="position:fixed;top:0;left:0;height:1px;width:100%;background:var(--line-2);transform-origin:left;transform:scaleX(0);z-index:var(--z-sticky)"></div>
```

Reduced motion: a scale change tied to scroll is geometry, not animation; if it bothers a reader, hide it in the
reduced-motion query.

---

## 14 · smooth scroll that respects motion

A fragment link that scrolls a form into view, with the behaviour chosen by the media query.

```js
(function () {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-scroll-to]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.dataset.scrollTo);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
      const focusable = target.querySelector('input, button, a, textarea, select');
      if (focusable) focusable.focus({ preventScroll: true });
    });
  });
})();
```

---

## 15 · remembering the last panel

There is no theme to remember; what a returning visitor wants is the last tab or the last filter, kept in
`localStorage` under one key.

```js
(function () {
  const KEY = 'luxe:last-tab';
  const list = document.querySelector('[role="tablist"]');
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];

  const saved = (() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
  const first = tabs.find((t) => t.id === saved) || tabs[0];
  if (first) {
    tabs.forEach((t) => {
      const on = t === first;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }

  list.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    try { localStorage.setItem(KEY, tab.id); } catch (err) { /* private mode */ }
  });
})();
```

The `try/catch` is not decoration: Safari's private mode throws on `localStorage`, and a script that throws
takes the tabs down with it.

---

## 16 · what every script in this file obeys

| rule | why |
|---|---|
| one IIFE, no globals except `luxeToast` | two scripts cannot collide |
| `querySelector` guarded with a null check | the script runs on pages that do not have the element |
| no `innerHTML` with user input | a filter term belongs in `textContent` |
| event delegation on the container | rows added later still work |
| `{ passive: true }` on scroll listeners | the page keeps its scrolling |
| `matchMedia('(prefers-reduced-motion: reduce)')` before any scroll behaviour | 10 lines of manners |
| `try/catch` around `localStorage` | private mode throws |
| the page works with the script removed | the script is the polish, not the floor |
