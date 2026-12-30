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

/** Stripe shows one text per link, so each language has its own 12 links (same prices and add-ons; every plan is paid from the first day since 30 Dec 2026). */
export const stripeLinks: Record<'en' | 'de', Record<PlanId, Record<LocationId, string>>> = {
  en: {
    fxvds_2: {
      germany: 'https://buy.stripe.com/cNi28q63EaHv3Lj5vv0481H',
      new_york: 'https://buy.stripe.com/7sY00i9fQ16V2Hf2jj0481I',
      london: 'https://buy.stripe.com/28E28q63E6rfepX4rr0481J',
    },
    fxvds_4: {
      germany: 'https://buy.stripe.com/bJedR82Rs6rffu17DD0481K',
      new_york: 'https://buy.stripe.com/3cIdR80Jk6rfgy5f650481L',
      london: 'https://buy.stripe.com/bJebJ0gIi8zna9H2jj0481M',
    },
    fxvds_8: {
      germany: 'https://buy.stripe.com/eVq00i9fQbLza9HaPP0481G',
      new_york: 'https://buy.stripe.com/28EaEW63E9Dr81z6zz0481N',
      london: 'https://buy.stripe.com/bJe8wO63Eg1P2Hf6zz0481O',
    },
    fxvds_16: {
      germany: 'https://buy.stripe.com/bJeaEWgIiaHvbdL7DD0481A',
      new_york: 'https://buy.stripe.com/aFa00igIi6rfepX5vv0481B',
      london: 'https://buy.stripe.com/aFa6oG9fQ9DrepXe210481C',
    },
  },
  de: {
    fxvds_2: {
      germany: 'https://buy.stripe.com/fZudR81NoeXL95D4rr0481P',
      new_york: 'https://buy.stripe.com/28E28qbnY6rf0z73nn0481Q',
      london: 'https://buy.stripe.com/00w4gy9fQ02RepX0bb0481R',
    },
    fxvds_4: {
      germany: 'https://buy.stripe.com/bJeeVc9fQg1PchP0bb0481S',
      new_york: 'https://buy.stripe.com/4gMfZgfEe3f36XvbTT0481T',
      london: 'https://buy.stripe.com/5kQbJ08bMbLz4Pne210481U',
    },
    fxvds_8: {
      germany: 'https://buy.stripe.com/fZu5kC77I6rfa9HcXX0481V',
      new_york: 'https://buy.stripe.com/cNibJ0dw65nbepX7DD0481W',
      london: 'https://buy.stripe.com/3cI4gy0Jk9Dr0z76zz0481X',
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
