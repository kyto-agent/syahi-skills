# Page blueprints · voltage

Thirty-one complete page blueprints. Each one lists the goal, the section order, the components used, the copy rules and the empty, loading and error behaviour. Follow the order; drop a section only when the brief truly lacks the content for it.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## Building a full site

1. Write the four-line plan (colour, type, layout, signature) before markup.
2. Build the home page first from the blueprint, then pricing, then the product pages, then trust pages, then utility pages.
3. Every page uses the same nav, footer and token sheet. Only sections change.
4. Each page gets one title that names its job, one h1 and a meta description written from the voice rules.
5. Run `validate.mjs` and `contrast.mjs` on the folder before calling it done.

## At-a-glance sitemap

| page | primary action | key component |
|---|---|---|
| home | Start free | hero artifact |
| product | Start free | feature rows |
| pricing | Start free | plans |
| templates | Start free | template cards |
| template detail | Read the docs | app frame |
| docs | Open workspace | sidebar |
| docs api | Read the docs | tables |
| blog | Start free | tabs |
| article | Read the docs | article typography |
| customers | Read the docs | cards |
| case study | Read the docs | stats strip |
| about | Start free | team cards |
| careers | Start free | le-grid |
| contact | Read the docs | form |
| status | Read the docs | status rows |
| settings | Open workspace | settings rows |
| dashboard | Open workspace | stat row |
| signin | Start free | card |
| onboarding | Read the docs | steps |
| new record | Read the docs | field rows |
| record detail | Read the docs | pills |
| changelog | Read the docs | cards |
| roadmap | Read the docs | pills |
| integrations | Read the docs | search |
| security | Read the docs | cards |
| terms | Read the docs | prose measure |
| press | Read the docs | swatches |
| waitlist | Start free | field |
| 404 | Read the docs | error state |
| components | Read the docs | all primitives at small size |

---

## 01. home

**Goal.** convince a first-time visitor in one screen and route them to signup or docs.

**Sections in order.** hero, marquee, bento, feature rows, how it works, stats, testimonial wall, pricing preview, FAQ, closing band, footer.

**Components.** hero artifact, bento, pricing cards, accordion, closing band.

**Copy rules.** headline is one claim with a mechanism, not a slogan; proof numbers carry a source.

**Empty, loading and error.** no data yet states on the preview only; missing artifact falls back to a static window.

**Skeleton.**

```html
<!-- home -->
<header class="nav">...</header>
<main id="main">
  <!-- hero -->
  <!-- marquee -->
  <!-- bento -->
  <!-- feature rows -->
  <!-- how it works -->
  <!-- stats -->
  <!-- testimonial wall -->
  <!-- pricing preview -->
  <!-- FAQ -->
  <!-- closing band -->
  <!-- footer -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks home with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 02. product

**Goal.** explain each capability with its own section and a visual.

**Sections in order.** hero split, three feature rows, comparison section, integrations preview, testimonial, closing band.

**Components.** feature rows, comparison table, integration cards.

**Copy rules.** each section names the mechanism and the outcome.

**Empty, loading and error.** feature without screenshot uses a code sample instead.

**Skeleton.**

```html
<!-- product -->
<header class="nav">...</header>
<main id="main">
  <!-- hero split -->
  <!-- three feature rows -->
  <!-- comparison section -->
  <!-- integrations preview -->
  <!-- testimonial -->
  <!-- closing band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks product with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 03. pricing

**Goal.** get a buyer to pick a plan without a sales call.

**Sections in order.** plan grid, billing switch, comparison matrix, billing FAQ, money-back line, closing band.

**Components.** plans, switch, matrix, FAQ.

**Copy rules.** prices are real numbers with the billing period and what is included.

**Empty, loading and error.** no hidden fees; annual and monthly both shown.

**Skeleton.**

```html
<!-- pricing -->
<header class="nav">...</header>
<main id="main">
  <!-- plan grid -->
  <!-- billing switch -->
  <!-- comparison matrix -->
  <!-- billing FAQ -->
  <!-- money-back line -->
  <!-- closing band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks pricing with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 04. templates

**Goal.** let people preview many layouts and open one.

**Sections in order.** search and chips, count line, 3-up grid of preview cards, pagination or load more.

**Components.** template cards, tabs, pagination.

**Copy rules.** titles name the template use, not the style.

**Empty, loading and error.** no results state suggests clearing filters or a request form.

**Skeleton.**

```html
<!-- templates -->
<header class="nav">...</header>
<main id="main">
  <!-- search and chips -->
  <!-- count line -->
  <!-- 3-up grid of preview cards -->
  <!-- pagination or load more -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks templates with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 05. template detail

**Goal.** one template shown large with its features and how to use it.

**Sections in order.** breadcrumb, title and tags, full preview frame, features bento, code in terminal, related templates, closing band.

**Components.** app frame, bento, terminal, cards.

**Copy rules.** describe what is on the template and what to edit.

**Empty, loading and error.** preview fails state shows alt text and a retry.

**Skeleton.**

```html
<!-- template detail -->
<header class="nav">...</header>
<main id="main">
  <!-- breadcrumb -->
  <!-- title and tags -->
  <!-- full preview frame -->
  <!-- features bento -->
  <!-- code in terminal -->
  <!-- related templates -->
  <!-- closing band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks template detail with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 06. docs

**Goal.** help someone finish a task with the product.

**Sections in order.** docs shell, quickstart or topic content, prev and next pager, help link.

**Components.** sidebar, code blocks, pager.

**Copy rules.** second person, imperative, one task per page.

**Empty, loading and error.** missing page links to search and index.

**Skeleton.**

```html
<!-- docs -->
<header class="nav">...</header>
<main id="main">
  <!-- docs shell -->
  <!-- quickstart or topic content -->
  <!-- prev and next pager -->
  <!-- help link -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks docs with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 07. docs api

**Goal.** show one endpoint completely.

**Sections in order.** method pill and path, description, parameter table, request code, response code, errors, related endpoints.

**Components.** tables, code blocks, pills.

**Copy rules.** exact field names, types and defaults.

**Empty, loading and error.** error rows are part of the table, not hidden.

**Skeleton.**

```html
<!-- docs api -->
<header class="nav">...</header>
<main id="main">
  <!-- method pill and path -->
  <!-- description -->
  <!-- parameter table -->
  <!-- request code -->
  <!-- response code -->
  <!-- errors -->
  <!-- related endpoints -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks docs api with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 08. blog

**Goal.** publish useful writing and bring search traffic.

**Sections in order.** featured post, topic tabs, 3-up post cards, newsletter band.

**Components.** tabs, cards, email capture.

**Copy rules.** titles state the subject; dates and reading time are real.

**Empty, loading and error.** no posts state invites reading the docs.

**Skeleton.**

```html
<!-- blog -->
<header class="nav">...</header>
<main id="main">
  <!-- featured post -->
  <!-- topic tabs -->
  <!-- 3-up post cards -->
  <!-- newsletter band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks blog with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 09. article

**Goal.** let a reader finish an article comfortably.

**Sections in order.** title block, body at 68ch, figures and code, pull quote, author row, related posts.

**Components.** article typography, quote, code, cards.

**Copy rules.** concrete examples, no filler intro.

**Empty, loading and error.** figure missing hides caption, does not show a broken box.

**Skeleton.**

```html
<!-- article -->
<header class="nav">...</header>
<main id="main">
  <!-- title block -->
  <!-- body at 68ch -->
  <!-- figures and code -->
  <!-- pull quote -->
  <!-- author row -->
  <!-- related posts -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks article with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 10. customers

**Goal.** prove outcomes with named customers.

**Sections in order.** logo wall, industry filter, case study cards, featured quote, closing band.

**Components.** cards, tabs, quote.

**Copy rules.** every case has a number and a named person.

**Empty, loading and error.** filter with zero matches explains which filters are on.

**Skeleton.**

```html
<!-- customers -->
<header class="nav">...</header>
<main id="main">
  <!-- logo wall -->
  <!-- industry filter -->
  <!-- case study cards -->
  <!-- featured quote -->
  <!-- closing band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks customers with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 11. case study

**Goal.** tell one customer story with before, after and numbers.

**Sections in order.** header with logo and result stats, challenge, solution, outcome, quote, related.

**Components.** stats strip, quote, feature rows.

**Copy rules.** results are measured and dated.

**Empty, loading and error.** metrics not shared are stated as not disclosed.

**Skeleton.**

```html
<!-- case study -->
<header class="nav">...</header>
<main id="main">
  <!-- header with logo and result stats -->
  <!-- challenge -->
  <!-- solution -->
  <!-- outcome -->
  <!-- quote -->
  <!-- related -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks case study with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 12. about

**Goal.** build trust in the company and the people.

**Sections in order.** story, values, team preview, company facts, careers link.

**Components.** team cards, facts, stats.

**Copy rules.** specific dates, places and roles.

**Empty, loading and error.** team photo missing uses initials.

**Skeleton.**

```html
<!-- about -->
<header class="nav">...</header>
<main id="main">
  <!-- story -->
  <!-- values -->
  <!-- team preview -->
  <!-- company facts -->
  <!-- careers link -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks about with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 13. careers

**Goal.** get the right person to apply.

**Sections in order.** why here cells, roles list, hiring process steps, closing band.

**Components.** le-grid, list, steps.

**Copy rules.** role pages say location, type and salary range.

**Empty, loading and error.** no open roles keeps a general application link.

**Skeleton.**

```html
<!-- careers -->
<header class="nav">...</header>
<main id="main">
  <!-- why here cells -->
  <!-- roles list -->
  <!-- hiring process steps -->
  <!-- closing band -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks careers with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 14. contact

**Goal.** make it easy to reach a person.

**Sections in order.** form card, email, response time, location, FAQ link.

**Components.** form, field, button.

**Copy rules.** response time is a real range.

**Empty, loading and error.** submit failure keeps values and explains the fix.

**Skeleton.**

```html
<!-- contact -->
<header class="nav">...</header>
<main id="main">
  <!-- form card -->
  <!-- email -->
  <!-- response time -->
  <!-- location -->
  <!-- FAQ link -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks contact with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 15. status

**Goal.** show uptime and past incidents honestly.

**Sections in order.** overall strip, service rows, uptime bars, incident list.

**Components.** status rows, table, pills.

**Copy rules.** times in UTC with local hint.

**Empty, loading and error.** degraded and outage states styled with dot plus word.

**Skeleton.**

```html
<!-- status -->
<header class="nav">...</header>
<main id="main">
  <!-- overall strip -->
  <!-- service rows -->
  <!-- uptime bars -->
  <!-- incident list -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks status with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 16. settings

**Goal.** change account, billing and reminder preferences.

**Sections in order.** section nav, three to five setting groups, danger zone last.

**Components.** settings rows, switches, selects, dialog.

**Copy rules.** each row states what changes when saved.

**Empty, loading and error.** save failure keeps edits and shows inline error.

**Skeleton.**

```html
<!-- settings -->
<header class="nav">...</header>
<main id="main">
  <!-- section nav -->
  <!-- three to five setting groups -->
  <!-- danger zone last -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks settings with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 17. dashboard

**Goal.** let a returning user act on today's work.

**Sections in order.** greeting and date, stat row, filters, invoice table, side panel with next actions.

**Components.** stat row, table, filter tabs, empty state.

**Copy rules.** numbers are real; zero states explain next step.

**Empty, loading and error.** empty dashboard shows setup checklist of three steps.

**Skeleton.**

```html
<!-- dashboard -->
<header class="nav">...</header>
<main id="main">
  <!-- greeting and date -->
  <!-- stat row -->
  <!-- filters -->
  <!-- invoice table -->
  <!-- side panel with next actions -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks dashboard with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 18. signin

**Goal.** sign in or sign up with least friction.

**Sections in order.** single card, title, field, button, divider alternative, cross link.

**Components.** card, fields, button.

**Copy rules.** errors say which field and how to fix.

**Empty, loading and error.** loading keeps label and disables duplicate submit.

**Skeleton.**

```html
<!-- signin -->
<header class="nav">...</header>
<main id="main">
  <!-- single card -->
  <!-- title -->
  <!-- field -->
  <!-- button -->
  <!-- divider alternative -->
  <!-- cross link -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks signin with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 19. onboarding

**Goal.** get a new account to first send in three steps.

**Sections in order.** step progress, one question per card, skip link, summary.

**Components.** steps, fields, radio cards, button.

**Copy rules.** questions are answerable without help.

**Empty, loading and error.** back keeps entered values.

**Skeleton.**

```html
<!-- onboarding -->
<header class="nav">...</header>
<main id="main">
  <!-- step progress -->
  <!-- one question per card -->
  <!-- skip link -->
  <!-- summary -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks onboarding with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 20. new record

**Goal.** create an invoice or item quickly.

**Sections in order.** title, client fields, amount and date, schedule options, recap, primary button.

**Components.** field rows, radio cards, recap.

**Copy rules.** totals recalculate live and are labelled.

**Empty, loading and error.** validation summary at top links to fields.

**Skeleton.**

```html
<!-- new record -->
<header class="nav">...</header>
<main id="main">
  <!-- title -->
  <!-- client fields -->
  <!-- amount and date -->
  <!-- schedule options -->
  <!-- recap -->
  <!-- primary button -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks new record with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 21. record detail

**Goal.** see one invoice and act on it.

**Sections in order.** status broadcasts, amount, client, line items, reminder timeline, replies, actions.

**Components.** pills, table, timeline, dialog.

**Copy rules.** every number has currency and date.

**Empty, loading and error.** deleted or paid states show what changed and when.

**Skeleton.**

```html
<!-- record detail -->
<header class="nav">...</header>
<main id="main">
  <!-- status broadcasts -->
  <!-- amount -->
  <!-- client -->
  <!-- line items -->
  <!-- reminder timeline -->
  <!-- replies -->
  <!-- actions -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks record detail with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 22. changelog

**Goal.** show what shipped recently.

**Sections in order.** version headers with date, tags, bullet lists, subscribe field.

**Components.** cards, pills, field.

**Copy rules.** verbs first, no marketing adjectives.

**Empty, loading and error.** empty state links to roadmap.

**Skeleton.**

```html
<!-- changelog -->
<header class="nav">...</header>
<main id="main">
  <!-- version headers with date -->
  <!-- tags -->
  <!-- bullet lists -->
  <!-- subscribe field -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks changelog with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 23. roadmap

**Goal.** share what is planned and what shipped.

**Sections in order.** columns for now, next, later with status pills.

**Components.** pills, cards.

**Copy rules.** items are dated or marked undated.

**Empty, loading and error.** none.

**Skeleton.**

```html
<!-- roadmap -->
<header class="nav">...</header>
<main id="main">
  <!-- columns for now -->
  <!-- next -->
  <!-- later with status pills -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks roadmap with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 24. integrations

**Goal.** show everything the product connects to.

**Sections in order.** search, category chips, grid of integration cards, request an integration.

**Components.** search, tabs, cards.

**Copy rules.** each card states what syncs and how often.

**Empty, loading and error.** no results suggests request form.

**Skeleton.**

```html
<!-- integrations -->
<header class="nav">...</header>
<main id="main">
  <!-- search -->
  <!-- category chips -->
  <!-- grid of integration cards -->
  <!-- request an integration -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks integrations with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 25. security

**Goal.** answer security questions.

**Sections in order.** status strip, four guarantees, data table of subprocessors, disclosure process.

**Components.** cards, table.

**Copy rules.** names standards, dates and report links.

**Empty, loading and error.** none.

**Skeleton.**

```html
<!-- security -->
<header class="nav">...</header>
<main id="main">
  <!-- status strip -->
  <!-- four guarantees -->
  <!-- data table of subprocessors -->
  <!-- disclosure process -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks security with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 26. terms

**Goal.** legal terms readable on a phone.

**Sections in order.** table of contents, numbered sections, last updated date, contact.

**Components.** prose measure, toc.

**Copy rules.** plain language where possible, defined terms in bold.

**Empty, loading and error.** none.

**Skeleton.**

```html
<!-- terms -->
<header class="nav">...</header>
<main id="main">
  <!-- table of contents -->
  <!-- numbered sections -->
  <!-- last updated date -->
  <!-- contact -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks terms with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 27. press

**Goal.** assets and facts for writers.

**Sections in order.** brand facts, logo downloads in light and dark, colours, boilerplate, contact.

**Components.** swatches, download buttons.

**Copy rules.** facts include founding year and location.

**Empty, loading and error.** download missing shows a copyable asset name.

**Skeleton.**

```html
<!-- press -->
<header class="nav">...</header>
<main id="main">
  <!-- brand facts -->
  <!-- logo downloads in light and dark -->
  <!-- colours -->
  <!-- boilerplate -->
  <!-- contact -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks press with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 28. waitlist

**Goal.** collect interest before launch.

**Sections in order.** value line, email field, button, what happens next, privacy.

**Components.** field, button, note.

**Copy rules.** say when they will hear back.

**Empty, loading and error.** success replaces the form in place.

**Skeleton.**

```html
<!-- waitlist -->
<header class="nav">...</header>
<main id="main">
  <!-- value line -->
  <!-- email field -->
  <!-- button -->
  <!-- what happens next -->
  <!-- privacy -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks waitlist with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 29. 404

**Goal.** turn a dead link into a route back.

**Sections in order.** code, heading, one sentence, search, two links, three popular pages.

**Components.** error state, search, cards.

**Copy rules.** do not blame the visitor.

**Empty, loading and error.** search empty state suggests docs.

**Skeleton.**

```html
<!-- 404 -->
<header class="nav">...</header>
<main id="main">
  <!-- code -->
  <!-- heading -->
  <!-- one sentence -->
  <!-- search -->
  <!-- two links -->
  <!-- three popular pages -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks 404 with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown

---

## 30. components

**Goal.** show every shared part working together.

**Sections in order.** buttons, fields, badges, cards, alerts, tabs, table, dialog trigger.

**Components.** all primitives at small size.

**Copy rules.** labels are real words from the product.

**Empty, loading and error.** each group has a heading and one sentence.

**Skeleton.**

```html
<!-- components -->
<header class="nav">...</header>
<main id="main">
  <!-- buttons -->
  <!-- fields -->
  <!-- badges -->
  <!-- cards -->
  <!-- alerts -->
  <!-- tabs -->
  <!-- table -->
  <!-- dialog trigger -->
</main>
<footer class="footer">...</footer>
```

**Acceptance checks.**

- [ ] the page answers its goal in the first screen
- [ ] nav marks components with aria-current when it is a top-level destination
- [ ] title and meta description follow the voice file
- [ ] 320px layout has no clipped buttons or sideways scroll
- [ ] keyboard can reach every action in order
- [ ] empty, loading and error states all exist where data is shown
