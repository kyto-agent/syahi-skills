# Sections atlas · mochi

Forty-five page sections with composition, mobile behaviour and motion rules. Each section is a self-contained band that can be lifted into any page in this style without new tokens.

**Style:** soft, warm and alive on a cream page, still a real product site. **Tier:** pro. **Ground:** `--mc-cream` · **Surface:** `--mc-white` · **Ink:** `--mc-ink` · **Accent:** `--mc-berry`.

## Section grammar

- A section sits inside `.container` with `var(--space-section)` block padding, reduced to `var(--space-section-sm)` under 640px.
- Every section opens with an eyebrow or label, one heading, and at most one sentence of lede before any cards.
- One primary action per section at most; secondary actions are hairline buttons or links.
- Sections alternate ground and surface at most once; never stack three tones of the same family in a row.
- Signature moves in this style: `..mc-hero`, `..mc-hero h1`, `..mc-hero h1 em`, `..mc-hero h1 em::after`, `..mc-hero .t-lede`, `..mc-aura`, `..mc-aura i`, `..mc-aura--a`, `..mc-aura--b`, `..mc-aura--c`.
- Each section ends with enough bottom padding that the next eyebrow is not glued to it.

---

## 01. hero centre

**Use it for.** the first screen of a launch or product page.

**Composition.** eyebrow, headline capped at the display measure, one or two lede lines, two actions, one proof row, one artifact below.

```
[ hero centre ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (eyebrow, headline capped at the display measure, one or two lede lines, two actions, one proof row, one artifact below)
action                   (one primary, optional secondary link)
```

**Mobile.** stack copy, full-width actions, artifact cropped to its first row.

**Motion.** artifact enters once on load; no looping motion behind copy.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 02. hero split

**Use it for.** a product with a clear visual that explains it faster than words.

**Composition.** copy column in seven cells, artifact in five, logo row below.

```
[ hero split ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (copy column in seven cells, artifact in five, logo row below)
action                   (one primary, optional secondary link)
```

**Mobile.** copy first, artifact second, crop the artifact edges with a mask.

**Motion.** artifact rises 12px once, on reduced motion it is static.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 03. logo marquee

**Use it for.** borrowed trust from named customers.

**Composition.** mono label, one row of wordmarks, edges fade to the ground.

```
[ logo marquee ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (mono label, one row of wordmarks, edges fade to the ground)
action                   (one primary, optional secondary link)
```

**Mobile.** same row, slower speed, keep the fade.

**Motion.** pauses on hover and focus; static under reduced motion.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 04. bento grid

**Use it for.** many capabilities shown without a carousel.

**Composition.** one wide cell, one accent cell, two to four half cells with equal padding.

```
[ bento grid ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (one wide cell, one accent cell, two to four half cells with equal padding)
action                   (one primary, optional secondary link)
```

**Mobile.** every cell spans the full width in reading order.

**Motion.** cells brighten their border on hover only.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 05. feature rows

**Use it for.** alternating explanation and screenshot pairs.

**Composition.** copy with three ticks, artifact opposite, alternate sides.

```
[ feature rows ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (copy with three ticks, artifact opposite, alternate sides)
action                   (one primary, optional secondary link)
```

**Mobile.** copy then artifact in every row, never reversed.

**Motion.** each artifact reveals once when it enters.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 06. how it works

**Use it for.** three or four steps that explain the mechanism.

**Composition.** numbered steps on a hairline rail, each with a title and one sentence.

```
[ how it works ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (numbered steps on a hairline rail, each with a title and one sentence)
action                   (one primary, optional secondary link)
```

**Mobile.** vertical rail with numbers beside the text.

**Motion.** step numbers are static; no autoplay.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 07. stats strip

**Use it for.** three or four hard numbers that prove the claim.

**Composition.** hairline-divided cells with a mono figure, a label and one source line.

```
[ stats strip ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (hairline-divided cells with a mono figure, a label and one source line)
action                   (one primary, optional secondary link)
```

**Mobile.** two columns of two, or one column of four.

**Motion.** count up once if the figure is a count, never for money.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 08. testimonial

**Use it for.** one named person explaining the outcome.

**Composition.** quote at lede size, avatar, name, role and company, one merchant link.

```
[ testimonial ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (quote at lede size, avatar, name, role and company, one merchant link)
action                   (one primary, optional secondary link)
```

**Mobile.** same, quote at body size.

**Motion.** static.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 09. testimonial wall

**Use it for.** six to nine short quotes with different customers.

**Composition.** three columns of cards with equal height and real names.

```
[ testimonial wall ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (three columns of cards with equal height and real names)
action                   (one primary, optional secondary link)
```

**Mobile.** one column of six, rest behind a show-all button.

**Motion.** static.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 10. pricing table

**Use it for.** three plans with a clear recommendation.

**Composition.** three cards, the middle one marked as recommended, monthly and yearly switch.

```
[ pricing table ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (three cards, the middle one marked as recommended, monthly and yearly switch)
action                   (one primary, optional secondary link)
```

**Mobile.** cards stack with the recommended plan first.

**Motion.** switch has a sliding thumb, reduced motion snaps.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 11. pricing comparison

**Use it for.** a full feature matrix for buyers who compare.

**Composition.** sticky header row, grouped feature rows, tick and dash cells with text.

```
[ pricing comparison ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (sticky header row, grouped feature rows, tick and dash cells with text)
action                   (one primary, optional secondary link)
```

**Mobile.** horizontal scroll inside the frame with the plan column pinned.

**Motion.** static.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 12. faq

**Use it for.** answers to objections before the closing action.

**Composition.** single-open accordion, questions at heading size, one contact link at the end.

```
[ faq ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (single-open accordion, questions at heading size, one contact link at the end)
action                   (one primary, optional secondary link)
```

**Mobile.** same, questions may wrap to two lines.

**Motion.** content opens with height transition 200ms, reduced motion snaps.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 13. closing band

**Use it for.** the last, loudest ask on the page.

**Composition.** eyebrow, headline, one lede line, two actions, a trust line.

```
[ closing band ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (eyebrow, headline, one lede line, two actions, a trust line)
action                   (one primary, optional secondary link)
```

**Mobile.** stack buttons full width, keep the glow.

**Motion.** glow is static; hover only affects buttons.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 14. footer

**Use it for.** navigation, legal and status in a quiet close.

**Composition.** brand blurb, three or four link columns, theme toggle, theme legal line.

```
[ footer ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (brand blurb, three or four link columns, theme toggle, theme legal line)
action                   (one primary, optional secondary link)
```

**Mobile.** accordion columns or a two-column grid.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 15. docs shell

**Use it for.** three-pane documentation with navigation and outline.

**Composition.** left nav tree, centre content measure, right on-this-page rail.

```
[ docs shell ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (left nav tree, centre content measure, right on-this-page rail)
action                   (one primary, optional secondary link)
```

**Mobile.** left nav becomes a sheet, right rail hides.

**Motion.** scroll spy highlights the current heading.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 16. pricing page

**Use it for.** a dedicated page that answers price questions.

**Composition.** plan grid, comparison, billing FAQ, money-back line.

```
[ pricing page ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (plan grid, comparison, billing FAQ, money-back line)
action                   (one primary, optional secondary link)
```

**Mobile.** stack plans, scroll comparison.

**Motion.** switch and accordion only.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 17. changelog

**Use it for.** shows the product is alive with dated releases.

**Composition.** version header with date and tags, entries as cards with short bullets.

```
[ changelog ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (version header with date and tags, entries as cards with short bullets)
action                   (one primary, optional secondary link)
```

**Mobile.** same in one column, tags wrap.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 18. blog index

**Use it for.** browse articles by topic and date.

**Composition.** featured article, topic tabs, 3-up cards with reading time.

```
[ blog index ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (featured article, topic tabs, 3-up cards with reading time)
action                   (one primary, optional secondary link)
```

**Mobile.** featured first then one column.

**Motion.** tabs filter without page load.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 19. article

**Use it for.** a long read with clear hierarchy.

**Composition.** title block with byline and date, body measure 68ch, pull quote, code or figure blocks, related.

```
[ article ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (title block with byline and date, body measure 68ch, pull quote, code or figure blocks, related)
action                   (one primary, optional secondary link)
```

**Mobile.** same with narrower measure and stacked figures.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 20. customers

**Use it for.** a directory of case studies and quotes.

**Composition.** logo wall, filter by industry, case study cards with result numbers.

```
[ customers ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (logo wall, filter by industry, case study cards with result numbers)
action                   (one primary, optional secondary link)
```

**Mobile.** one column cards, filter as a sheet.

**Motion.** filter updates count in a live region.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 21. integrations

**Use it for.** every tool the product connects to.

**Composition.** search field, category chips, grid of integration cards with connect links.

```
[ integrations ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (search field, category chips, grid of integration cards with connect links)
action                   (one primary, optional secondary link)
```

**Mobile.** one column, search sticky.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 22. security

**Use it for.** answers the security review before it is asked.

**Composition.** status strip, four guarantees, subprocessor table, report a vulnerability link.

```
[ security ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (status strip, four guarantees, subprocessor table, report a vulnerability link)
action                   (one primary, optional secondary link)
```

**Mobile.** stack guarantees, table scrolls.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 23. about

**Use it for.** the people and the reason the company exists.

**Composition.** story at measure, values in three cells, team grid with real roles, company facts.

```
[ about ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (story at measure, values in three cells, team grid with real roles, company facts)
action                   (one primary, optional secondary link)
```

**Mobile.** stack, two-column team.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 24. team

**Use it for.** names the humans behind the product.

**Composition.** grid of people with photo or initials, role, one line, link.

```
[ team ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (grid of people with photo or initials, role, one line, link)
action                   (one primary, optional secondary link)
```

**Mobile.** two columns then one.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 25. careers

**Use it for.** open roles and how hiring works.

**Composition.** why work here cells, roles list with location and type, process steps, apply link.

```
[ careers ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (why work here cells, roles list with location and type, process steps, apply link)
action                   (one primary, optional secondary link)
```

**Mobile.** roles stack with details below the title.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 26. contact

**Use it for.** a short real form plus other ways to reach a person.

**Composition.** form card next to address, email and response time.

```
[ contact ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (form card next to address, email and response time)
action                   (one primary, optional secondary link)
```

**Mobile.** form first, contact facts below.

**Motion.** submit shows inline success.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 27. status

**Use it for.** shows system health and recent incidents.

**Composition.** overall status strip, service rows with dots and uptime, incident history.

```
[ status ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (overall status strip, service rows with dots and uptime, incident history)
action                   (one primary, optional secondary link)
```

**Mobile.** rows stack with dot and name on one line.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 28. waitlist

**Use it for.** collects interest before launch.

**Composition.** one value line, one field and button, what happens next, privacy line.

```
[ waitlist ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (one value line, one field and button, what happens next, privacy line)
action                   (one primary, optional secondary link)
```

**Mobile.** same, full-width button.

**Motion.** success replaces the form in place.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 29. settings

**Use it for.** preferences grouped into sections.

**Composition.** left section nav, section cards with rows of label, help and control.

```
[ settings ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (left section nav, section cards with rows of label, help and control)
action                   (one primary, optional secondary link)
```

**Mobile.** one column with section headings.

**Motion.** switches take effect immediately and announce.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 30. dashboard

**Use it for.** the working home of the product.

**Composition.** stat row, primary table, side panel, filters.

```
[ dashboard ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (stat row, primary table, side panel, filters)
action                   (one primary, optional secondary link)
```

**Mobile.** stats two-up, table as cards, filters as sheet.

**Motion.** sorting and filtering update in place.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 31. auth

**Use it for.** sign in and sign up with minimal friction.

**Composition.** single card, social or sso option, email field, password field, one link across.

```
[ auth ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (single card, social or sso option, email field, password field, one link across)
action                   (one primary, optional secondary link)
```

**Mobile.** card fills width with padding 20px.

**Motion.** submit sets busy state on the button.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 32. onboarding

**Use it for.** gets a new account to first value in three steps.

**Composition.** progress steps, one question per screen, skip link.

```
[ onboarding ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (progress steps, one question per screen, skip link)
action                   (one primary, optional secondary link)
```

**Mobile.** same, buttons full width.

**Motion.** step change slides 12px, reduced motion snaps.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 33. empty state

**Use it for.** the first-run screen when there is nothing yet.

**Composition.** one illustration or tint block, one heading, one sentence, one primary action.

```
[ empty state ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (one illustration or tint block, one heading, one sentence, one primary action)
action                   (one primary, optional secondary link)
```

**Mobile.** same.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 34. error page

**Use it for.** explains what happened and offers a way out.

**Composition.** code at display size, heading, one sentence, two escapes, search.

```
[ error page ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (code at display size, heading, one sentence, two escapes, search)
action                   (one primary, optional secondary link)
```

**Mobile.** same.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 35. table page

**Use it for.** a full-width list with filters and bulk actions.

**Composition.** toolbar with search, filter chips and count, table, pagination.

```
[ table page ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (toolbar with search, filter chips and count, table, pagination)
action                   (one primary, optional secondary link)
```

**Mobile.** cards on phone with key fields only.

**Motion.** bulk bar slides up from the bottom.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 36. detail page

**Use it for.** everything about one record.

**Composition.** header with title, status and actions, tabs or anchors, main facts, side panel.

```
[ detail page ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (header with title, status and actions, tabs or anchors, main facts, side panel)
action                   (one primary, optional secondary link)
```

**Mobile.** actions in an overflow menu, side panel below.

**Motion.** tabs switch panels in place.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 37. pricing calculator

**Use it for.** helps a buyer estimate the bill.

**Composition.** slider or select for volume, live result figure, one footnote.

```
[ pricing calculator ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (slider or select for volume, live result figure, one footnote)
action                   (one primary, optional secondary link)
```

**Mobile.** same, slider full width.

**Motion.** result counts up once when changed.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 38. comparison section

**Use it for.** shows this product beside the old way.

**Composition.** two columns, the old way muted, this way with accent checks.

```
[ comparison section ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (two columns, the old way muted, this way with accent checks)
action                   (one primary, optional secondary link)
```

**Mobile.** stack with old way first and shorter.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 39. faq contact band

**Use it for.** the last answer before someone writes in.

**Composition.** heading, one sentence, two links: docs and email.

```
[ faq contact band ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (heading, one sentence, two links: docs and email)
action                   (one primary, optional secondary link)
```

**Mobile.** same.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 40. docs quickstart

**Use it for.** the first ten minutes in one page.

**Composition.** numbered steps with copyable code blocks, next steps cards.

```
[ docs quickstart ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (numbered steps with copyable code blocks, next steps cards)
action                   (one primary, optional secondary link)
```

**Mobile.** code blocks scroll sideways inside frame.

**Motion.** copy button confirms with a toast.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 41. api reference

**Use it for.** one endpoint shown with request and response.

**Composition.** method pill, path in mono, parameters table, request code block, response block, errors.

```
[ api reference ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (method pill, path in mono, parameters table, request code block, response block, errors)
action                   (one primary, optional secondary link)
```

**Mobile.** tables scroll, code full width.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 42. templates gallery

**Use it for.** browse many previewable designs.

**Composition.** filter search, category chips, 3-up cards with preview, count.

```
[ templates gallery ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (filter search, category chips, 3-up cards with preview, count)
action                   (one primary, optional secondary link)
```

**Mobile.** one column, chips scroll sideways.

**Motion.** filter updates count and grid instantly.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 43. email capture band

**Use it for.** collect emails for a launch or newsletter.

**Composition.** headline, one field and button, privacy line, sample issue link.

```
[ email capture band ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (headline, one field and button, privacy line, sample issue link)
action                   (one primary, optional secondary link)
```

**Mobile.** field and button stack.

**Motion.** submit confirms in place.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 44. footer mega

**Use it for.** a product with many pages needs a larger close.

**Composition.** brand and status, four link columns, social row, legal line.

```
[ footer mega ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (brand and status, four link columns, social row, legal line)
action                   (one primary, optional secondary link)
```

**Mobile.** columns become four accordions.

**Motion.** none.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 45. announcement banner

**Use it for.** one current announcement above the nav.

**Composition.** short sentence, one link, dismiss button.

```
[ announcement banner ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (short sentence, one link, dismiss button)
action                   (one primary, optional secondary link)
```

**Mobile.** same, text wraps to two lines.

**Motion.** dismiss hides for the session.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product

---

## 46. nav bar

**Use it for.** primary wayfinding across the site.

**Composition.** brand, four links, theme toggle, one primary button.

```
[ nav bar ]
eyebrow / label          (mono or label token, one line)
heading                  (Bricolage Grotesque, max two lines on desktop)
lede                     (one or two sentences, measure 60ch)
body                     (brand, four links, theme toggle, one primary button)
action                   (one primary, optional secondary link)
```

**Mobile.** brand, one primary button, menu button opening a sheet.

**Motion.** sheet slides from the top, focus trapped.

**Checklist.**

- [ ] eyebrow names the section, not a filler word
- [ ] heading reads on its own without the lede
- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] primary action keyboard reachable and focus visible
- [ ] data shown is real sample data from the product
