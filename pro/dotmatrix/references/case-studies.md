# Case studies · dotmatrix

Eight worked examples of building with this skill from a one-line brief to a checked page. Each study lists the brief, the plan, the sections built, the tricky part and the result measured by hand.

**Style:** a monochrome hardware interface: dot-matrix display, red indicator, OS widget frames and barcode rules. **Tier:** pro. **Ground:** `--dt-bg` · **Surface:** `--dt-surface` · **Ink:** `--dt-ink` · **Accent:** `--dt-red`.

---

## 01. freelance studio

**Brief.** Build a site for a freelance studio: a two-person design studio invoicing twelve clients. replaced a spreadsheet plus manual follow-ups.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** place three dt-widget tiles below the actions with real numbers.

---

## 02. cafe chain

**Brief.** Build a site for a cafe chain: six locations paying suppliers on fixed terms. moved reminders out of a shared inbox.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** use dt-frame for panels that hold lists or settings.

---

## 03. photography practice

**Brief.** Build a site for a photography practice: wedding photographer with deposits and final balances. deposit invoices never got follow-up.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** close with a black band and white buttons.

---

## 04. boutique agency

**Brief.** Build a site for a boutique agency: a fifteen-person agency with larger invoices. late payments stretched cash flow.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** open with a dot-grid hero, a mono kicker with red square and a dot-matrix headline.

---

## 05. tutoring network

**Brief.** Build a site for a tutoring network: independent tutors sharing one billing address. parents paid late by a few days each month.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** place three dt-widget tiles below the actions with real numbers.

---

## 06. print workshop

**Brief.** Build a site for a print workshop: small print run producer with purchase orders. purchase orders needed reference notes on every invoice.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** use dt-frame for panels that hold lists or settings.

---

## 07. consulting solo

**Brief.** Build a site for a consulting solo: one consultant with retainers. retainer invoices were forgotten in the busy weeks.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** close with a black band and white buttons.

---

## 08. music school

**Brief.** Build a site for a music school: lessons billed monthly per family. term cards and late notices.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** open with a dot-grid hero, a mono kicker with red square and a dot-matrix headline.

---

## 09. coworking space

**Brief.** Build a site for a coworking space: desk and meeting-room invoicing. three different reminder schedules by contract type.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** place three dt-widget tiles below the actions with real numbers.

---

## 10. independent film

**Brief.** Build a site for a independent film: invoice installments for a short film. milestone billing.

**Four-line plan.**

```
colour   ground --dt-bg · surface --dt-surface · accent --dt-red
type     display Doto / body Inter
layout   12 columns, 70rem container, 24px gap
signature display is Doto 900 at line-height 1; body is 15px Inter at 1.55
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

**Reusable lesson.** use dt-frame for panels that hold lists or settings.
