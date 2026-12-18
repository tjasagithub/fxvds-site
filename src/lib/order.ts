import { orderConfirmationHtml } from '@/emails/order-confirmation';

/** What we know about one order, taken from the Stripe checkout session. */
export type Order = {
  livemode: boolean;
  sessionId: string;
  subscriptionId: string | null;
  customerName: string;
  firstName: string;
  email: string;
  country: string;
  plan: string; // "FXVDS 4"
  location: string; // "London"
  addons: string[]; // ["Daily backups", "Extra storage +200 GB"]
  windows: string; // "Windows Server 2025"
  request: string;
  referral: string;
  promo: string;
  trialEnd: string; // ISO date or ""
};

const PLAN_NAMES: Record<string, string> = {
  fxvds_2: 'FXVDS 2',
  fxvds_4: 'FXVDS 4',
  fxvds_8: 'FXVDS 8',
  fxvds_16: 'FXVDS 16',
};
const LOCATION_NAMES: Record<string, string> = { germany: 'Germany', new_york: 'New York', london: 'London' };
const WINDOWS: Record<string, string> = { ws2022: 'Windows Server 2022', ws2025: 'Windows Server 2025' };

export type LineItemLike = {
  quantity: number | null;
  description?: string | null;
  price?: { product?: unknown } | null;
};

type ProductLike = { name?: string; metadata?: Record<string, string> };

/** Plan, location and add-ons from the checkout line items (product metadata). */
export function readItems(items: LineItemLike[]) {
  let planKey = '';
  let locationKey = '';
  const addons: string[] = [];
  for (const item of items) {
    const product = (item.price?.product ?? {}) as ProductLike;
    const meta = product.metadata ?? {};
    if (meta.fxvds_plan) {
      planKey = meta.fxvds_plan;
      locationKey = meta.fxvds_location ?? '';
    } else if (meta.fxvds_addon === 'daily_backups') {
      addons.push('Daily backups');
    } else if (meta.fxvds_addon === 'direct_rdp') {
      addons.push('Direct RDP with dedicated IP');
    } else if (meta.fxvds_addon === 'extra_storage') {
      addons.push(`Extra storage +${(item.quantity ?? 1) * 100} GB`);
    } else if (product.name || item.description) {
      addons.push(String(product.name || item.description));
    }
  }
  return {
    plan: PLAN_NAMES[planKey] ?? planKey,
    location: LOCATION_NAMES[locationKey] ?? locationKey,
    addons,
  };
}

export function windowsName(value: string | null | undefined) {
  return value ? WINDOWS[value] ?? value : 'Windows Server 2025';
}

export function firstNameOf(name: string) {
  const first = name.trim().split(/\s+/)[0] ?? '';
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : '';
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** The client's order confirmation email (HTML). */
export function renderOrderEmail(order: Order, billingPortalUrl: string) {
  let html = orderConfirmationHtml;
  if (order.addons.length === 0) {
    // remove the whole "Add-ons" row
    html = html.replace(/\s*<tr><td[^>]*>Add-ons<\/td><td[^>]*>\{addons\}<\/td><\/tr>/, '');
  }
  const values: Record<string, string> = {
    first_name: escapeHtml(order.firstName || 'there'),
    plan: escapeHtml(order.plan),
    location: escapeHtml(order.location),
    addons: escapeHtml(order.addons.join(', ')),
    billing_portal_url: escapeHtml(billingPortalUrl),
  };
  return html.replace(/\{(first_name|plan|location|addons|billing_portal_url)\}/g, (_, k: string) => values[k]);
}

/** Plain-text version of the client email (for mail apps without HTML). */
export function renderOrderText(order: Order, billingPortalUrl: string) {
  return [
    `Hi ${order.firstName || 'there'},`,
    '',
    "Thank you for choosing FXVDS. We've received your order, and we're building your server now.",
    '',
    `Server: ${order.plan} · ${order.location}`,
    ...(order.addons.length ? [`Add-ons: ${order.addons.join(', ')}`] : []),
    'Ready: within 48 hours',
    '',
    'Within 48 hours we email you everything you need to connect, with a short step-by-step guide.',
    '',
    `Billing portal (invoices, payment method, cancelling): ${billingPortalUrl}`,
    '',
    'Questions? Just reply to this email or message us on Telegram at @fxvds_support.',
    '',
    'Happy trading,',
    'The FXVDS Team',
  ].join('\n');
}

/** Short message for the owner (Telegram or email). */
export function renderOwnerNote(order: Order) {
  const dash = order.livemode ? 'https://dashboard.stripe.com' : 'https://dashboard.stripe.com/test';
  return [
    `${order.livemode ? '' : '[TEST] '}New FXVDS order`,
    `${order.plan} · ${order.location}`,
    `Add-ons: ${order.addons.length ? order.addons.join(', ') : 'none'}`,
    `Windows: ${order.windows}`,
    `Client: ${order.customerName || '-'} <${order.email}>${order.country ? ` (${order.country})` : ''}`,
    `Special request: ${order.request || '-'}`,
    `Referral code: ${order.referral || '-'}`,
    `Promo code: ${order.promo || '-'}`,
    `Trial ends: ${order.trialEnd || '-'}`,
    order.subscriptionId ? `${dash}/subscriptions/${order.subscriptionId}` : `${dash}/checkout/sessions/${order.sessionId}`,
  ].join('\n');
}
