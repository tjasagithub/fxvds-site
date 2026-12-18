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
    germany: 'https://buy.stripe.com/cNibJ03Vwg1PbdL3nn0481c',
    new_york: 'https://buy.stripe.com/7sY3cufEeg1Pfu1bTT0481d',
    london: 'https://buy.stripe.com/6oU14mfEecPD6Xv9LL0481e',
  },
  fxvds_4: {
    germany: 'https://buy.stripe.com/7sY9AS3VwaHvbdL7DD0481f',
    new_york: 'https://buy.stripe.com/9B67sK2Rs4j7a9HbTT0481g',
    london: 'https://buy.stripe.com/14A3cu9fQeXLepXga90481h',
  },
  fxvds_8: {
    germany: 'https://buy.stripe.com/fZu4gy8bM3f3a9H4rr0481i',
    new_york: 'https://buy.stripe.com/8x200i1No02RchP6zz0481j',
    london: 'https://buy.stripe.com/3cIbJ01No5nbfu1aPP0481k',
  },
  fxvds_16: {
    germany: 'https://buy.stripe.com/cNifZg0Jk2aZ0z79LL0481l',
    new_york: 'https://buy.stripe.com/6oU28q3Vw5nb2Hf2jj0481m',
    london: 'https://buy.stripe.com/fZufZgajUg1P2Hf5vv0481n',
  },
};

/** Stripe checkout opens in English or German to match the site. */
export function checkoutUrl(plan: PlanId, location: LocationId, lang: string) {
  const url = new URL(stripeLinks[plan][location]);
  url.searchParams.set('locale', lang === 'de' ? 'de' : 'en');
  return url.toString();
}
