import { GIVEAWAY_END, giveawayOpen } from '@/lib/giveaway';

/**
 * 25% off the first 3 months for new clients who don't want to wait for the winter draw (Tjasa, 26 Dec 2026, 17:25).
 * Ends together with the giveaway: 5 Jan 2027, 23:59 Berlin time. In Stripe: code WINTER25, coupon id WINTER25, same end.
 * Not shown to anybody who already has a code (Anton's users have 30%).
 */
export const WINTER_CODE = 'WINTER25';
const DAY = 24 * 60 * 60 * 1000;
export const winterOfferOpen = (now = Date.now()) => giveawayOpen(now);
/** Full days after today: 0 on 5 January, 1 on 4 January … (Berlin time, the end is midnight there) */
export const winterDaysLeft = (now = Date.now()) => Math.max(0, Math.ceil((GIVEAWAY_END - now) / DAY) - 1);
