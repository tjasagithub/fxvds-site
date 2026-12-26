/**
 * "Cancel contract" form (§ 312k BGB): confirms the cancellation to the client by
 * email right away and tells the owner. Uses the same Zoho SMTP settings as the
 * order email (see src/app/api/stripe-webhook/route.ts).
 */
import { notifyOwner, sendMail } from '@/lib/mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const clean = (v: unknown, max = 500) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  if (clean(data.website)) return json({ ok: true, receivedAt: new Date().toISOString() }); // spam trap

  const de = data.lang === 'de';
  const name = clean(data.name, 200);
  const email = clean(data.email, 200);
  const contract = clean(data.contract, 300);
  const extraordinary = data.kind === 'extraordinary';
  const reason = clean(data.reason, 1000);
  const date = clean(data.date, 40);
  if (!name || !contract || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'missing fields' }, 400);

  const now = new Date();
  const when = now.toLocaleString(de ? 'de-DE' : 'en-GB', { timeZone: 'Europe/Berlin', dateStyle: 'long', timeStyle: 'short' });
  const lines = de
    ? [
        `Guten Tag ${name},`,
        '',
        `wir haben Ihre Kündigung am ${when} (Berliner Zeit) erhalten:`,
        '',
        `Name: ${name}`,
        `E-Mail: ${email}`,
        `Vertrag: ${contract}`,
        `Art: ${extraordinary ? 'Außerordentliche Kündigung' : 'Ordentliche Kündigung'}`,
        ...(extraordinary ? [`Grund: ${reason || '-'}`] : []),
        `Kündigen zum: ${date || 'nächstmöglicher Zeitpunkt'}`,
        '',
        'Wir bearbeiten Ihre Kündigung und bestätigen Ihnen das Vertragsende.',
        '',
        'Freundliche Grüße',
        'Ihr FXVDS-Team',
      ]
    : [
        `Hi ${name},`,
        '',
        `we received your cancellation on ${when} (Berlin time):`,
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Contract: ${contract}`,
        `Type: ${extraordinary ? 'Immediate cancellation for good cause' : 'Regular cancellation'}`,
        ...(extraordinary ? [`Reason: ${reason || '-'}`] : []),
        `Cancel as of: ${date || 'earliest possible date'}`,
        '',
        'We will process your cancellation and confirm the end date of your contract.',
        '',
        'Best regards,',
        'The FXVDS Team',
      ];

  // First the owner, so that no cancellation gets lost, then the confirmation for the client.
  // If one of the two can't be sent, the page asks the client to write an email instead.
  try {
    await notifyOwner(`Cancellation: ${contract}`, ['Cancellation received (website form)', ...lines.slice(2, -4)].join('\n'));
    await sendMail({
      to: email,
      subject: de ? 'Ihre Kündigung – FXVDS' : 'Your cancellation – FXVDS',
      text: lines.join('\n'),
    });
  } catch (e) {
    console.error('Cancellation email failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
  return json({ ok: true, receivedAt: when });
}
