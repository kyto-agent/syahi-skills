# Advanced scripts · twenty vanilla patterns for mochi

Every script here is plain ES5-compatible or modern browser JS with no build step, no framework and no dependency. Each one is complete: the markup it expects, the code, and the behaviour it must guarantee under reduced motion, keyboard and failure.

**The rules every one of these follows:**

- **Progressive enhancement.** The markup works before the script loads; the script adds behaviour, not content.
- **No inline handlers.** No `onclick=` anywhere; every listener is attached in the script.
- **Announce state changes** with the `role="status"` regions shown in `references/accessibility-atlas.md` §A4.
- **Respect reduced motion** at the call site, not only in CSS.
- **Clean up after yourself** — remove nodes, restore focus, clear timers.

| # | pattern | the failure it prevents |
|---|---|---|
| 1 | Tabs, full keyboard | arrow keys do nothing, panel hidden from readers |
| 2 | Dialog with focus return | focus lost to the top of the page |
| 3 | Filter list (combobox) | results not announced, list stays stale |
| 4 | Reorder with keyboard fallback | a drag-only list is unusable |
| 5 | Autosave with debounce | a save spinner on every keystroke |
| 6 | Optimistic toast with undo | deleting with no way back |
| 7 | Multi-step validation | Back loses answers |
| 8 | Copy button with fallback | clipboard blocked in an iframe |
| 9 | Theme toggle without storage | a theme that outlives the session |
| 10 | Sortable table | `aria-sort` never updated |
| 11 | Confetti that respects motion | a burst with reduced motion on |
| 12 | Live announcer | repeated messages never re-read |
| 13 | Pill filter group | a filter that looks on but is not |
| 14 | Dropdown close on outside click and Escape | menus that trap the page |
| 15 | Character counter | a bare maxlength with no warning |
| 16 | Password reveal | a toggle that does not say its state |
| 17 | Auto-sizing textarea | a fixed box that hides three lines |
| 18 | Count-up on view | numbers that animate forever |
| 19 | Sticky bar visibility | a bar hiding the footer |
| 20 | Debounced search | a request per keystroke |

---

## 1 · Tabs, full keyboard

**Markup:** `.tabs[role="tablist"]` with buttons that have `role="tab"`, `aria-selected`, `aria-controls` and `tabindex`; `.tabpanel` divs with `role="tabpanel"` and `hidden`.

```html
<div class="tabs" role="tablist" aria-label="Invoice detail">
  <button class="tab" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1" type="button">Timeline</button>
  <button class="tab" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1" type="button">Replies</button>
  <button class="tab" role="tab" id="tab-3" aria-selected="false" aria-controls="panel-3" tabindex="-1" type="button">History</button>
</div>
<div class="tabpanel" role="tabpanel" id="panel-1" aria-labelledby="tab-1">…</div>
<div class="tabpanel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>…</div>
<div class="tabpanel" role="tabpanel" id="panel-3" aria-labelledby="tab-3" hidden>…</div>
```

```js
document.querySelectorAll('[role="tablist"]').forEach(function (list) {
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

  function select(tab, moveFocus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (moveFocus) tab.focus();
  }

  list.addEventListener('click', function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (tab) select(tab, false);
  });

  list.addEventListener('keydown', function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var next = null;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === 'Home') next = tabs[0];
    if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); select(next, true); }
  });
});
```

**Guarantees:** arrows move and wrap, Home/End jump, only the selected tab is in the tab order, and the panel is hidden with the `hidden` attribute rather than a class so a screen reader knows.

---

## 2 · Dialog with focus return

**Markup:** a native `<dialog class="dialog">` with an opener button carrying `data-open-dialog` and a close button with `data-close`.

```html
<button class="btn btn--danger" type="button" data-open-dialog="delete-dialog">Delete invoice #0412</button>
<dialog class="dialog" id="delete-dialog" aria-labelledby="delete-title">
  <div class="dialog__head">
    <h2 id="delete-title" class="dialog__title">Delete invoice #0412?</h2>
    <button class="icon-btn" type="button" data-close aria-label="Close">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </div>
  <div class="dialog__body"><p>Studio Oak keeps the copy they were emailed, but this ledger loses its schedule.</p></div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Keep it</button>
    <button class="btn btn--danger" type="button">Delete invoice #0412</button>
  </div>
</dialog>
```

```js
document.querySelectorAll('[data-open-dialog]').forEach(function (opener) {
  var dlg = document.getElementById(opener.getAttribute('data-open-dialog'));
  if (!dlg) return;

  opener.addEventListener('click', function () {
    opener.dataset.focusReturn = 'true';
    if (typeof dlg.showModal === 'function') dlg.showModal();
  });

  dlg.addEventListener('close', function () {
    if (opener.dataset.focusReturn) {
      opener.focus();
      delete opener.dataset.focusReturn;
    }
    announce(dlg.id ? 'Dialog closed' : '');
  });

  dlg.querySelectorAll('[data-close]').forEach(function (btn) {
    btn.addEventListener('click', function () { dlg.close(); });
  });

  // click on the backdrop closes too
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });
});
```

**Guarantees:** focus returns to the button that opened the dialog, Escape works natively, a backdrop click closes, and a reader hears that the dialog closed. Native `<dialog>` already traps focus, which is why there is no hand-rolled trap here.

---

## 3 · Filter list (combobox)

**Markup:** an input with `aria-controls` and a list of buttons. This is the honest combobox used in `forms-atlas.md` §F4.2.

```html
<div class="field">
  <label class="field__label" for="filter-clients">Find a client</label>
  <input class="input" id="filter-clients" type="text" placeholder="start typing a name"
    aria-controls="client-list" aria-describedby="client-count">
  <ul id="client-list" role="list" style="list-style:none;padding:0;margin:8px 0 0">
    <li><button class="menu__item" type="button">Hollis &amp; Grey</button></li>
    <li><button class="menu__item" type="button">Juniper Press</button></li>
    <li><button class="menu__item" type="button">Mara Feld</button></li>
    <li><button class="menu__item" type="button">Northline Coffee</button></li>
    <li><button class="menu__item" type="button">Studio Oak</button></li>
    <li><button class="menu__item" type="button">Tarn &amp; Co</button></li>
  </ul>
  <p class="t-xs muted" id="client-count" role="status">6 clients. Type to narrow.</p>
</div>
```

```js
(function () {
  var input = document.getElementById('filter-clients');
  var list = document.getElementById('client-list');
  var count = document.getElementById('client-count');
  if (!input || !list) return;

  var items = Array.prototype.slice.call(list.children);
  var total = items.length;

  function filter() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (li) {
      var hit = !q || li.textContent.toLowerCase().indexOf(q) > -1;
      li.hidden = !hit;
      if (hit) shown += 1;
    });
    if (count) {
      count.textContent = q
        ? shown + ' of ' + total + ' clients match "' + input.value.trim() + '"'
        : total + ' clients. Type to narrow.';
    }
  }

  input.addEventListener('input', filter);
  list.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    input.value = btn.textContent;
    filter();
    input.focus();
    announce('Selected ' + btn.textContent);
  });
})();
```

**Guarantees:** the count is a live region so "no matches" is heard, hidden items use `hidden` (so they are out of the tab order), and picking one writes the value and returns focus to the field.

---

## 4 · Reorder with keyboard fallback

**Markup:** a list of rows, each with an up button and a down button. The list is not drag-only: dragging is the enhancement.

```html
<ol class="stack" role="list" id="reminder-order" style="list-style:none;padding:0">
  <li class="panel panel--pad-sm" draggable="true">
    <div class="row-between">
      <span class="t-sm">3 days after due</span>
      <span class="cluster">
        <button class="icon-btn" type="button" data-move="-1" aria-label="Move 3 days earlier in the schedule">↑</button>
        <button class="icon-btn" type="button" data-move="1" aria-label="Move 3 days later: move down">↓</button>
      </span>
    </div>
  </li>
  <li class="panel panel--pad-sm" draggable="true">
    <div class="row-between">
      <span class="t-sm">10 days after due</span>
      <span class="cluster">
        <button class="icon-btn" type="button" data-move="-1" aria-label="Move 10 days earlier: move up">↑</button>
        <button class="icon-btn" type="button" data-move="1" aria-label="Move 10 days later: move down">↓</button>
      </span>
    </div>
  </li>
  <li class="panel panel--pad-sm" draggable="true">
    <div class="row-between">
      <span class="t-sm">21 days after due</span>
      <span class="cluster">
        <button class="icon-btn" type="button" data-move="-1" aria-label="Move 21 days earlier: move up">⟲</button>
      </span>
    </div>
  </li>
</ol>
<p class="sr-only" role="status" id="order-live"></p>
```

```js
(function () {
  var list = document.getElementById('reminder-order');
  var live = document.getElementById('order-live');
  if (!list) return;

  function position(li) {
    return Array.prototype.indexOf.call(list.children, li) + 1;
  }

  function announceOrder(li) {
    if (live) live.textContent = li.textContent.trim().trim() + ', position ' + position(li) + ' of ' + list.children.length;
  }

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-move]');
    if (!btn) return;
    var li = btn.closest('li');
    var dir = Number(btn.getAttribute('data-move'));
    var target = dir < 0 ? li.previousElementSibling : li.nextElementSibling;
    if (!target) return;
    if (dir < 0) list.insertBefore(li, target);
    else list.insertBefore(target, li);
    btn.focus();
    announceOrder(li);
  });

  // drag as an enhancement only
  var dragged = null;
  list.addEventListener('dragstart', function (e) {
    dragged = e.target.closest('li');
  });
  list.addEventListener('dragover', function (e) {
    if (!dragged) return;
    e.preventDefault();
    var over = e.target.closest('li');
    if (over && over !== dragged) list.insertBefore(dragged, over);
  });
  list.addEventListener('dragend', function () {
    if (dragged) announceOrder(dragged);
    dragged = null;
  });
})();
```

**Guarantees:** the order can be changed without a pointer, the new position is announced, and the drag is additive rather than the only way in.

---

## 5 · Autosave with debounce

**Markup:** a form field and a saved-state line.

```html
<div class="field">
  <label class="field__label" for="autosave-note">Message to your client</label>
  <textarea class="textarea" id="autosave-note" rows="3" data-autosave
    placeholder="One line that goes on the invoice"></textarea>
  <p class="t-xs muted" role="status" id="autosave-state">Drafts save as you type.</p>
</div>
```

```js
(function () {
  var field = document.querySelector('[data-autosave]');
  var state = document.getElementById('autosave-state');
  if (!field || !state) return;

  var timer = null;
  var last = field.value;

  function save() {
    state.textContent = 'Saving…';
    // Replace this with a fetch() to the real endpoint.
    setTimeout(function () {
      last = field.value;
      var now = new Date();
      var clock = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      state.textContent = 'Saved ' + clock;
    }, 250);
  }

  field.addEventListener('input', function () {
    if (field.value === last) return;
    state.textContent = 'Unsaved changes…';
    clearTimeout(timer);
    timer = setTimeout(save, 900);
  });

  window.addEventListener('beforeunload', function (e) {
    if (field.value !== last) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
})();
```

**Guarantees:** one save 900ms after typing stops, an honest state line, and a browser prompt if the page is closed with unsaved text. The state line is `role="status"` so the reader hears "Saved 14:02" without being interrupted every keystroke.

---

## 6 · Optimistic toast with undo

**Markup:** a table row with a delete button, and one toast container.

```html
<div class="table-wrap card">
  <table class="table">
    <thead><tr><th scope="col">Client</th><th scope="col" class="num">Action</th></tr></thead>
    <tbody>
      <tr id="row-0411">
        <td>Northline Coffee</td>
        <td class="cell-actions"><button class="btn btn--quiet btn--sm" type="button" data-delete>Delete</button></td>
      </tr>
      <tr id="row-0412">
        <td>Studio Oak</td>
        <td class="cell-actions"><button class="btn btn--quiet btn--sm" type="button" data-delete>Delete</button></td>
      </tr>
    </tbody>
  </table>
</div>
<div class="toasts" aria-live="polite"></div>
<p class="sr-only" role="status" id="rows-live"></p>
```

```js
(function () {
  var host = document.querySelector('.toasts');
  var live = document.getElementById('rows-live');
  if (!host) return;

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-delete]');
    if (!btn) return;
    var row = btn.closest('tr');
    if (!row) return;

    row.classList.add('row-leaving');
    var name = row.firstElementChild.textContent.trim();
    var nextRow = row.nextElementSibling;
    var removed = false;

    setTimeout(function () {
      if (!removed) {
        row.hidden = true;
        if (live) live.textContent = name + ' deleted. ' + document.querySelectorAll('tbody tr:not([hidden])').length + ' invoices left.';
      }
    }, 220);

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = '<div class="toast__body"><p class="toast__title">' + name + ' deleted</p>' +
      '<p>You have 8 seconds to undo.</p></div>' +
      '<button class="toast__close" type="button" aria-label="Dismiss">×</button>';
    host.appendChild(toast);

    var undo = document.createElement('button');
    undo.className = 'btn btn--secondary btn--sm';
    undo.type = 'button';
    undo.textContent = 'Undo';
    toast.querySelector('.toast__body').appendChild(undo);

    var kill = setTimeout(dismiss, 8000);

    function dismiss() {
      clearTimeout(kill);
      toast.classList.add('toast--out');
      setTimeout(function () { toast.remove(); }, 200);
    }

    undo.addEventListener('click', function () {
      removed = true;
      clearTimeout(kill);
      row.classList.remove('row-leaving');
      row.hidden = false;
      toast.remove();
      if (live) live.textContent = name + ' restored.';
      btn.focus();
    });

    toast.querySelector('.toast__close').addEventListener('click', dismiss);
  });
})();
```

**Guarantees:** the row goes immediately, the toast lasts eight seconds with an undo, the count is announced, and focus returns to the row's button after an undo.

---

## 7 · Multi-step validation

**Markup:** three `fieldset` panels, one visible at a time, a Next and Back button. Each field has a `.field__error` already in the DOM.

```html
<form id="wizard" novalidate action="#">
  <div class="row-between" style="margin-bottom:16px">
    <p class="t-label" id="wizard-step-label">step 1 of 3 · client</p>
    <a class="btn btn--quiet btn--sm" href="dashboard.html">Save and finish later</a>
  </div>

  <fieldset data-step="1">
    <legend class="t-h3">who is this for?</legend>
    <div class="field">
      <label class="field__label" for="wz-name">Client name</label>
      <input class="input" id="wz-name" name="name" required aria-describedby="wz-name-err">
      <p class="field__error" id="wz-name-err">Add a name so the invoice says who it is for.</p>
    </div>
    <div class="btn-row"><button class="btn btn--primary" type="button" data-next>Next: the amount</button></div>
  </fieldset>

  <fieldset data-step="2" hidden>
    <legend class="t-h3">what are you owed?</legend>
    <div class="field">
      <label class="field__label" for="wz-amount">Amount</label>
      <input class="input" id="wz-amount" name="amount" inputmode="decimal" required aria-describedby="wz-amount-err">
      <p class="field__error" id="wz-amount-err">The amount has to be more than $0.</p>
    </div>
    <div class="row-between">
      <button class="btn btn--quiet" type="button" data-back>Back</button>
      <button class="btn btn--primary" type="button" data-next>Next: reminders</button>
    </div>
  </fieldset>

  <fieldset data-step="3" hidden>
    <legend class="t-h3">when should we nudge?</legend>
    <p class="t-sm t-muted">3, 10 and 21 days after the due date. You can change these later.</p>
    <div class="row-between">
      <button class="btn btn--quiet" type="button" data-back>Back</button>
      <button class="btn btn--primary spring press" type="submit">Send invoice #0413</button>
    </div>
  </fieldset>
</form>
```

```js
(function () {
  var form = document.getElementById('wizard');
  if (!form) return;
  var steps = Array.prototype.slice.call(form.querySelectorAll('[data-step]'));
  var label = document.getElementById('wizard-step-label');
  var current = 0;
  var draftKey = 'raseed-wizard-draft';

  function show(i) {
    current = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach(function (step, n) { step.hidden = n !== current; });
    if (label) label.textContent = 'step ' + (current + 1) + ' of ' + steps.length + ' · ' + steps[current].querySelector('legend').textContent;
    var focusable = steps[current].querySelector('input, button, select, textarea');
    if (focusable) focusable.focus();
  }

  function validate(step) {
    var ok = true;
    step.querySelectorAll('[required]').forEach(function (input) {
      var empty = !input.value.trim();
      var numeric = input.hasAttribute('inputmode') && Number(input.value) <= 0;
      var bad = empty || numeric;
      input.setAttribute('aria-invalid', String(bad));
      var wrap = input.closest('.field');
      var err = document.getElementById(input.getAttribute('aria-describedby') || '');
      if (wrap) wrap.classList.toggle('is-invalid', bad);
      if (err) err.classList.toggle('is-shown', bad);
      if (bad && ok) input.focus();
      if (bad) ok = false;
    });
    return ok;
  }

  function remember() {
    try {
      var data = {};
      form.querySelectorAll('input').forEach(function (i) { if (i.name) data[i.name] = i.value; });
      sessionStorage.setItem(draftKey, JSON.stringify(data));
    } catch (e) { /* storage blocked, skip */ }
  }

  function restore() {
    try {
      var data = JSON.parse(sessionStorage.getItem(draftKey) || '{}');
      form.querySelectorAll('input').forEach(function (i) { if (i.name && data[i.name]) i.value = data[i.name]; });
    } catch (e) { /* ignore */ }
  }

  form.addEventListener('click', function (e) {
    if (e.target.closest('[data-next]')) {
      if (validate(steps[current])) { remember(); show(current + 1); }
      return;
    }
    if (e.target.closest('[data-back]')) { remember(); show(current - 1); return; }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(steps[current])) return;
    sessionStorage.removeItem(draftKey);
    announce('Invoice sent. Reminders scheduled for 3, 10 and 21 days after the due date.');
  });

  restore();
  show(0);
})();
```

**Guarantees:** Back keeps every value (they stay in the DOM and are also mirrored into session storage), the step label is updated in words, an invalid step focuses its first problem and writes the message, and the draft clears only on a successful submit.

---

## 8 · Copy button with fallback

**Markup:** the shipped `.code` figure with a `.copy-btn`.

```html
<figure class="code">
  <button class="copy-btn" type="button" data-copy>Copy</button><pre><code>{
  "client": "Northline Coffee",
  "amount": 125000,
  "currency": "USD",
  "due": "2027-02-14",
  "reminders": [3, 10, 21]
}</code></pre>
</figure>
<p class="sr-only" role="status" id="copy-live"></p>
```

```js
(function () {
  var live = document.getElementById('copy-live');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var figure = btn.closest('.code');
    var code = figure && figure.querySelector('code, pre');
    var text = code ? code.textContent : '';
    if (!text) return;

    function done() {
      var was = btn.textContent;
      btn.textContent = 'Copied';
      if (live) live.textContent = 'Copied to the clipboard';
      setTimeout(function () { btn.textContent = was; }, 1800);
    }

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { btn.textContent = 'Select and copy'; }
      ta.remove();
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  });
})();
```

**Guarantees:** the label changes and comes back after 1.8 seconds, a live region announces the copy, and when the clipboard API is blocked (an iframe, an insecure origin) the `execCommand` path runs, with an honest "Select and copy" label as the last resort.

---

## 9 · Theme toggle without storage

**Markup:** a button in the nav with `id="theme-toggle"` and `aria-pressed`.

```html
<button class="btn btn--secondary btn--sm" type="button" id="theme-toggle" aria-pressed="false">Night colours</button>
```

```js
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function apply(night) {
    root.setAttribute('data-theme', night ? 'night' : 'cream');
    btn.setAttribute('aria-pressed', String(night));
    btn.textContent = night ? 'Cream colours' : 'Night colours';
  }

  // respect the system once, on first paint
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(systemDark && !root.hasAttribute('data-theme'));

  btn.addEventListener('click', function () {
    apply(root.getAttribute('data-theme') !== 'night');
  });
})();
```

To avoid a flash before the script runs, add this inline to `<head>`:

```html
<script>
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'night');
  }
</script>
```

**Guarantees:** `aria-pressed` matches the theme, the label describes the destination rather than the current state, and nothing is written to storage — a choice that outlives the session is a support ticket six months later.

---

## 10 · Sortable table

**Markup:** a table where every sortable `th` holds a button and an `aria-sort` attribute; rows carry the raw sort value in `data-*`.

```html
<div class="table-wrap card">
  <table class="table" id="invoice-table">
    <caption>Invoices, sorted by due date</caption>
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <button class="btn btn--quiet btn--sm" type="button" data-sort="name">Client</button>
        </th>
        <th scope="col" aria-sort="none">
          <button class="btn btn--quiet btn--sm" type="button" data-sort="amount">Amount</button>
        </th>
        <th scope="col" aria-sort="none">
          <button class="btn btn--quiet btn--sm" type="button" data-sort="due">Due date</button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr data-name="hollis" data-amount="2140" data-due="2027-03-02"><td>Hollis &amp; Grey</td><td class="num">$2,140.00</td><td>2 Mar</td></tr>
      <tr data-name="mara" data-amount="3600" data-due="2027-02-28"><td>Mara Feld</td><td class="num">$3,600.00</td><td>28 Feb</td></tr>
      <tr data-name="northline" data-amount="1250" data-due="2027-02-14"><td>Northline Coffee</td><td class="num">$1,250.00</td><td>14 Feb</td></tr>
    </tbody>
  </table>
</div>
<p class="sr-only" role="status" id="sort-live"></p>
```

```js
(function () {
  var table = document.getElementById('invoice-table');
  var live = document.getElementById('sort-live');
  if (!table) return;

  var tbody = table.querySelector('tbody');
  var heads = Array.prototype.slice.call(table.querySelectorAll('th[aria-sort]'));

  heads.forEach(function (th) {
    var btn = th.querySelector('[data-sort]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-sort');
      var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';

      heads.forEach(function (h) { h.setAttribute('aria-sort', 'none'); });
      th.setAttribute('aria-sort', dir);

      var rows = Array.prototype.slice.call(tbody.rows);
      rows.sort(function (a, b) {
        var av = a.getAttribute('data-' + key);
        var bv = b.getAttribute('data-' + key);
        var an = Number(av), bn = Number(bv);
        var numeric = !isNaN(an) && !isNaN(bn) && av !== '' && bv !== '';
        var cmp = numeric ? an - bn : String(av).localeCompare(String(bv));
        return dir === 'ascending' ? cmp : -cmp;
      });
      rows.forEach(function (r) { tbody.appendChild(r); });

      if (live) {
        live.textContent = 'Sorted by ' + btn.textContent.trim() + ', ' +
          (dir === 'ascending' ? 'lowest first' : 'highest first') + '. ' + rows.length + ' rows.';
      }
    });
  });
})();
```

**Guarantees:** `aria-sort` is set on exactly one column at a time, the row order changes in place without a re-render, numeric columns sort numerically (`data-amount` holds `2140`, the display holds `$2,140.00`), and the change is announced with direction and count.

---

## 11 · Confetti that respects motion

**Markup:** any button with `data-celebration ripple`. The `.celebration ripple-piece` class is shipped in `components.css`.

```html
<button class="btn btn--primary spring press" type="button" data-celebration ripple>Send your first invoice</button>
```

```js
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var colours = ['var(--mc-berry)', 'var(--mc-yuzu)', 'var(--mc-mint)', 'var(--mc-blush)', 'var(--mc-sky)'];

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-celebration ripple]');
    if (!btn || reduce) return;
    var rect = btn.getBoundingClientRect();
    var originX = rect.left + rect.width / 2;
    var originY = rect.top + rect.height / 2;

    for (var i = 0; i < 18; i++) {
      var p = document.createElement('span');
      p.className = 'celebration ripple-piece';
      p.style.background = colours[i % colours.length];
      p.style.left = originX + 'px';
      p.style.top = originY + 'px';
      p.style.setProperty('--dx', (Math.random() * 240 - 120).toFixed(0) + 'px');
      p.style.setProperty('--dy', (-(90 + Math.random() * 150)).toFixed(0) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      document.body.appendChild(p);
      setTimeout(function (node) { return function () { node.remove(); }; }(p), 1200);
    }
  });
})();
```

**Guarantees:** nothing is created when reduced motion is on (guarded at the call site, not only in CSS), every piece is removed after 1.2 seconds, and the pieces are `pointer-events:none` from the shipped CSS so they never block a click.

---

## 12 · Live announcer

**Markup:** one visually hidden element, placed once per page.

```html
<p class="sr-only" role="status" aria-live="polite" id="global-announcer"></p>
```

```js
function announce(message) {
  var node = document.getElementById('global-announcer');
  if (!node) return;
  node.textContent = '';
  setTimeout(function () { node.textContent = message; }, 60);
}
```

**Why the delay:** a screen reader announces changes to a live region; if the text is identical to the previous message, some readers say nothing. Clearing, then setting after a tick, guarantees a re-announcement. Keep messages under 100 characters and in the past tense: "Invoice deleted. 11 remaining."

---

## 13 · Pill filter group

**Markup:** `.mc-tab` buttons with `aria-pressed`, plus a result count and a list of items each carrying `data-tags`.

```html
<div class="cluster" role="group" aria-label="Filter invoices">
  <button class="mc-tab" type="button" data-filter="all" aria-pressed="true">All <span class="mono">12</span></button>
  <button class="mc-tab" type="button" data-filter="overdue" aria-pressed="false">Overdue <span class="mono">2</span></button>
  <button class="mc-tab" type="button" data-filter="drafts" aria-pressed="false">Drafts <span class="mono">3</span></button>
  <button class="mc-tab" type="button" data-filter="paid" aria-pressed="false">Paid <span class="mono">7</span></button>
</div>
<p class="t-sm t-muted" role="status" id="filter-live">12 invoices</p>
<ul id="filter-list" role="list" style="list-style:none;padding:0">
  <li class="panel panel--pad-sm" data-tags="overdue">Northline Coffee · #0411</li>
  <li class="panel panel--pad-sm" data-tags="drafts">Hollis &amp; Grey · #0409</li>
  <li class="panel panel--pad-sm" data-tags="paid">Studio Oak · #0412</li>
</ul>
```

```js
(function () {
  var group = document.querySelector('[data-filter]') && document.querySelector('[data-filter]').closest('[role="group"]');
  var list = document.getElementById('filter-list');
  var live = document.getElementById('filter-live');
  if (!group || !list) return;

  var items = Array.prototype.slice.call(list.children);

  group.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-filter]');
    if (!btn) return;
    group.querySelectorAll('[data-filter]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    var key = btn.getAttribute('data-filter');
    var shown = 0;
    items.forEach(function (li) {
      var hit = key === 'all' || (li.getAttribute('data-tags') || '').split(' ').indexOf(key) > -1;
      li.hidden = !hit;
      if (hit) shown += 1;
    });
    if (live) live.textContent = shown + (shown === 1 ? ' invoice' : ' invoices') + (key === 'all' ? '' : ' matching ' + key);
  });
})();
```

**Guarantees:** exactly one pill is pressed, the count is announced, hidden items are out of the tab order, and the count inside each pill is a real number written by the server, not a guess.

---

## 14 · Dropdown close on outside click and Escape

**Markup:** the shipped `details.menu`. It works without script; this adds the courtesy of closing when you click away.

```html
<details class="menu">
  <summary class="icon-btn" aria-label="Invoice actions">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
  </summary>
  <div class="menu__panel">
    <button class="menu__item" type="button">Send reminder now</button>
    <button class="menu__item" type="button">Pause for a week</button>
    <button class="menu__item menu__item--danger" type="button">Delete invoice</button>
  </div>
</details>
```

```js
(function () {
  var menus = Array.prototype.slice.call(document.querySelectorAll('details.menu'));

  document.addEventListener('click', function (e) {
    menus.forEach(function (m) {
      if (m.open && !m.contains(e.target)) m.open = false;
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      if (!m.open) return;
      m.open = false;
      var summary = m.querySelector('summary');
      if (summary) summary.focus();
    });
  });
})();
```

**Guarantees:** Escape closes the menu and returns focus to the summary, an outside click closes it, and opening is still native (`summary` handles Enter and Space for free).

---

## 15 · Character counter

**Markup:** a textarea with `maxlength` and a hint element.

```html
<div class="field">
  <label class="field__label" for="counter-note">Message to your client <span class="t-muted">(optional)</span></label>
  <textarea class="textarea" id="counter-note" rows="3" maxlength="280"
    aria-describedby="counter-hint" data-counter="counter-hint"
    placeholder="One line that goes on the invoice"></textarea>
  <p class="field__hint" id="counter-hint">Up to 280 characters.</p>
</div>
```

```js
(function () {
  document.querySelectorAll('[data-counter]').forEach(function (field) {
    var hint = document.getElementById(field.getAttribute('data-counter'));
    if (!hint) return;
    var max = Number(field.getAttribute('maxlength')) || 280;
    var quiet = hint.textContent;

    function update() {
      var left = max - field.value.length;
      if (field.value.length === 0) {
        hint.textContent = quiet;
        hint.style.color = '';
        return;
      }
      hint.textContent = left + ' characters left';
      hint.style.color = left < 20 ? 'var(--danger)' : '';
    }

    field.addEventListener('input', update);
  });
})();
```

**Guarantees:** nothing is shown until the person types, the remaining count is exact, and the last twenty characters turn the text danger-coloured *and* say the number, so colour is not the only signal.

---

## 16 · Password reveal

**Markup:** the field and a button with `aria-pressed` and `aria-controls`.

```html
<div class="field">
  <label class="field__label" for="pw">Password</label>
  <span class="input-group">
    <input class="input" id="pw" type="password" autocomplete="new-password" minlength="10">
    <button class="btn btn--secondary btn--sm" type="button" data-reveal aria-pressed="false" aria-controls="pw">Show</button>
  </span>
</div>
```

```js
(function () {
  document.querySelectorAll('[data-reveal]').forEach(function (btn) {
    var field = document.getElementById(btn.getAttribute('aria-controls'));
    if (!field) return;
    btn.addEventListener('click', function () {
      var shown = field.type === 'text';
      field.type = shown ? 'password' : 'text';
      btn.setAttribute('aria-pressed', String(!shown));
      btn.textContent = shown ? 'Show' : 'Hide';
      field.focus();
    });
  });
})();
```

**Guarantees:** the button says what it will do, `aria-pressed` reflects the state, focus returns to the field so typing continues where it left off.

---

## 17 · Auto-sizing textarea

**Markup:** any `.textarea` with `data-grow`.

```html
<label class="field__label" for="grow-note">Reply</label>
<textarea class="textarea" id="grow-note" rows="2" data-grow placeholder="Add a reply"></textarea>
```

```js
(function () {
  document.querySelectorAll('[data-grow]').forEach(function (ta) {
    function resize() {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 320) + 'px';
    }
    ta.addEventListener('input', resize);
    resize();
  });
})();
```

**Guarantees:** the field starts at its `rows` height, grows with content to a maximum of 320px (then scrolls), and never shrinks below what it needs. The cap matters: without it a long paste makes a textarea taller than the screen.

---

## 18 · Count-up on view

**Markup:** a number element with `data-count-to`, and an `aria-label` carrying the final value.

```html
<p class="stat__value" data-count-to="18420" data-count-prefix="$" aria-label="$18,420 collected this month">$0</p>
```

```js
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
  if (!nodes.length) return;

  function run(el) {
    var to = Number(el.getAttribute('data-count-to'));
    var prefix = el.getAttribute('data-count-prefix') || '';
    if (reduce || !window.requestAnimationFrame) {
      el.textContent = prefix + to.toLocaleString();
      return;
    }
    var start = performance.now();
    var duration = 700;
    function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(to * eased).toLocaleString();
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }

  var seen = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !seen.has(entry.target)) {
        seen.add(entry.target);
        run(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  nodes.forEach(function (el) { io.observe(el); });
})();
```

**Guarantees:** an `aria-label` with the final figure (so a reader never hears the roll), one run per element, reduced motion goes straight to the value, and browsers without IntersectionObserver just run it immediately.

---

## 19 · Sticky bar visibility

**Markup:** the `.buy-bar` from `playbook-a.md` §A4.6, with a sentinel at the top of the page.

```html
<div id="hero-sentinel" aria-hidden="true"></div>
<div class="buy-bar" role="region" aria-label="Add to bag">
  <div class="container buy-bar__inner">
    <div>
      <p class="t-sm" style="font-weight:600">The cotton cardigan</p>
      <p class="t-xs t-muted mono">$130 · oat, M</p>
    </div>
    <button class="btn btn--primary spring press" type="button">Add to bag</button>
  </div>
</div>
```

```js
(function () {
  var sentinel = document.getElementById('hero-sentinel');
  var bar = document.querySelector('.buy-bar');
  if (!sentinel || !bar || !('IntersectionObserver' in window)) return;

  bar.style.display = 'none';
  new IntersectionObserver(function (entries) {
    // show the bar once the top of the page has scrolled away
    var past = !entries[0].isIntersecting;
    if (window.matchMedia('(max-width: 720px)').matches) {
      bar.style.display = past ? 'block' : 'none';
    }
  }, { threshold: 0 }).observe(sentinel);
})();
```

**Guarantees:** the bar appears only on small screens and only after the top of the page is gone, so it never covers the hero. Remember to pad `main` by the bar's height in CSS so the footer is reachable.

---

## 20 · Debounced search

**Markup:** a search input, a result container and a live count.

```html
<div class="search" style="max-width:24rem">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M16 16l4 4"></path></svg>
  <label class="sr-only" for="inv-search">Search invoices</label>
  <input class="input" id="inv-search" type="search" placeholder="Search client or invoice number"
    aria-controls="inv-results" aria-describedby="inv-count">
</div>
<p class="t-xs muted" role="status" id="inv-count">12 invoices</p>
<ul id="inv-results" role="list" style="list-style:none;padding:0;margin-top:8px"></ul>
```

```js
(function () {
  var input = document.getElementById('inv-search');
  var list = document.getElementById('inv-results');
  var count = document.getElementById('inv-count');
  if (!input || !list) return;

  var timer = null;
  var inflight = 0;

  function render(rows, q) {
    list.textContent = '';
    rows.forEach(function (row) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = row.href;
      a.className = 'menu__item';
      a.textContent = row.label;
      li.appendChild(a);
      list.appendChild(li);
    });
    if (count) {
      count.textContent = rows.length
        ? rows.length + ' invoices match "' + q + '"'
        : 'No invoices match "' + q + '". Try a shorter search or a client name.';
    }
  }

  input.addEventListener('input', function () {
    clearTimeout(timer);
    var q = input.value.trim();
    if (!q) { list.textContent = ''; if (count) count.textContent = '12 invoices'; return; }
    timer = setTimeout(function () {
      var ticket = ++inflight;
      // Replace with a fetch() to the real endpoint:
      fetch('/api/invoices?q=' + encodeURIComponent(q))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (ticket !== inflight) return; // a newer request won
          render(data.results || [], q);
        })
        .catch(function () {
          if (count) count.textContent = 'Search is not responding. Check the connection and try again.';
        });
    }, 220);
  });
})();
```

**Guarantees:** one request 220ms after typing stops, out-of-order responses are dropped by the ticket comparison, an empty query restores the full count, and a failed request says what happened rather than showing an empty list.

---

## 21 · What to check after adding any script

- [ ] The page works with JavaScript disabled (or at least the content is visible).
- [ ] No inline `onclick`, `onchange` or `href="javascript:"` anywhere.
- [ ] Every state change is announced via `role="status"` or `role="alert"`.
- [ ] Focus goes somewhere sensible after every action and returns after every dialog.
- [ ] Reduced motion is checked at the call site, not only in CSS.
- [ ] Event listeners are delegated where the DOM is dynamic (rows, toasts).
- [ ] Timers are cleared when the element is removed or reused.
- [ ] No script throws when its element is absent — every one starts with a guard and an early return.
- [ ] A fetch failure has a sentence of its own.
- [ ] The script is at the end of the body, or in a `defer` file — never in the head without `defer`.
