# API reference · apple-ui

Every token variable, component class, variant and JavaScript hook in this skill. Generated from `tokens.css` and `components.css` so it cannot drift from the code. Use this page when you need the exact name of something.

## 1. CSS custom properties

### Raw theme values

| variable | value |
|---|---|
| `--ap-ground` | `#f5f5f7` |
| `--ap-surface` | `#ffffff` |
| `--ap-surface-2` | `#fbfbfd` |
| `--ap-ink` | `#1d1d1f` |
| `--ap-ink-2` | `#6e6e73` |
| `--ap-blue` | `#0071e3` |
| `--ap-blue-hover` | `#0077ed` |
| `--ap-link` | `#0066cc` |
| `--ap-line` | `#d2d2d7` |
| `--ap-ok` | `#1d7a34` |
| `--ap-warn` | `#b25000` |
| `--ap-r-card` | `18px` |
| `--ap-r-input` | `12px` |
| `--ap-r-pill` | `999px` |
| `--ap-shadow` | `0 20px 60px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.04)` |
| `--ap-ease` | `cubic-bezier(.28,.11,.32,1)` |
| `--ap-danger` | `#c4001a` |
| `--ap-on-accent` | `#ffffff` |

### Dark theme raw values (`html[data-theme="dark"]`)

| variable | value |
|---|---|
| `--ap-ground` | `#000000` |
| `--ap-surface` | `#1d1d1f` |
| `--ap-surface-2` | `#161617` |
| `--ap-ink` | `#f5f5f7` |
| `--ap-ink-2` | `#a1a1a6` |
| `--ap-blue` | `#2997ff` |
| `--ap-link` | `#2997ff` |
| `--ap-line` | `#424245` |
| `--ap-danger` | `#ff6961` |
| `--ap-ok` | `#30d158` |
| `--ap-warn` | `#ff9f0a` |
| `--ap-blue-hover` | `#147ce5` |
| `--ap-on-accent` | `#000000` |

### Semantic, typography, space, layout, motion, control tokens

| variable | value |
|---|---|
| `--bg` | var(--ap-ground) |
| `--bg-2` | var(--ap-surface-2) |
| `--surface` | var(--ap-surface) |
| `--fg` | var(--ap-ink) |
| `--fg-2` | var(--ap-ink-2) |
| `--muted` | var(--ap-ink-2) |
| `--line` | var(--ap-line) |
| `--line-2` | var(--ap-line) |
| `--accent` | var(--ap-blue) |
| `--accent-fg` | var(--ap-on-accent) |
| `--link` | var(--ap-link) |
| `--ok` | var(--ap-ok) |
| `--warn` | var(--ap-warn) |
| `--danger` | var(--ap-danger) |
| `--font-body` | -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif |
| `--font-display` | -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Inter, Arial, sans-serif |
| `--font-label` | -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif |
| `--font-mono` | ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `--font-serif` | New York, Georgia, serif |
| `--font-ui` | -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, Arial, sans-serif |
| `--fs-display` | clamp(2.75rem, 7.5vw, 4.75rem) |
| `--fs-h1` | clamp(2.25rem, 5.5vw, 3.5rem) |
| `--fs-h2` | clamp(1.75rem, 4vw, 2.5rem) |
| `--fs-h3` | 1.25rem |
| `--fs-lede` | 1.25rem |
| `--fs-body` | 1.0625rem |
| `--fs-sm` | .875rem |
| `--fs-xs` | .75rem |
| `--fs-label` | 12px |
| `--lh-body` | 1.47 |
| `--lh-head` | 1.08 |
| `--weight-display` | 600 |
| `--weight-heading` | 600 |
| `--tracking-display` | -.035em |
| `--label-transform` | none |
| `--label-tracking` | 0 |
| `--sp-1` | 4px |
| `--space-section` | 104px |
| `--space-section-sm` | 64px |
| `--container` | 64rem |
| `--grid-cols` | 12 |
| `--grid-gap` | 20px |
| `--nav-h` | 52px |
| `--gutter-x` | 24px |
| `--touch-min` | 44px |
| `--dur-state` | 200ms |
| `--dur-enter` | 700ms |
| `--dur-press` | 100ms |
| `--ease-state` | ease-out |
| `--ease-enter` | cubic-bezier(.28,.11,.32,1) |
| `--radius-ctl` | 999px |
| `--radius-panel` | 18px |
| `--radius-pill` | 999px |
| `--ctl-h` | 44px |
| `--btn-h` | 44px |
| `--btn-px` | 22px |
| `--btn-weight` | 500 |
| `--btn-transform` | none |
| `--btn-tracking` | 0 |
| `--btn-bg` | var(--ap-blue) |
| `--btn-hover-bg` | var(--ap-blue-hover) |
| `--btn2-bg` | transparent |
| `--btn2-hover-bg` | var(--surface) |
| `--card-bg` | var(--ap-surface) |
| `--modal-radius` | 18px |
| `--input-bg` | var(--ap-surface) |
| `--banner-bg` | #1d1d1f |
| `--shadow-dropdown` | 0 12px 32px rgba(0,0,0,.14) |
| `--shadow-toast` | 0 10px 30px rgba(0,0,0,.14) |
| `--shadow-dialog` | 0 24px 64px rgba(0,0,0,.24) |
| `--backdrop` | rgba(0,0,0,.45) |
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

These classes are defined in the apple-ui section of `components.css` and carry the signature look:

| class | what it does |
|---|---|
| `.nav--frost` | frosted sticky pill nav with 20px blur |
| `.hero-center` | centred hero stage with display headline and pill CTA row |
| `.product-card` | white card with 18px radius and the soft product shadow |
| `.spec-strip` | three quiet centred facts |
| `.pill-row` | row of rounded chips |
| `.rise` | one-time 16px rise reveal, disabled under reduced motion |

## 5. Import order

```html
<!-- 1 --> <link rel="stylesheet" href="references/tokens.css">
<!-- 2 --> <link rel="stylesheet" href="references/components.css">
<!-- 3 --> <style>/* page-specific layout only, tokens for everything else */</style>
```

Never import `components.css` before `tokens.css`; every component value resolves from a custom property. Never override a token inside a component; override it at `:root` or `[data-theme]` scope.

