# Token atlas · mapping a publication onto the editorial token sheet

The style has one token sheet (`tokens.css`) and one rule about it: **components read semantic tokens, never raw values**. When a publication has its own colours or typefaces, you map their roles onto the semantic layer; you do not paste a second token sheet and you do not edit the first.

This atlas is the working procedure: how to read the sheet, how to derive a publication's override, how to measure contrast on the result, and how to check a page for token drift.

---

## 1. The three layers of a token

```
raw palette        --ed-paper  --ed-ink  --ed-accent  (+ radii, easing, faces)
   ↓
semantic aliases   --bg  --fg  --fg-2  --muted  --line  --accent  --ok  --warn  --danger
   ↓
components         .card{background:var(--card-bg)}  .btn{background:var(--btn-bg)}
```

| layer | who reads it | may a page use it? |
|---|---|---|
| raw (`--ed-*`) | tokens.css itself and the two or three places that need a literal | rarely; a publication's override block only |
| semantic (`--bg`, `--fg`, `--accent`…) | every page and every component | yes, always |
| component (`--card-bg`, `--btn-h`, `--input-border`) | components.css | override to restyle a component, never to hard-code a colour |

The rule that follows: a page never writes `var(--ed-ink)`; it writes `var(--fg)`. If you find `--ed-` in a page style block, that is token drift.

---

## 2. The full semantic token list

| role | token | editorial default | what it controls |
|---|---|---|---|
| ground | `--bg` | paper | page background, card backgrounds of quiet cards |
| tonal panel | `--bg-2` | paper-2 | `.panel`, `.card`, hover fills, input disabled |
| raised surface | `--surface` | paper-2 | dialogs, menus, toasts |
| primary text | `--fg` | ink | headlines, body, input text |
| secondary text | `--fg-2` | ink-2 | decks, card body, captions on panels |
| muted | `--muted` | mute | bylines, meta, captions, table headers |
| hairline | `--line` | rule | list rows, table rows, card borders |
| strong rule | `--line-2` | ink | running head, section rules, rails |
| accent | `--accent` | crimson | rubrics, links, one action, current markers |
| on-accent text | `--accent-fg` | paper | text on an accent fill |
| link | `--link` | accent | inline links (can be ink for a quieter publication) |
| status ok | `--ok` | green | paid, open, ready |
| status warn | `--warn` | ochre | pending, copy edit |
| status danger | `--danger` | dark red | errors, cancelled, closed |

| size token | default | note |
|---|---|---|
| `--fs-display` | clamp(2.6rem, 6vw, 4.6rem) | one per page |
| `--fs-h1` | clamp(2.4rem, 5.2vw, 3.6rem) | article headline |
| `--fs-h2` | 2rem | section heading |
| `--fs-h3` | 1.125rem | card and review titles |
| `--fs-lede` | 1.25rem | deck |
| `--fs-body` | 1.125rem | body, inputs |
| `--fs-sm` | 1rem | secondary |
| `--fs-xs` | .8125rem | captions, meta |
| `--fs-label` | 12px | uppercase labels |

| shape and motion | token | default |
|---|---|---|
| control radius | `--radius-ctl` | 2px |
| panel radius | `--radius-panel` | 2px |
| badge radius | `--badge-radius` | 2px |
| state duration | `--dur-state` | 150ms |
| enter duration | `--dur-enter` | 450ms |
| press duration | `--dur-press` | 100ms |
| enter easing | `--ease-enter` | cubic-bezier(.22,1,.36,1) |
| control height | `--ctl-h`, `--btn-h` | 44px |
| touch target | `--touch-min` | 44px |

---

## 3. Deriving a publication's override

A publication with its own palette writes **one block**, after `tokens.css` and before its page styles. It overrides semantic tokens only. It never overrides a component's class.

```css
/* publication: The Bellwether · evening paper, slightly cooler paper */
:root{
  --bg:#f4f1ea;          /* newsprint, cooler than the default */
  --bg-2:#eae5da;
  --surface:#eae5da;
  --fg:#141414;          /* ink, not pure black */
  --fg-2:#3b3833;
  --muted:#625d55;
  --line:#d3cbc0;
  --line-2:#141414;
  --accent:#a5211a;      /* a slightly deeper crimson */
  --accent-fg:#f4f1ea;
  --link:#a5211a;
  --ok:#2c6449;
  --warn:#775a18;
  --danger:#84190f;
}
```

Six rules for the override block:

1. **Same token names.** Do not invent `--brand-red`; map to `--accent`.
2. **Every colour in the block is measured.** Pair each new value with what it sits on and record the ratio in a comment.
3. **No new radius values.** If the publication wants 4px corners, this is the wrong style.
4. **No shadow tokens.** `--card-shadow` stays `none`.
5. **No dark mode.** There is no `prefers-color-scheme: dark` block and no `data-theme` switch in this style.
6. **The override is one file or one block.** If it is spread across three page stylesheets, the next person cannot find it.

### 3.1 Measuring a new palette before writing it

```js
/* contrast check: paste in the console while choosing values */
function lum(hex){
  const v = hex.replace('#','').match(/../g).map((h) => parseInt(h,16)/255)
    .map((c) => c <= 0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4));
  return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2];
}
function ratio(a,b){ const A = lum(a), B = lum(b); const hi = Math.max(A,B), lo = Math.min(A,B); return (hi+0.05)/(lo+0.05); }
const pairs = [
  ['#141414','#f4f1ea','ink on paper'], ['#3b3833','#f4f1ea','ink-2 on paper'],
  ['#625d55','#f4f1ea','mute on paper'], ['#625d55','#eae5da','mute on panel'],
  ['#a5211a','#f4f1ea','accent on paper'], ['#a5211a','#eae5da','accent on panel'],
  ['#2c6449','#f4f1ea','ok on paper'], ['#775a18','#f4f1ea','warn on paper'],
  ['#84190f','#f4f1ea','danger on paper']
];
console.table(pairs.map(([fg,bg,name]) => ({ pair: name, ratio: +ratio(fg,bg).toFixed(2), passBody: ratio(fg,bg) >= 4.5 })));
```

Floors: 4.5:1 for body text, 3:1 for large text (24px or 19px bold) and for non-text UI boundaries (focus ring, input border, status dot against its background), 7:1 where you can get it for body.

---

## 4. Token families and what they are for

### 4.1 Surfaces

| token | where it appears | notes |
|---|---|---|
| `--bg` | body background, quiet cards, inputs | the page's ground; one value only |
| `--bg-2` | `.panel`, `.card`, `.banner`-free zones, table row hover, disabled inputs | the tonal panel; must be within 6% lightness of `--bg` |
| `--surface` | dialog, toast, dropdown menus, popovers | a floating surface: same tone as `--bg-2`, separated by a 1px `--line-2` border |

Three surfaces, no fourth. A page that needs a "white card on the paper" is using a shadow substitute; the style uses a rule and a panel.

### 4.2 Text tones

| token | content | contrast floor |
|---|---|---|
| `--fg` | headlines, body, table cells, input text | 7:1 |
| `--fg-2` | decks, card body, captions on panels, block quote text | 4.5:1 |
| `--muted` | bylines, meta, table headers, hints, folios, footers | 4.5:1 at 13px+; 4.9:1 on panels is fine at 16px and up |
| `--accent` | rubrics, links, figure numbers, current markers | 4.5:1 |
| `--link` | inline links | same as accent, or ink for quieter publications |

### 4.3 Rules and lines

| token | weight | job |
|---|---|---|
| `--line` | 1px | hairline: list rows, table rows, card border, accordion |
| `--line-2` | 1px | strong: running head underline, rail divider, section top rule (often as a 2px border) |
| `--accent` | 2px | current state: active tab, current step, progress fill |

### 4.4 Status

| token | word it carries | never |
|---|---|---|
| `--ok` | Paid, Open, Ready | a dot alone |
| `--warn` | Pending, Copy edit, Holding | a yellow fill behind text at 12px |
| `--danger` | Cancelled, Closed, Error | a red button for a non-destructive action |

### 4.5 Space

| token | px | use |
|---|---|---|
| `--sp-1` | 4 | icon gap |
| `--sp-2` | 8 | label to heading, caption to figure |
| `--sp-3` | 12 | heading to deck, tight block gap |
| `--sp-4` | 16 | paragraph gap, card padding on phones |
| `--sp-5` | 24 | block gap, card padding, column gutter |
| `--sp-6` | 32 | figure gap, well padding to rail |
| `--sp-7` | 48 | sub-section |
| `--sp-8` | 64 | large section |
| `--sp-9` | 96 | section desktop |
| `--sp-10` | 128 | hero, rare |

### 4.6 Motion

`--dur-press` 100ms, `--dur-state` 150ms, `--dur-enter` 450ms; `--ease-state` ease-out, `--ease-enter` cubic-bezier(.22,1,.36,1). No token for a bounce, because there is no bounce.

---

## 5. Component tokens worth overriding

| component token | default | override it when |
|---|---|---|
| `--btn-bg`, `--btn-fg`, `--btn-border` | ink on paper | a publication wants the quiet button as its default |
| `--btn-hover-bg`, `--btn-hover-fg` | accent on paper | the accent is reserved for links |
| `--btn2-border` | 1px ink | a lighter secondary button, `1px var(--line)` |
| `--card-bg`, `--card-border` | paper-2, 1px `--line` | cards become `.card--quiet` on paper |
| `--card-shadow` | none | never |
| `--input-border` | `--line-2` | a publication with a lighter input line |
| `--focus-w`, `--focus-offset` | 2px, 2px | zoom-heavy contexts: 3px |
| `--banner-bg`, `--banner-fg` | ink on paper | always inverted, never crimson |
| `--backdrop` | rgba(17,17,17,.5) | a lighter backdrop for dialogs |
| `--nav-h` | 72px | a publication with a taller nameplate |

```css
/* a quieter publication: ink buttons, lighter secondaries, cards on paper */
:root{
  --btn-hover-bg:var(--fg-2);
  --btn2-border:1px solid var(--line);
  --card-bg:var(--bg);
}
```

Each override should be one line with a reason in a comment above it. A block of thirty overrides means the publication wants a different style, not this one.

---

## 6. What may never be a token override

| never | why |
|---|---|
| `--radius-*` above 2px | the style's ceiling is 2px |
| `--card-shadow` other than none | shadows are banned |
| a gradient in any colour token | gradients are banned |
| a `prefers-color-scheme: dark` block | editorial has no dark mode |
| a new typeface outside the three roles | display, serif, label — one each |
| a font weight outside 400/500/600/700/900 | each extra weight is a download |
| a spacing token not on the 4px scale | rhythm breaks silently |
| a new breakpoint | media queries are literal 640, 720, 900, 1200 |
| a colour that fails 4.5:1 on its ground | measured before written |
| rgb/hsl values mixed into the palette | one notation: hex, lower case |

---

## 7. Token drift: what to look for in a review

```sh
# raw palette leaking into a page style block
grep -rn "var(--ed-" examples/ references/*.html 2>/dev/null | grep -v tokens.css
# raw hex in a page (outside the palette)
grep -rnE "#[0-9a-fA-F]{3,8}\b" examples/extra/ 2>/dev/null | grep -v "tokens.css"
# the style's banned values
grep -rnE "box-shadow|gradient|backdrop-filter|text-align:justify|prefers-color-scheme: dark" examples/extra/ 2>/dev/null
```

| drift | looks like | fix |
|---|---|---|
| raw palette in a page | `color:var(--ed-ink-2)` | `color:var(--fg-2)` |
| raw hex in an inline style | `style="background:#efe9dd"` | `style="background:var(--bg-2)"` |
| a hard-coded radius | `border-radius:6px` | `var(--radius-ctl)` |
| a hard-coded pixel font size | `font-size:19px` | the nearest `--fs-*` |
| a hard-coded duration | `transition:all .2s` | `var(--dur-state) var(--ease-state)` |
| a hard-coded colour in SVG | `fill="#b3261e"` | `fill="var(--accent)"` or `currentColor` |
| a shadow writ large | `box-shadow:0 2px 8px rgba(...)` | `1px solid var(--line)` |
| a status colour without a word | a red dot | `.status` with a word |

---

## 8. Deriving a print-friendly variant

Print loses the tonal panels and the hover states. What survives is the ink, the rules and the type.

```css
@media print{
  :root{--bg:#f7f4ee;--fg:#111111;--line:#d8d0c4;--line-2:#111111}
  .panel{background:transparent;border:1px solid var(--line)}
  .card{background:transparent}
  a[href^="http"]::after{content:" (" attr(href) ")";font-family:var(--font-label);font-size:8pt;color:var(--fg-2)}
}
```

Print rules: a panel keeps its border and loses its fill; a link prints its URL; a button is removed (there is nothing to press); the folio and running head stay; the accent prints in grayscale as a darker grey — check it.

---

## 9. Versioning a token sheet

| change | version bump | who needs to know |
|---|---|---|
| a value changes and contrast shifts | minor | every page using the accent |
| a token is renamed | major | every page and component |
| a token is added with a default that matches the style | minor | nobody |
| a component token is removed | major | any page that overrode it |
| the breakpoints change | major | every responsive rule |

A token sheet that is edited in place without a version bump is the reason two pages built a month apart look different. Record the change in a three-line comment at the top of the override block:

```css
/* 2027-04-12 · brightened --ok from #2c6449 to #2f6b4f for 4.9:1 on panel.
   reason: status words in tables at 13px. checked with scripts/contrast.mjs. */
```

---

## 10. Token checklist before a page ships

| check | pass |
|---|---|
| the page uses semantic tokens only (`--bg`, `--fg`, `--accent`…) | yes |
| no raw hex in inline styles or `<style>` blocks | yes |
| no radius above 2px | yes |
| no shadow, gradient, backdrop blur | yes |
| no dark mode block | yes |
| contrast measured for every text pair on the page | yes |
| every override has a one-line reason | yes |
| spacing on the 4px scale | yes |
| font sizes from the `--fs-*` scale | yes |
| motion durations from `--dur-*` | yes |
| SVG uses `currentColor` or `var(--accent)` | yes |
| print stylesheet still works after the overrides | yes |
| `node scripts/contrast.mjs` exits 0 | yes |
