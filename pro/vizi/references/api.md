# API reference · vizi

Every token variable, component class, variant and JavaScript hook in this skill. Generated from `tokens.css` and `components.css` so it cannot drift from the code. Use this page when you need the exact name of something.

## 1. CSS custom properties

### Raw theme values

| variable | value |
|---|---|
| `--vz-bg` | `#fafafa` |
| `--vz-surface` | `#ffffff` |
| `--vz-surface-2` | `#f4f4f5` |
| `--vz-ink` | `#0a0a0a` |
| `--vz-ink-2` | `#52525b` |
| `--vz-mute` | `#6b6b73` |
| `--vz-line` | `rgba(10,10,10,.08)` |
| `--vz-line-strong` | `rgba(10,10,10,.16)` |
| `--vz-chili-50` | `#fff1ef` |
| `--vz-chili-300` | `#ff8a73` |
| `--vz-chili-500` | `#cd1c18` |
| `--vz-chili-600` | `#a91512` |
| `--vz-chili-800` | `#6a0d0e` |
| `--vz-on-accent` | `#ffffff` |
| `--vz-link` | `#b31613` |
| `--vz-ok` | `#15803d` |
| `--vz-warn` | `#b45309` |
| `--vz-danger` | `#cd1c18` |
| `--vz-pattern` | `rgba(10,10,10,.07)` |
| `--vz-radius` | `10px` |
| `--vz-radius-card` | `16px` |
| `--vz-spring` | `cubic-bezier(.22,1,.36,1)` |

### Dark theme raw values (`html[data-theme="dark"]`)

| variable | value |
|---|---|
| `--vz-bg` | `#0a0a0b` |
| `--vz-surface` | `#111113` |
| `--vz-surface-2` | `#18181b` |
| `--vz-ink` | `#f5f5f6` |
| `--vz-ink-2` | `#a1a1aa` |
| `--vz-mute` | `#8f8f99` |
| `--vz-line` | `rgba(255,255,255,.08)` |
| `--vz-line-strong` | `rgba(255,255,255,.14)` |
| `--vz-chili-50` | `#2a1110` |
| `--vz-chili-300` | `#ff8a73` |
| `--vz-chili-500` | `#ff8a73` |
| `--vz-chili-600` | `#ffb4a6` |
| `--vz-chili-800` | `#ffd2c9` |
| `--vz-on-accent` | `#0a0a0b` |
| `--vz-link` | `#ff8a73` |
| `--vz-ok` | `#4ade80` |
| `--vz-warn` | `#fbbf24` |
| `--vz-danger` | `#ff6b6b` |
| `--vz-pattern` | `rgba(255,255,255,.06)` |

### Semantic, typography, space, layout, motion, control tokens

| variable | value |
|---|---|
| `--bg` | var(--vz-bg) |
| `--bg-2` | var(--vz-surface-2) |
| `--surface` | var(--vz-surface) |
| `--fg` | var(--vz-ink) |
| `--fg-2` | var(--vz-ink-2) |
| `--muted` | var(--vz-mute) |
| `--line` | var(--vz-line) |
| `--line-2` | var(--vz-line-strong) |
| `--accent` | var(--vz-chili-500) |
| `--accent-fg` | var(--vz-on-accent) |
| `--link` | var(--vz-link) |
| `--ok` | var(--vz-ok) |
| `--warn` | var(--vz-warn) |
| `--danger` | var(--vz-danger) |
| `--font-body` | "Satoshi", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| `--font-display` | "Cabinet Grotesk", "Satoshi", system-ui, sans-serif |
| `--font-label` | "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `--font-mono` | "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `--font-serif` | Georgia, "Times New Roman", serif |
| `--font-ui` | "Satoshi", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| `--fs-display` | clamp(2.8rem, 7.2vw, 5rem) |
| `--fs-h1` | clamp(2.2rem, 5vw, 3.4rem) |
| `--fs-h2` | clamp(1.6rem, 3.2vw, 2.25rem) |
| `--fs-h3` | 1.125rem |
| `--fs-lede` | 1.1875rem |
| `--fs-body` | 1rem |
| `--fs-sm` | .875rem |
| `--fs-xs` | .8125rem |
| `--fs-label` | 12px |
| `--lh-body` | 1.6 |
| `--lh-head` | 1.02 |
| `--weight-display` | 700 |
| `--weight-heading` | 700 |
| `--tracking-display` | -.04em |
| `--label-transform` | uppercase |
| `--label-tracking` | .08em |
| `--sp-1` | 4px |
| `--space-section` | 104px |
| `--space-section-sm` | 64px |
| `--container` | 72rem |
| `--grid-cols` | 12 |
| `--grid-gap` | 24px |
| `--nav-h` | 64px |
| `--gutter-x` | 24px |
| `--touch-min` | 44px |
| `--dur-state` | 200ms |
| `--dur-enter` | 420ms |
| `--dur-press` | 120ms |
| `--ease-state` | ease-out |
| `--ease-enter` | cubic-bezier(.22,1,.36,1) |
| `--radius-ctl` | 10px |
| `--radius-panel` | 16px |
| `--radius-pill` | 999px |
| `--ctl-h` | 40px |
| `--btn-h` | 40px |
| `--btn-px` | 16px |
| `--btn-weight` | 500 |
| `--btn-transform` | none |
| `--btn-tracking` | 0 |
| `--btn-bg` | var(--vz-ink) |
| `--btn-hover-bg` | var(--vz-ink) |
| `--btn2-bg` | var(--surface) |
| `--btn2-hover-bg` | var(--vz-surface-2) |
| `--card-bg` | var(--surface) |
| `--modal-radius` | 16px |
| `--input-bg` | var(--surface) |
| `--banner-bg` | #0a0a0b |
| `--shadow-dropdown` | 0 12px 32px rgba(10,10,10,.14) |
| `--shadow-toast` | 0 10px 28px rgba(10,10,10,.14) |
| `--shadow-dialog` | 0 24px 64px rgba(10,10,10,.24) |
| `--backdrop` | rgba(10,10,10,.5) |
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

These classes are defined in the vizi section of `components.css` and carry the signature look:

| class | what it does |
|---|---|
| `.vz-nav` | sticky blurred nav with hairline bottom |
| `.vz-eyebrow` | mono uppercase label with red dot |
| `.vz-hero` | grid-masked hero with one red radial glow |
| `.vz-h1` | Cabinet Grotesk 700 display at -0.04em |
| `.vz-shimmer` | slow gradient shimmer clipped to text |
| `.vz-glow-card` | card with pointer-tracked red rim and soft inner glow |
| `.vz-bento / .vz-bento__cell / --wide / --half / --full / --tint / --accent` | 12-column bento grid and cells |
| `.vz-terminal / __bar / __body` | dark terminal window with mono output |
| `.vz-pill` | mono outline pill with optional red dot |
| `.vz-band` | always-dark closing band with red glow |
| `.vz-marquee / __track` | fading logo strip, pauses on hover |
| `.vz-kpi` | mono tabular stat figure |
| `.vz-tabs / .vz-tab` | segmented control on surface-2 |
| `.vz-app / __bar / __body` | browser mock frame |
| `.vz-tick` | tick list with red check marks |
| `.vz-stat-row` | hairline-divided stat cells |
| `.vz-dots` | dot pattern background |
| `.vz-avatar-row` | overlapping avatar row |

## 5. Import order

```html
<!-- 1 --> <link rel="stylesheet" href="references/tokens.css">
<!-- 2 --> <link rel="stylesheet" href="references/components.css">
<!-- 3 --> <style>/* page-specific layout only, tokens for everything else */</style>
```

Never import `components.css` before `tokens.css`; every component value resolves from a custom property. Never override a token inside a component; override it at `:root` or `[data-theme]` scope.

