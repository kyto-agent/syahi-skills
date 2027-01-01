# Case studies · lexo

Eight worked examples of building with this skill from a one-line brief to a checked page. Each study lists the brief, the plan, the sections built, the tricky part and the result measured by hand.

**Style:** linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero. **Tier:** pro. **Ground:** `--le-bg` · **Surface:** `--le-surface` · **Ink:** `--le-ink` · **Accent:** `--le-indigo`.

---

## 01. freelance studio

**Brief.** Build a site for a freelance studio: a two-person design studio invoicing twelve clients. replaced a spreadsheet plus manual follow-ups.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** reminders on day 3, 7 and 14 wait for payment and stop on their own.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** put a le-product window in the first screen with sidebar, rows and a detail pane that shows real invoice data.

---

## 02. cafe chain

**Brief.** Build a site for a cafe chain: six locations paying suppliers on fixed terms. moved reminders out of a shared inbox.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** one ledger with status pills, weekly digest number.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-glow-card for features, with the lit top hairline and hover border brighten.

---

## 03. photography practice

**Brief.** Build a site for a photography practice: wedding photographer with deposits and final balances. deposit invoices never got follow-up.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** deposit and balance schedules each capped at two reminders.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-grid with 1px gaps over a line backdrop for three-column feature sets.

---

## 04. boutique agency

**Brief.** Build a site for a boutique agency: a fifteen-person agency with larger invoices. late payments stretched cash flow.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** late fee line and escalation to a named person at day 21.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-pill with an indigo dot for status and le-kbd for shortcuts.

---

## 05. tutoring network

**Brief.** Build a site for a tutoring network: independent tutors sharing one billing address. parents paid late by a few days each month.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** gentle reminders sent on the right day, paid links.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-strip for a quiet logo row and le-band with the bottom indigo glow to close a page.

---

## 06. print workshop

**Brief.** Build a site for a print workshop: small print run producer with purchase orders. purchase orders needed reference notes on every invoice.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** custom fields and a PDF layout that carries the PO.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** keep density high: compact rows, 13 to 15px UI text, mono ids, tnum figures.

---

## 07. consulting solo

**Brief.** Build a site for a consulting solo: one consultant with retainers. retainer invoices were forgotten in the busy weeks.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** recurring invoices with a fixed reminder schedule.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** open with a le-badge pill, a centred or left le-h1 clipped white to grey, a quiet lede and two actions: le-cta indigo and le-ghost.

---

## 08. music school

**Brief.** Build a site for a music school: lessons billed monthly per family. term cards and late notices.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** term invoices grouped by family with a paid status everyone can see.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** put a le-product window in the first screen with sidebar, rows and a detail pane that shows real invoice data.

---

## 09. coworking space

**Brief.** Build a site for a coworking space: desk and meeting-room invoicing. three different reminder schedules by contract type.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** per-contract schedule presets.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-glow-card for features, with the lit top hairline and hover border brighten.

---

## 10. independent film

**Brief.** Build a site for a independent film: invoice installments for a short film. milestone billing.

**Four-line plan.**

```
colour   ground --le-bg · surface --le-surface · accent --le-indigo
type     display Inter / body Inter
layout   12 columns, 68rem container, 24px gap
signature display is Inter 600 at -0.03em with line-height 1.02; body is Inter 15px at 1.6
```

**What changed.** installment schedule with a visible recap.

**Sections built.**

1. Nav with one primary action.
2. Hero with a plain headline and a product artifact.
3. Three feature cells, each naming the mechanism.
4. Proof strip with two real numbers and a named quote.
5. Pricing preview with three plans.
6. FAQ with four questions.
7. Closing band and footer.

**Tricky part.** The artifact needed real rows at 320px without scroll. Solved with a stacked layout and a horizontal-scroll frame only around tables.

**Result.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast pairs measured and passing
- [ ] all eight component states present
- [ ] copy rewritten from the voice rules

**Reusable lesson.** use le-grid with 1px gaps over a line backdrop for three-column feature sets.
