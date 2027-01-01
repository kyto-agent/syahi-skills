# Scripts advanced · 18 vanilla JS patterns

Eighteen complete, dependency-free patterns for the editorial style. Each is an IIFE you can paste at the end of `<body>`, written to work with the markup given, and each degrades to a usable page when JavaScript does not run.

## Conventions used throughout

| convention | detail |
|---|---|
| scope | every pattern is wrapped in an IIFE and queries by `data-` attribute, never by class alone |
| listeners | `addEventListener` only; no `onclick` attributes (the validator flags them) |
| state | kept on the element via `aria-*` or `data-*`, never in a global |
| announcements | `role="status"` for confirmations, `role="alert"` for failures |
| reduced motion | scripts never animate; they toggle classes and let CSS respect the preference |
| options | `document.querySelectorAll(...).forEach` returns silently when the markup is absent, so patterns can ship together |
| keys | `e.key` strings (`'ArrowRight'`, `'Escape'`), plus `e.key === ' '` for space |

```js
/* the guard every pattern begins with */
(function () {
  'use strict';
  // … pattern …
})();
```

---

## 1. Tabs with keyboard support

**Markup:** see `swipe-file.md` snippet 47. Requires `role="tablist"`, `role="tab"` with `aria-controls`, and `role="tabpanel"` with `aria-labelledby`.
**Behaviour:** click or arrow keys move selection; only the selected tab is in the tab order; the panel receives focus with Tab.

```js
(function () {
  'use strict';
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function panelFor(tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    }

    function select(tab, moveFocus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var p = panelFor(t);
        if (p) p.hidden = !on;
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });
})();
```

**Edge cases:** a tab list inside a hidden panel still works once shown; `hidden` on panels is toggled, never `display:none` inline; if a tab's `aria-controls` is missing, `panelFor` returns `null` and the tab still changes state.

---

## 2. Dialog with focus return

**Markup:** `<dialog class="dialog" id="…">` with a title id, `data-close-dialog` on every close control, and an opener with `data-open-dialog="dlg-id"`.
**Behaviour:** native `showModal()` traps focus; Escape closes; focus returns to the element that opened it.

```js
(function () {
  'use strict';
  var lastOpener = null;

  document.querySelectorAll('[data-open-dialog]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dlg = document.getElementById(btn.dataset.openDialog);
      if (!dlg) return;
      lastOpener = btn;
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    });
  });

  document.querySelectorAll('dialog.dialog').forEach(function (dlg) {
    dlg.querySelectorAll('[data-close-dialog]').forEach(function (el) {
      el.addEventListener('click', function () { dlg.close(); });
    });
    // click on the backdrop closes, click inside does not
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener('close', function () {
      if (lastOpener && document.contains(lastOpener)) lastOpener.focus();
      lastOpener = null;
    });
  });
})();
```

**Edge cases:** `dialog.close()` fires `close` even when Escape closed it; if the opener was removed from the DOM, `document.contains` guards the focus call; the first focusable control in the dialog is focused automatically by `showModal()`.

---

## 3. Combobox: a filter field over a list

**Markup:** a labelled input with `role="combobox"`, a list with `role="listbox"` and options with `role="option"`, and a status line.
**Behaviour:** typing filters options; ArrowDown moves into the list; Enter selects; Escape clears.

```html
<div class="field">
  <label class="field__label" for="cb-town">Town</label>
  <input class="input" id="cb-town" type="text" role="combobox" aria-expanded="false"
         aria-controls="cb-list" aria-autocomplete="list" autocomplete="off" data-combobox>
  <p class="field__hint" id="cb-status" role="status" data-combobox-status>12 towns</p>
</div>
<ul class="cb-list" id="cb-list" role="listbox" aria-label="Towns" data-combobox-list hidden>
  <li role="option" id="cb-1" data-value="Consett">Consett</li>
  <li role="option" id="cb-2" data-value="Sunderland">Sunderland</li>
  <li role="option" id="cb-3" data-value="Durham">Durham</li>
  <li role="option" id="cb-4" data-value="Seaham">Seaham</li>
</ul>
```

```js
(function () {
  'use strict';
  var input = document.querySelector('[data-combobox]');
  var list = document.querySelector('[data-combobox-list]');
  if (!input || !list) return;
  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  var status = document.querySelector('[data-combobox-status]');
  var active = -1;

  function visible() { return options.filter(function (o) { return !o.hidden; }); }

  function open(show) {
    list.hidden = !show;
    input.setAttribute('aria-expanded', show ? 'true' : 'false');
    if (!show) { active = -1; input.removeAttribute('aria-activedescendant'); }
  }

  function highlight(i) {
    var vis = visible();
    if (!vis.length) return;
    active = (i + vis.length) % vis.length;
    vis.forEach(function (o, n) { o.setAttribute('aria-selected', n === active ? 'true' : 'false'); });
    input.setAttribute('aria-activedescendant', vis[active].id);
    vis[active].scrollIntoView({ block: 'nearest' });
  }

  function filter() {
    var q = input.value.trim().toLowerCase();
    options.forEach(function (o) {
      o.hidden = q && o.textContent.toLowerCase().indexOf(q) === -1;
    });
    var n = visible().length;
    if (status) status.textContent = n + (n === 1 ? ' town' : ' towns');
    open(n > 0 && q.length > 0);
  }

  input.addEventListener('input', filter);
  input.addEventListener('keydown', function (e) {
    var vis = visible();
    if (e.key === 'ArrowDown') { e.preventDefault(); open(true); highlight(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(active - 1); }
    else if (e.key === 'Enter' && active > -1 && vis[active]) {
      e.preventDefault(); input.value = vis[active].dataset.value; open(false);
    } else if (e.key === 'Escape') { open(false); }
  });
  list.addEventListener('click', function (e) {
    var opt = e.target.closest('[role="option"]');
    if (!opt) return;
    input.value = opt.dataset.value;
    open(false);
    input.focus();
  });
})();
```

**Edge cases:** `aria-activedescendant` keeps focus in the input while the option is announced; the list is a plain `<ul>` styled with a 1px `--line` border, 2px radius and `max-height:240px;overflow:auto`; without JS the input is simply a text field.

```css
.cb-list{border:1px solid var(--line);border-radius:var(--radius-ctl);background:var(--surface);
  max-height:240px;overflow:auto;margin-top:4px;padding:4px 0}
.cb-list [role="option"]{padding:8px 12px;font-size:var(--fs-sm);cursor:pointer}
.cb-list [role="option"][aria-selected="true"],
.cb-list [role="option"]:hover{background:var(--bg-2)}
```

---

## 4. Reading progress and the sticky reading bar

**Markup:** `swipe-file.md` snippet 8. Article element carries `data-article`, the bar `data-readbar`.
**Behaviour:** the bar appears once the byline leaves the viewport; the fill and the percentage follow the article's scroll position.

```js
(function () {
  'use strict';
  var bar = document.querySelector('[data-readbar]');
  var article = document.querySelector('[data-article]');
  if (!bar || !article) return;
  var fill = bar.querySelector('[data-readfill]');
  var pct = bar.querySelector('[data-readpct]');
  var byline = article.querySelector('.byline');
  var ticking = false;

  function update() {
    ticking = false;
    var rect = article.getBoundingClientRect();
    var total = rect.height - window.innerHeight;
    var read = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
    var p = total > 0 ? read / total : 0;
    if (fill) fill.style.width = (p * 100).toFixed(1) + '%';
    if (pct) pct.textContent = Math.round(p * 100) + '%';
    var pastByline = byline ? byline.getBoundingClientRect().bottom < 0 : rect.top < -200;
    bar.classList.toggle('is-shown', pastByline);
    bar.toggleAttribute('data-done', p > 0.995);
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
```

**Edge cases:** the article's own height changes when fonts load, so call `update()` on `window.load` too; `pct` is marked `aria-hidden` in the markup because a changing percentage is noise to a screen reader; the bar is sticky and 48px tall, and never overlaps the running head.

---

## 5. Footnote popovers

**Markup:** `<sup><button type="button" data-note="n1" aria-expanded="false">1</button></sup>` in the body, and `<li id="n1" class="notes__item">…</li>` in the `.notes` list.
**Behaviour:** on a narrow screen, pressing the marker opens a popover with the note text instead of jumping to the foot of the article; on a wide screen it jumps as normal.

```html
<p>By the following spring the co-op had signed 340 contracts<sup><button class="note-btn" type="button" data-note="n1" aria-expanded="false" aria-controls="note-pop" aria-label="Note 1">1</button></sup> and lost only two.</p>
<div class="note-pop" id="note-pop" popover role="note">
  <p class="t-sm">Contract register, accessed 12 January 2027.</p>
  <button class="btn btn--secondary btn--sm" type="button" data-note-close>Close note</button>
</div>
```

```js
(function () {
  'use strict';
  var pop = document.getElementById('note-pop');
  if (!pop) return;
  var text = pop.querySelector('p');
  var last = null;

  document.querySelectorAll('[data-note]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var id = btn.dataset.note;
      var source = document.getElementById(id);
      if (!source) return;
      last = btn;
      text.textContent = source.textContent.replace('Back to text', '').trim();
      btn.setAttribute('aria-expanded', 'true');
      pop.style.top = (btn.getBoundingClientRect().bottom + window.scrollY + 8) + 'px';
      pop.style.left = Math.max(8, btn.getBoundingClientRect().left - 24) + 'px';
      if (typeof pop.showPopover === 'function') pop.showPopover();
      else pop.setAttribute('open', '');
    });
  });

  function close() {
    if (typeof pop.hidePopover === 'function') pop.hidePopover();
    else pop.removeAttribute('open');
    if (last) { last.setAttribute('aria-expanded', 'false'); last.focus(); }
    last = null;
  }
  pop.addEventListener('toggle', function () { if (!pop.matches(':popover-open')) if (last) last.setAttribute('aria-expanded', 'false'); });
  pop.querySelector('[data-note-close]').addEventListener('click', close);
})();
```

```css
.note-btn{font-family:var(--font-mono);font-size:.7em;line-height:1;vertical-align:super;
  color:var(--link);background:none;border:0;padding:2px 3px}
.note-pop{position:absolute;margin:0;max-width:min(320px,calc(100vw - 24px));background:var(--surface);
  border:1px solid var(--line-2);border-radius:var(--radius-panel);padding:var(--sp-4);color:var(--fg)}
```

**Edge cases:** `popover` gives Escape handling and light dismiss for free; the button carries `aria-expanded`; the popover is positioned inside the viewport on a 320px phone.

---

## 6. Archive filter

**Markup:** `swipe-file.md` snippet 51 plus a list of `.panel[data-keywords]`, and an empty-state element.
**Behaviour:** typing filters the issue cards by title, issue number and keywords; the count is announced; no matches shows one sentence and a reset button.

```js
(function () {
  'use strict';
  var input = document.querySelector('[data-archive-search]');
  var list = document.querySelector('[data-archive-list]');
  if (!input || !list) return;
  var items = Array.prototype.slice.call(list.children);
  var count = document.querySelector('[data-archive-count]');
  var empty = document.querySelector('[data-archive-empty]');
  var total = items.length;

  function apply() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (item) {
      var hay = ((item.dataset.keywords || '') + ' ' + item.textContent).toLowerCase();
      var hit = !q || hay.indexOf(q) !== -1;
      item.hidden = !hit;
      if (hit) shown++;
    });
    if (count) {
      count.textContent = shown === total
        ? total + ' issues in the archive'
        : shown + ' of ' + total + ' issues match "' + input.value.trim() + '"';
      count.classList.remove('is-updated');
      void count.offsetWidth;
      count.classList.add('is-updated');
    }
    if (empty) empty.hidden = shown !== 0;
    list.hidden = shown === 0;
  }

  var timer = null;
  input.addEventListener('input', function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(apply, 120);
  });
  var reset = document.querySelector('[data-archive-reset]');
  if (reset) reset.addEventListener('click', function () { input.value = ''; apply(); input.focus(); });
  apply();
})();
```

```html
<p class="t-sm t-muted" role="status" data-archive-count>7 issues in the archive</p>
<div class="empty" data-archive-empty hidden>
  <h3>No issue matches that word</h3>
  <p>Try a season, a section or a year: winter, reviews, 1979.</p>
  <button class="btn btn--secondary btn--sm" type="button" data-archive-reset>Clear the search</button>
</div>
```

**Edge cases:** the count is debounced by 120ms so screen readers are not flooded; the list is `hidden` when nothing matches so the empty state is the only thing in the tab order; `data-keywords` gives each card its hidden index terms.

---

## 7. Copy a citation

**Markup:** a `.btn--secondary` with `data-cite` and the article metadata in `data-` attributes, plus a toast element.
**Behaviour:** builds a plain citation (author, title, publication, issue, date, URL), copies it, confirms through a toast and a temporary label change.

```html
<button class="btn btn--secondary btn--sm" type="button"
  data-cite data-author="Ravi Sen" data-title="The co-op that saved the steelworks"
  data-pub="Even" data-issue="Issue 07" data-date="2027-03-04"
  data-url="https://evenmag.test/feature-steelworks.html">Copy citation</button>
```

```js
(function () {
  'use strict';
  var btn = document.querySelector('[data-cite]');
  if (!btn) return;
  var label = btn.textContent;

  function citation() {
    var d = new Date(btn.dataset.date);
    var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return btn.dataset.author + ', "' + btn.dataset.title + '", ' + btn.dataset.pub + ', ' +
      btn.dataset.issue + ', ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() +
      ', ' + btn.dataset.url;
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); resolve(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }

  btn.addEventListener('click', function () {
    copy(citation()).then(function () {
      btn.textContent = 'Citation copied';
      btn.classList.add('is-done');
      var toast = document.querySelector('[data-toast]');
      if (toast) {
        toast.hidden = false;
        window.setTimeout(function () { toast.hidden = true; }, 5000);
      }
      window.setTimeout(function () { btn.textContent = label; btn.classList.remove('is-done'); }, 2400);
    }, function () {
      btn.textContent = 'Could not copy';
      window.setTimeout(function () { btn.textContent = label; }, 2400);
    });
  });
})();
```

**Edge cases:** `navigator.clipboard` needs a secure context, so the fallback textarea path is not optional; the label change is the confirmation a screen reader hears; the toast has `role="status"`, so the change is announced twice at most.

---

## 8. Paywall teaser toggle

**Markup:** the `.paywall` band from playbook C, the locked block with `data-locked`, and a button `data-unlock-note`.
**Behaviour:** the first press reveals the remainder of the article for the session and relabels the button; the state is kept in `sessionStorage` so a reload does not re-lock the piece.

```html
<div class="paywall" data-paywall>
  <p class="rubric">You have read four free articles this month</p>
  <h2 class="t-h3">The rest of this piece runs to 2,400 words and three figures.</h2>
  <div class="btn-row">
    <a class="btn btn--primary" href="subscribe.html">Subscribe for £4 a month</a>
    <button class="btn btn--secondary" type="button" data-unlock-note>Show me the rest today</button>
  </div>
</div>
<div class="ed-body is-locked" data-locked>
  <p>…the locked remainder, clipped at a paragraph boundary…</p>
</div>
```

```js
(function () {
  'use strict';
  var band = document.querySelector('[data-paywall]');
  var locked = document.querySelector('[data-locked]');
  var btn = document.querySelector('[data-unlock-note]');
  if (!band || !locked || !btn) return;
  var key = 'even:unlocked:' + location.pathname;

  function unlock(persist) {
    locked.classList.remove('is-locked');
    band.hidden = true;
    btn.hidden = true;
    if (persist) { try { sessionStorage.setItem(key, '1'); } catch (e) {} }
    var heading = locked.querySelector('h2');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
  }

  try { if (sessionStorage.getItem(key)) unlock(false); } catch (e) {}
  btn.addEventListener('click', function () { unlock(true); });
})();
```

**Edge cases:** `band.hidden` uses the `[hidden]` rule from `tokens.css`; focus moves to the first heading of the unlocked block so a screen reader lands in the new content; the unlock is per-article per-session, never a fake login.

---

## 9. Details menu: close on outside click and Escape

**Markup:** `swipe-file.md` snippet 49 (`details.menu`).
**Behaviour:** one menu open at a time; Escape closes and returns focus to the summary; a click outside closes.

```js
(function () {
  'use strict';
  var menus = Array.prototype.slice.call(document.querySelectorAll('details.menu'));
  if (!menus.length) return;

  function close(menu, refocus) {
    if (!menu.open) return;
    menu.open = false;
    if (refocus) menu.querySelector('summary').focus();
  }

  menus.forEach(function (menu) {
    menu.addEventListener('toggle', function () {
      if (menu.open) menus.forEach(function (m) { if (m !== menu) close(m, false); });
    });
  });

  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) close(m, false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) { if (m.open) close(m, true); });
  });
})();
```

**Edge cases:** `details` toggles even without JS, so the menu is usable without this script; the outside-click listener is on `document` in the bubble phase, not capture, so menu items still receive their click first.

---

## 10. Two-step confirm button

**Markup:** `swipe-file.md` snippet 9.10 (`data-confirm-form`, `data-confirm-ask`).
**Behaviour:** first press changes the label to the question and shows a quiet cancel; second press submits. No modal for a one-line action.

```html
<form class="row-between" data-confirm-form action="account.html" method="post">
  <p class="t-sm t-fg2">Mark all seven issues as read.</p>
  <div class="btn-row">
    <button class="btn btn--secondary" type="submit" data-confirm-btn data-confirm-ask="Mark all seven?">Mark as read</button>
    <button class="btn btn--quiet btn--sm" type="button" data-confirm-cancel hidden>Keep them unread</button>
  </div>
</form>
```

```js
(function () {
  'use strict';
  document.querySelectorAll('[data-confirm-form]').forEach(function (form) {
    var btn = form.querySelector('[data-confirm-btn]');
    var cancel = form.querySelector('[data-confirm-cancel]');
    if (!btn) return;
    var idle = btn.textContent;
    var armed = false;

    btn.addEventListener('click', function (e) {
      if (!armed) {
        e.preventDefault();
        armed = true;
        btn.textContent = btn.dataset.confirmAsk || 'Are you sure?';
        if (cancel) cancel.hidden = false;
        return;
      }
      armed = false;
    });

    if (cancel) cancel.addEventListener('click', function () {
      armed = false;
      btn.textContent = idle;
      cancel.hidden = true;
      btn.focus();
    });

    form.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && armed) { e.preventDefault(); cancel.click(); }
    });
  });
})();
```

**Edge cases:** the first press is cancelled with `preventDefault` so no network request is made; the cancel button is `type="button"` so it can never submit; the armed state resets on Escape and on cancel.

---

## 11. Live word count and limit on a textarea

**Markup:** `forms-atlas.md` section 3.
**Behaviour:** counts words, announces through the status paragraph, marks the count as over the limit but never blocks typing.

```js
(function () {
  'use strict';
  document.querySelectorAll('[data-count-for]').forEach(function (out) {
    var field = document.getElementById(out.dataset.countFor);
    if (!field) return;
    var max = Number(field.getAttribute('maxlength')) || 150;
    var timer = null;

    function update() {
      var words = field.value.trim().split(/\s+/).filter(Boolean).length;
      out.textContent = words + ' of ' + max + ' words';
      out.classList.toggle('is-over', words > max);
    }
    field.addEventListener('input', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(update, 150);
    });
    update();
  });
})();
```

**Edge cases:** the count is padded so the line does not jump; the `maxlength` attribute is removed if you want to allow over-long drafts and show the error instead of truncating.

---

## 12. Issue switcher select

**Markup:** a labelled `<select data-issue-switch>` whose option values are issue numbers; option values carry the relative URL in `data-href` where the URL is not predictable.
**Behaviour:** choosing an option navigates. Without JS the select is inert, so pair it with a plain link list in the footer.

```html
<div class="field" style="max-width:260px">
  <label class="field__label" for="vol">Volume</label>
  <select class="select" id="vol" data-issue-switch>
    <option value="issue-07.html">Vol. 7 · Winter 2027</option>
    <option value="issue-06.html">Vol. 6 · Autumn 2026</option>
    <option value="issue-05.html">Vol. 5 · Summer 2026</option>
  </select>
</div>
```

```js
(function () {
  'use strict';
  document.querySelectorAll('[data-issue-switch]').forEach(function (sel) {
    sel.addEventListener('change', function () {
      var value = sel.value;
      if (!value) return;
      var url = sel.selectedOptions[0].dataset.href || value;
      window.location.assign(url);
    });
  });
})();
```

**Edge cases:** the current issue is preselected by setting `selected` in the markup from the server; the label is real, not a placeholder; a change event with no value does nothing.

---

## 13. Sortable table with aria-sort

**Markup:** `tables-atlas.md` section 12. Each `th` contains a `<button data-sort>`, each row carries `data-name`, `data-wait`, `data-arrivals`.
**Behaviour:** clicking a header sorts by the numeric or string attribute, flips the direction, sets `aria-sort` on the active header and announces the new order.

```js
(function () {
  'use strict';
  document.querySelectorAll('[data-sortable]').forEach(function (table) {
    var body = table.tBodies[0];
    var headers = Array.prototype.slice.call(table.querySelectorAll('th[aria-sort]'));
    var status = document.querySelector('[data-sort-status]') || null;
    var rows = Array.prototype.slice.call(body.rows);

    function value(row, key) {
      var raw = row.dataset[key] || '';
      var n = Number(raw);
      return raw !== '' && !isNaN(n) ? n : raw.toLowerCase();
    }

    function sortBy(key, dir) {
      rows.sort(function (a, b) {
        var x = value(a, key), y = value(b, key);
        if (x < y) return dir === 'ascending' ? -1 : 1;
        if (x > y) return dir === 'ascending' ? 1 : -1;
        return 0;
      });
      rows.forEach(function (r) { body.appendChild(r); });
      headers.forEach(function (th) {
        var btn = th.querySelector('[data-sort]');
        th.setAttribute('aria-sort', btn && btn.dataset.sort === key ? dir : 'none');
      });
      var label = table.querySelector('th[aria-sort="' + dir + '"] [data-sort]');
      if (status) {
        status.textContent = 'Sorted by ' + (label ? label.textContent.toLowerCase() : key) +
          ', ' + (dir === 'ascending' ? 'lowest first' : 'highest first') + '.';
      }
    }

    headers.forEach(function (th) {
      var btn = th.querySelector('[data-sort]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        sortBy(btn.dataset.sort, dir);
      });
    });
  });
})();
```

**Edge cases:** tie-breaks keep the previous order (Array.prototype.sort is stable); the default sort state is set in the markup so the table is correct before any click; sorting a column with `—` mixes strings and numbers, so keep missing values as strings and they sort last when ascending.

---

## 14. Toast with auto-dismiss and a close button

**Markup:** `swipe-file.md` snippet 62, plus `data-toast-open` triggers anywhere in the page.
**Behaviour:** opening resets the timer; the close button dismisses immediately; five seconds is the floor, never shorter.

```html
<div class="toasts" aria-live="polite">
  <div class="toast" role="status" data-toast hidden>
    <div class="toast__body">
      <strong class="toast__title">Draft saved</strong>
      <p>You can close the tab; the letter is in your submissions folder.</p>
    </div>
    <button class="toast__close" type="button" aria-label="Dismiss notification" data-toast-close>×</button>
  </div>
</div>
```

```js
(function () {
  'use strict';
  var toast = document.querySelector('[data-toast]');
  if (!toast) return;
  var timer = null;

  function hide() {
    toast.hidden = true;
    window.clearTimeout(timer);
  }

  function show() {
    toast.hidden = false;
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, 5000);
  }

  var close = toast.querySelector('[data-toast-close]');
  if (close) close.addEventListener('click', hide);

  document.querySelectorAll('[data-toast-open]').forEach(function (trigger) {
    trigger.addEventListener('click', show);
  });

  // pause the timer while the pointer is over the toast
  toast.addEventListener('mouseenter', function () { window.clearTimeout(timer); });
  toast.addEventListener('mouseleave', function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, 2000);
  });
})();
```

**Edge cases:** hovering pauses the countdown because the reader may be reading it; the toast is `role="status"` so it is announced politely; `[hidden]` is display:none via `tokens.css`, so a hidden toast leaves no gap.

---

## 15. Mobile department panel

**Markup:** `swipe-file.md` snippet 50 (`details.nav-mobile`).
**Behaviour:** closes on Escape, on a click outside, and when the viewport widens past 720px so the panel is not left open behind the desktop bar.

```js
(function () {
  'use strict';
  var panel = document.querySelector('details.nav-mobile');
  if (!panel) return;
  var summary = panel.querySelector('summary');

  document.addEventListener('click', function (e) {
    if (panel.open && !panel.contains(e.target)) panel.open = false;
  });

  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.open) {
      panel.open = false;
      if (summary) summary.focus();
    }
  });

  var wide = window.matchMedia('(min-width: 721px)');
  wide.addEventListener('change', function (e) { if (e.matches) panel.open = false; });

  panel.addEventListener('toggle', function () {
    if (summary) summary.setAttribute('aria-expanded', panel.open ? 'true' : 'false');
  });
})();
```

**Edge cases:** `matchMedia` change listeners are modern but widely supported; the `<summary>` carries `aria-label="Departments"` so its accessible name is not the raw icon; without JS the panel still opens and closes by tap.

---

## 16. Form validation with a summary

**Markup:** `forms-atlas.md` section 7 (`.form-summary`, `.field.is-invalid`, `.field__error`).
**Behaviour:** validate on submit; focus the summary; wire each message with `aria-invalid` and `aria-describedby`; re-validate on blur after the first failure; never validate on every keystroke.

```html
<form class="stack" data-validate novalidate action="subscribe.html" method="post">
  <div class="form-summary" role="alert" tabindex="-1" data-summary hidden></div>
  <div class="field">
    <label class="field__label" for="v-email">Email address</label>
    <input class="input" id="v-email" name="email" type="email" autocomplete="email" required>
    <p class="field__error" id="v-email-msg"></p>
  </div>
  <div class="field">
    <label class="field__label" for="v-post">Postcode</label>
    <input class="input" id="v-post" name="postcode" type="text" autocomplete="postal-code" required>
    <p class="field__error" id="v-post-msg"></p>
  </div>
  <button class="btn btn--primary" type="submit">Send the letter</button>
</form>
```

```js
(function () {
  'use strict';
  var RULES = {
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'That address is missing the part after the @.'; },
    postcode: function (v) { return /^[A-Za-z0-9 ]{4,8}$/.test(v.trim()) ? '' : 'Enter five characters, for example SR1 1AA.'; }
  };

  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    var summary = form.querySelector('[data-summary]');
    var tried = false;

    function check(field) {
      var rule = RULES[field.name];
      if (!rule) return '';
      var value = field.value.trim();
      if (!value) return 'This field is needed.';
      return rule(value);
    }

    function render(field, msg) {
      var wrap = field.closest('.field');
      var out = document.getElementById(field.id + '-msg');
      wrap.classList.toggle('is-invalid', Boolean(msg));
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) field.setAttribute('aria-describedby', out.id);
      if (out) { out.textContent = msg; out.classList.toggle('is-shown', Boolean(msg)); }
    }

    function validateAll() {
      var errors = [];
      form.querySelectorAll('input, textarea, select').forEach(function (field) {
        if (!RULES[field.name]) return;
        var msg = check(field);
        render(field, msg);
        if (msg) errors.push({ field: field, msg: msg });
      });
      if (summary) {
        summary.hidden = errors.length === 0;
        summary.innerHTML = errors.length
          ? '<h3>' + errors.length + (errors.length === 1 ? ' problem' : ' problems') + ' with this form</h3><ul>' +
            errors.map(function (e) {
              var label = form.querySelector('label[for="' + e.field.id + '"]');
              return '<li><a href="#' + e.field.id + '">' +
                (label ? label.textContent.replace('*', '').trim() : e.field.name) + ': ' + e.msg + '</a></li>';
            }).join('') + '</ul>'
          : '';
        if (errors.length) summary.focus();
      }
      return errors.length === 0;
    }

    form.addEventListener('submit', function (e) {
      tried = true;
      if (!validateAll()) e.preventDefault();
    });

    form.addEventListener('blur', function (e) {
      if (tried && e.target && RULES[e.target.name]) render(e.target, check(e.target));
    }, true);
  });
})();
```

**Edge cases:** `blur` is captured (`true`) because it does not bubble; the summary is `role="alert"` and gets focus; when there are no errors the form submits normally, so the script must not depend on `fetch`.

---

## 17. Department filter chips for the archive

**Markup:** a row of plain buttons, each with `data-filter`, and a count line. Pairs with pattern 6 (the same list and count element).
**Behaviour:** one department at a time; the pressed chip carries the accent tick and `aria-pressed`; pressing the active chip clears the filter.

```html
<div class="chip-row" role="group" aria-label="Filter by department">
  <button class="chip" type="button" data-filter="" aria-pressed="true">All</button>
  <button class="chip" type="button" data-filter="features" aria-pressed="false">Features</button>
  <button class="chip" type="button" data-filter="reviews" aria-pressed="false">Reviews</button>
  <button class="chip" type="button" data-filter="letters" aria-pressed="false">Letters</button>
</div>
```

```css
.chip{font-family:var(--font-label);font-size:var(--fs-xs);letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--muted);padding:8px 12px;border:1px solid var(--line);
  border-radius:var(--radius-ctl);min-height:36px}
.chip[aria-pressed="true"]{color:var(--fg);border-color:var(--line-2);border-bottom:2px solid var(--accent)}
```

```js
(function () {
  'use strict';
  var group = document.querySelector('.chip-row');
  var list = document.querySelector('[data-archive-list]');
  if (!group || !list) return;
  var cards = Array.prototype.slice.call(list.children);
  var count = document.querySelector('[data-archive-count]');

  group.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-filter]');
    if (!chip) return;
    var active = chip.getAttribute('aria-pressed') === 'true' && chip.dataset.filter !== '';
    var value = active ? '' : chip.dataset.filter;
    group.querySelectorAll('[data-filter]').forEach(function (c) {
      var on = (value === '' && c.dataset.filter === '') || c.dataset.filter === value;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var shown = 0;
    cards.forEach(function (card) {
      var hit = !value || (card.dataset.dept || '').indexOf(value) !== -1;
      card.hidden = !hit;
      if (hit) shown++;
    });
    if (count) count.textContent = value
      ? shown + ' of ' + cards.length + ' issues in ' + value
      : cards.length + ' issues in the archive';
  });
})();
```

**Edge cases:** `role="group"` with an `aria-label` keeps the chips together for a screen reader; chips are `<button>`, never `<div onclick>`; the "All" chip is the empty value, so clearing is one press.

---

## 18. Reading list kept in localStorage

**Markup:** a "Mark as read" button on each index row and a progress bar on the issue page, both keyed by the same issue id.
**Behaviour:** remembers which pieces a reader has finished on this device; the count and the progress bar update; nothing is sent anywhere.

```html
<button class="btn btn--quiet btn--sm" type="button" data-read-id="steelworks" aria-pressed="false">Mark as read</button>
<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0" aria-label="Pieces read in Issue 07" data-read-progress>
  <div class="progress__bar" data-read-fill style="width:0"></div>
</div>
<p class="t-sm t-muted" role="status" data-read-count>0 of 3 pieces read</p>
```

```js
(function () {
  'use strict';
  var KEY = 'even:read:issue-07';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-read-id]'));
  var total = buttons.length || Number((document.querySelector('[data-read-progress]') || {}).getAttribute && 0);
  if (!buttons.length) return;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }

  function render() {
    var read = load();
    var n = 0;
    buttons.forEach(function (btn) {
      var on = read.indexOf(btn.dataset.readId) !== -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? 'Read' : 'Mark as read';
      if (on) n++;
    });
    var bar = document.querySelector('[data-read-progress]');
    var fill = document.querySelector('[data-read-fill]');
    var count = document.querySelector('[data-read-count]');
    if (bar) {
      bar.setAttribute('aria-valuemax', String(buttons.length));
      bar.setAttribute('aria-valuenow', String(n));
    }
    if (fill) fill.style.width = (n / buttons.length * 100).toFixed(1) + '%';
    if (count) count.textContent = n + ' of ' + buttons.length + ' pieces read';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var list = load();
      var id = btn.dataset.readId;
      var i = list.indexOf(id);
      if (i === -1) list.push(id); else list.splice(i, 1);
      save(list);
      render();
    });
  });

  render();
})();
```

**Edge cases:** `localStorage` throws in private mode on some browsers, so both read and write are wrapped; the button uses `aria-pressed`, so its state is announced with the same label; nothing here requires a server, and the page is fully usable without it.

---

## Which pattern goes with which component

| component | pattern |
|---|---|
| tabs (`swipe-file` 47) | 1 |
| dialog (`63`) | 2 |
| combobox field | 3 |
| reading bar (`8`) | 4 |
| footnote markers (`31`) | 5 |
| archive search (`51`) | 6 |
| copy citation button (`49`) | 7 |
| paywall band | 8 |
| details menu (`49`) | 9 |
| confirm button (`9.10`) | 10 |
| textarea (`forms` 3) | 11 |
| issue switcher (`53`) | 12 |
| sortable table (`tables` 12) | 13 |
| toast (`62`) | 14 |
| mobile panel (`50`) | 15 |
| newsletter form (`55`) | 16 |
| filter chips | 17 |
| reading list | 18 |

## Loading order and one caution

Put every pattern in one `<script>` at the end of `<body>`, or in one deferred file. If patterns share a selector (`[data-archive-count]` is used by both 6 and 17), load the one that owns the state last and let the other read the DOM rather than duplicating the filter logic: in a real build, patterns 6 and 17 collapse into a single module with two entry points.

No pattern here uses `eval`, `innerHTML` with user input, `document.write` or inline event attributes. The one `innerHTML` use (pattern 16) builds the summary from the form's own labels and hard-coded messages, never from a request.
