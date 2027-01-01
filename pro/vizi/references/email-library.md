# Email library · vizi

Fourteen transactional and product emails with subject lines, preheaders, body structure, button copy and plain-text versions. Every email uses the same token colours inlined and one action.

**Style:** a sharp, hairline product system with one chili-red accent and real UI on the page. **Tier:** pro. **Ground:** `--vz-bg` · **Surface:** `--vz-surface` · **Ink:** `--vz-ink` · **Accent:** `--vz-chili-500`.

## Email rules

- width 600px, single column, 20px side padding, system font stack as fallback under Helvetica.
- one button per email in `--vz-chili-500` with white or ink label that passes 4.5:1; everything else is text.
- preheader 40 to 90 characters that adds information instead of repeating the subject.
- plain-text version is written by hand, not stripped from HTML.
- no images carry essential meaning; alt text is always set.
- unsubscribe link on marketing email, not on transactional receipts.

---

## 01. welcome

**Sent when.** sent the minute an account is created.

**Subject and preheader.**

- Subject: Welcome for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** what the product does in one line, the first task with a button, one tip, help link.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 02. verify email

**Sent when.** asks the person to confirm their address.

**Subject and preheader.**

- Subject: Verify email for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** one button with the link, the address in text, expiry line, what to do if not you.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 03. magic link

**Sent when.** sign in without a password.

**Subject and preheader.**

- Subject: Magic link for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** one button, 15 minute expiry, one line if the link fails, request address.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 04. password reset

**Sent when.** sent after a reset request.

**Subject and preheader.**

- Subject: Password reset for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** one button, expiry, what happens to existing sessions, not-you line.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 05. first reminder

**Sent when.** drafted by the product for the user to send.

**Subject and preheader.**

- Subject: First reminder for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** client name, invoice number, amount, due date, payment link, sender signature.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 06. second reminder

**Sent when.** three days after the first.

**Subject and preheader.**

- Subject: Second reminder for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** shorter, same fields, polite firmness, payment link.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 07. third reminder

**Sent when.** final reminder before stopping.

**Subject and preheader.**

- Subject: Third reminder for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** states this is the last automatic reminder, payment link, reply route.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 08. payment received

**Sent when.** when an invoice is marked paid.

**Subject and preheader.**

- Subject: Payment received for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** amount, invoice, date, thanks one line, receipt link.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 09. receipt

**Sent when.** proof of payment for the client.

**Subject and preheader.**

- Subject: Receipt for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** amount paid, method, last four digits, date, invoice link, support email.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 10. invoice issued

**Sent when.** notifies the client of a new invoice.

**Subject and preheader.**

- Subject: Invoice issued for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** number, amount, due date, line items summary, payment link.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 11. payment failed

**Sent when.** a charge did not go through.

**Subject and preheader.**

- Subject: Payment failed for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** what failed in plain words, card update button, retry date, no blame.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 12. trial ending

**Sent when.** two days before the trial ends.

**Subject and preheader.**

- Subject: Trial ending for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** what is included after, plan and price, one button to keep it, how to cancel.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 13. weekly digest

**Sent when.** Monday morning summary.

**Subject and preheader.**

- Subject: Weekly digest for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** one number to look at, what needs action, link to the dashboard.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally

---

## 14. incident notice

**Sent when.** sent during or after an incident.

**Subject and preheader.**

- Subject: Incident notice for [client] · [invoice number]
- Preheader: [one new fact the subject does not already say]

**Body structure.** status, affected service, timeline, what to do, next update time.

**Markup.**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:--vz-bg">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:--vz-surface;border:1px solid --vz-line;border-radius:16px;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:24px 24px 8px"><p style="margin:0;font:600 12px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase;color:--vz-mute">raseed</p></td></tr>
      <tr><td style="padding:8px 24px"><h1 style="margin:0;font-size:22px;line-height:1.25;color:--vz-ink">[Headline that names the action]</h1></td></tr>
      <tr><td style="padding:8px 24px 16px"><p style="margin:0;font-size:15px;line-height:1.55;color:--vz-ink-2">[Two short sentences of context.]</p></td></tr>
      <tr><td style="padding:0 24px 24px"><a href="[url]" style="display:inline-block;padding:12px 18px;border-radius:10px;background:--vz-chili-500;color:#ffffff;font-weight:600;text-decoration:none">[Action label]</a></td></tr>
      <tr><td style="padding:16px 24px;border-top:1px solid --vz-line;font-size:12px;color:--vz-mute">[Footer: why they got this, support link]</td></tr>
    </table>
  </td></tr>
</table>
```

**Plain text.**

```text
[Headline]

[Two short sentences of context.]

[Action label]: [url]

--
raseed · [support email]
```

**Checks.**

- [ ] subject names the invoice or action, not a generic welcome
- [ ] preheader adds one fact
- [ ] button has a real destination and 44px hit height
- [ ] dark mode readable when the client forces it
- [ ] plain text version reads naturally
