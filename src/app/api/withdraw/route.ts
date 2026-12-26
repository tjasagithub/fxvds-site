/**
 * "Withdraw from contract" form (§ 356a BGB, required since 19 June 2026).
 *  1. tells the owner, so no withdrawal gets lost
 *  2. sends the client a confirmation of receipt right away: content, date and time.
 *     It only says that the withdrawal has arrived, not that it is valid (that is checked by hand).
 * Uses the same Zoho SMTP settings as the order email.
 */
import { notifyOwner, sendMail } from '@/lib/mail';
import deTexts from '@/messages/de.json';
import enTexts from '@/messages/en.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const clean = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
/** Our form must not be good for sending strangers an email with a link in it. */
const noLinks = (s: string) => s.replace(/(?:https?:\/\/|www\.)\S*/gi, '…');

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ error: 'bad request' }, 400);

  const de = data.lang === 'de';
  const when = new Date().toLocaleString(de ? 'de-DE' : 'en-GB', { timeZone: 'Europe/Berlin', dateStyle: 'long', timeStyle: 'short' });
  if (clean(data.website, 100)) return json({ ok: true, receivedAt: when }); // spam trap

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const contract = clean(data.contract, 200);
  if (!name || !contract || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json({ error: 'missing fields' }, 400);

  try {
    await notifyOwner(
      `Withdrawal: ${contract}`,
      [
        'Withdrawal received (website form)',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Server: ${contract}`,
        `Received: ${when} (Berlin time)`,
        '',
        'What to do: look up the order in Stripe.',
        'Not older than 14 days: end the subscription and pay the money back, within 14 days from today.',
        'Older: the 14 days are over. Answer the client and offer to cancel the subscription instead.',
      ].join('\n')
    );
  } catch (e) {
    console.error('Withdrawal: owner note failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }

  const lines = de
    ? [
        `Guten Tag ${noLinks(name)},`,
        '',
        `wir haben Ihren Widerruf am ${when} (Berliner Zeit) erhalten:`,
        '',
        `„${deTexts.withdraw.statement}“`,
        `Server: ${noLinks(contract)}`,
        `Name: ${noLinks(name)}`,
        `E-Mail: ${email}`,
        '',
        'Diese E-Mail bestätigt den Eingang Ihres Widerrufs. Wir melden uns in Kürze bei Ihnen.',
        '',
        'Freundliche Grüße',
        'Ihr FXVDS-Team',
      ]
    : [
        `Hi ${noLinks(name)},`,
        '',
        `we received your withdrawal on ${when} (Berlin time):`,
        '',
        `“${enTexts.withdraw.statement}”`,
        `Server: ${noLinks(contract)}`,
        `Name: ${noLinks(name)}`,
        `Email: ${email}`,
        '',
        'This email confirms that your withdrawal has arrived. We will get back to you shortly.',
        '',
        'Best regards,',
        'The FXVDS Team',
      ];
  try {
    await sendMail({ to: email, subject: de ? 'Ihr Widerruf – FXVDS' : 'Your withdrawal – FXVDS', text: lines.join('\n') });
  } catch (e) {
    console.error('Withdrawal: confirmation failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
  return json({ ok: true, receivedAt: when });
}
