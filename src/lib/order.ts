import { orderConfirmationHtml } from '@/emails/order-confirmation';
import { orderConfirmationHtmlDe } from '@/emails/order-confirmation-de';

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
  lang: 'en' | 'de'; // language of the client's email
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
      addons.push('Direct RDP (no VPN)');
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

/** German if the client ordered from the German page; without a page language, by country. */
export function orderLang(locale: string | null | undefined, country: string): Order['lang'] {
  if (locale && locale !== 'auto') return locale.toLowerCase().startsWith('de') ? 'de' : 'en';
  return ['DE', 'AT', 'LI'].includes(country) ? 'de' : 'en';
}

const DE_NAMES: Record<string, string> = {
  Germany: 'Deutschland',
  'Daily backups': 'Tägliche Backups',
  'Direct RDP (no VPN)': 'Direktes RDP (ohne VPN)',
};
const inGerman = (s: string) => DE_NAMES[s] ?? s.replace(/^Extra storage \+/, 'Zusätzlicher Speicher +');

export function orderSubject(order: Order) {
  return order.lang === 'de' ? 'Vielen Dank für Ihre Bestellung – FXVDS' : 'Thank you for your order – FXVDS';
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
  const de = order.lang === 'de';
  let html = de ? orderConfirmationHtmlDe : orderConfirmationHtml;
  if (order.addons.length === 0) {
    // remove the whole "Add-ons" row
    html = html.replace(/\s*<tr><td[^>]*>(Add-ons|Zusätze)<\/td><td[^>]*>\{addons\}<\/td><\/tr>/, '');
  }
  const values: Record<string, string> = {
    first_name: escapeHtml(order.firstName || 'there'),
    name: order.customerName.trim() ? ` ${escapeHtml(order.customerName.trim())}` : '',
    plan: escapeHtml(order.plan),
    location: escapeHtml(de ? inGerman(order.location) : order.location),
    addons: escapeHtml((de ? order.addons.map(inGerman) : order.addons).join(', ')),
    billing_portal_url: escapeHtml(billingPortalUrl),
  };
  return html.replace(/\{(first_name|name|plan|location|addons|billing_portal_url)\}/g, (_, k: string) => values[k]);
}

/** Plain-text version of the client email (for mail apps without HTML). */
export function renderOrderText(order: Order, billingPortalUrl: string) {
  if (order.lang === 'de') {
    return [
      `Guten Tag${order.customerName.trim() ? ` ${order.customerName.trim()}` : ''},`,
      '',
      'vielen Dank, dass Sie sich für FXVDS entschieden haben. Ihre Bestellung ist bei uns eingegangen, und wir richten Ihren Server jetzt ein.',
      '',
      `Server: ${order.plan} · ${inGerman(order.location)}`,
      ...(order.addons.length ? [`Zusätze: ${order.addons.map(inGerman).join(', ')}`] : []),
      '',
      'Sobald Ihr Server bereit ist, spätestens nach 48 Stunden, erhalten Sie eine E-Mail mit allem, was Sie zum Verbinden brauchen, und einer kurzen Schritt-für-Schritt-Anleitung.',
      'Sie erhalten eine zweite E-Mail von uns, um Ihr Passwort für das Kundenpanel festzulegen. Ihr Login ist die E-Mail-Adresse, mit der Sie bestellt haben.',
      '',
      `Kundenportal (Rechnungen, Zahlungsmethode, Kündigung): ${billingPortalUrl}`,
      '',
      'Fragen? Antworten Sie einfach auf diese E-Mail oder schreiben Sie uns auf Telegram: @fxvds_support.',
      '',
      'Freundliche Grüße',
      'Ihr FXVDS-Team',
    ].join('\n');
  }
  return [
    `Hi ${order.firstName || 'there'},`,
    '',
    "Thank you for choosing FXVDS. We've received your order, and we're building your server now.",
    '',
    `Server: ${order.plan} · ${order.location}`,
    ...(order.addons.length ? [`Add-ons: ${order.addons.join(', ')}`] : []),
    '',
    'We email you as soon as your server is ready, within 48 hours at the latest. You get everything you need to connect, with a short step-by-step guide.',
    'You will get a second email from us to set your password for the control panel. Your login is the email you ordered with.',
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
    `Who brought them here: ${order.referral || '-'}`,
    `Promo code: ${order.promo || '-'}`,
    `Trial ends: ${order.trialEnd || '-'}`,
    order.subscriptionId ? `${dash}/subscriptions/${order.subscriptionId}` : `${dash}/checkout/sessions/${order.sessionId}`,
  ].join('\n');
}
