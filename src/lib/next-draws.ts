import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Sign-up for the next draws and offers by email (Tjasa, 26 Dec 2026), only with a clear yes:
 * empty tick box, then a click in the confirmation email. No database: the signed link carries the sign-up,
 * and only a confirmed sign-up goes to info@fxvds.com ("Next draws: yes …").
 * The link part after "#" never reaches a server log; the page sends it on.
 */
export type SignUp = { email: string; lang: 'en' | 'de'; from: 'winter' | 'win'; at: number };

export const LINK_DAYS = 7;
export const isEmail = (v: string) => v.length <= 200 && /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(v);

function sign(data: string) {
  const pass = process.env.ZOHO_SMTP_PASSWORD;
  if (!pass) throw new Error('ZOHO_SMTP_PASSWORD is not set');
  const key = createHmac('sha256', `${pass}|${process.env.STRIPE_WEBHOOK_SECRET ?? ''}`).update('fxvds next draws').digest();
  return createHmac('sha256', key).update(data).digest('hex').slice(0, 32);
}

/** Ends with a hex character on purpose, so no email program cuts the link. */
export function makeToken(s: SignUp) {
  const data = `${s.lang[0]}${s.from === 'win' ? 'm' : 'w'}${s.at.toString(36)}.${Buffer.from(s.email).toString('base64url')}`;
  return `${data}.${sign(data)}`;
}

/** The sign-up behind a link, or null if the link is wrong or older than LINK_DAYS. */
export function readToken(token: string, now = Date.now()): SignUp | null {
  const m = /^(([ed])([wm])([0-9a-z]{6,10})\.([\w-]{4,300}))\.([0-9a-f]{32})$/.exec(token);
  if (!m || !timingSafeEqual(Buffer.from(m[6]), Buffer.from(sign(m[1])))) return null;
  const at = parseInt(m[4], 36);
  if (at > now + 60_000 || now - at > LINK_DAYS * 86_400_000) return null;
  return { email: Buffer.from(m[5], 'base64url').toString(), lang: m[2] === 'd' ? 'de' : 'en', from: m[3] === 'm' ? 'win' : 'winter', at };
}
