# Email templates · apple-ui

The four emails Raseed sends in the apple-ui voice, as HTML that survives email clients and as plain text. Email cannot load the token sheet, so the values are written inline from the palette below and nothing depends on CSS variables.

**Style:** a product page is a stage with one object on it · **Tier:** free

## Rules for email

- One column, 600px maximum. No flex or grid layout; tables only where side-by-side is essential.
- Inline styles on every element: email clients strip style blocks.
- System font stack with the style's first choice, 16px body on mobile.
- One link per email: the payment or invoice link. Unsubscribe belongs in the footer of invoices only if legally required.
- Plain-text alternative is always sent with the same words.
- No tracking pixels, no open tracking, no link shorteners.

## Values for inline styles

| role | value |
|---|---|
| page background | `#f5f5f7` |
| body text | `#1d1d1f` |
| secondary text | `#6e6e73` |
| button fill | `#0071e3` |
| border | `#d2d2d7` |

## Reminder 1: friendly

Sent on the day chosen, usually two days before the due date. Subject: `Invoice #0411 · Northline Coffee`

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:24px">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d2d2d7;border-radius:8px">
      <tr><td style="padding:28px 28px 8px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:16px;line-height:1.6;color:#1d1d1f">
        <p style="margin:0 0 12px;font-weight:600;font-size:14px;letter-spacing:.02em">raseed</p>
        <p style="margin:0 0 12px">Hi Northline Coffee team,</p>
        <p style="margin:0 0 12px">A quick note that invoice #0411 for $1,250.00 is due on March 28, 2027.</p>
        <p style="margin:0 0 12px">The invoice and a payment link are here. No action needed if it is already scheduled.</p>
        <p style="margin:0 0 12px">Thanks,</p>
        <p style="margin:0 0 12px">Priya Fernandes · Studio Oak</p>
        <p style="margin:20px 0 24px"><a href="https://raseed.app/i/0411/8f2c" style="display:inline-block;padding:12px 20px;border-radius:6px;background:#0071e3;color:#ffffff;text-decoration:none;font-weight:600">Pay invoice #0411 · $1,250.00</a></p>
      </td></tr>
      <tr><td style="padding:0 28px 24px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:12px;line-height:1.5;color:#6e6e73">Sent from your own address because invoicing should not need a phone call.</td></tr>
    </table>
  </td></tr>
</table>
```

Plain text:

```text
Invoice #0411 · Northline Coffee

Hi Northline Coffee team,
A quick note that invoice #0411 for $1,250.00 is due on March 28, 2027.
The invoice and a payment link are here. No action needed if it is already scheduled.
Thanks,
Priya Fernandes · Studio Oak

Pay invoice #0411 · $1,250.00: https://raseed.app/i/0411/8f2c
```

## Reminder 2: dated

Sent seven days after the first if payment has not landed. Subject: `Invoice #0411 · Northline Coffee is overdue`

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:24px">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d2d2d7;border-radius:8px">
      <tr><td style="padding:28px 28px 8px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:16px;line-height:1.6;color:#1d1d1f">
        <p style="margin:0 0 12px;font-weight:600;font-size:14px;letter-spacing:.02em">raseed</p>
        <p style="margin:0 0 12px">Hi Northline Coffee team,</p>
        <p style="margin:0 0 12px">Invoice #0411 for $1,250.00 was due on March 28, 2027 and is now overdue by 3 days.</p>
        <p style="margin:0 0 12px">You can pay by card or bank transfer from the link below. If something has gone wrong with the invoice, reply to this email and it lands on the invoice thread.</p>
        <p style="margin:0 0 12px">Thanks,</p>
        <p style="margin:0 0 12px">Priya Fernandes · Studio Oak</p>
        <p style="margin:20px 0 24px"><a href="https://raseed.app/i/0411/8f2c" style="display:inline-block;padding:12px 20px;border-radius:6px;background:#0071e3;color:#ffffff;text-decoration:none;font-weight:600">Pay invoice #0411 · $1,250.00</a></p>
      </td></tr>
      <tr><td style="padding:0 28px 24px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:12px;line-height:1.5;color:#6e6e73">Sent from your own address because invoicing should not need a phone call.</td></tr>
    </table>
  </td></tr>
</table>
```

Plain text:

```text
Invoice #0411 · Northline Coffee is overdue

Hi Northline Coffee team,
Invoice #0411 for $1,250.00 was due on March 28, 2027 and is now overdue by 3 days.
You can pay by card or bank transfer from the link below. If something has gone wrong with the invoice, reply to this email and it lands on the invoice thread.
Thanks,
Priya Fernandes · Studio Oak

Pay invoice #0411 · $1,250.00: https://raseed.app/i/0411/8f2c
```

## Reminder 3: final

Sent fourteen days after the second, the last email the schedule sends. Subject: `Final reminder · Invoice #0411 · Northline Coffee`

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:24px">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d2d2d7;border-radius:8px">
      <tr><td style="padding:28px 28px 8px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:16px;line-height:1.6;color:#1d1d1f">
        <p style="margin:0 0 12px;font-weight:600;font-size:14px;letter-spacing:.02em">raseed</p>
        <p style="margin:0 0 12px">Hi Northline Coffee team,</p>
        <p style="margin:0 0 12px">This is the final reminder for invoice #0411 for $1,250.00, due on March 28, 2027.</p>
        <p style="margin:0 0 12px">After this, nothing else is sent from the schedule. If you have already paid, thank you and please ignore this note; payment can take a day to appear.</p>
        <p style="margin:0 0 12px">Thanks,</p>
        <p style="margin:0 0 12px">Priya Fernandes · Studio Oak</p>
        <p style="margin:20px 0 24px"><a href="https://raseed.app/i/0411/8f2c" style="display:inline-block;padding:12px 20px;border-radius:6px;background:#0071e3;color:#ffffff;text-decoration:none;font-weight:600">Pay invoice #0411 · $1,250.00</a></p>
      </td></tr>
      <tr><td style="padding:0 28px 24px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:12px;line-height:1.5;color:#6e6e73">Sent from your own address because invoicing should not need a phone call.</td></tr>
    </table>
  </td></tr>
</table>
```

Plain text:

```text
Final reminder · Invoice #0411 · Northline Coffee

Hi Northline Coffee team,
This is the final reminder for invoice #0411 for $1,250.00, due on March 28, 2027.
After this, nothing else is sent from the schedule. If you have already paid, thank you and please ignore this note; payment can take a day to appear.
Thanks,
Priya Fernandes · Studio Oak

Pay invoice #0411 · $1,250.00: https://raseed.app/i/0411/8f2c
```

## Payment received

Sent when the payment lands, from the same thread. Subject: `Paid: Invoice #0411 · $1,250.00`

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:24px">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d2d2d7;border-radius:8px">
      <tr><td style="padding:28px 28px 8px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:16px;line-height:1.6;color:#1d1d1f">
        <p style="margin:0 0 12px;font-weight:600;font-size:14px;letter-spacing:.02em">raseed</p>
        <p style="margin:0 0 12px">Hi Northline Coffee team,</p>
        <p style="margin:0 0 12px">We have recorded payment of $1,250.00 for invoice #0411. Nothing more is due and any remaining reminders are cancelled.</p>
        <p style="margin:0 0 12px">The receipt is attached as a PDF for your records.</p>
        <p style="margin:0 0 12px">Thanks,</p>
        <p style="margin:0 0 12px">Priya Fernandes · Studio Oak</p>
        <p style="margin:20px 0 24px"><a href="https://raseed.app/i/0411/8f2c" style="display:inline-block;padding:12px 20px;border-radius:6px;background:#0071e3;color:#ffffff;text-decoration:none;font-weight:600">View receipt</a></p>
      </td></tr>
      <tr><td style="padding:0 28px 24px;font-family:-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica Neue, Inter, Arial, sans-serif;font-size:12px;line-height:1.5;color:#6e6e73">Sent from your own address because invoicing should not need a phone call.</td></tr>
    </table>
  </td></tr>
</table>
```

Plain text:

```text
Paid: Invoice #0411 · $1,250.00

Hi Northline Coffee team,
We have recorded payment of $1,250.00 for invoice #0411. Nothing more is due and any remaining reminders are cancelled.
The receipt is attached as a PDF for your records.
Thanks,
Priya Fernandes · Studio Oak

View receipt: https://raseed.app/i/0411/8f2c
```

## Deliverability checklist

- SPF, DKIM and DMARC pass for the sending domain before the first reminder.
- From header shows the person's name and address; Reply-To is the same address.
- Subject contains the invoice number and client name, nothing in all caps.
- No attachments except the receipt PDF.
- Links use the https invoice URL, never a redirect shortener.
- Plain-text part is sent alongside the HTML.
- Bounces pause the schedule and show the failure on the invoice page.

