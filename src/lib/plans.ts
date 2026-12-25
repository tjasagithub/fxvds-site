/**
 * Plans and Stripe payment links.
 *
 * One payment link per plan, location and language (24 links). Add-ons (daily backups,
 * direct RDP without VPN, extra storage), the Windows version, special
 * requests and referral codes are chosen on the Stripe checkout page itself.
 *
 * These are the LIVE links. Changing a price or an add-on means changing both languages in Stripe.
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
  noTrial?: boolean; // paid from the first day (Tjasa, 25 Dec 2026); its Stripe links have no trial either
};

export const plans: Plan[] = [
  { id: 'fxvds_2', name: 'FXVDS 2', cores: 2, ramGb: 4, diskGb: 60, price: 30 },
  { id: 'fxvds_4', name: 'FXVDS 4', cores: 4, ramGb: 8, diskGb: 60, price: 60 },
  { id: 'fxvds_8', name: 'FXVDS 8', cores: 8, ramGb: 16, diskGb: 120, price: 120, flagship: true },
  { id: 'fxvds_16', name: 'FXVDS 16', cores: 16, ramGb: 32, diskGb: 200, price: 240, noTrial: true },
];

export const locations: { id: LocationId; surcharge: number }[] = [
  { id: 'germany', surcharge: 0 },
  { id: 'new_york', surcharge: 10 },
  { id: 'london', surcharge: 10 },
];

/** Stripe shows one text per link, so each language has its own 12 links (same prices, trial and add-ons). */
export const stripeLinks: Record<'en' | 'de', Record<PlanId, Record<LocationId, string>>> = {
  en: {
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
  },
  de: {
    fxvds_2: {
      germany: 'https://buy.stripe.com/14AfZg77I16VchPe210481o',
      new_york: 'https://buy.stripe.com/dRmfZgeAadTH2Hf9LL0481p',
      london: 'https://buy.stripe.com/bJe28qajU02Rfu1aPP0481q',
    },
    fxvds_4: {
      germany: 'https://buy.stripe.com/aFa00igIi9DrepX4rr0481r',
      new_york: 'https://buy.stripe.com/dRmbJ03VwcPD3Lj5vv0481s',
      london: 'https://buy.stripe.com/7sYbJ09fQ8zn2Hff650481t',
    },
    fxvds_8: {
      germany: 'https://buy.stripe.com/3cIcN477IeXL3Lje210481u',
      new_york: 'https://buy.stripe.com/eVq5kC1NocPD3Ljf650481v',
      london: 'https://buy.stripe.com/00wcN477IaHva9He210481w',
    },
    fxvds_16: {
      germany: 'https://buy.stripe.com/4gM9AS8bM4j7epX3nn0481x',
      new_york: 'https://buy.stripe.com/14A00i3Vw8zn6XvbTT0481y',
      london: 'https://buy.stripe.com/28E9AS2Rs8zndlTe210481z',
    },
  },
};

/** The checkout opens in the language of the page: English or German, never both. */
export function checkoutUrl(plan: PlanId, location: LocationId, lang: string) {
  const l = lang === 'de' ? 'de' : 'en';
  const url = new URL(stripeLinks[l][plan][location]);
  url.searchParams.set('locale', l);
  return url.toString();
}
