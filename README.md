# syahi-skills

Five complete UI style skills for AI coding agents, rebuilt from scratch in January 2027 after reading docs from 1,092 public design-skill repositories (1,939 files). Each skill is a self-contained folder: token sheet, component library, 38+ reference guides, five live reference pages, 27 finished example pages, and three zero-dependency Node scripts.

| skill | tier | lines | files | style in one line |
|---|---|---|---|---|
| `apple-ui` | free | 12,213 | 79 | calm centred product pages: soft grey ground, white surfaces, one action blue, SF-style type, wide soft shadows |
| `zox` | free | 12,063 | 79 | near-black Vercel-like product dark: crisp white type, hairlines of light, one blue link, Geist Mono labels, terminal panels |
| `mochi` | pro | 26,831 | 139 | cute colourful energy that stays credible: cream ground, berry and fruit accents, chunky rounded cards, bouncy springs, stickers, confetti |
| `editorial` | pro | 26,844 | 149 | a printed magazine spread as a website: newsprint ground, Playfair Display, drop caps, rules, one crimson accent |
| `luxe` | pro | 29,136 | 137 | an atelier page: ivory ground, Cormorant Garamond, centred symmetry, antique gold hairlines, deep green closing band |

Line counts are `wc -l` across all files in the folder. Folder layout: free skills in `skills/<name>/`, pro skills in `pro/<name>/`.

## what is inside one skill

- `SKILL.md` entry point: when to use, four-line plan, load order, quick references, verify loop, study notes
- `references/tokens.css` raw palette, semantic aliases, type scale, space, layout, motion, controls, reset, z-index
- `references/components.css` full shared component library plus the style's signature parts
- `references/patterns.html`, `specimens.html`, `colour.html`, `states.html`, `motion.html` live reference pages
- `references/*.md` 38 guides: colours, typography, layout, motion, accessibility, voice, states, pages, components, rules, recipes, prompts, checklist, api, foundations, testing, layouts, scripts, copy, glossary, migration, tokens-reference, page-patterns, audit, blocks, qa, email, print, handbook, performance, i18n, code-review, variants, keyboard, forms, tables, icons, and a live audit walkthrough
- `examples/` 27 complete pages built with the same Raseed invoicing product: landing, pricing, dashboard, docs, article, signin, settings, 404, onboarding, changelog, customers, invoice, components, blog, contact, about, faq, security, integrations, roadmap, terms, press, team, status, waitlist, emails, print-invoice
- `scripts/validate.mjs`, `contrast.mjs`, `scaffold.mjs`, `rules.json`

## use a skill

Drop the folder into your agent's skills directory (for example `~/.claude/skills/syahi-zox/`) and ask for a page in that style. To preview locally:

```bash
cd skills/zox
python3 -m http.server 8080
# http://localhost:8080/references/patterns.html
# http://localhost:8080/examples/landing.html
```

## verify

```bash
cd skills/zox
node scripts/contrast.mjs          # recomputes every contrast pair; prints all N measured pairs pass
node scripts/validate.mjs examples/landing.html
```

All five skills pass `contrast.mjs` (20 measured pairs each) and every one of the 27 example pages and 5 reference pages validates with 0 errors under `validate.mjs`.

## live site

https://kyto.devanshx.com/syahi-skills/ · per-skill details and before/after drag sliders at `compare/<skill>/`, full demo pages at `sites/<skill>/`.

## zip

`syahi-skills.zip` at the repo root contains the five skill folders and this README.
