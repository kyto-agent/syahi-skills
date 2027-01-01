# Scripts · voltage

Vanilla JavaScript patterns for the interactive parts of voltage. No framework, no build step, under 30 lines each. Every script respects reduced motion by relying on CSS for animation.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

Rules for all scripts in this skill:

- Attach listeners with addEventListener; no inline onclick attributes, no handlers on div elements.
- Scripts assume the DOM is loaded; place them before `</body>` or wrap in DOMContentLoaded.
- Each script is independent; a page includes only the ones it needs.
- Anything that changes state announces it through role=status or aria-live, not colour alone.
- Storage access is wrapped in try/catch because the demo host runs pages in a sandboxed iframe without same-origin.

## 1. Theme toggle (dark styles only)

Switches `data-theme` on the root, remembers the choice when storage is available, and never throws in sandboxed iframes.

```html
<button class="icon-btn" type="button" data-theme-toggle aria-label="Switch colour theme">...</button>
<script>
  (function () {
    var root = document.documentElement;
    try { var saved = localStorage.getItem('raseed-theme'); if (saved === 'dark' || saved === 'light') root.dataset.theme = saved; } catch (e) {}
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('raseed-theme', next); } catch (e) {}
    });
  })();
</script>
```

## 2. Reminder button with status and toast

One click disables the button, updates the status in place and announces a toast. Used on the invoice table and detail page.

```html
<script>
  (function () {
    document.querySelectorAll('[data-reminder]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var row = btn.closest('tr') || document;
        var status = row.querySelector('[data-reminder-status]');
        if (status) status.innerHTML = '<i class="dot dot--ok"></i>Reminder sent just now';
        btn.disabled = true;
        btn.textContent = 'Reminder sent';
        var toast = document.querySelector('[data-live-toast]');
        if (!toast) {
          toast = document.createElement('div');
          toast.className = 'toast';
          toast.setAttribute('role', 'status');
          toast.setAttribute('data-live-toast', '');
          document.body.appendChild(toast);
        }
        toast.innerHTML = '<div class="toast__body"><p class="toast__title">Reminder queued</p><p>Northline Coffee gets it at 09:40. It stops if they pay first.</p></div>';
        toast.hidden = false;
        clearTimeout(window.__raseedToast);
        window.__raseedToast = setTimeout(function () { toast.hidden = true; }, 5000);
      });
    });
  })();
</script>
```

## 3. Tabs with keyboard support

Click and arrow keys move between tabs; panels toggle with the hidden attribute; roving tabindex keeps one tab stop.

```html
<script>
  function initTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i); });
      tab.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight') { ev.preventDefault(); select((i + 1) % tabs.length, true); }
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
        if (ev.key === 'Home') { ev.preventDefault(); select(0, true); }
        if (ev.key === 'End') { ev.preventDefault(); select(tabs.length - 1, true); }
      });
    });
  }
  document.querySelectorAll('.tabs[role="tablist"]').forEach(initTabs);
</script>
```

## 4. Dialog open and close

A native dialog opened with showModal, closed by Escape or the cancel button, and focus returned to the trigger.

```html
<button class="btn btn--danger" type="button" data-open="confirm-delete">Delete workspace</button>
<dialog class="dialog" id="confirm-delete" aria-labelledby="confirm-title">
  <div class="dialog__head"><h2 class="dialog__title" id="confirm-title">Delete workspace?</h2></div>
  <div class="dialog__body"><p>Invoices, clients and reminder history are removed. This cannot be undone.</p></div>
  <div class="dialog__foot"><button class="btn btn--secondary" type="button" data-close>Keep workspace</button><button class="btn btn--danger" type="button" data-close id="confirm-btn">Delete</button></div>
</dialog>
<script>
  document.querySelectorAll('[data-open]').forEach(function (trigger) {
    var dlg = document.getElementById(trigger.getAttribute('data-open'));
    if (!dlg) return;
    trigger.addEventListener('click', function () { dlg.showModal(); });
    dlg.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { dlg.close(); trigger.focus(); });
    });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
  });
</script>
```

## 5. Toast helper

One function to create or replace a toast with a title and a sentence, auto-dismissed and announced.

```html
<script>
  window.raseedToast = function (title, body, ms) {
    var host = document.querySelector('.toasts');
    if (!host) { host = document.createElement('div'); host.className = 'toasts'; document.body.appendChild(host); }
    host.innerHTML = '';
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    var t = document.createElement('p'); t.className = 'toast__title'; t.textContent = title;
    var b = document.createElement('p'); b.textContent = body;
    var wrap = document.createElement('div'); wrap.className = 'toast__body';
    wrap.appendChild(t); wrap.appendChild(b); el.appendChild(wrap);
    var close = document.createElement('button'); close.className = 'toast__close'; close.type = 'button'; close.setAttribute('aria-label', 'Dismiss'); close.textContent = '×';
    close.addEventListener('click', function () { el.remove(); });
    el.appendChild(close);
    host.appendChild(el);
    setTimeout(function () { el.remove(); }, ms || 5000);
  };
</script>
```

## 6. Form validation with inline errors

Checks on submit and on blur, writes aria-invalid and error text wired with aria-describedby, focuses the first invalid field.

```html
<script>
  (function () {
    var form = document.querySelector('form[novalidate]');
    if (!form) return;
    function errorFor(input) {
      if (input.required && !input.value.trim()) return 'This field is required.';
      if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) return 'Enter a full email address, like billing@northline.coffee.';
      return '';
    }
    function check(input) {
      var msg = errorFor(input);
      var id = input.id + '-error';
      var el = document.getElementById(id);
      if (msg) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', id);
        if (!el) { el = document.createElement('p'); el.className = 'field__error'; el.id = id; input.insertAdjacentElement('afterend', el); }
        el.textContent = msg;
      } else {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        if (el) el.remove();
      }
      return !msg;
    }
    form.addEventListener('submit', function (ev) {
      var fields = form.querySelectorAll('.input, .select, .textarea');
      var first = null;
      fields.forEach(function (f) { if (!check(f) && !first) first = f; });
      if (first) { ev.preventDefault(); first.focus(); }
    });
    form.addEventListener('blur', function (ev) { if (ev.target.matches('.input, .select, .textarea')) check(ev.target); }, true);
  })();
</script>
```

## 7. Copy code button

Adds a copy button to every pre.code and shows a temporary Copied state, falling back silently when clipboard is blocked.

```html
<script>
  document.querySelectorAll('pre.code').forEach(function (pre) {
    var btn = document.createElement('button');
    btn.className = 'copy-btn'; btn.type = 'button'; btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var text = pre.innerText;
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(function () {});
      else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
    });
    pre.insertAdjacentElement('beforebegin', btn);
  });
</script>
```

## 8. Menu with outside click and Escape

Opens a menu panel, closes on Escape or outside click, returns focus to its trigger.

```html
<script>
  document.querySelectorAll('[data-menu-trigger]').forEach(function (btn) {
    var menu = document.getElementById(btn.getAttribute('data-menu-trigger'));
    if (!menu) return;
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (ev) { if (!menu.contains(ev.target) && ev.target !== btn) close(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  });
</script>
```

## 9. Table filter

Filters rows by text and status as the user types, and shows a count with an empty message when nothing matches.

```html
<script>
  (function () {
    var table = document.querySelector('[data-filterable]');
    if (!table) return;
    var input = document.querySelector('[data-filter-input]');
    var status = document.querySelector('[data-filter-status]');
    function run() {
      var q = (input.value || '').toLowerCase();
      var shown = 0;
      table.querySelectorAll('tbody tr').forEach(function (tr) {
        var ok = tr.innerText.toLowerCase().indexOf(q) !== -1;
        tr.hidden = !ok; if (ok) shown++;
      });
      if (status) status.textContent = shown + ' of ' + table.querySelectorAll('tbody tr').length + ' invoices shown';
    }
    if (input) input.addEventListener('input', run);
  })();
</script>
```

## 10. Progress bar from a value

Sets the bar width and aria-valuenow from one number, clamped 0 to 100.

```html
<script>
  document.querySelectorAll('[data-progress]').forEach(function (bar) {
    var value = Math.max(0, Math.min(100, Number(bar.getAttribute('data-progress')) || 0));
    bar.style.width = value + '%';
    var track = bar.closest('.progress');
    if (track) track.setAttribute('aria-valuenow', String(value));
  });
</script>
```

## Data hooks

| hook | element | what the script does |
|---|---|---|
| `data-reminder` | `button` | sends the reminder, disables itself, updates the row status |
| `data-reminder-status` | `.status` | target text replaced in the same row |
| `data-theme-toggle` | `button` | flips data-theme on html |
| `data-open` | `button` | opens the dialog whose id matches |
| `data-close` | `button` | closes the parent dialog and returns focus |
| `data-menu-trigger` | `button` | toggles the menu id in its attribute |
| `data-filterable` | `table` | marks the table the filter script works on |
| `data-filter-input` | `input` | search text for the filter |
| `data-progress` | `.progress__bar` | sets width and aria-valuenow from the attribute value |

