# Syndication atlas · metadata, feeds, cards and print

A publication's page is the thing a reader reads; the metadata is the thing machines read so the reader finds it. This atlas covers the head of a page in the editorial style, structured data for articles and issues, feeds, sitemaps, social cards, canonical rules and the print stylesheet — each with the exact markup.

Everything here passes `scripts/validate.mjs`: no raw hex outside the palette (SVG card art uses `currentColor` or the palette's tokens), no shadows, no gradients.

---

## 1. The head, in full

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The co-op that saved the steelworks · Even</title>
  <meta name="description" content="Eleven years after the closure notice, 240 people own the plant that used to own the town.">
  <link rel="canonical" href="https://evenmag.test/feature-steelworks.html">

  <!-- type: the same three faces the page uses -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap">

  <!-- style -->
  <link rel="stylesheet" href="references/tokens.css">
  <link rel="stylesheet" href="references/components.css">

  <!-- feeds -->
  <link rel="alternate" type="application/rss+xml" title="Even · issues" href="https://evenmag.test/feed.xml">
  <link rel="alternate" type="application/rss+xml" title="Even · Thursday letter" href="https://evenmag.test/letter.xml">

  <!-- social -->
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Even">
  <meta property="og:title" content="The co-op that saved the steelworks">
  <meta property="og:description" content="Eleven years after the closure notice, 240 people own the plant that used to own the town.">
  <meta property="og:url" content="https://evenmag.test/feature-steelworks.html">
  <meta property="og:image" content="https://evenmag.test/cards/feature-steelworks.svg">
  <meta property="og:image:alt" content="Even · Issue 07 · The co-op that saved the steelworks">
  <meta property="article:published_time" content="2027-03-04T07:00:00+00:00">
  <meta property="article:author" content="Ravi Sen">
  <meta property="article:section" content="Feature">
  <meta name="twitter:card" content="summary_large_image">

  <script type="application/ld+json">…</script>
</head>
```

| tag | rule |
|---|---|
| `<title>` | headline, then publication name, separated by ` · `. Under 60 characters. |
| `description` | the deck, unchanged. Never a keyword list. |
| `canonical` | one per page, absolute, no trailing slash on `.html` pages |
| `og:title` | the headline, without the publication name |
| `og:description` | the deck again |
| `og:image` | 1200×630, vector or PNG, no text smaller than 40px |
| `og:image:alt` | publication, issue and headline |
| `article:published_time` | ISO 8601 with offset |
| `twitter:card` | `summary_large_image` |

---

## 2. Structured data for an article

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "The co-op that saved the steelworks",
  "description": "Eleven years after the closure notice, 240 people own the plant that used to own the town.",
  "datePublished": "2027-03-04T07:00:00+00:00",
  "dateModified": "2027-03-06T10:12:00+00:00",
  "author": [{ "@type": "Person", "name": "Ravi Sen" }],
  "publisher": {
    "@type": "Organization",
    "name": "Even",
    "url": "https://evenmag.test/"
  },
  "isPartOf": {
    "@type": "PublicationIssue",
    "issueNumber": "7",
    "datePublished": "2027-03-04"
  },
  "image": ["https://evenmag.test/cards/feature-steelworks.svg"],
  "articleSection": "Feature",
  "wordCount": 4200,
  "inLanguage": "en"
}
</script>
```

Field rules for a publication:

| field | value | note |
|---|---|---|
| `@type` | `NewsArticle` for news, `Article` for features and reviews | one per page |
| `headline` | max 110 characters | must match the `<h1>` |
| `datePublished` | with timezone offset | never only a date for news |
| `dateModified` | set when a correction is appended | the visible correction date |
| `author` | person with a name; array for several | never "Staff" |
| `publisher` | name and url | a logo is optional |
| `isPartOf` | `PublicationIssue` with number and date | ties a piece to an issue |
| `articleSection` | the rubric's text | same word as the page |
| `wordCount` | body words only | matches the fact-check sheet |

---

## 3. Other structured data blocks

### 3.1 Breadcrumb trail

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Even", "item": "https://evenmag.test/" },
    { "@type": "ListItem", "position": 2, "name": "Archive", "item": "https://evenmag.test/archive.html" },
    { "@type": "ListItem", "position": 3, "name": "Issue 07", "item": "https://evenmag.test/issue-07.html" },
    { "@type": "ListItem", "position": 4, "name": "The co-op that saved the steelworks" }
  ]
}
</script>
```

It must match the visible `.crumbs` trail exactly, including the last item without an `item`.

### 3.2 An FAQ page

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How often does the print issue come?",
      "acceptedAnswer": { "@type": "Answer", "text": "Four times a year: March, June, September and December. Posted flat so the spine does not crack." }
    },
    {
      "@type": "Question",
      "name": "What happens if an issue arrives damaged?",
      "acceptedAnswer": { "@type": "Answer", "text": "Write to us and we post another the same week. No photographs of the envelope required." }
    }
  ]
}
</script>
```

Only mark up questions that are visible on the page, and only answers that match the accordion text word for word.

### 3.3 An organization

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  "name": "Even",
  "url": "https://evenmag.test/",
  "foundingDate": "2024-09",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "14 Bridge Street",
    "addressLocality": "Sunderland",
    "postalCode": "SR1 1AA",
    "addressCountry": "GB"
  }
}
</script>
```

---

## 4. RSS and Atom

A publication ships one feed for issues and, optionally, one for the letter. The whole feed is under 40 items; older items live in the archive.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Even · issues</title>
    <link>https://evenmag.test/</link>
    <description>Slow reporting on work, place and money. Four issues a year.</description>
    <language>en-gb</language>
    <atom:link href="https://evenmag.test/feed.xml" rel="self" type="application/rss+xml"/>
    <item>
      <title>The co-op that saved the steelworks</title>
      <link>https://evenmag.test/feature-steelworks.html</link>
      <guid isPermaLink="true">https://evenmag.test/feature-steelworks.html</guid>
      <pubDate>Thu, 04 Mar 2027 07:00:00 +0000</pubDate>
      <category>Feature</category>
      <author>desk@evenmag.test (Ravi Sen)</author>
      <description>Eleven years after the closure notice, 240 people own the plant that used to own the town.</description>
    </item>
    <item>
      <title>Six hours on the night bus</title>
      <link>https://evenmag.test/feature-nightbus.html</link>
      <guid isPermaLink="true">https://evenmag.test/feature-nightbus.html</guid>
      <pubDate>Thu, 04 Mar 2027 07:00:00 +0000</pubDate>
      <category>Reportage</category>
      <author>desk@evenmag.test (Marta Oyelaran)</author>
      <description>The Route 19 runs from the hospital to the docks and back. The people who ride it are the city's third shift.</description>
    </item>
  </channel>
</rss>
```

| rule | detail |
|---|---|
| item description | the deck, not the first 200 words of the body |
| `guid` | the canonical URL, `isPermaLink="true"` |
| `pubDate` | RFC 822, with offset |
| ordering | newest first; the same `pubDate` for every piece in an issue |
| full text | never: a reader is sent to the page, not given the article |
| `<link rel="alternate">` | one in the head for each feed |

---

## 5. Sitemap and robots

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://evenmag.test/</loc>
    <lastmod>2027-03-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://evenmag.test/feature-steelworks.html</loc>
    <lastmod>2027-03-06</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://evenmag.test/archive.html</loc>
    <lastmod>2027-03-04</lastmod>
    <priority>0.6</priority>
  </url>
</urlset>
```

```txt
User-agent: *
Allow: /
Disallow: /account.html
Disallow: /checkout.html

Sitemap: https://evenmag.test/sitemap.xml
```

Rules: `lastmod` changes when a correction is appended; the archive index is in the sitemap; the account and checkout pages never are; `changefreq` and `priority` are optional and must not be invented per page.

---

## 6. The social card, drawn in the style

A card is the paper and the headline. It is drawn from the same tokens so a shared link looks like the page it points at.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="Even · Issue 07 · The co-op that saved the steelworks">
  <rect width="1200" height="630" fill="#f7f4ee"></rect>
  <rect x="80" y="72" width="1040" height="3" fill="#111111"></rect>
  <rect x="80" y="83" width="1040" height="1" fill="#111111"></rect>
  <text x="80" y="66" font-family="Inter, sans-serif" font-size="22" letter-spacing="3" fill="#b3261e">FEATURE</text>
  <text x="80" y="230" font-family="'Playfair Display', Georgia, serif" font-size="92" font-weight="900" fill="#111111">the co-op that</text>
  <text x="80" y="336" font-family="'Playfair Display', Georgia, serif" font-size="92" font-weight="900" fill="#111111">saved the</text>
  <text x="80" y="442" font-family="'Playfair Display', Georgia, serif" font-size="92" font-weight="900" fill="#111111">steelworks</text>
  <rect x="80" y="500" width="1040" height="1" fill="#d8d0c4"></rect>
  <text x="80" y="550" font-family="Inter, sans-serif" font-size="26" fill="#66615a">Even · Issue 07 · Spring 2027 · evenmag.test</text>
  <text x="1120" y="550" text-anchor="end" font-family="'Playfair Display', Georgia, serif" font-size="40" font-weight="900" fill="#111111">Even</text>
</svg>
```

Card rules: paper ground, ink headline in Playfair 900, one crimson rubric, a rule, the issue line. No photograph on the card unless it is the lead plate; no badge; no "read more".

The same geometry as a 1200×630 HTML page for rendering:

```html
<main style="width:1200px;height:630px;background:var(--bg);padding:72px 80px;box-sizing:border-box">
  <p class="rubric">Feature</p>
  <h1 class="t-display" style="font-size:92px;line-height:1.04;margin-top:24px;max-width:900px">the co-op that saved the steelworks</h1>
  <p class="t-sm t-muted" style="position:absolute;bottom:72px;left:80px">Even · Issue 07 · Spring 2027 · evenmag.test</p>
</main>
```

---

## 7. Canonical and syndication rules

| situation | canonical points to | note |
|---|---|---|
| the original article | itself | one canonical tag |
| a partner's reprint | the original publication | with `rel="canonical"` to the source |
| an AMP or alternate version | the main page | never self-canonical |
| a paginated feature (page 2 of 6) | each page self-canonical | with `rel="prev"` / `rel="next"` links |
| a tag or archive page | itself | never the homepage |
| a print view | the article | plus `noindex` |

```html
<link rel="canonical" href="https://evenmag.test/feature-steelworks.html">
<link rel="prev" href="https://evenmag.test/feature-steelworks.html">
<link rel="next" href="https://evenmag.test/feature-steelworks-2.html">
```

Syndication terms are the same for every partner: full text, the credit line, the canonical link back, no edits without approval, no advertising inside the piece, and a note back when the piece is corrected.

---

## 8. The print stylesheet, in one block

A page in this style is meant to print. `components.css` strips nav, footer, pager and actions; the article-level block below finishes the job.

```css
@media print{
  @page{margin:18mm 16mm}
  html,body{background:#f7f4ee;color:#111111}
  .container{max-width:none;padding:0}
  .spread{display:block}
  .spread .well{padding-right:0}
  .spread .rail{border-left:0;border-top:1px solid #111111;padding-left:0;padding-top:12px;margin-top:20px}
  .two-col{column-count:2;column-gap:24px}
  .running-head{border-bottom:1px solid #111111}
  .figure{break-inside:avoid}
  .figure figcaption{font-size:9pt}
  .pullquote{break-inside:avoid;font-size:15pt}
  .folio{border-top:1px solid #111111}
  a[href^="http"]::after{content:" (" attr(href) ")";font-family:var(--font-label);font-size:8pt;color:#3d3a34}
  a[href^="#"]::after{content:""}
  h1,h2,h3{break-after:avoid}
  p{orphans:3;widows:3}
  .table thead{display:table-header-group}
  .table tr{break-inside:avoid}
  .table-wrap{overflow:visible}
  .table--wide{display:none}
}
```

Notes on printing:

- The page keeps its paper tone in print (`background:#f7f4ee`); a publication printed on grey would not print white.
- External links print their address; internal anchors do not.
- Tables repeat header rows; rows never split.
- A table with more than six columns is hidden in print and replaced by a summary, as `tables-atlas.md` section 10 explains.
- The `.running-head` selector above is the place to keep the department line on paper; check it after edits.

---

## 9. Email syndication: headers that keep the style

```txt
From: Even <letter@evenmag.test>
Reply-To: desk@evenmag.test
Subject: No. 48 · The bus that wasn't there
List-Unsubscribe: <mailto:unsubscribe@evenmag.test>, <https://evenmag.test/unsubscribe>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
Precedence: bulk
```

| header | value | why |
|---|---|---|
| `From` | publication name and one address | the same address every time |
| `Reply-To` | the editor's desk | a reply is a letter, and it is read |
| `Subject` | issue number, a middle dot, the piece | no emoji, no "Don't miss" |
| `List-Unsubscribe` | one-click plus mailto | a requirement, not a courtesy |
| `Precedence` | bulk | avoids auto-replies |

The email body itself follows `email.md`; the web version of the same letter is the page the headers point at.

---

## 10. Metadata review checklist

| check | pass |
|---|---|
| one `<title>`, under 60 characters, headline then publication | yes |
| meta description is the deck, not a keyword list | yes |
| absolute canonical on every page | yes |
| `og:image` 1200×630, with alt | yes |
| JSON-LD matches the visible page word for word | yes |
| `dateModified` updated when a correction is appended | yes |
| one RSS feed per stream, linked in the head | yes |
| sitemap contains the archive, excludes the account pages | yes |
| robots.txt points at the sitemap | yes |
| print preview: no nav, no footer, no clipped table, rules intact | yes |
| email headers include a one-click unsubscribe | yes |
| no metadata invented that the page does not show | yes |
