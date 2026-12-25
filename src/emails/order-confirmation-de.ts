// German version of order-confirmation.ts (same layout, formal "Sie").
// Placeholders: {name} (" Max Muster" or empty), {plan}, {location}, {addons}, {billing_portal_url}
export const orderConfirmationHtmlDe = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vielen Dank für Ihre Bestellung – FXVDS</title>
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
    <div style="font-size:24px; font-weight:bold; color:#0B0E14;">Vielen Dank für Ihre Bestellung</div>
    <div style="font-size:15px; line-height:1.7; color:#4A5364; padding-top:16px;">Guten Tag{name},</div>
    <div style="font-size:15px; line-height:1.7; color:#4A5364; padding-top:10px;">vielen Dank, dass Sie sich für FXVDS entschieden haben. Ihre Bestellung ist bei uns eingegangen, und wir richten Ihren Server jetzt ein.</div>
  </td></tr>

  <!-- Order box -->
  <tr><td style="padding:24px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAFBFA; border:1px solid #E3E6E4; border-radius:6px;">
      <tr><td style="padding:18px 20px;">
        <div style="font-size:11px; letter-spacing:2px; color:#B8954A; padding-bottom:10px;">IHRE BESTELLUNG</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px; line-height:1.6;">
          <tr><td style="color:#8A93A3; width:110px; padding:3px 0;">Server</td><td style="color:#0B0E14; font-weight:bold; padding:3px 0;">{plan} · {location}</td></tr>
          <tr><td style="color:#8A93A3; padding:3px 0;">Zusätze</td><td style="color:#0B0E14; padding:3px 0;">{addons}</td></tr>
          <tr><td style="color:#8A93A3; padding:3px 0;">Bereit</td><td style="color:#0B0E14; padding:3px 0;">innerhalb von 48 Stunden</td></tr>
        </table>
      </td></tr>
    </table>
  </td></tr>

  <!-- What happens next -->
  <tr><td style="padding:30px 40px 0 40px;">
    <div style="font-size:17px; font-weight:bold; color:#0B0E14; padding-bottom:16px;">So geht es weiter</div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td valign="top" style="width:40px; padding-bottom:18px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">1</div>
        </td>
        <td valign="top" style="padding-bottom:18px;">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">Wir richten Ihren Server ein</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Ihr Server ist nur für Sie reserviert. Deshalb richten wir ihn einzeln ein: Windows und Sicherheit.</div>
        </td>
      </tr>
      <tr>
        <td valign="top" style="width:40px; padding-bottom:18px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">2</div>
        </td>
        <td valign="top" style="padding-bottom:18px;">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">Sie erhalten Ihre Zugangsdaten</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Innerhalb von 48 Stunden erhalten Sie per E-Mail alles, was Sie zum Verbinden brauchen, mit einer kurzen Schritt-für-Schritt-Anleitung. Das dauert etwa fünf Minuten.</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Sie erhalten eine zweite E-Mail von uns, um Ihr Passwort für das Kundenpanel festzulegen. Ihr Login ist die E-Mail-Adresse, mit der Sie bestellt haben.</div>
        </td>
      </tr>
      <tr>
        <td valign="top" style="width:40px;">
          <div style="width:26px; height:26px; line-height:26px; border:1px solid #B8954A; border-radius:13px; text-align:center; font-size:13px; font-weight:bold; color:#0E6B4F;">3</div>
        </td>
        <td valign="top">
          <div style="font-size:15px; font-weight:bold; color:#0B0E14;">Sie können traden</div>
          <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-top:4px;">Anmelden, Handelsplattformen installieren, fertig.</div>
        </td>
      </tr>
    </table>
  </td></tr>

  <!-- Special request note -->
  <tr><td style="padding:26px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F7F4; border-left:3px solid #0E6B4F; border-radius:4px;">
      <tr><td style="padding:14px 18px; font-size:14px; line-height:1.7; color:#4A5364;">
        <b style="color:#0B0E14;">Sonderwunsch?</b> Wenn Sie bei der Bestellung einen angegeben haben, liegt er uns vor, und wir kümmern uns darum.
      </td></tr>
    </table>
  </td></tr>

  <!-- Billing box -->
  <tr><td style="padding:22px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAFBFA; border:1px solid #E3E6E4; border-radius:6px;">
      <tr><td style="padding:18px 20px;">
        <div style="font-size:11px; letter-spacing:2px; color:#8A93A3; padding-bottom:8px;">ABRECHNUNG</div>
        <div style="font-size:14px; line-height:1.7; color:#4A5364; padding-bottom:14px;">Rechnungen, Zahlungsmethode oder Kündigung: Das alles finden Sie in Ihrem Kundenportal. Melden Sie sich mit der E-Mail-Adresse an, mit der Sie bestellt haben.</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="background-color:#0E6B4F; border-radius:5px;">
            <a href="{billing_portal_url}" target="_blank" style="display:inline-block; padding:10px 20px; font-size:14px; font-weight:bold; color:#FFFFFF; text-decoration:none;">Kundenportal öffnen</a>
          </td>
        </tr></table>
      </td></tr>
    </table>
  </td></tr>

  <!-- Help + sign-off -->
  <tr><td style="padding:26px 40px 0 40px;">
    <div style="font-size:15px; line-height:1.7; color:#4A5364;">Fragen? Antworten Sie einfach auf diese E-Mail oder schreiben Sie uns auf Telegram: <a href="https://t.me/fxvds_support" target="_blank" style="color:#0E6B4F; font-weight:bold; text-decoration:none;">@fxvds_support</a>.</div>
    <div style="font-size:15px; line-height:1.5; color:#0B0E14; padding-top:22px;">Freundliche Grüße<br><b>Ihr FXVDS-Team</b></div>
  </td></tr>

  <!-- Footer -->
  <tr><td style="padding:28px 40px 28px 40px;">
    <div style="border-top:1px solid #B8954A; padding-top:18px;">
      <div style="font-size:12px; font-weight:bold; letter-spacing:4px; color:#0B0E14;">FXVDS</div>
      <div style="font-size:12px; line-height:1.7; color:#8A93A3; padding-top:4px;">Leistungsstarke Forex-Server für Trader mit hohen Ansprüchen.</div>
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
