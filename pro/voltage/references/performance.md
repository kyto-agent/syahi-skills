# Performance atlas · voltage

Budget, loading order, font strategy and the twenty checks that keep pages fast.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps. **Tier:** pro. **Ground:** `--vt-pink` · **Surface:** `--vt-surface` · **Ink:** `--vt-ink` · **Accent:** `--vt-yellow`.

## 01. html

**Budget.** under 40 KB before content.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 02. css

**Budget.** tokens plus components under 30 KB uncompressed.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 03. fonts

**Budget.** at most three families and five weights, display swap.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 04. images

**Budget.** explicit width and height, lazy below the fold, avif or webp.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 05. scripts

**Budget.** deferred, under 8 KB per page for interactions.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 06. lcp

**Budget.** under 2.0s on a mid phone over 4g.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 07. cls

**Budget.** under 0.05.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## 08. inp

**Budget.** under 200ms.
**How.** check the network panel and lighthouse on a throttled profile; fix the largest item first.

## check 01: preconnect

- add preconnect for the font origin.
- confirm in the audit and record the before and after.

## check 02: font swap

- display=swap on every font link.
- confirm in the audit and record the before and after.

## check 03: fallback metrics

- size-adjust fallback to reduce shift.
- confirm in the audit and record the before and after.

## check 04: critical css

- inline tokens only for the first screen if needed.
- confirm in the audit and record the before and after.

## check 05: image dimensions

- width and height on every img.
- confirm in the audit and record the before and after.

## check 06: lazy load

- loading=lazy for below-the-fold media.
- confirm in the audit and record the before and after.

## check 07: defer scripts

- defer on every script tag.
- confirm in the audit and record the before and after.

## check 08: no third party

- zero trackers by default.
- confirm in the audit and record the before and after.

## check 09: svg inline

- inline small icons, sprite for repeats.
- confirm in the audit and record the before and after.

## check 10: cache headers

- long cache for fonts and css with hashed names.
- confirm in the audit and record the before and after.

## check 11: compression

- brotli or gzip on text assets.
- confirm in the audit and record the before and after.

## check 12: dom size

- under 1500 nodes per page.
- confirm in the audit and record the before and after.

## check 13: no layout thrash

- batch reads then writes in scripts.
- confirm in the audit and record the before and after.

## check 14: passive listeners

- passive true on scroll and touch.
- confirm in the audit and record the before and after.

## check 15: content-visibility

- apply to long off-screen sections.
- confirm in the audit and record the before and after.

## check 16: print css

- print stylesheet removes chrome.
- confirm in the audit and record the before and after.

## check 17: reduced data

- respect save-data for heavy media.
- confirm in the audit and record the before and after.

## check 18: skeleton timing

- show after 300ms only.
- confirm in the audit and record the before and after.
