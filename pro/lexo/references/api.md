# API reference · lexo

Every token variable, component class, variant and JavaScript hook in this skill. Generated from `tokens.css` and `components.css` so it cannot drift from the code. Use this page when you need the exact name of something.

## 1. CSS custom properties

### Raw theme values

| variable | value |
|---|---|
| `--le-bg` | `#08090a` |
| `--le-bg-2` | `#0b0c0e` |
| `--le-surface` | `#101113` |
| `--le-surface-2` | `#16171a` |
| `--le-overlay` | `#1c1d21` |
| `--le-ink` | `#f7f8f8` |
| `--le-ink-2` | `#b4b8c0` |
| `--le-mute` | `#8a8f98` |
| `--le-line` | `rgba(255,255,255,.08)` |
| `--le-line-strong` | `rgba(255,255,255,.14)` |
| `--le-indigo` | `#5e6ad2` |
| `--le-indigo-hi` | `#7c85e6` |
| `--le-indigo-lo` | `#3f49a8` |
| `--le-on-indigo` | `#ffffff` |
| `--le-link` | `#8b93ff` |
| `--le-ok` | `#4cb782` |
| `--le-warn` | `#f2c94c` |
| `--le-danger` | `#eb5757` |
| `--le-glow` | `rgba(94,106,210,.35)` |
| `--le-beam` | `rgba(124,133,230,.22)` |
| `--le-radius` | `8px` |
| `--le-radius-card` | `12px` |
| `--le-spring` | `cubic-bezier(.22,1,.36,1)` |

### Semantic, typography, space, layout, motion, control tokens

| variable | value |
|---|---|
| `--bg` | var(--le-bg) |
| `--bg-2` | var(--le-bg-2) |
| `--surface` | var(--le-surface) |
| `--fg` | var(--le-ink) |
| `--fg-2` | var(--le-ink-2) |
| `--muted` | var(--le-mute) |
| `--line` | var(--le-line) |
| `--line-2` | var(--le-line-strong) |
| `--accent` | var(--le-indigo) |
| `--accent-fg` | var(--le-on-indigo) |
| `--link` | var(--le-link) |
| `--ok` | var(--le-ok) |
| `--warn` | var(--le-warn) |
| `--danger` | var(--le-danger) |
| `--font-body` | "Inter", system-ui, -apple-system, "Segoe UI", sans-serif |
| `--font-display` | "Inter", system-ui, -apple-system, "Segoe UI", sans-serif |
| `--font-label` | "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `--font-mono` | "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `--font-serif` | Georgia, "Times New Roman", serif |
| `--font-ui` | "Inter", system-ui, -apple-system, "Segoe UI", sans-serif |
| `--fs-display` | clamp(2.6rem, 6.6vw, 4.4rem) |
| `--fs-h1` | clamp(2rem, 4.8vw, 3rem) |
| `--fs-h2` | clamp(1.5rem, 3vw, 2rem) |
| `--fs-h3` | 1.05rem |
| `--fs-lede` | 1.1875rem |
| `--fs-body` | .9375rem |
| `--fs-sm` | .875rem |
| `--fs-xs` | .8125rem |
| `--fs-label` | 11px |
| `--lh-body` | 1.6 |
| `--lh-head` | 1.06 |
| `--weight-display` | 600 |
| `--weight-heading` | 600 |
| `--tracking-display` | -.03em |
| `--label-transform` | uppercase |
| `--label-tracking` | .06em |
| `--sp-1` | 4px |
| `--space-section` | 96px |
| `--space-section-sm` | 56px |
| `--container` | 68rem |
| `--grid-cols` | 12 |
| `--grid-gap` | 24px |
| `--nav-h` | 56px |
| `--gutter-x` | 24px |
| `--touch-min` | 44px |
| `--dur-state` | 160ms |
| `--dur-enter` | 320ms |
| `--dur-press` | 90ms |
| `--ease-state` | ease-out |
| `--ease-enter` | cubic-bezier(.22,1,.36,1) |
| `--radius-ctl` | 8px |
| `--radius-panel` | 12px |
| `--radius-pill` | 999px |
| `--ctl-h` | 36px |
| `--btn-h` | 36px |
| `--btn-px` | 14px |
| `--btn-weight` | 500 |
| `--btn-transform` | none |
| `--btn-tracking` | 0 |
| `--btn-bg` | var(--le-indigo) |
| `--btn-hover-bg` | var(--le-indigo-hi) |
| `--btn2-bg` | rgba(255,255,255,.04) |
| `--btn2-hover-bg` | rgba(255,255,255,.08) |
| `--card-bg` | var(--le-surface) |
| `--modal-radius` | 12px |
| `--input-bg` | var(--le-surface-2) |
| `--banner-bg` | #5e6ad2 |
| `--shadow-dropdown` | 0 16px 48px rgba(0,0,0,.7) |
| `--shadow-toast` | 0 8px 28px rgba(0,0,0,.6) |
| `--shadow-dialog` | 0 24px 72px rgba(0,0,0,.8) |
| `--backdrop` | rgba(0,0,0,.7) |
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

These classes are defined in the lexo section of `components.css` and carry the signature look:

| class | what it does |
|---|---|
| `.le-nav` | sticky blurred dark nav |
| `.le-badge` | pill with indigo glowing dot |
| `.le-hero` | dark hero stage with horizon glow and grid mask |
| `.le-beams` | four rotated light beams from the top edge |
| `.le-h1` | Inter 600 display clipped white to grey |
| `.le-lede` | centred 52ch lede |
| `.le-cta` | indigo gradient button with lit top edge |
| `.le-ghost` | hairline ghost button |
| `.le-glow-card` | card with lit top hairline and hover border brighten |
| `.le-spot` | pointer-tracked indigo spotlight overlay |
| `.le-product / __bar / __grid` | live product window frame |
| `.le-side / .le-side__item` | workspace sidebar with lit active item |
| `.le-main / .le-row / .le-id` | workspace rows with mono ids |
| `.le-detail` | detail pane |
| `.le-pill` | mono status pill |
| `.le-kbd` | keycap |
| `.le-strip / __track` | fading logo strip, pauses on hover |
| `.le-grid / --3` | hairline feature grid |
| `.le-tabs / .le-tab` | compact segmented tabs |
| `.le-band` | closing band with bottom indigo glow |
| `.le-kpi` | tight display stat |
| `.le-quote` | indigo ruled quote |

## 5. Import order

```html
<!-- 1 --> <link rel="stylesheet" href="references/tokens.css">
<!-- 2 --> <link rel="stylesheet" href="references/components.css">
<!-- 3 --> <style>/* page-specific layout only, tokens for everything else */</style>
```

Never import `components.css` before `tokens.css`; every component value resolves from a custom property. Never override a token inside a component; override it at `:root` or `[data-theme]` scope.

