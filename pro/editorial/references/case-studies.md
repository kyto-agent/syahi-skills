# Case studies · eight editorial redesigns

Eight fictional but concrete redesigns of pages built in the editorial style. Each names the publication, the problem as measured, what changed in the markup and tokens, the decisions taken and the outcome after eight weeks. The numbers are the kind a team can collect: contrast ratios, character measures, Lighthouse scores, tap counts, scroll depth, conversion.

The publications are invented. The problems are the ones this skill's own critique library keeps finding.

---

## 1. The Bellwether · city newspaper front page

**Before:** a 2019 CMS theme, 1,340px wide, six-column grid, 146 elements in the first viewport, 3.1s LCP on 4G. Bounce on mobile 71%.

**Problem, measured**
| measure | before | target |
|---|---|---|
| first-viewport elements | 146 | under 60 |
| headline measure | 22ch to 41ch, mixed | 16 to 24ch |
| lead story visual weight vs five others | equal | 2× |
| mobile scroll depth | 28% | 45% |
| LCP on 4G | 3.1s | under 1.8s |

**What changed**
- Front page rebuilt on the 12-column `.grid`: one story spanning six columns, two secondaries spanning three each with a `border-left` hairline.
- Every secondary headline moved to `--fs-h3`; only the lead carries `--fs-h2` at `clamp(2rem,4vw,3rem)`.
- The six-column "latest" ticker under the masthead was deleted. It produced 22 equal-weight links above the fold.
- Page references ("p. 4") added to every secondary, in `--fs-xs t-muted`.
- The masthead became `.masthead`: nameplate, three-part issue line, 3px rule plus hairline.

**Token decisions**
```css
/* the entire front-page scale */
.bs-lead__story h2{font-size:clamp(2rem,4vw,3rem);line-height:1.05;max-width:22ch}
.bs-lead__story--secondary h2{font-size:var(--fs-h3);line-height:1.3}
.bs-lead__story--secondary{border-left:1px solid var(--line);padding-left:var(--sp-4)}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| first-viewport elements | 52 |
| LCP on 4G | 1.6s |
| mobile bounce | 58% |
| scroll depth | 47% |
| subscriptions started from the front page | 31 a week, up from 9 |

**Lesson:** the front page got faster by deleting, not by optimising. 94 elements left the DOM before any image was compressed.

---

## 2. The Margins · literary review, article page

**Before:** the review's articles ran at 96 characters per line in Inter, on white, with justified text and a 12px drop cap in a sans face. Average time on page: 1 minute 12 seconds for a 3,000-word essay.

**Problem, measured**
| measure | before | target |
|---|---|---|
| measure | 96ch | 62 to 68ch |
| body face | Inter 17px | Source Serif 18px |
| justification | on | off |
| drop cap | 12px, sans | Playfair 900, 3 lines |
| average time on page | 1m12s | 3m+ |

**What changed**
- The article is now an `8/4 .spread`: 66ch well, 280px rail with a sticky `toc`, at 900px and above.
- The body moved into `.ed-body`, which brings the drop cap, the crosshead scale and the note list with it.
- Justification removed entirely; `hyphens:auto` only inside `.two-col`.
- Crossheads added every 600 words, in Playfair 700 at 1.5rem, ruled above with `1px var(--line)`.
- One pull quote per essay, `column-span:all`, 34ch, Playfair italic 700.
- Epigraph component added under the headline for the essays that had one.

**Token decisions**
```html
<article class="container section-sm">
  <p class="rubric">Essay</p>
  <h1 class="t-h1">what the census kept</h1>
  <p class="deck">A hundred years of household forms, and the questions they chose not to ask.</p>
  <p class="byline">Hana Suh · 14 min read</p>
  <div class="spread">
    <div class="well ed-body">…</div>
    <aside class="rail" aria-label="Contents">…</aside>
  </div>
</article>
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| measure | 66ch |
| average time on page | 3m41s |
| read-to-end rate | 24%, up from 6% |
| copy-to-clipboard shares | 118 a week, up from 14 |

**Lesson:** the measure was the whole redesign. Nothing else on the page got faster or prettier; the line got shorter and the type got serif.

---

## 3. Salt & Heat · food journal, recipe index

**Before:** 420 recipe cards in a four-up grid, each with a stock photo, a 20px radius, a shadow, an emoji for the difficulty level, and a 9px grey label. Search was a text field with no label.

**Problem, measured**
| measure | before | target |
|---|---|---|
| cards per screen at 1280 | 8 | 18+ |
| tap targets under 44px | 74% | 0 |
| emoji as icons | 420 | 0 |
| images requested on first load | 420 | under 20 |
| time to first recipe tap | 9.4s | under 4s |

**What changed**
- The grid became `.index-list`: 420 rows, title in Playfair, time in Inter `--fs-xs`, difficulty as a word ("easy", "20 minutes of work"), no images above the fold.
- Each row is 52px tall, bordered by a hairline, hover underlines the title.
- Three filters (course, season, time) became a single fieldset of checkboxes with a `role="status"` count.
- Recipe pages kept one photograph each, at 3:2, bordered `1px var(--line)`.
- The difficulty emoji were replaced by `.status` words: `<span class="status status--ok"><i class="dot dot--ok"></i>Easy</span>`.

**Token decisions**
```css
.index-row__title{font-size:var(--fs-body);line-height:1.35}
.index-row{min-height:52px;align-items:center}
.recipe-meta{font:600 11px/1.4 var(--font-label);letter-spacing:var(--label-tracking);color:var(--muted)}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| cards (rows) per screen | 22 |
| images on first load | 14 |
| time to first recipe tap | 2.8s |
| filter use per session | 1.7 (was 0.2) |
| tap targets under 44px | 0 |

**Lesson:** a recipe index is a contents page, not a gallery. The photographs moved to where a cook is already committed.

---

## 4. Basalt · science quarterly, paper pages

**Before:** a journal template with a 900px single column, three-level nested sections, no contents, no method box, endnotes as plain text, no citations links. Average session: one page.

**Problem, measured**
| measure | before | target |
|---|---|---|
| session length | 1 page | 2.4 pages |
| contents | none | sticky rail |
| method accessibility | buried in section 2 | rail box + method page |
| heading outline | h1, h4, h2, h3, h5 | h1, h2, h3 |
| figure captions | "Figure 1" | takeaway + source |

**What changed**
- Every paper is a `.spread` with a 9/3 ratio: 72ch well, 240px rail.
- Numbered crossheads (`01` in Inter before the Playfair heading) replaced the CMS's h4 smuggling.
- A `.toc` in the rail is `position:sticky`, with the received/accepted/published line under it.
- A method panel (80 words) and a link to the method page sit under the contents.
- Figures carry `figure__num` plus a takeaway sentence and a source; every figure is inline SVG using `currentColor`.
- Endnotes became `.notes`, numbered, with back-links; the superscript is a link with `aria-label="Note 1"`.
- A print stylesheet repeats table headers and keeps figures from breaking.

**Token decisions**
```css
.ed-body{max-width:72ch;font-size:1.0625rem;line-height:1.65}
.toc a{font-size:var(--fs-xs)}
.figure figcaption{max-width:62ch}
@media print{.table thead{display:table-header-group}.figure{break-inside:avoid}}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| pages per session | 2.6 |
| contents click-through | 38% of sessions |
| citations copied | 91 in eight weeks |
| heading outline errors | 0 |
| PDF-only readers returning to the site | 14% of downloads |

**Lesson:** a journal's furniture (numbering, method, notes) is its credibility. Putting it in the rail made the paper citable from the page.

---

## 5. Section & Span · architecture magazine, project pages

**Before:** project pages built as a 12-image slideshow in a max-width 1400px container, captions hidden behind a toggle, all text in three centred columns with `text-align:center` inherited from a global rule.

**Problem, measured**
| measure | before | target |
|---|---|---|
| captions visible | 0% | 100% |
| centred body copy | 100% | 0% |
| images above fold at 390 | 1.2 screens of chrome | under 0.4 |
| gallery keyboard operable | no | yes |
| LCP | 4.6s | under 2s |

**What changed**
- The slideshow is gone. A project is a scroll: one lead plate (3:2, full well), the body with a drop cap, two inline figures with captions, a facts strip, a plan drawing in line SVG.
- Body copy left-aligned in a 64ch well inside an 8/4 spread; the rail carries the project's `dl` (architect, client, site, completion, area).
- Captions are `<figcaption>` under every figure, 62ch, with credit and the drawing's scale.
- The plan drawing is an SVG with `role="img"` and a `<title>` describing the argument of the plan ("six rooms around a courtyard, entrance to the north").
- A thumbnail strip of the six plates is a `.toc` in the rail, but the plates remain in the scroll; the strip is navigation, not the content.

**Token decisions**
```css
.project .well{max-width:64ch}
.project-facts dt{color:var(--muted)}
.project-facts dd{font-size:var(--fs-sm)}
.figure--plate{border-top:1px solid var(--line-2);padding-top:var(--sp-3)}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| LCP | 1.5s |
| average time on page | 4m02s, up from 1m48s |
| figure caption views | 100% (no toggle) |
| "share project" (copy link) uses | 240 |
| organic entries to project pages | +31% |

**Lesson:** a slideshow hides the work and its captions. Scrolling a project once, with captions under the plates, matched how the print issue reads.

---

## 6. The Quad · student paper, review and letters pages

**Before:** the paper ran reviews with five emoji stars, a 4px-radius card with a shadow, and letters in three-column justified 14px text with avatars. Accessibility audit: 18 failures, all from unlabelled buttons and colour-only ratings.

**Problem, measured**
| measure | before | target |
|---|---|---|
| colour-only signals | five (stars, status, tags) | 0 |
| unlabelled icon buttons | 11 | 0 |
| body size | 14px, 3 columns | 18px, 1 to 2 columns |
| validator findings | 22 | 0 |
| keyboard reachable rating | no | yes |

**What changed**
- Reviews carry a verdict panel at the top with a plain sentence and a `dl` of criteria; the star row was removed and a "Rating: 3 of 5" line added.
- Letters moved to `.two-col` at 900px+, one column below; each letter is an `<article>` with a title, body, and a `.byline` (name, city).
- Avatars removed from the letters page.
- Every icon button got an `aria-label`; every button got `type="button"`.
- Three filters (course, season, time) became a single fieldset of checkboxes with a `role="status"` count.
- The emoji ratings on the review index became `.status` words: "Worth it", "Skip it", "Walk a mile".

**Token decisions**
```css
.pullquote{font-size:1.375rem}
.verdict-rating{font-family:var(--font-display);font-size:var(--fs-h2);font-variant-numeric:tabular-nums}
.review-row{border-top:1px solid var(--line);padding:var(--sp-4) 0}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| validator findings | 0 |
| colour-only signals | 0 |
| mobile bounce | 44%, down from 61% |
| letters submitted per issue | 19, up from 6 |
| accessibility office complaints | 0 |

**Lesson:** every one of the 22 findings was a component from `components.css` used without its accessible name. The style's classes carry most of it; the labels had to be written.

---

## 7. Loom · textiles and craft magazine, archive and paywall

**Before:** a paywall modal covering the screen on load, no article text visible, "Subscribe to unlock" in a gradient button. A soft metered count invented by the CMS. The archive was a single list of 84 items with no dates.

**Problem, measured**
| measure | before | target |
|---|---|---|
| articles read before ask | 0 paragraphs | 4 |
| paywall type | full-screen modal | in-flow band |
| gradient elements | 6 | 0 |
| archive items with dates | 0 of 84 | 84 of 84 |
| free-to-paid conversion | 0.6% | 1.5% |

**What changed**
- The paywall is now a `.paywall` band in the flow after the fourth paragraph; the locked remainder is clipped at a paragraph boundary, not blurred.
- The first paragraph is always free; the subscribe ask never appears in the first viewport of an article.
- The archive groups by year in `<section>`s, each issue a `.panel` with number, season, description, counts, link.
- Archive search filters in place with a `role="status"` count and a "Clear the search" reset.
- Twelve pieces published before the wall went up had no free preview; all twelve got one.
- The subscribe page lists what the money does — printing, reporting, the site — in a `dl`.

**Token decisions**
```css
.paywall{border-top:2px solid var(--line-2);border-bottom:2px solid var(--line-2);padding:var(--sp-5) 0;max-width:62ch}
.is-locked{max-height:180px;overflow:hidden}
.gradient\:button{/* deleted: gradients are banned */}
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| free-to-paid conversion | 1.8% |
| articles read before ask | 4 |
| full-screen modals | 0 |
| archive page bounce | 33%, down from 58% |
| subscription cancellations in first month | 4%, down from 11% |

**Lesson:** moving the wall into the flow and giving the first paragraph away converted more people than the modal did, and cancelled fewer.

---

## 8. The Long Wave · climate data publication, chart pages

**Before:** every chart was a PNG exported from a notebook, 1600px wide, on a white background that did not match the paper, with a caption in 11px grey, no alt text, no source, no axes labels, and no mobile version.

**Problem, measured**
| measure | before | target |
|---|---|---|
| chart image weight | 380 KB each | under 12 KB inline |
| alt text present | 0 of 24 | 24 of 24 |
| captions with a takeaway | 3 of 24 | 24 of 24 |
| charts legible at 390 | no | yes |
| print chart quality | 72dpi smear | vector |

**What changed**
- All 24 charts redrawn as inline SVG, `viewBox` 520×200 with `width:100%;height:auto`.
- Bars use `fill="currentColor"`; one highlight series uses `fill="var(--accent)"`.
- Each chart gets `role="img"` and a `<title>` stating the trend; the caption states the takeaway and the source, with `figure__num`.
- Axes labels drawn as `<text>` at 11px in `currentColor`, never more than three per chart.
- A `<details>` under the figure holds the numbers as a `.table--compact`, for readers who want the data.
- A single `@media print` rule keeps figures from breaking.

**Token decisions**
```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-labelledby="f7">
      <title id="f7">Sea surface temperature rose 0.9 degrees between 1990 and 2026</title>
      <rect x="60" y="120" width="44" height="50" fill="currentColor"></rect>
      <rect x="380" y="70" width="44" height="100" fill="var(--accent)"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 7</span> Degrees above the 1961 to 1990 average. Source: Hadley Centre.</figcaption>
</figure>
```

**Outcome, eight weeks**
| measure | after |
|---|---|
| total page weight, 24 charts | 8.1 MB in PNGs to 96 KB inline |
| charts with alt text | 24 of 24 |
| mobile chart legibility audit | pass |
| print layout complaints | 0 |
| charts embedded by other sites | 14 (was 0, PNGs had no licence footer) |

**Lesson:** `currentColor` plus `var(--accent)` removes the colour-matching problem entirely, and inline SVG made every chart printable and shareable.

---

## What the eight have in common

| pattern | appeared in | fix |
|---|---|---|
| first viewport over-filled | 1, 6, 7 | delete elements; one lead, one action |
| measure beyond 70ch | 2, 4 | `.spread` well and `.ed-body` |
| cards where a list belongs | 1, 3 | `.index-list` with hairline rows |
| colour as the only signal | 3, 6 | `.status` words and `.dot` |
| furniture missing | 2, 4, 5 | crossheads, contents, captions, method |
| paywall before any reading | 7 | first paragraph free, band in flow |
| raster charts | 8 | inline SVG, `currentColor`, `<title>` |
| no accessible names | 6 | `aria-label` on every icon button |

The average page in the set shipped with three of these eight. None of them needed a new component; all of them needed the existing one used properly.
