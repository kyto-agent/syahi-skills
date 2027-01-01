# Internationalisation · voltage

Fourteen rules for copy, dates, numbers and layout when a site ships in more than one language.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. copy length

- rule: allow 30 percent expansion in buttons and headings.
- check: test with a pseudo-locale before shipping a real one.

## 02. no text in images

- rule: all words live in html.
- check: test with a pseudo-locale before shipping a real one.

## 03. lang attribute

- rule: set lang on html and on inline foreign phrases.
- check: test with a pseudo-locale before shipping a real one.

## 04. dates

- rule: use Intl.DateTimeFormat, never a hand format.
- check: test with a pseudo-locale before shipping a real one.

## 05. numbers

- rule: use Intl.NumberFormat with currency and locale.
- check: test with a pseudo-locale before shipping a real one.

## 06. direction

- rule: use logical properties margin-inline and padding-inline.
- check: test with a pseudo-locale before shipping a real one.

## 07. fonts

- rule: choose families with the needed script coverage.
- check: test with a pseudo-locale before shipping a real one.

## 08. pluralisation

- rule: use Intl.PluralRules for counts.
- check: test with a pseudo-locale before shipping a real one.

## 09. sorting

- rule: use Intl.Collator for names.
- check: test with a pseudo-locale before shipping a real one.

## 10. time zones

- rule: store utc and show the user zone with a hint.
- check: test with a pseudo-locale before shipping a real one.

## 11. truncation

- rule: avoid fixed heights on text containers.
- check: test with a pseudo-locale before shipping a real one.

## 12. forms

- rule: never validate by english characters only.
- check: test with a pseudo-locale before shipping a real one.

## 13. legal

- rule: keep terms separate per region.
- check: test with a pseudo-locale before shipping a real one.

## 14. testing

- rule: pseudo-localise with 30 percent longer strings and accents.
- check: test with a pseudo-locale before shipping a real one.
