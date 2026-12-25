/** Giveaway: entries count until 15 Jan 2027, 23:59 Berlin time (CET = UTC+1). */
export const GIVEAWAY_END = Date.parse('2027-01-16T00:00:00+01:00');
/** Taken off the website for now (Tjasa, 25 Dec 2026). true = bar, form, terms and entries are back. */
export const GIVEAWAY_ON = false;
export const giveawayOpen = (now = Date.now()) => GIVEAWAY_ON && now < GIVEAWAY_END;
/** The test-pilot box comes back on 16 Jan 2027, as planned. */
export const pilotOpen = (now = Date.now()) => now >= GIVEAWAY_END;

/** Same giveaway, seasonal name: Christmas until 26 Dec, New Year 27 Dec – 2 Jan, then winter. */
export type Season = 'christmas' | 'newyear' | 'winter';
const NEW_YEAR_FROM = Date.parse('2026-12-27T00:00:00+01:00');
const WINTER_FROM = Date.parse('2027-01-03T00:00:00+01:00');
export const giveawaySeason = (now = Date.now()): Season =>
  now < NEW_YEAR_FROM ? 'christmas' : now < WINTER_FROM ? 'newyear' : 'winter';
export const seasonEmoji: Record<Season, string> = { christmas: '🎄', newyear: '🎆', winter: '❄️' };
