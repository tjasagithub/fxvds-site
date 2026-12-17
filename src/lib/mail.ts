import nodemailer from 'nodemailer';

/** Sends email from info@fxvds.com through Zoho SMTP. */
export async function sendMail(opts: { to: string; subject: string; html?: string; text: string; replyTo?: string }) {
  const user = process.env.ZOHO_SMTP_USER || 'info@fxvds.com';
  const pass = process.env.ZOHO_SMTP_PASSWORD;
  if (!pass) throw new Error('ZOHO_SMTP_PASSWORD is not set');
  const transport = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || 'smtppro.zoho.eu',
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  await transport.sendMail({
    from: `"FXVDS" <${user}>`,
    to: opts.to,
    replyTo: opts.replyTo || user,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}

/**
 * Tells the owner: always by email (ORDER_NOTIFY_EMAIL, comma-separated, default info@fxvds.com),
 * plus Telegram if a bot is set up.
 */
export async function notifyOwner(subject: string, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
      });
      if (!res.ok) console.error('Telegram notification failed', res.status);
    } catch (e) {
      console.error('Telegram notification failed', (e as Error).message);
    }
  }
  await sendMail({ to: process.env.ORDER_NOTIFY_EMAIL || 'info@fxvds.com', subject, text });
}
