# Responsive atlas · voltage

Ten breakpoint scenarios and exactly what changes at each one.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. 1280 wide

**What changes.** full 12 columns, gutter 24px, section 104px.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 02. 1024 small laptop

**What changes.** container shrinks, bento spans still fit.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 03. 900 tablet

**What changes.** bento to full width, 3-up to 2-up, product window stacks.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 04. 768 tablet portrait

**What changes.** nav links collapse to sheet button, section 80px.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 05. 640 large phone

**What changes.** one column, cards padding 16px, buttons can go full width.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 06. 390 phone

**What changes.** gutter 20px, headline clamp low end, tables become cards.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 07. 320 small phone

**What changes.** no fixed widths, pills wrap, no horizontal scroll.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 08. landscape phone

**What changes.** hero not taller than viewport.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 09. 200 percent zoom

**What changes.** reflows like 640px without scroll.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.

## 10. print

**What changes.** nav hidden, black on white.
**Test.** resize in DevTools, check scrollWidth, screenshot the hero and one table.
**Fail if.** any text is clipped, any control is under 44px, or a decorative layer causes overflow.
