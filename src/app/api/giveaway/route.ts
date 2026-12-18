/**
 * Winter giveaway entry: sends the entry to info@fxvds.com and a short confirmation
 * to the entrant. Same Zoho SMTP settings as the order email.
 */
import { sendMail } from '@/lib/mail';
import { giveawayOpen } from '@/lib/giveaway';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (String(data.website ?? '').trim()) return json({ ok: true }); // spam trap
  if (!giveawayOpen()) return json({ error: 'closed' }, 410);

  const email = String(data.email ?? '').replace(/[\r\n]+/g, '').trim().toLowerCase().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'invalid email' }, 400);
  const lang = data.lang === 'de' ? 'de' : 'en';
  const g = (lang === 'de' ? de : en).giveaway;
  const when = new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' });

  try {
    await sendMail({
      to: process.env.GIVEAWAY_NOTIFY_EMAIL || 'info@fxvds.com',
      subject: `Giveaway entry: ${email}`,
      text: [`Winter giveaway entry`, `Email: ${email}`, `Language: ${lang}`, `Time: ${when} (Berlin)`].join('\n'),
      replyTo: email,
    });
    await sendMail({ to: email, subject: g.mailSubject, text: g.mailBody.join('\n') });
  } catch (e) {
    console.error('giveaway mail failed', e);
    return json({ error: 'mail failed' }, 500);
  }
  return json({ ok: true });
}
