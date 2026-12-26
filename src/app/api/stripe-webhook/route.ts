/**
 * Stripe webhook: on every completed checkout
 *  1. send the client the order confirmation email (from info@fxvds.com via Zoho SMTP)
 *  2. notify the owner (Telegram bot, or email to info@fxvds.com)
 *
 * Temporary: when the control panel (panel.fxvds.com) is online it sends its own
 * emails. Then switch this endpoint off in Stripe so a client never gets two emails.
 *
 *  (2. goes by email to ORDER_NOTIFY_EMAIL, plus Telegram if a bot is set up)
 *
 * Netlify environment variables (set in Netlify, never in the code):
 *   STRIPE_SECRET_KEY       restricted key (Checkout Sessions read, Products read,
 *                           Promotion codes read, Subscriptions write)
 *   STRIPE_WEBHOOK_SECRET   signing secret of this endpoint (whsec_...)
 *   ZOHO_SMTP_PASSWORD      Zoho app password for info@fxvds.com
 *   ZOHO_SMTP_USER          optional, default info@fxvds.com
 *   ZOHO_SMTP_HOST          optional, default smtp.zoho.eu (port 465, SSL; Zoho Mail Free plan)
 *   BILLING_PORTAL_URL      Stripe customer portal login link
 *   TELEGRAM_BOT_TOKEN      optional
 *   TELEGRAM_CHAT_ID        optional
 *   ORDER_NOTIFY_EMAIL      who gets the order note, comma-separated (default info@fxvds.com)
 */
import Stripe from 'stripe';
import { toOffer, type Coupon } from '@/lib/discount-code';
import { firstNameOf, monthlyPrice, orderLang, orderSubject, readItems, renderOrderEmail, renderOrderText, renderOwnerNote, windowsName, type Order } from '@/lib/order';
import { notifyOwner, sendMail } from '@/lib/mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) return json({ error: 'not configured' }, 500);

  const stripe = new Stripe(key);
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, req.headers.get('stripe-signature') ?? '', secret);
  } catch {
    return json({ error: 'bad signature' }, 400);
  }
  if (event.type !== 'checkout.session.completed') return json({ ignored: event.type });

  const session = await stripe.checkout.sessions.retrieve((event.data.object as Stripe.Checkout.Session).id, {
    expand: ['line_items.data.price.product', 'discounts.promotion_code'],
  });

  const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id ?? null;
  let trialEnd = '';
  let firstPayment = 0;
  if (subscriptionId) {
    const sub = await stripe.subscriptions.retrieve(subscriptionId);
    if (sub.metadata?.fxvds_order_email_sent) return json({ duplicate: true }); // Stripe retried: already sent
    if (sub.trial_end) {
      trialEnd = new Date(sub.trial_end * 1000).toISOString().slice(0, 10);
      firstPayment = sub.trial_end;
    }
  }

  const field = (k: string) => {
    const f = session.custom_fields?.find((c) => c.key === k);
    return (f?.dropdown?.value ?? f?.text?.value ?? '') || '';
  };
  const promo = (session.discounts ?? [])
    .map((d) => (d.promotion_code && typeof d.promotion_code !== 'string' ? d.promotion_code.code : ''))
    .filter(Boolean)
    .join(', ');
  const name = session.customer_details?.name ?? '';
  const lines = (session.line_items?.data ?? []) as unknown as Parameters<typeof readItems>[0];
  const items = readItems(lines);
  const used = (session.discounts ?? [])[0] as unknown as { coupon?: Coupon | null; promotion_code?: { coupon?: Coupon; promotion?: { coupon?: Coupon } } | string | null } | undefined;
  const usedCode = typeof used?.promotion_code === 'object' ? used.promotion_code : null;

  const order: Order = {
    livemode: session.livemode,
    sessionId: session.id,
    subscriptionId,
    customerName: name,
    firstName: firstNameOf(name),
    email: session.customer_details?.email ?? '',
    country: session.customer_details?.address?.country ?? '',
    plan: items.plan,
    location: items.location,
    addons: items.addons,
    windows: windowsName(field('os')),
    request: field('request'),
    referral: field('referral'),
    promo,
    trialEnd,
    lang: orderLang(session.locale, session.customer_details?.address?.country ?? ''),
    monthly: monthlyPrice(lines),
    offer: toOffer(usedCode?.coupon ?? usedCode?.promotion?.coupon ?? used?.coupon),
    firstPayment,
  };

  const portal = process.env.BILLING_PORTAL_URL || 'https://fxvds.com';

  // 1. client email. Mark it as sent right away, so a Stripe retry never sends it twice.
  let clientError = '';
  if (order.email) {
    try {
      await sendMail({
        to: order.email,
        subject: orderSubject(order),
        html: renderOrderEmail(order, portal),
        text: renderOrderText(order, portal),
      });
      if (subscriptionId) {
        await stripe.subscriptions.update(subscriptionId, {
          metadata: { fxvds_order_email_sent: new Date().toISOString() },
        });
      }
    } catch (e) {
      clientError = (e as Error).message;
      console.error('Order email failed', session.id, clientError);
    }
  }

  // 2. owner note (a failure here is logged but does not make Stripe resend the client email)
  try {
    const note = renderOwnerNote(order) + (clientError ? `\n\nThe client email FAILED: ${clientError}` : '');
    await notifyOwner(`${order.livemode ? '' : '[TEST] '}New order: ${order.plan} · ${order.location}`, note);
  } catch (e) {
    console.error('Owner note failed', session.id, (e as Error).message);
  }

  // 500 makes Stripe retry later, only when the client email did not go out
  return clientError ? json({ error: 'client email failed' }, 500) : json({ ok: true });
}
