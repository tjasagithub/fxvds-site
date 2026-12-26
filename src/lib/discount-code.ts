/**
 * Short links for people who recommend FXVDS: fxvds.com/go/marco20 (Tjasa, 26 Dec 2026).
 * The middleware turns them into /en?code=MARCO20 or /de?code=MARCO20, and every buy button passes the code on to Stripe.
 * There is no list of codes here: a new code in Stripe has its link right away, without a new publish.
 * The code stays only in the address of the page. No cookie, no storage in the browser.
 */
const PATTERN = /^[A-Z0-9]{3,24}$/;

/** "marco20" → "MARCO20"; anything that can't be a code → null. */
export function cleanCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').trim().toUpperCase();
  return PATTERN.test(code) ? code : null;
}

export const codeFromSearch = (search: string) => cleanCode(new URLSearchParams(search).get('code'));

/** /go/marco20 and /de/go/marco20 → the code (null when it can't be one); undefined when it is another page. */
export function codeFromPath(pathname: string): string | null | undefined {
  const m = pathname.match(/^(?:\/(?:en|de))?\/go(?:\/([^/]*))?\/?$/i);
  if (!m) return undefined;
  try {
    return cleanCode(decodeURIComponent(m[1] ?? ''));
  } catch {
    return null;
  }
}

/** What a code gives: percent off for the first months. */
export type Offer = { percent: number; months: number };

/** Codes the page knows by itself, so their line is there at once. */
export const KNOWN_CODES: Record<string, Offer> = { ANTONNEL30: { percent: 30, months: 3 } };

/** Coupons in Stripe by id, in case Stripe names only the id: partner codes, Anton's code and the winter offer (until 5 Jan 2027). */
export const KNOWN_COUPONS: Record<string, Offer> = { udl4IEz5: { percent: 20, months: 3 }, NoxKBBQ2: { percent: 30, months: 3 }, WINTER25: { percent: 25, months: 3 } };

/** A coupon as Stripe sends it: with its details, or only the id. */
export type Coupon = string | { id: string; percent_off: number | null; duration: string; duration_in_months: number | null };

export function toOffer(c: Coupon | null | undefined): Offer | null {
  if (!c) return null;
  if (typeof c === 'string') return KNOWN_COUPONS[c] ?? null;
  if (c.percent_off && c.duration === 'repeating' && c.duration_in_months) return { percent: c.percent_off, months: c.duration_in_months };
  return KNOWN_COUPONS[c.id] ?? null;
}
