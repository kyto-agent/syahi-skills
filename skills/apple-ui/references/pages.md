# Page recipes · apple-ui

Recipes tell you how to compose whole pages in this style without stamping the same layout on everything. Each recipe lists the order of sections, the grid split, the exact mood for the copy, and the pitfalls specific to this style. Use the tokens and components; never reuse a landing skeleton for a dashboard.

## 0. How to read a recipe

- **Sections** are the order a reader expects in this style. You can drop one, never add a section that repeats another.
- **Grid** refers to the 12-column grid in `layout.md`. Splits like 8/4 mean main content 8 columns, rail 4.
- **Copy** is the job of the words in each block; the tone is from `voice.md`.
- **Pitfalls** are the mistakes most likely to make this page look generated in this style.

## Landing page

**Sections**

1. Nav with wordmark, 3 links, one action
2. Hero: label, headline, lede, primary and secondary action
3. A real product artifact in the first two screens
4. Three or four features, each a name and a sentence
5. One proof or fact band with real numbers
6. Pricing preview or link to full pricing
7. FAQ in native details rows
8. Closing call to action and footer

**In this style**

- centred hero with frosted pill nav above.
- white product card with soft shadow under the headline.
- quiet spec strip of three facts.
- closing band on #1d1d1f or white with one pill.

**Copy job**

- hero names the product and its outcome in one sentence; each feature names one real capability; pricing preview shows a real price; FAQ answers an actual objection; closing repeats the primary action, not a new idea.

**Pitfalls**

- six sections all saying 'fast, simple, secure' (apple-ui: white cards without shadow or ground contrast).
- hero without a single real product pixel (apple-ui: white cards without shadow or ground contrast).
- invented customer logos (apple-ui: white cards without shadow or ground contrast).
- three equal rounded cards used for every feature (apple-ui: white cards without shadow or ground contrast).

## Pricing page

**Sections**

1. Short intro: who the plans are for, monthly or yearly in one clear sentence
2. Billing toggle if both periods exist, as a real control that changes the numbers
3. Three plan cards or cells with one recommended, price in display or mono figures
4. Feature comparison table below, hairline rows, group by capability
5. Footnotes for limits and taxes
6. FAQ for billing questions
7. Closing CTA

**In this style**

- three white cards on grey, featured marked by blue CTA not by a fill.
- monthly/annual as a pill segmented control that really switches prices.
- footnote row of conditions in 12px.

**Copy job**

- state who each tier is for, what changes at the boundary, and what is not included (footnotes); no fake discount timers or strikethrough prices.

**Pitfalls**

- a fake monthly/yearly toggle that does not change prices (apple-ui: white cards without shadow or ground contrast).
- a plan priced as 'Contact us' in the middle of three self-serve tiers (apple-ui: white cards without shadow or ground contrast).
- missing limits footnote (apple-ui: white cards without shadow or ground contrast).
- a highlighted plan that is not the one you want most people to pick (apple-ui: white cards without shadow or ground contrast).

## App dashboard

**Sections**

1. Slim top bar with workspace and account
2. Page title row with one primary action
3. Summary row of 3 stats in real numbers
4. Filters in one row above the table
5. Dense table with status and row actions
6. Empty state when there are no rows
7. Pagination or load more, totals row

**In this style**

- app surface uses the same tokens but denser spacing.
- kpi row as white cards, 18px radius.
- tables inside rounded 18px cards, hairline rows, no zebra.

**Copy job**

- titles name the view; empty states say what appears here and how to create the first item; numbers always include their unit and date.

**Pitfalls**

- a row of four vanity counters with no context (apple-ui: white cards without shadow or ground contrast).
- empty tables with no empty state (apple-ui: white cards without shadow or ground contrast).
- actions hidden behind hover only (apple-ui: white cards without shadow or ground contrast).
- numbers not aligned in a column (apple-ui: white cards without shadow or ground contrast).

## Docs page

**Sections**

1. Left rail of sections, sticky on desktop
2. Article column at prose measure
3. On-this-page index on wide screens
4. Code blocks with copy button and language label
5. Callouts for notes and warnings
6. Prev and next links as hairline rows
7. Version or last-updated line

**In this style**

- left sidebar on #fbfbfd, 240px.
- 17px body, code blocks in white cards with 12px radius.

**Copy job**

- titles name the task; code samples are runnable and show output; warnings say what breaks and how to undo it.

**Pitfalls**

- a wall of code with no expected output (apple-ui: white cards without shadow or ground contrast).
- navigation that hides the current page (apple-ui: white cards without shadow or ground contrast).
- copy buttons that do not confirm (apple-ui: white cards without shadow or ground contrast).
- tables of parameters wider than the column with no wrap (apple-ui: white cards without shadow or ground contrast).

## Longform article

**Sections**

1. Masthead or small header with section
2. Rubric or category, headline, deck
3. Byline with date and reading time
4. Body at 34em with subheads
5. One pull quote or figure mid-article
6. Footnotes or sources
7. Related items and a subscribe or CTA block

**In this style**

- narrow 44rem reading column, h1 clamp.
- figures full width in rounded cards with a caption in #6e6e73.

**Copy job**

- the headline declares a point; the deck adds one fact; subheads let a skimmer follow the argument; captions explain why the figure matters.

**Pitfalls**

- five equal-size pull quotes (apple-ui: white cards without shadow or ground contrast).
- image captions that restate the image (apple-ui: white cards without shadow or ground contrast).
- headings that tease rather than name (apple-ui: white cards without shadow or ground contrast).
- reading time invented (apple-ui: white cards without shadow or ground contrast).

## Sign-in or single form

**Sections**

1. Centred or side-by-side card, one column
2. Heading that says what the step is
3. Real labels above 44px inputs
4. One primary button full width
5. Secondary link for recovery or switch
6. Error summary above fields
7. Trust line: privacy or what happens next

**In this style**

- one centred card 420px wide, 18px radius, shadow soft.
- 44px inputs with 12px radius, real label above, one full-width pill button.

**Copy job**

- the heading names the step; labels name the data; errors say what to fix; the button says what happens next and nothing is hidden in fine print.

**Pitfalls**

- placeholder-only labels (apple-ui: white cards without shadow or ground contrast).
- error message that just says 'invalid' (apple-ui: white cards without shadow or ground contrast).
- a single huge page with no grouping (apple-ui: white cards without shadow or ground contrast).
- autofocus stealing scroll on mobile (apple-ui: white cards without shadow or ground contrast).

## Settings

**Sections**

1. Left tab list or rail of groups
2. Each group a panel with title and description
3. Rows with label, helper, control right-aligned
4. Destructive zone separated at the bottom with confirmation
5. Save bar or per-row save with clear result
6. Unsaved changes guard

**Copy job**

- group titles use the user's words; helper text explains consequences; destructive actions name the object being removed and whether it can be undone.

**Pitfalls**

- save buttons that do not say what changed (apple-ui: white cards without shadow or ground contrast).
- destructive actions with no confirmation and no undo (apple-ui: white cards without shadow or ground contrast).
- toggles that save instantly with no feedback (apple-ui: white cards without shadow or ground contrast).
- settings mixed with account billing (apple-ui: white cards without shadow or ground contrast).

## States gallery

**Sections**

1. One section per state: loading, empty, error, success, permission, offline, 404
2. Each state shown in its real footprint
3. Copy under each with what triggers it
4. No placeholder-only lorem anywhere

**Copy job**

- every state has one sentence that says what happened and one action that moves forward; never blame the user.

**Pitfalls**

- skeletons that do not match the final layout (apple-ui: white cards without shadow or ground contrast).
- empty states with no action (apple-ui: white cards without shadow or ground contrast).
- error states that expose stack traces (apple-ui: white cards without shadow or ground contrast).
- loading spinners on top of each other (apple-ui: white cards without shadow or ground contrast).

## Page assembly snippet

```html
<link rel="stylesheet" href="references/tokens.css">
<link rel="stylesheet" href="references/components.css">
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="/">raseed<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
    </nav>
    <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#start">Start free</a></div>
  </div>
</header>
<main id="main">
  <section class="section container"> … </section>
</main>
<footer class="footer"><div class="container footer__grid"> … </div></footer>
```

## Mobile first notes

- Write the phone DOM first: the order sections stack on 390px must be the order they appear in the source.
- Sidebars become blocks above or below content, never hidden unless the content is duplicated in a menu.
- Tables use `.table--stack` with `data-label` on cells so rows read as label/value pairs on phones.
- Buttons in a group go full width only when there are two or fewer; three or more stay inline and wrap.

