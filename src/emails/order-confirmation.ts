// Generated from Brain/Projects/"FXVDS email - order confirmation.html" (2026-12-17).
// Placeholders: {first_name}, {plan}, {location}, {addons}, {billing_portal_url}
export const orderConfirmationHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Thank you for your order – FXVDS</title>
<!--
  FXVDS order confirmation email (sent right after checkout).
  Placeholders: {first_name}, {plan}, {location}, {addons}, {billing_portal_url}
  If {addons} is empty, remove the whole "Add-ons" row.
  Style: white, emerald (#0E6B4F) header line + button, black logo, thin gold (#B8954A) details only.
  Same structure as the existing "Your server is ready" email (header, numbered steps, boxes, footer).
-->
</head>
<body style="margin:0; padding:0; background-color:#F2F4F3;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2F4F3;">
<tr><td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background-color:#FFFFFF; border:1px solid #E3E6E4; border-radius:8px; font-family:Helvetica, Arial, sans-serif;">

  <!-- Header -->
  <tr><td style="padding:28px 40px 20px 40px; border-bottom:3px solid #0E6B4F;">
    <div style="font-size:24px; font-weight:bold; letter-spacing:6px; color:#0B0E14;">FXVDS</div>
    <div style="font-size:11px; letter-spacing:2px; color:#8A93A3; padding-top:4px;">HIGH-PERFORMANCE FOREX VDS HOSTING</div>
  </td></tr>

  <!-- Title + intro -->
  <tr><td style="padding:32px 40px 0 40px;">
    <div style="font-size:24px; font-weight:bold; color:#0B0E14;">Thank you for your order</div>
    <div style="font-size:15px; line-height:1.7; color:#4A5364; padding-top:16px;">Hi {first_name},</div>
    <div style="font-size:15px; line-height:1.7; color:#4A5364; padding-top:10px;">Thank you for choosing FXVDS. We've received your order, and we're building your server now.</div>
  </td></tr>

  <!-- Order box -->
  <tr><td style="padding:24px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAFBFA; border:1px solid #E3E6E4; border-radius:6px;">
      <tr><td style="padding:18px 20px;">
        <div style="font-size:11px; letter-spacing:2px; color:#B8954A; padding-bottom:10px;">YOUR ORDER</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px; line-height:1.6;">
          <tr><td style="color:#8A93A3; width:110px; padding:3px 0;">Server</td><td style="color:#0B0E14; font-weight:bold; padding:3px 0;">{plan} · {location}</td></tr>
          <tr><td style="color:#8A93A3; padding:3px 0;">Add-ons</td><td style="color:#0B0E14; padding:3px 0;">{addons}</td></tr>
          <tr><td style="color:#8A93A3; padding:3px 0;">Ready</td><td style="color:#0B0E14; padding:3px 0;">within 48 hours</td></tr>
        </table>
      </td></tr>
    </table>
  </td></tr>

  <!-- What happens next -->
  <tr><td style="padding:30px 40px 0 40px;">
    <div style="font-size:17px; font-weight:bold; color:#0B0E14; padding-bottom:16px;">What happens next</div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td valign="top" style="width:40px; padding-bottom:18px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">1</div>
        </td>
        <td valign="top" style="padding-bottom:18px;">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">We build your server</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Your server is dedicated to you alone, so we set it up individually: Windows and security.</div>
        </td>
      </tr>
      <tr>
        <td valign="top" style="width:40px; padding-bottom:18px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">2</div>
        </td>
        <td valign="top" style="padding-bottom:18px;">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">You get your access details</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Within 48 hours we email you everything you need to connect, with a short step-by-step guide. It takes about five minutes.</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">You will get a second email from us to set your password for the control panel. Your login is the email you ordered with.</div>
        </td>
      </tr>
      <tr>
        <td valign="top" style="width:40px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">3</div>
        </td>
        <td valign="top">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">You start trading</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Log in, install your trading platforms, and you're ready.</div>
        </td>
      </tr>
    </table>
  </td></tr>

  <!-- Special request note -->
  <tr><td style="padding:26px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F7F4; border-left:3px solid #0E6B4F; border-radius:4px;">
      <tr><td style="padding:14px 18px; font-size:14px; line-height:1.7; color:#4A5364;">
        <b style="color:#0B0E14;">Special request?</b> If you added one at checkout, we've noted it and will set it up for you.
      </td></tr>
    </table>
  </td></tr>

  <!-- Billing box -->
  <tr><td style="padding:22px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAFBFA; border:1px solid #E3E6E4; border-radius:6px;">
      <tr><td style="padding:18px 20px;">
        <div style="font-size:11px; letter-spacing:2px; color:#8A93A3; padding-bottom:8px;">BILLING</div>
        <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-bottom:14px;">Invoices, your payment method or cancelling: it's all in your billing portal. Log in with the email address you used to order.</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="background-color:#0E6B4F; border-radius:5px;">
            <a href="{billing_portal_url}" target="_blank" style="display:inline-block; padding:10px 20px; font-size:14px; font-weight:bold; color:#FFFFFF; text-decoration:none;">Open billing portal</a>
          </td>
        </tr></table>
      </td></tr>
    </table>
  </td></tr>

  <!-- Help + sign-off -->
  <tr><td style="padding:26px 40px 0 40px;">
    <div style="font-size:15px; line-height:1.7; color:#4A5364;">Questions? Just reply to this email or message us on Telegram at <a href="https://t.me/fxvds_support" target="_blank" style="color:#0E6B4F; font-weight:bold; text-decoration:none;">@fxvds_support</a>.</div>
    <div style="font-size:15px; line-height:1.5; color:#0B0E14; padding-top:22px;">Happy trading,<br><b>The FXVDS Team</b></div>
  </td></tr>

  <!-- Footer -->
  <tr><td style="padding:28px 40px 28px 40px;">
    <div style="border-top:1px solid #B8954A; padding-top:18px;">
      <div style="font-size:12px; font-weight:bold; letter-spacing:4px; color:#0B0E14;">FXVDS</div>
      <div style="font-size:12px; line-height:1.7; color:#8A93A3; padding-top:4px;">High-performance Forex VDS for traders who demand the best.</div>
      <div style="font-size:12px; line-height:1.7; color:#8A93A3;">
        <a href="mailto:info@fxvds.com" style="color:#4A5364; text-decoration:none;">info@fxvds.com</a> &nbsp;·&nbsp;
        <a href="https://t.me/fxvds_support" style="color:#4A5364; text-decoration:none;">@fxvds_support</a> &nbsp;·&nbsp;
        <a href="https://fxvds.com" style="color:#0E6B4F; font-weight:bold; text-decoration:none;">fxvds.com</a>
      </div>
    </div>
  </td></tr>

</table>

</td></tr>
</table>
</body>
</html>
`;
