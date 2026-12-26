import { NextResponse } from 'next/server';
import { cleanCode, KNOWN_COUPONS, type Offer } from '@/lib/discount-code';

/**
 * What is a code from a link worth? (fxvds.com/go/marco20 → "20% off your first 3 months")
 * Asks Stripe with the website's restricted key (Promotion Codes: Read). Answers:
 *   { offer: { percent, months } }  the code works and gives this
 *   { offer: null }                 the code works, but the line can't say what it gives
 *   { unknown: true }               there is no such code, or it has ended: then the page shows no line
 *   502                             Stripe not reached: the page shows the line without the discount
 * Nothing about the visitor is sent or stored.
 */
type Coupon = string | { id: string; percent_off: number | null; duration: string; duration_in_months: number | null };
type PromotionCode = { active: boolean; coupon?: Coupon; promotion?: { coupon?: Coupon } };

const toOffer = (c: Coupon | undefined): Offer | null => {
  if (!c) return null;
  if (typeof c === 'string') return KNOWN_COUPONS[c] ?? null;
  if (c.percent_off && c.duration === 'repeating' && c.duration_in_months) return { percent: c.percent_off, months: c.duration_in_months };
  return KNOWN_COUPONS[c.id] ?? null;
};

export async function GET(request: Request) {
  const code = cleanCode(new URL(request.url).searchParams.get('code'));
  if (!code) return NextResponse.json({ unknown: true }, { status: 400 });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({}, { status: 502 });
  try {
    const res = await fetch(`https://api.stripe.com/v1/promotion_codes?limit=1&active=true&code=${code}`, {
      headers: { Authorization: `Bearer ${key}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const found = ((await res.json()) as { data: PromotionCode[] }).data[0];
    const body = found ? { offer: toOffer(found.coupon ?? found.promotion?.coupon) } : { unknown: true };
    // The same answer for everybody, so the network may keep it for ten minutes.
    return NextResponse.json(body, { headers: { 'Cache-Control': 'public, max-age=60', 'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=600', 'Netlify-Vary': 'query=code' } });
  } catch (e) {
    console.error('code: Stripe not reached or refused', e instanceof Error ? e.message : '');
    return NextResponse.json({}, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
