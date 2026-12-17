/**
 * Plans and Stripe payment links.
 *
 * One payment link per plan and location (12 links). Add-ons (daily backups,
 * direct RDP with dedicated IP, extra storage), the Windows version, special
 * requests and referral codes are chosen on the Stripe checkout page itself.
 *
 * ⚠ These are TEST-mode links. Replace them with the LIVE links before going live.
 */

export type PlanId = 'fxvds_2' | 'fxvds_4' | 'fxvds_8' | 'fxvds_16';
export type LocationId = 'germany' | 'new_york' | 'london';

export type Plan = {
  id: PlanId;
  name: string;
  cores: number;
  ramGb: number;
  diskGb: number;
  price: number; // EUR per month in Germany
  flagship?: boolean;
};

export const plans: Plan[] = [
  { id: 'fxvds_2', name: 'FXVDS 2', cores: 2, ramGb: 4, diskGb: 60, price: 30 },
  { id: 'fxvds_4', name: 'FXVDS 4', cores: 4, ramGb: 8, diskGb: 60, price: 60 },
  { id: 'fxvds_8', name: 'FXVDS 8', cores: 8, ramGb: 16, diskGb: 120, price: 120, flagship: true },
  { id: 'fxvds_16', name: 'FXVDS 16', cores: 16, ramGb: 32, diskGb: 200, price: 240 },
];

export const locations: { id: LocationId; surcharge: number }[] = [
  { id: 'germany', surcharge: 0 },
  { id: 'new_york', surcharge: 10 },
  { id: 'london', surcharge: 10 },
];

export const stripeLinks: Record<PlanId, Record<LocationId, string>> = {
  fxvds_2: {
    germany: 'https://buy.stripe.com/test_7sYeVc2Rs9DrbdLe2104800',
    new_york: 'https://buy.stripe.com/test_14A6oG8bM4j7epX2jj04801',
    london: 'https://buy.stripe.com/test_5kQcN4gIi2aZdlT1ff04802',
  },
  fxvds_4: {
    germany: 'https://buy.stripe.com/test_dRm00iajU7vjdlTf6504803',
    new_york: 'https://buy.stripe.com/test_14A00ibnY7vj4Pnga904804',
    london: 'https://buy.stripe.com/test_9B6fZg1NocPD81zga904805',
  },
  fxvds_8: {
    germany: 'https://buy.stripe.com/test_9B6fZgajU5nb4Pnf6504806',
    new_york: 'https://buy.stripe.com/test_dRm14mdw65nb0z72jj04807',
    london: 'https://buy.stripe.com/test_5kQcN4dw66rf81z2jj04808',
  },
  fxvds_16: {
    germany: 'https://buy.stripe.com/test_5kQdR89fQ4j71Db1ff04809',
    new_york: 'https://buy.stripe.com/test_14AdR8dw6cPD95D7DD0480a',
    london: 'https://buy.stripe.com/test_6oU6oG77I6rf1Db1ff0480b',
  },
};

/** Stripe checkout opens in English or German to match the site. */
export function checkoutUrl(plan: PlanId, location: LocationId, lang: string) {
  const url = new URL(stripeLinks[plan][location]);
  url.searchParams.set('locale', lang === 'de' ? 'de' : 'en');
  return url.toString();
}
