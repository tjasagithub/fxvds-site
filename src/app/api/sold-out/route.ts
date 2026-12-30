/**
 * "Tell me when it's free": somebody wants a plan that is sold out in one location.
 * One email to info@fxvds.com. Nothing is stored here and no email goes to the address itself.
 */
import { sendMail } from '@/lib/mail';
import { locations, plans } from '@/lib/plans';
import en from '@/messages/en.json';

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
  if (!data || typeof data !== 'object') return json({ error: 'bad request' }, 400);
  if (String(data.website ?? '').trim()) return json({ ok: true }); // spam trap

  const email = String(data.email ?? '').trim().toLowerCase();
  if (email.length > 200 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json({ error: 'invalid email' }, 400);
  const plan = plans.find((p) => p.id === data.plan);
  const place = locations.find((l) => l.id === data.location);
  if (!plan || !place) return json({ error: 'unknown plan' }, 400);

  const wanted = `${plan.name} in ${en.plans.locations[place.id]}`;
  try {
    await sendMail({
      to: 'info@fxvds.com',
      replyTo: email,
      subject: `Sold out, please tell me: ${wanted} (${email})`,
      text: [
        `Somebody wants a server that is sold out right now: ${wanted}`,
        `Email: ${email}`,
        `Language: ${data.lang === 'de' ? 'German' : 'English'}`,
        `Time: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })} (Berlin)`,
        '',
        'Write to this address as soon as there is a place. Use it only for that, then delete it.',
      ].join('\n'),
    });
  } catch (e) {
    console.error('sold out mail failed', (e as Error).message);
    return json({ error: 'mail failed' }, 500);
  }
  return json({ ok: true });
}
