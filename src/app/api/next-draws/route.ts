/**
 * Next draws and offers by email, only for people who ticked the empty box themselves.
 *   signup   "Next draws: yes" to info@fxvds.com (the list), then a short email with the unsubscribe link
 *   stop     unsubscribe page → "Next draws: unsubscribe" to info@fxvds.com
 * The tick counts right away, without a second click in an email (Tjasa, 26 Dec 2026, for this time).
 * For the next draw she wants to do it with the click: that version is in commit 8284943.
 */
import { sendMail } from '@/lib/mail';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const owner = () => process.env.GIVEAWAY_NOTIFY_EMAIL || 'info@fxvds.com';

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ error: 'bad request' }, 400);
  if (String(data.website ?? '').trim()) return json({ ok: true }); // spam trap

  const email = String(data.email ?? '').trim().toLowerCase();
  if (email.length > 200 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json({ error: 'invalid email' }, 400);
  const when = `${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })} (Berlin)`;
  const stop = data.step === 'stop';
  if (!stop && (data.step !== 'signup' || data.consent !== true)) return json({ error: 'no consent' }, 400);

  const lang = data.lang === 'de' ? 'de' : 'en';
  const n = (lang === 'de' ? de : en).next;
  try {
    await sendMail({
      to: owner(),
      subject: `Next draws: ${stop ? 'unsubscribe' : 'yes'} (${email})`,
      text: (stop
        ? ['Take this address off the list for draws and offers', `Email: ${email}`, `Time: ${when}`]
        : [
            'Sign-up for the next draws and offers by email',
            `Email: ${email}`,
            `Language: ${lang}`,
            `Page: fxvds.com/${data.from === 'win' ? 'win' : 'winter'}`,
            `Time: ${when}`,
            `Ticked: "${n.consent}"`,
          ]
      ).join('\n'),
    });
  } catch (e) {
    console.error('next draws mail failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
  if (stop) return json({ ok: true });

  // Hex, because it never ends with a character that email programs cut off a link.
  const link = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com'}/${lang}/unsubscribe#${Buffer.from(email).toString('hex')}`;
  try {
    await sendMail({
      to: email,
      subject: n.mailSubject,
      text: n.mailBody.join('\n\n').replace('{link}', link),
      html: `<div style="font:16px/1.55 -apple-system,Segoe UI,Arial,sans-serif;color:#1d1d1f;max-width:520px">${n.mailBody
        .map((t) => `<p style="margin:0 0 18px">${t === '{link}' ? `<a href="${link}" style="color:#0E6B4F">${n.mailButton}</a>` : t}</p>`)
        .join('')}</div>`,
    });
  } catch (e) {
    console.error('next draws email to the person failed', (e as Error).message); // the sign-up itself is safe
  }
  return json({ ok: true });
}
