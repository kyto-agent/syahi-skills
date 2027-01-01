# API reference · mochi

Every token variable, component class, variant and JavaScript hook in this skill. Generated from `tokens.css` and `components.css` so it cannot drift from the code. Use this page when you need the exact name of something.

## 1. CSS custom properties

### Raw theme values

| variable | value |
|---|---|
| `--mc-cream` | `#fffbf5` |
| `--mc-paper` | `#fff5ea` |
| `--mc-white` | `#ffffff` |
| `--mc-ink` | `#1f1633` |
| `--mc-ink-2` | `#5b4d70` |
| `--mc-mute` | `#6f6482` |
| `--mc-line` | `#f1e5d8` |
| `--mc-line-strong` | `#e2d1bf` |
| `--mc-berry` | `#c21a3d` |
| `--mc-berry-fill` | `#e11d48` |
| `--mc-on-berry` | `#ffffff` |
| `--mc-yuzu` | `#ffc53d` |
| `--mc-tint-yuzu` | `#fff4d6` |
| `--mc-tint-mint` | `#e7f9f2` |
| `--mc-tint-blush` | `#ffe9ee` |
| `--mc-tint-sky` | `#e8f2ff` |
| `--mc-ok` | `#17804f` |
| `--mc-warn` | `#a1550a` |
| `--mc-danger` | `#c9243f` |
| `--mc-radius` | `14px` |
| `--mc-radius-panel` | `22px` |
| `--mc-spring` | `cubic-bezier(.34,1.56,.64,1)` |
| `--mc-spring-soft` | `cubic-bezier(.22,1.2,.36,1)` |

### Semantic, typography, space, layout, motion, control tokens

| variable | value |
|---|---|
| `--bg` | var(--mc-cream) |
| `--bg-2` | var(--mc-paper) |
| `--surface` | var(--mc-white) |
| `--fg` | var(--mc-ink) |
| `--fg-2` | var(--mc-ink-2) |
| `--muted` | var(--mc-mute) |
| `--line` | var(--mc-line) |
| `--line-2` | var(--mc-line-strong) |
| `--accent` | var(--mc-berry) |
| `--accent-fg` | var(--mc-on-berry) |
| `--link` | var(--mc-berry) |
| `--ok` | var(--mc-ok) |
| `--warn` | var(--mc-warn) |
| `--danger` | var(--mc-danger) |
| `--font-body` | "DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| `--font-display` | "Bricolage Grotesque", "DM Sans", system-ui, sans-serif |
| `--font-label` | "DM Sans", system-ui, sans-serif |
| `--font-mono` | "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace |
| `--font-serif` | "Bricolage Grotesque", Georgia, serif |
| `--font-ui` | "DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| `--fs-display` | clamp(2.6rem, 7vw, 4.8rem) |
| `--fs-h1` | clamp(2.1rem, 5vw, 3.2rem) |
| `--fs-h2` | clamp(1.75rem, 3.6vw, 2.4rem) |
| `--fs-h3` | 1.25rem |
| `--fs-lede` | 1.1875rem |
| `--fs-body` | 1.0625rem |
| `--fs-sm` | .9375rem |
| `--fs-xs` | .8125rem |
| `--fs-label` | 12px |
| `--lh-body` | 1.6 |
| `--lh-head` | 1.05 |
| `--weight-display` | 700 |
| `--weight-heading` | 700 |
| `--tracking-display` | -.03em |
| `--label-transform` | uppercase |
| `--label-tracking` | .08em |
| `--sp-1` | 4px |
| `--space-section` | 104px |
| `--space-section-sm` | 64px |
| `--container` | 70rem |
| `--grid-cols` | 12 |
| `--grid-gap` | 24px |
| `--nav-h` | 72px |
| `--gutter-x` | 24px |
| `--touch-min` | 44px |
| `--dur-state` | 200ms |
| `--dur-enter` | 420ms |
| `--dur-press` | 140ms |
| `--ease-state` | ease-out |
| `--ease-enter` | cubic-bezier(.22,1.2,.36,1) |
| `--radius-ctl` | 14px |
| `--radius-panel` | 22px |
| `--radius-pill` | 999px |
| `--ctl-h` | 44px |
| `--btn-h` | 44px |
| `--btn-px` | 20px |
| `--btn-weight` | 600 |
| `--btn-transform` | none |
| `--btn-tracking` | 0 |
| `--btn-bg` | var(--mc-berry-fill) |
| `--btn-hover-bg` | var(--mc-berry-fill) |
| `--btn2-bg` | var(--mc-white) |
| `--btn2-hover-bg` | var(--mc-tint-yuzu) |
| `--card-bg` | var(--mc-white) |
| `--modal-radius` | 22px |
| `--input-bg` | var(--mc-white) |
| `--banner-bg` | #1f1633 |
| `--shadow-dropdown` | 0 16px 40px rgba(31,22,51,.14) |
| `--shadow-toast` | 0 12px 30px rgba(31,22,51,.14) |
| `--shadow-dialog` | 0 28px 70px rgba(31,22,51,.22) |
| `--backdrop` | rgba(31,22,51,.5) |
| `--focus-w` | 3px |
| `--z-base` | 0 |

Usage rules:

- Semantic colour variables: `--bg`, `--bg-2`, `--surface`, `--fg`, `--fg-2`, `--muted`, `--line`, `--line-2`, `--accent`, `--accent-fg`, `--link`, `--ok`, `--warn`, `--danger`.
- Typography: `--font-body`, `--font-display`, `--font-label`, `--font-mono`, `--font-ui`, `--fs-*`, `--lh-*`, `--weight-*`, `--tracking-display`, `--label-*`.
- Space: `--sp-1` to `--sp-10`, `--space-section`, `--space-section-sm`.
- Layout: `--container`, `--grid-cols`, `--grid-gap`, `--nav-h`, `--gutter-x`, `--touch-min`.
- Motion: `--dur-press`, `--dur-state`, `--dur-enter`, `--ease-state`, `--ease-enter`.
- Controls: `--radius-ctl`, `--radius-panel`, `--radius-pill`, `--ctl-h`, `--btn-*`, `--card-*`, `--input-*`, `--focus-*`, `--shadow-*`, `--backdrop`.

## 2. Component classes

### Buttons

| class | what it does |
|---|---|
| `.btn` | base button, min-height --btn-h, inline-flex, press feedback |
| `.btn--primary` | filled action with --btn-bg and --btn-fg |
| `.btn--secondary` | outlined action, transparent or surface fill |
| `.btn--quiet` | text-like button, hover background only |
| `.btn--danger` | destructive action in --danger |
| `.btn--link` | inline underlined link styled as a button |
| `.btn--sm / .btn--lg` | compact 34px / large --btn-h + 8px |
| `.btn--icon` | square icon-only button, width = height |
| `.btn--block` | full width |
| `.btn[disabled] / [aria-disabled=true]` | muted opacity, non-interactive |
| `.btn[aria-busy=true]` | shows spinner, locks clicks |
| `.icon / .icon--sm / .icon--lg` | inline svg icon at 20 / 16 / 24px, stroke currentColor |
| `.icon-btn` | 44px bordered icon button |
| `.link-arrow` | inline text link with arrow gap |
| `.spinner` | rotating progress ring |

### Forms

| class | what it does |
|---|---|
| `.field` | vertical group: label, control, hint, error |
| `.field__label` | visible label above the control; .req marks required |
| `.field__hint / .field__error` | hint under input / hidden error text shown by .is-invalid |
| `.input / .textarea / .select` | control, 44px min-height, focus border + outline |
| `.field-row / .field-row--3` | 2 / 3 column field groups, collapse on phones |
| `.input-group / .input-affix` | input with prefix/suffix or button |
| `.search` | input with left icon; wrap an icon plus input |
| `.check` | checkbox row with label and optional helper |
| `.radio-group` | stacked radio options |
| `.switch` | checkbox plus .switch__track pill switch |
| `.form-summary` | error summary box at top of form |
| `fieldset / legend` | group related fields (radios, address blocks) |

### Tables and status

| class | what it does |
|---|---|
| `.table-wrap` | horizontal scroll container, required around tables |
| `.table` | base table, hover row background |
| `.table--stack` | phone layout: rows stack as label/value using data-label |
| `.table--compact / .table--top / .table--flush / .table--ruled` | density and rule variants |
| `.num` | right-aligned tabular figures in mono |
| `.cell-actions` | right-aligned row actions |
| `.dot / .dot--ok / .dot--warn / .dot--danger` | status dot |
| `.status / .status--ok / .status--warn / .status--danger` | dot plus word status |
| `.badge / .badge--accent / --ok / --warn / --danger` | small pill label |
| `.mono` | mono face with tabular numerals |

### Cards and groups

| class | what it does |
|---|---|
| `.card` | panel with --card-bg, border, radius, shadow, padding and gap |
| `.card--flush` | no padding, content flush inside |
| `.card--quiet` | transparent, outline only |
| `.card--pad-sm / .card--pad-lg` | smaller / larger padding |
| `.card__head / .card__title / .card__meta / .card__body / .card__foot` | card parts |
| `.panel` | quiet background panel in --bg-2 |
| `.facts / .fact` | 3-up fact strip with numbers and captions |
| `.stat-row / .stat__value / .stat__label` | standalone stats |
| `.avatar / .avatar--sm / .avatar--lg / .avatar-group` | round initials avatar and overlap group |

### Navigation

| class | what it does |
|---|---|
| `.nav / .nav__inner / .nav__brand / .nav__links / .nav__cta` | top bar and parts; mark current with aria-current="page" |
| `.nav-mobile > details.nav-mobile summary + .nav-mobile__panel` | mobile menu shown under 720px |
| `.tabs / .tab / .tabpanel` | tab list, tab button (aria-selected), panel |
| `details.acc / .acc summary / .acc__body` | accordion via native details |
| `.crumbs` | breadcrumb list |
| `.pager` | pagination links, aria-current marks current |
| `.steps / li.is-current / li.is-done` | numbered steps from ordered or unordered list |

### Feedback and overlays

| class | what it does |
|---|---|
| `.alert / .alert--ok / --warn / --danger / .alert__title` | inline message with icon slot |
| `.banner` | full-bleed announcement bar |
| `.toasts / .toast / .toast__body / .toast__title / .toast__close` | toast stack in a polite live region |
| `dialog.dialog / .dialog__head / .dialog__title / .dialog__body / .dialog__foot` | modal dialog using native element |
| `.tip [data-tip]` | CSS tooltip on hover and focus |
| `details.menu / .menu__panel / .menu__item / .menu__sep` | dropdown menu, Escape to close |
| `.empty / .empty__icon` | empty state box with one action |
| `.skeleton / --text / --title / --block / --circle / --w-*` | loading placeholders |
| `.progress / .progress__bar / --ok / --warn / --danger` | progress bar with role=progressbar |

### Content

| class | what it does |
|---|---|
| `.kbd` | keyboard key cap |
| `.code / .copy-btn` | code block container and copy button |
| `:not(pre) > code` | inline code chip |
| `.quote / cite` | pull quote with attribution |
| `.pricing / .plan / .plan--featured / .plan__name / .plan__price / .plan__list` | pricing grid and parts |
| `.footer / .footer__grid / .footer__links / .footer__legal` | page footer |
| `.dl / dt / dd` | definition list grid |
| `.divider-label` | horizontal rule with centred label |

### Layout and utilities

| class | what it does |
|---|---|
| `.container` | max-width wrapper with side padding |
| `.section / .section--tight / .section--rule / .section--band / .section--flush-top / .section--flush-bottom` | vertical rhythm presets |
| `.stack / .stack--sm / .stack--lg` | vertical flex with token gap |
| `.cluster / .cluster--between / .cluster--center` | wrapping horizontal flex |
| `.grid / .grid--2 / .grid--3 / .grid--4 / .grid--auto` | 12-column and convenient grids |
| `.span-3 .span-4 .span-5 .span-6 .span-7 .span-8 .span-12` | column spans, full width under 900px |
| `.measure / .measure-sm / .measure-lg` | prose max-widths 65ch / 48ch / 75ch |
| `.rule / .rule--strong` | horizontal divider |
| `.center / .center-x` | centred text / centred block |
| `.t-display .t-h1 .t-h2 .t-h3 .t-lede .t-body .t-sm .t-xs .t-label` | type role utilities |
| `.t-mono .t-serif .t-muted .t-fg2 .t-accent .t-link` | type colour and face utilities |
| `.num .balance .pretty .uppercase .truncate .nowrap` | text helpers |
| `.sr-only / .skip-link` | screen-reader-only text and skip link |
| `.mt-* .mb-* .w-full .gap-*` | spacing helpers 1 to 8 |

## 3. Data attributes and JavaScript hooks

| hook | type | behaviour |
|---|---|---|
| `data-theme` on `<html>` | attribute | switches dark tokens where the style has a dark theme |
| `aria-busy="true"` | attribute | marks a button or block loading; `.btn[aria-busy]` shows a spinner |
| `aria-current="page"` | attribute | marks the current nav link, tab, or page in pager |
| `aria-selected` / `aria-controls` / `aria-labelledby` | attribute | tabs and panels wiring |
| `role="tablist"`, `role="tab"`, `role="tabpanel"` | attribute | tabs semantics |
| `role="tabpanel" hidden` | attribute | hides inactive panels |
| `<dialog>.showModal()` / `.close()` | method | native modal open and close; Escape free |
| `details[open]` | attribute | accordion and menu open state |
| `.is-invalid` on `.field`, `aria-invalid="true"` | attribute/class | shows `.field__error` and danger border |
| `data-label` on `td` | attribute | label shown beside value in `.table--stack` on phones |
| `data-tip` | attribute | tooltip text for `.tip` |
| `aria-valuenow` on `.progress` | attribute | current value for progressbar |

## 4. Style-specific classes

These classes are defined in the mochi section of `components.css` and carry the signature look:

| class | what it does |
|---|---|
| `.mc-hero` | soft hero section on cream with aura behind |
| `.mc-aura / .mc-aura--a / --b / --c` | blurred tint auras that drift slowly |
| `.mc-chip / .mc-chip--yuzu / --mint / --blush / --sky` | flat tinted fact pills, straight and hairline bordered |
| `.mc-chip-row` | wrapping chip group |
| `.mc-card / .mc-card--yuzu / --mint / --blush / --sky` | soft card with hairline border and layered shadow |
| `.mc-lift` | 3px straight lift and deeper shadow on hover, settles on press |
| `.mc-mark` | soft yuzu highlight bar under a keyword |
| `.mc-tabs / .mc-tab` | pill tab group with white selected state |
| `.mc-dots` | three gentle loading dots |
| `.mc-ticker / .mc-ticker__track` | quiet paper ticker strip, pauses on hover |
| `.mc-band` | dark plum closing band with yuzu button |
| `.mc-note` | yuzu tinted callout panel |

## 5. Import order

```html
<!-- 1 --> <link rel="stylesheet" href="references/tokens.css">
<!-- 2 --> <link rel="stylesheet" href="references/components.css">
<!-- 3 --> <style>/* page-specific layout only, tokens for everything else */</style>
```

Never import `components.css` before `tokens.css`; every component value resolves from a custom property. Never override a token inside a component; override it at `:root` or `[data-theme]` scope.

