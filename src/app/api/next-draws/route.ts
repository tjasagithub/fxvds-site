/**
 * Next draws and offers by email. Three steps:
 *   signup   tick box + email address → confirmation email (nothing is kept)
 *   confirm  click in that email → "Next draws: yes" to info@fxvds.com (the list and the proof of consent)
 *   stop     unsubscribe page → "Next draws: unsubscribe" to info@fxvds.com
 */
import { sendMail } from '@/lib/mail';
import { isEmail, makeToken, readToken } from '@/lib/next-draws';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const owner = () => process.env.GIVEAWAY_NOTIFY_EMAIL || 'info@fxvds.com';
const berlin = (t: number) => `${new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })} (Berlin)`;

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ error: 'bad request' }, 400);
  if (String(data.website ?? '').trim()) return json({ ok: true }); // spam trap

  try {
    if (data.step === 'confirm') {
      const s = readToken(String(data.token ?? ''));
      if (!s) return json({ error: 'old link' }, 410);
      const n = (s.lang === 'de' ? de : en).next;
      await sendMail({
        to: owner(),
        subject: `Next draws: yes (${s.email})`,
        text: [
          'Confirmed sign-up for the next draws and offers by email',
          `Email: ${s.email}`,
          `Language: ${s.lang}`,
          `Page: fxvds.com/${s.from}`,
          `Signed up: ${berlin(s.at)}`,
          `Confirmed: ${berlin(Date.now())}`,
          `Ticked: "${n.consent}"`,
        ].join('\n'),
      });
      return json({ ok: true });
    }

    const email = String(data.email ?? '').trim().toLowerCase();
    if (!isEmail(email)) return json({ error: 'invalid email' }, 400);

    if (data.step === 'stop') {
      await sendMail({
        to: owner(),
        subject: `Next draws: unsubscribe (${email})`,
        text: ['Take this address off the list for draws and offers', `Email: ${email}`, `Time: ${berlin(Date.now())}`].join('\n'),
      });
      return json({ ok: true });
    }

    if (data.step !== 'signup' || data.consent !== true) return json({ error: 'no consent' }, 400);
    const lang = data.lang === 'de' ? 'de' : 'en';
    const n = (lang === 'de' ? de : en).next;
    const token = makeToken({ email, lang, from: data.from === 'win' ? 'win' : 'winter', at: Date.now() });
    const link = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com'}/${lang}/next-draws#${token}`;
    const p = (t: string) => `<p style="margin:0 0 18px">${t}</p>`;
    await sendMail({
      to: email,
      subject: n.mailSubject,
      text: n.mailBody.join('\n\n').replace('{link}', link),
      html: `<div style="font:16px/1.55 -apple-system,Segoe UI,Arial,sans-serif;color:#1d1d1f;max-width:520px">${n.mailBody
        .map((t) =>
          p(
            t === '{link}'
              ? `<a href="${link}" style="display:inline-block;background:#0E6B4F;color:#fff;text-decoration:none;font-weight:600;padding:13px 26px;border-radius:99px">${n.mailButton}</a>`
              : t,
          ),
        )
        .join('')}</div>`,
    });
    return json({ ok: true });
  } catch (e) {
    console.error('next draws mail failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
}
