# API reference · stage

Every token variable, component class, variant and JavaScript hook in this skill. Generated from `tokens.css` and `components.css` so it cannot drift from the code. Use this page when you need the exact name of something.

## 1. CSS custom properties

### Raw theme values

| variable | value |
|---|---|
| `--st-bg` | `#140f2b` |
| `--st-surface` | `#1d1640` |
| `--st-surface-2` | `#261d52` |
| `--st-overlay` | `#2e2462` |
| `--st-ink` | `#f7f4ff` |
| `--st-ink-2` | `#c9c0ea` |
| `--st-mute` | `#9a8fc4` |
| `--st-line` | `rgba(255,255,255,.12)` |
| `--st-line-strong` | `rgba(255,255,255,.22)` |
| `--st-violet` | `#7c3aed` |
| `--st-violet-hi` | `#a78bfa` |
| `--st-on-violet` | `#ffffff` |
| `--st-link` | `#c4b5fd` |
| `--st-lilac` | `#e9d5ff` |
| `--st-cyan` | `#67e8f9` |
| `--st-ok` | `#4ade80` |
| `--st-warn` | `#fbbf24` |
| `--st-danger` | `#fb7185` |
| `--st-radius` | `12px` |
| `--st-radius-panel` | `20px` |
| `--st-spring` | `cubic-bezier(.34,1.56,.64,1)` |

### Semantic, typography, space, layout, motion, control tokens

| variable | value |
|---|---|
| `--bg` | var(--st-bg) |
| `--bg-2` | var(--st-surface-2) |
| `--surface` | var(--st-surface) |
| `--fg` | var(--st-ink) |
| `--fg-2` | var(--st-ink-2) |
| `--muted` | var(--st-mute) |
| `--line` | var(--st-line) |
| `--line-2` | var(--st-line-strong) |
| `--accent` | var(--st-violet) |
| `--accent-fg` | var(--st-on-violet) |
| `--link` | var(--st-link) |
| `--ok` | var(--st-ok) |
| `--warn` | var(--st-warn) |
| `--danger` | var(--st-danger) |
| `--font-body` | "Inter", system-ui, sans-serif |
| `--font-display` | "Sora", system-ui, sans-serif |
| `--font-label` | "JetBrains Mono", ui-monospace, monospace |
| `--font-mono` | "JetBrains Mono", ui-monospace, monospace |
| `--font-serif` | Georgia, serif |
| `--font-ui` | "Inter", system-ui, sans-serif |
| `--fs-display` | clamp(2.7rem, 7.2vw, 4.9rem) |
| `--fs-h1` | clamp(2.1rem, 5vw, 3.3rem) |
| `--fs-h2` | clamp(1.6rem, 3.2vw, 2.25rem) |
| `--fs-h3` | 1.15rem |
| `--fs-lede` | 1.1875rem |
| `--fs-body` | .9375rem |
| `--fs-sm` | .875rem |
| `--fs-xs` | .8125rem |
| `--fs-label` | 12px |
| `--lh-body` | 1.55 |
| `--lh-head` | 1.06 |
| `--weight-display` | 700 |
| `--weight-heading` | 700 |
| `--tracking-display` | -.03em |
| `--label-transform` | uppercase |
| `--label-tracking` | .1em |
| `--sp-1` | 4px |
| `--space-section` | 96px |
| `--space-section-sm` | 56px |
| `--container` | 70rem |
| `--grid-cols` | 12 |
| `--grid-gap` | 24px |
| `--nav-h` | 64px |
| `--gutter-x` | 24px |
| `--touch-min` | 44px |
| `--dur-state` | 160ms |
| `--dur-enter` | 320ms |
| `--dur-press` | 120ms |
| `--ease-state` | ease-out |
| `--ease-enter` | cubic-bezier(.22,1,.36,1) |
| `--radius-ctl` | 12px |
| `--radius-panel` | 20px |
| `--radius-pill` | 999px |
| `--ctl-h` | 44px |
| `--btn-h` | 44px |
| `--btn-px` | 18px |
| `--btn-weight` | 500 |
| `--btn-transform` | none |
| `--btn-tracking` | 0 |
| `--btn-bg` | var(--st-violet) |
| `--btn-hover-bg` | #6d28d9 |
| `--btn2-bg` | rgba(255,255,255,.06) |
| `--btn2-hover-bg` | rgba(255,255,255,.12) |
| `--card-bg` | var(--surface) |
| `--modal-radius` | 20px |
| `--input-bg` | var(--surface) |
| `--banner-bg` | #f7f4ff |
| `--shadow-dropdown` | 0 16px 40px rgba(15,15,20,.16) |
| `--shadow-toast` | 0 12px 30px rgba(15,15,20,.14) |
| `--shadow-dialog` | 0 28px 70px rgba(15,15,20,.24) |
| `--backdrop` | rgba(15,15,20,.5) |
| `--focus-w` | 2px |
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

These classes are defined in the stage section of `components.css` and carry the signature look:

| class | what it does |
|---|---|
| `.st-hero` | signature part defined in components.css |
| `.st-hero::before` | signature part defined in components.css |
| `.st-orb` | signature part defined in components.css |
| `.st-orb--a` | signature part defined in components.css |
| `.st-orb--b` | signature part defined in components.css |
| `.st-orb--c` | signature part defined in components.css |
| `.st-hero .container` | signature part defined in components.css |
| `.st-kicker` | signature part defined in components.css |
| `.st-kicker i` | signature part defined in components.css |
| `.st-h1` | signature part defined in components.css |
| `.st-card` | signature part defined in components.css |
| `.st-card:hover` | signature part defined in components.css |
| `.st-tag` | signature part defined in components.css |
| `.st-band` | signature part defined in components.css |
| `.st-band h2` | signature part defined in components.css |
| `.st-band .btn--primary` | signature part defined in components.css |
| `.st-band .btn--secondary` | signature part defined in components.css |
| `.st-slide` | signature part defined in components.css |
| `.st-slide > *` | signature part defined in components.css |
| `.st-ticker` | signature part defined in components.css |
| `.st-ticker__track` | signature part defined in components.css |
| `.st-ticker:hover .st-ticker__track` | signature part defined in components.css |

## 5. Import order

```html
<!-- 1 --> <link rel="stylesheet" href="references/tokens.css">
<!-- 2 --> <link rel="stylesheet" href="references/components.css">
<!-- 3 --> <style>/* page-specific layout only, tokens for everything else */</style>
```

Never import `components.css` before `tokens.css`; every component value resolves from a custom property. Never override a token inside a component; override it at `:root` or `[data-theme]` scope.

