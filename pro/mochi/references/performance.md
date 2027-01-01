# Performance notes · mochi

How to keep a mochi page fast: what to load, what to delay and which numbers to watch. The style is a small token sheet and plain HTML, so most of the speed comes from loading things in the right order.

**Style:** colour and bounce on a warm cream page, still a real product site · **Tier:** pro

## Budget for a marketing page

| asset | budget | notes |
|---|---|---|
| HTML | under 25 kB | generated server-side or static |
| tokens.css | under 9 kB | one request, cacheable for a year with a fingerprint |
| components.css | under 16 kB | includes the signature parts |
| JavaScript | under 12 kB | only the scripts the page uses |
| Fonts | 2 families, 4 files maximum | woff2 only, subset latin |
| Images | under 300 kB total above the fold | AVIF or WebP with width and height set |
| LCP | under 2.0s on 4G | hero headline is text, not an image |
| CLS | under 0.05 | reserve space for fonts and media |

## Font loading

This style uses `"Bricolage Grotesque"` for display and `"DM Sans"` for body. Load only the weights the token sheet names, with `display=swap` and preconnect hints:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap">
```

Keep the fallback stack from `tokens.css` intact so text is readable before the webfont arrives. Do not preload more than two font files; the rest can arrive after first paint. Never load a font weight that is not used.

## CSS discipline

- Link `tokens.css` first and `components.css` second. No `@import` inside either.
- Inline critical CSS for the hero only if the first request is slow; otherwise a single cacheable stylesheet is cheaper.
- Never ship a CSS framework alongside this skill. The components are the framework.
- Prefix page-specific rules with a page class so they do not leak into other pages.
- Delete unused variants rather than shipping them; the stylesheet is the design system, not a museum.

## Images and media

- Every image has `width` and `height` attributes or CSS `aspect-ratio` to prevent layout shift.
- Screenshots of the product use the surface colour behind them so edges do not show a white box on a dark theme.
- Decorative illustrations are inline SVG with `aria-hidden="true"`; no request and no alt noise.
- Lazy-load everything below the first viewport with `loading="lazy"`; never lazy-load the hero.

## JavaScript discipline

- The example pages work with scripts disabled: tabs show the first panel, dialogs stay closed, the reminder button does nothing harmful.
- Scripts go before `</body>` and attach with `addEventListener`; no inline handlers in markup.
- One script per behaviour, copied from `scripts.md`; do not bundle a framework for a toast.
- Defer anything not needed for first interaction.

## Measuring

Run Lighthouse on the landing example at mobile settings and record LCP, CLS and TBT. The style should land on 95 or better for performance when fonts and images follow the budget. If a score drops, check images and font weights first; the CSS is small by construction.

| metric | target | where it comes from |
|---|---|---|
| LCP | under 2.0s | hero text or product surface |
| CLS | under 0.05 | reserved media and font fallback |
| INP | under 200ms | no long tasks; reminder click is trivial |
| Requests | under 12 | tokens, components, fonts, one script |

