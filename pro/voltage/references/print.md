# Print styles · voltage

Printing behaviour for voltage pages, chiefly invoices. The goal is a clean sheet of A4 that a client can file: no navigation, no buttons, no shadows, legible numbers.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Rules

- Hide navigation, footers, buttons, toasts, dialogs and decoration.
- Backgrounds go white and text black regardless of theme; print never uses a dark ground.
- Links show their URL in parentheses only in article content, never in tables.
- Tables repeat headers across pages; rows avoid breaking mid-row.
- Invoice totals stay on the same page as the line items when it fits.
- Radii and shadows removed.
- Page margin 16mm on A4.

## Print stylesheet

```css
@media print {
  @page { size: A4; margin: 16mm; }
  html, body { background: #ffffff !important; color: #000000 !important; }
  .nav, .footer, .toast, .toasts, .skip-link, .btn, .banner, .crumbs, .tabs, .pager { display: none !important; }
  .container { max-width: none !important; padding: 0 !important; }
  .card, .panel { border: 1px solid #000000 !important; box-shadow: none !important; border-radius: 0 !important; break-inside: avoid; }
  .table-wrap { overflow: visible !important; }
  .table { font-size: 11pt; }
  .table thead { display: table-header-group; }
  .table tr { break-inside: avoid; }
  .num { font-variant-numeric: tabular-nums; }
  a { color: #000000 !important; text-decoration: none !important; }
  .prose a::after { content: " (" attr(href) ")"; font-size: 9pt; }
  .dl { font-size: 11pt; }
}
```

## Invoice sheet layout

```text
┌────────────────────────────────────────────┐
│ raseed.                       INVOICE      │
│ Studio Oak                    #0411        │
│                                           │
│ Bill to: Northline Coffee    Issued Mar 10 │
│ 14 Mill Lane, Leeds          Due Mar 28    │
├────────────────────────────────────────────┤
│ Item                        Qty    Amount  │
│ Brand identity, phase 2       1   $3,200.00│
│ Packaging mockups             1   $1,400.00│
│ Type licence, one seat        1     $200.00│
├────────────────────────────────────────────┤
│                        Total   $4,800.00   │
└────────────────────────────────────────────┘
```

## Testing print

1. Open the invoice page in Chrome and press Ctrl/Cmd + P.
2. Check the preview is one page for up to eight line items.
3. Toggle background graphics off; the sheet must still be readable.
4. Save as PDF and open it; confirm fonts embedded and amounts aligned.
5. Repeat in Firefox print preview.

