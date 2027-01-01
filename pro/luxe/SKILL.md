---
name: syahi-luxe
description: Build interfaces in the luxe style: an atelier page, not a storefront; things are scarce, so the page waits. Use when the user asks for a luxe look, or a brief matches an atelier page. Covers tokens, 27 reference files, 13 full example pages, and verify scripts.
version: 4.0.0
tier: free
license: MIT
---

# luxe · a complete UI style skill

**Tier:** free · **Use it when:** premium services, ateliers, hospitality, jewellery, private clinics and portfolios that want restraint and space.

> an atelier page, not a storefront; things are scarce, so the page waits. Every value in this skill comes from one token sheet, components read only semantic tokens, and every page ships with a contrast check and a screenshot pass. Built after reading docs from 1,092 public design-skill repositories (1,939 analysable files), distilled into rules you can check on a rendered page.

## 1. What this style is

- ivory #f6f1e7 is the ground, never white; panels are #efe7d8 and the closing band is deep green #14342b.
- antique gold #b08d57 is a hairline and ornament colour: never a fill, never body text.
- Cormorant Garamond does the talking at 400 weight for display and body; Inter only for 10.5px letterspaced labels.
- centred and symmetrical: hero, section heads and closing are centred, body blocks sit centred inside a narrow measure.
- whitespace is the product: 120 to 160px between sections, one idea per screen.
- one italic word inside a display headline is the only emphasis allowed, never accent-coloured.
- radius is 2px at most; no shadows on panels; separation is hairlines and tonal ivory.
- one filled or outlined button visible per screen, plus one underlined text link.
- there is no dark mode; the deep green band is the dark moment of the page.
- motion is a slow fade, never a bounce; the page behaves like it has nothing to prove.

### What it is not

- not use pure white as a ground or a card fill.
- not fill any surface with gold or put gold text at small sizes.
- not use Inter or a system sans for headlines.
- not centre body paragraphs; centre the block, keep text flush left.
- not add rounded cards above 2px, shadows or gradients.
- not invent a dark theme or a neon accent.
- not use bold weights on Cormorant; stay at 400 and 500.
- not use emoji, stock handshake photos or exclamation marks.

## 2. When to reach for it

| brief looks like | use this skill | closer alternative |
|---|---|---|
| premium services, ateliers, hospitality, jewellery, private clinics and portfolios that want restraint and space | yes: luxe | editorial for a magazine layout, apple-ui for a product launch |
| a brand with its own tokens and components | use this style's roles mapped onto theirs | do not paste a second token sheet |
| an internal tool for one team | fine if density matters more than marketing | keep the existing library if one exists |

## 3. The four-line plan (write before any markup)

Every job starts by writing these four lines in the reply, in this order. They take thirty seconds and stop default-looking pages.

```
colour   ground --lx-ivory · surface --lx-ivory-2 · accent --lx-gold-ink (one action rule)
type     display "Cormorant Garamond" / body "Cormorant Garamond" · scale from tokens.css
layout   12 columns, 70rem container, 32px gap, 144px sections
signature Cormorant italics are for one word in a display line or for the lede
```

Then build top to bottom: nav, hero (the one bold moment), proof, body sections, closing action, footer. Spend the boldness on the hero and keep the rest quiet.

## 4. Load order

Read files in this order so the context stays small:

1. `references/tokens.css`: the names you will type. Never write a raw hex after this.
2. `references/components.css`: what already exists; prefer a component to new CSS.
3. `references/colours.md` + `references/typography.md`: the two decisions the eye reads first.
4. `references/layout.md` + `references/motion.md`: structure and movement.
5. `references/components.md` or `references/patterns.html`: the exact markup of the parts you need.
6. `references/rules.md` + `references/checklist.md`: what will be checked before you finish.
7. `examples/`: copy a whole page as the starting skeleton rather than inventing structure.

Open only what the job needs. A single settings card does not need the pages doc or the prompts file.

## 5. Tokens at a glance

| role | variable | style value |
|---|---|---|
| ground | `--bg` | `--lx-ivory` → `#f6f1e7` |
| panel | `--bg-2` | `--lx-ivory-2` |
| raised surface | `--surface` | `--lx-ivory-2` |
| text | `--fg` | `--lx-ink` |
| secondary text | `--fg-2` | `--lx-ink-2` |
| muted | `--muted` | `--lx-mute` |
| lines | `--line`, `--line-2` | `--lx-rule`, `--lx-gold` |
| accent | `--accent` | `--lx-gold-ink` → `#7a5c31` |
| text on accent | `--accent-fg` | `--lx-ivory` |
| link | `--link` | `--lx-gold-ink` |
| status | `--ok`, `--warn`, `--danger` | `#2f6b4f`, `#7d5f1a`, `#8a2f23` |

Typography, space, radii, shadows, motion durations, z-index and control sizes are all in `references/tokens.css` and listed in `references/api.md`. Breakpoints are literal 640px, 900px, 1200px because custom properties do not work in media queries.

## 6. Signature parts

The shared library builds ordinary pages. These parts make a page unmistakably this style; use one per screen:

- `.atelier-grid`
- `.green-band`
- `.luxe-head`
- `.luxe-label`
- `.luxe-table`
- `.ornament`

The exact markup is in `references/components.md` (section on signature classes), `references/patterns.html` and the landing example.

## 7. Components quick reference

| need | class | notes |
|---|---|---|
| page container | `.container` | max width and 24px side padding |
| section spacing | `.section / .section-sm` | vertical rhythm tokens |
| section heading block | `.section-head` | label, h2, lede |
| button | `.btn .btn--primary / --secondary / --quiet / --danger` | one primary per view |
| field | `.field .field__label .input .field__hint .field__error` | label above, error below |
| card | `.card .card__head .card__body .card__foot` | one idea per card |
| table | `.table-wrap > .table` | scoped headers, .num right aligned |
| status | `.status > .dot` | word carries the meaning |
| alert | `.alert .alert--ok/--warn/--danger` | in flow, never floating |
| toast | `.toast` | role=status, auto-dismiss |
| dialog | `dialog.dialog` | native element, showModal |
| tabs | `.tabs > .tab + .tabpanel` | aria-selected and hidden |
| accordion | `details.acc > summary` | native, no script |
| empty state | `.empty` | one sentence, one action |
| pricing | `.pricing > .plan` | one --featured |
| stat strip | `.facts > .fact or .stat-row` | real numbers only |

## 8. Page recipes

Full recipes with wireframes are in `references/pages.md`; copyable sections in `references/recipes.md`; working pages in `examples/`.

| page | sections in order | example |
|---|---|---|
| landing | nav vision, hero with one action, signature part, proof strip, three features, steps, invoice table, pricing summary, FAQ, closing band, footer | `examples/landing.html` |
| pricing | nav, title and lede, three plans, comparison table, two notes, FAQ, closing band | `examples/pricing.html` |
| dashboard | nav, greeting, four stats, sidebar, needs-attention table, activity list, usage meter | `examples/dashboard.html` |
| docs | nav, breadcrumb, two-column with toc, code blocks, field table, callouts | `examples/docs.html` |
| article | nav, label, display title, deck, byline, body with drop cap, pullquote, facts strip | `examples/article.html` |
| auth | brand, centred card, email and optional password with error, helper buttons | `examples/signin.html` |
| settings | nav, title, tabs, form panel, secondary panels, danger zone, toast | `examples/settings.html` |
| error | nav, 404 label, plain headline, two actions, useful links | `examples/404.html` |

## 9. Voice

Formal, restrained, spare. No contractions in headlines, no exclamation marks, no urgency. Say less than you could.

| instead of | write |
|---|---|
| Supercharge your workflow! | invoices, attended to. |
| Get Started | Send your first invoice |
| Oops! Something went wrong. | The reminder was not sent. Check the address. |
| No data yet. | No invoices yet. The first one will appear here. |
| Unlock seamless payments | Three reminders, then silence. |
| Deal of the day! | Free for three clients. |
| Loading... | Loading your invoices… |
| Error 500 | This page is unavailable. Reload to try again. |

More in `references/voice.md`.

## 10. Motion

- state change 240ms · enter 650ms · press 160ms
- curves: ease-out (state), cubic-bezier(.22,1,.36,1) (enter)
- everything sits inside `@media (prefers-reduced-motion: no-preference)` or is switched off by it
- hover lift is 2px at most; no parallax on product UI; no animation on page load except one entrance for the hero

Patterns and code in `references/motion.md`.

## 11. Accessibility floor

- gold #b08d57 on ivory is 2.75:1: ornament and large-size flourish only, never text
- small gold text uses gold-ink #7a5c31 on ivory, or #c9a66b on deep green
- Cormorant at 19px is the minimum body size; never shrink it below 16px
- the deep green band needs ivory text at 4.5:1 or better, which it has at 11.99:1
- focus ring is 2px gold-ink at 3px offset on ivory, and 2px ivory on deep green
- focus ring: `outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset)` on `:focus-visible`
- targets at least 44px on mobile; labels always above inputs; errors wired with aria-describedby

Full notes in `references/accessibility.md`.

## 12. Build and verify procedure

Copy this loop for every page:

1. Write the four-line plan.
2. Create the page from the closest example in `examples/` or run `node scripts/scaffold.mjs out.html landing --title "Product"`.
3. Build the sections; use existing components first; add CSS only from tokens.
4. Run `node scripts/contrast.mjs` and keep exit code 0.
5. Run `node scripts/validate.mjs examples/landing.html` on each page you touched.
6. Screenshot at 1280, 768, 390 and 320 wide. Look at every screenshot.
7. Tab through the page; toggle reduced motion; check 200% zoom.
8. Reply with files changed, what was verified, and anything left unchecked.

`scripts/validate.mjs` checks for banned patterns, raw hex outside the palette, missing alt text, buttons without type, onclick handlers on non-interactive elements, placeholder-only inputs and missing reduced-motion or focus styles. Treat every error as a bug, not a suggestion.

## 13. Never ship

- use pure white as a ground or a card fill
- fill any surface with gold or put gold text at small sizes
- use Inter or a system sans for headlines
- centre body paragraphs; centre the block, keep text flush left
- add rounded cards above 2px, shadows or gradients
- invent a dark theme or a neon accent
- use bold weights on Cormorant; stay at 400 and 500
- use emoji, stock handshake photos or exclamation marks
- lorem ipsum, John Doe, Acme, fake logos, invented testimonials or telemetry
- purple-to-pink gradients on buttons or text, emoji as bullet icons
- three identical soft cards as the whole feature section
- a disabled button with no visible reason
- inline styles for colour, radius or shadow
- a page you did not screenshot

## 14. Files in this skill

| file | what it is for |
|---|---|
| `references/tokens.css` | the complete token sheet; import before components |
| `references/components.css` | shared components plus the style signature parts |
| `references/tokens.json` | machine readable export for scripts |
| `references/colours.md` | palette, semantic aliases, measured contrast tables |
| `references/typography.md` | faces, scale, clamp resolution, micro-typography |
| `references/layout.md` | grid, spacing, breakpoints, wireframes |
| `references/motion.md` | durations, curves, ten motion patterns |
| `references/accessibility.md` | keyboard, contrast, forms, screen reader notes |
| `references/voice.md` | tone rules and 12 before/after rewrites |
| `references/states.md` | eight states for the twelve core components |
| `references/pages.md` | eight page recipes with wireframes |
| `references/cookbook.md` | 24 copy-paste blocks |
| `references/components.md` | every component with markup and rules |
| `references/rules.md` | numbered rulebook, checkable on a rendered page |
| `references/recipes.md` | twelve full HTML section recipes |
| `references/prompts.md` | twenty ready prompts for AI coding agents |
| `references/checklist.md` | printable ship checklist |
| `references/api.md` | every token variable, class and data hook |
| `references/foundations.md` | what the style is and when to choose it |
| `references/testing.md` | verification procedure |
| `references/patterns.html` | live component gallery |
| `references/specimens.html` | live type specimen |
| `references/colour.html` | live palette page |
| `examples/` | 13 complete pages (landing, pricing, dashboard, docs, article, signin, settings, 404, onboarding, changelog, customers, invoice, components) |
| `scripts/validate.mjs` | banned-pattern and accessibility scan |
| `scripts/contrast.mjs` | recomputes every contrast pair from tokens.json |
| `scripts/scaffold.mjs` | writes a starter page in this style |

## 15. Install

Drop the folder into your agent's skills directory (for Claude Code, `~/.claude/skills/syahi-luxe/`). The folder is self contained: markdown, CSS, HTML and three Node 18 scripts with zero dependencies.

To preview the reference pages locally:

```bash
cd pro/luxe 2>/dev/null || cd skills/luxe
python3 -m http.server 8080
# open http://localhost:8080/references/patterns.html
# open http://localhost:8080/examples/landing.html
```

## 16. Version and provenance

Version 4.0.0, rebuilt from scratch in January 2027. Research base: 1,092 public repositories with design or agent-skill docs (1,939 files), plus the earlier study of 335 SKILL.md files. The patterns that recurred across that corpus (checklists in 812 docs, screenshot verification in 528, reduced motion in 404, contrast rules in 384, banned lists in 353, motion timing in 353, type scales in 307, focus-visible in 258, copy rules in 264, empty/loading/error states in 345, tabular numerals in 109) are all present here as checkable rules. Where the corpus disagreed, this skill picks one answer and writes it down.

Style token prefix: `lx-*`. Raw palette values live only in `references/tokens.css`; semantic aliases in the same file; components in `references/components.css`.

## 17. Worked example: a pricing page in five steps

1. **Plan.** colour ground + one accent on the featured plan; type display for the title and h2 for plan names; layout three columns inside the container; signature move: one featured plan with the accent border.
2. **Start.** Copy `examples/pricing.html` into the project and rename the title.
3. **Content.** Write the three plans from real product limits. Prices are number plus period. Keep list lengths equal.
4. **Check.** Run contrast and validate; screenshot 1280 and 390; tab through the plan buttons.
5. **Ship.** Reply with the files changed and what remains unverified.

Common first-draft mistakes on this page: four plans in a row (too narrow at 900px), two featured plans, a comparison table with a coloured row for every plan, a FAQ with six items instead of four.

## 18. Troubleshooting

| symptom | likely cause | fix |
|---|---|---|
| Page looks default and flat | no signature part, everything in equal cards | use one signature class in the hero; vary the middle section with a table or facts |
| Text feels cramped | line-height or measure wrong | body line-height from token, cap text blocks at 65ch |
| Buttons look misaligned in a row of cards | lists differ in length | flex column on the card, plan list flex 1, button margin-top auto |
| Accent everywhere | badge and icon and link all use accent | accent only on primary action, focus and active |
| Horizontal scroll on phone | fixed width or unwrapped table | wrap table in .table-wrap, replace width with max-width 100% |
| Fonts look different from examples | Google Fonts link missing or blocked | include the fonts_url link with preconnect; keep fallback stack |
| Validate reports raw hex | colour written directly in page CSS | map to semantic alias or add a token |
| Dialog closes the page or jumps | native dialog without showModal or form method | open with showModal, use type=button inside footers |
| Reminder button does nothing | script not included or selector changed | include the reminder script from scripts.md and keep data-reminder hooks |
| Dark theme flashes light on load | theme applied after paint | inline the tiny theme script in head as shown in colours.md |

## 19. Questions about using the skill

**Do I have to use every file?**  
No. A single card needs tokens.css, components.css and the component reference. Start with the example closest to your page and open other docs only when stuck.

**Can I mix this style with another skill?**  
Pick one style per page. Mixing two accent systems produces a third, worse style. For a product with multiple surfaces, give each surface one style and share the copy voice.

**Can I change the accent to a brand colour?**  
Yes, but measure it on every surface it touches and keep one accent. Replace the raw token value and the semantic alias follows; then run contrast.

**Why are the example pages all about invoices?**  
One consistent sample workspace makes it easy to compare styles and spot layout problems. Swap the words; keep the structure and tokens.

**Why so many files?**  
Each file answers one question: colours, type, layout, motion, accessibility, voice, states, pages, components, rules, prompts. Load the one you need; the entry file is the map.

**How do I know it is finished?**  
Scripts pass, four screenshots inspected, keyboard and reduced-motion passes done, and the reply lists anything left unverified.

## 20. Study notes behind this skill

The rebuild read documentation from 1,092 public repositories (1,939 analysable files) of design and agent skills. The most common weaknesses in that corpus shaped the rules here:

- **Checklists and definition of done**: 812 docs mention a checklist; most list visual taste only. This skill adds script output, screenshots and a written record of what stayed unverified.
- **Screenshot verification**: 528 docs ask for a screenshot; few name the widths. This skill names 1280, 768, 390 and 320 and requires looking at each.
- **Reduced motion**: 404 docs mention it, usually as one line. Here every animation pattern has an off switch and the CSS ships the reduce block.
- **Contrast**: 384 docs mention WCAG; only 53 ship measured hex tokens and a contrast script. Here the palette is measured by script and the tables are generated.
- **Ban lists**: 353 docs say what not to do in prose. This skill turns the 10-18 style tells into regex rules that validate.mjs checks.
- **Motion timing**: 353 docs name durations; this skill fixes state, enter and press timings as tokens and forbids untokened values.
- **Type scales**: 307 docs describe a scale; 42 express it as clamp tokens. Here the scale is tokens with resolved sizes at three viewports.
- **Tabular numerals**: only 109 docs mention them; every amount column in this skill uses them.
- **Copy rules**: 264 docs discuss voice; most stop at tone adjectives. This skill ships a copy deck with real strings per screen and a rewrite table.
- **States**: 345 docs mention loading, empty and error; this skill lists eight states for every core component in states.md and states.html.
- **Buttons and labels**: many corpus examples rely on placeholder-only inputs or div buttons; validate.mjs flags both.
- **Pretrained defaults**: the most common failure is a purple gradient hero with three identical cards; both are explicit banned patterns here.

Where sources disagreed (for example serif vs sans display faces, or 8px vs 4px spacing), this skill picks one answer, records it in the token sheet, and holds it across every file.

