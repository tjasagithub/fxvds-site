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
      germany: 'https://buy.stripe.com/bJeaEWgIiaHvbdL7DD0481A',
      new_york: 'https://buy.stripe.com/aFa00igIi6rfepX5vv0481B',
      london: 'https://buy.stripe.com/aFa6oG9fQ9DrepXe210481C',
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
      germany: 'https://buy.stripe.com/7sYdR82Rsg1P1Db2jj0481D',
      new_york: 'https://buy.stripe.com/7sY8wOfEe3f381zbTT0481E',
      london: 'https://buy.stripe.com/4gM9ASbnY4j795D8HH0481F',
    },
  },
};

/** The checkout opens in the language of the page: English or German, never both. */
export function checkoutUrl(plan: PlanId, location: LocationId, lang: string, code?: string | null) {
  const l = lang === 'de' ? 'de' : 'en';
  const url = new URL(stripeLinks[l][plan][location]);
  url.searchParams.set('locale', l);
  if (code) url.searchParams.set('prefilled_promo_code', code); // Stripe fills it in
  return url.toString();
}
