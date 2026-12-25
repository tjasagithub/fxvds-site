/**
 * Entry for the free yearly server (/win): sends the entry to info@fxvds.com and a short
 * confirmation to the entrant. The subject starts with "Giveaway entry", so the new-mail
 * helper stays quiet. The name is never put into the confirmation (no use for spammers).
 */
import { sendMail } from '@/lib/mail';
import { fillWin, winOpen, PRIZE } from '@/lib/win';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ error: 'bad request' }, 400);
  if (clean(data.website, 200)) return json({ ok: true }); // spam trap
  if (!winOpen()) return json({ error: 'closed' }, 410);

  const name = clean(data.name, 80);
  const email = clean(data.email, 200).toLowerCase();
  if (name.length < 2 || /https?:|www\.|[<>]/i.test(name)) return json({ error: 'invalid name' }, 400);
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json({ error: 'invalid email' }, 400);
  const lang = data.lang === 'de' ? 'de' : 'en';
  const w = fillWin((lang === 'de' ? de : en).win, lang);
  const when = new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' });

  try {
    await sendMail({
      to: process.env.GIVEAWAY_NOTIFY_EMAIL || 'info@fxvds.com',
      subject: `Giveaway entry (1 year ${PRIZE.replace('fxvds_', 'FXVDS ')}): ${email}`,
      text: ['Entry for the free yearly server', `Name: ${name}`, `Email: ${email}`, `Language: ${lang}`, `Time: ${when} (Berlin)`].join('\n'),
      replyTo: email,
    });
  } catch (e) {
    console.error('win entry mail failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
  try {
    await sendMail({ to: email, subject: w.mailSubject, text: w.mailBody.join('\n').replace(/\u00a0/g, ' ') });
  } catch (e) {
    console.error('win confirmation failed', (e as Error).message); // the entry itself is safe
  }
  return json({ ok: true });
}
