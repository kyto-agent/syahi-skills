# vizi · syahi-skills

pro style skill. a sharp, hairline product system with one chili-red accent and real UI on the page.

| | |
|---|---|
| tier | pro |
| prefix | `vz-*` |
| use for | SaaS and AI product sites, developer tools, component and template galleries, dashboards, docs and multi-page marketing sites |
| faces | "Cabinet Grotesk" (display), "Satoshi" (body) |
| ground | `--vz-bg` → `#fafafa` |
| accent | `--vz-chili-500` → `#cd1c18` |
| version | 4.0.0 |

## start here

1. `SKILL.md`
2. `references/tokens.css`
3. `references/components.css`
4. `examples/landing.html`
5. `references/patterns.html` (serve locally to view)

## verify

```bash
node scripts/contrast.mjs
node scripts/validate.mjs examples/landing.html
```

## contents

| path | what |
|---|---|
| `SKILL.md` | entry point, four-line plan, load order, verification loop |
| `references/tokens.css` | raw palette, semantic aliases, scales, base |
| `references/components.css` | shared components and signature parts |
| `references/tokens.json` | machine readable tokens |
| `references/colour.html` | live palette |
| `references/specimens.html` | live type specimen |
| `references/patterns.html` | live component gallery |
| `references/states.html` | live component states |
| `references/motion.html` | live motion patterns |
| `references/*.md` | colours, typography, layout, motion, accessibility, voice, states, pages, cookbook, components, rules, recipes, prompts, checklist, api, foundations, testing, layouts, scripts, copy, glossary, migration, tokens-reference, page-patterns, audit, blocks, qa, email, print, handbook, performance, i18n, code-review, variants, keyboard, forms, tables, icons |
| `examples/` | 27 complete pages: landing, pricing, dashboard, docs, article, signin, settings, 404, onboarding, changelog, customers, invoice, components, blog, contact, about, faq, security, integrations, roadmap, terms, press, team, status, waitlist, emails, print-invoice |
| `scripts/` | validate.mjs, contrast.mjs, scaffold.mjs, rules.json |

## preview

```bash
python3 -m http.server 8080
# http://localhost:8080/references/patterns.html
# http://localhost:8080/examples/landing.html
# http://localhost:8080/examples/emails.html
```
