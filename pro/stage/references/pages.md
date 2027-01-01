# Page recipes · stage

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

- landing: violet hero with three orbs and slide | ticker of promises | glass cards | gradient band.

**Copy job**

- hero names the product and its outcome in one sentence; each feature names one real capability; pricing preview shows a real price; FAQ answers an actual objection; closing repeats the primary action, not a new idea.

**Pitfalls**

- six sections all saying 'fast, simple, secure' (stage: light grounds or more than three orbs).
- hero without a single real product pixel (stage: light grounds or more than three orbs).
- invented customer logos (stage: light grounds or more than three orbs).
- three equal rounded cards used for every feature (stage: light grounds or more than three orbs).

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

- pricing: three glass cards, middle with violet glow border and tag.

**Copy job**

- state who each tier is for, what changes at the boundary, and what is not included (footnotes); no fake discount timers or strikethrough prices.

**Pitfalls**

- a fake monthly/yearly toggle that does not change prices (stage: light grounds or more than three orbs).
- a plan priced as 'Contact us' in the middle of three self-serve tiers (stage: light grounds or more than three orbs).
- missing limits footnote (stage: light grounds or more than three orbs).
- a highlighted plan that is not the one you want most people to pick (stage: light grounds or more than three orbs).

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

- dashboard: dark glass cards with mono KPI figures.

**Copy job**

- titles name the view; empty states say what appears here and how to create the first item; numbers always include their unit and date.

**Pitfalls**

- a row of four vanity counters with no context (stage: light grounds or more than three orbs).
- empty tables with no empty state (stage: light grounds or more than three orbs).
- actions hidden behind hover only (stage: light grounds or more than three orbs).
- numbers not aligned in a column (stage: light grounds or more than three orbs).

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

- docs: dark rail with lilac active pill, glass code cards.

**Copy job**

- titles name the task; code samples are runnable and show output; warnings say what breaks and how to undo it.

**Pitfalls**

- a wall of code with no expected output (stage: light grounds or more than three orbs).
- navigation that hides the current page (stage: light grounds or more than three orbs).
- copy buttons that do not confirm (stage: light grounds or more than three orbs).
- tables of parameters wider than the column with no wrap (stage: light grounds or more than three orbs).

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

- article: 62ch, gradient kicker, pull quote in violet rule.

**Copy job**

- the headline declares a point; the deck adds one fact; subheads let a skimmer follow the argument; captions explain why the figure matters.

**Pitfalls**

- five equal-size pull quotes (stage: light grounds or more than three orbs).
- image captions that restate the image (stage: light grounds or more than three orbs).
- headings that tease rather than name (stage: light grounds or more than three orbs).
- reading time invented (stage: light grounds or more than three orbs).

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

- form: one glass card, violet button, white-alpha inputs.

**Copy job**

- the heading names the step; labels name the data; errors say what to fix; the button says what happens next and nothing is hidden in fine print.

**Pitfalls**

- placeholder-only labels (stage: light grounds or more than three orbs).
- error message that just says 'invalid' (stage: light grounds or more than three orbs).
- a single huge page with no grouping (stage: light grounds or more than three orbs).
- autofocus stealing scroll on mobile (stage: light grounds or more than three orbs).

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

- save buttons that do not say what changed (stage: light grounds or more than three orbs).
- destructive actions with no confirmation and no undo (stage: light grounds or more than three orbs).
- toggles that save instantly with no feedback (stage: light grounds or more than three orbs).
- settings mixed with account billing (stage: light grounds or more than three orbs).

## States gallery

**Sections**

1. One section per state: loading, empty, error, success, permission, offline, 404
2. Each state shown in its real footprint
3. Copy under each with what triggers it
4. No placeholder-only lorem anywhere

**Copy job**

- every state has one sentence that says what happened and one action that moves forward; never blame the user.

**Pitfalls**

- skeletons that do not match the final layout (stage: light grounds or more than three orbs).
- empty states with no action (stage: light grounds or more than three orbs).
- error states that expose stack traces (stage: light grounds or more than three orbs).
- loading spinners on top of each other (stage: light grounds or more than three orbs).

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

