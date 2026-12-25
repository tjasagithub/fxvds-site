/** Giveaway: entries count until 6 Jan 2027, 23:59 Berlin time (CET = UTC+1); Tjasa, 25 Dec 2026 (before: 15 Jan). */
export const GIVEAWAY_END = Date.parse('2027-01-07T00:00:00+01:00');
/** true = bar, form, terms and entries are shown; false = everything about it is hidden. */
export const GIVEAWAY_ON: boolean = true;
export const giveawayOpen = (now = Date.now()) => GIVEAWAY_ON && now < GIVEAWAY_END;
/** The test-pilot box comes back when the giveaway is over. */
export const pilotOpen = (now = Date.now()) => now >= GIVEAWAY_END;

/** Same giveaway, seasonal name: Christmas until 26 Dec, New Year 27 Dec – 2 Jan, then winter. */
export type Season = 'christmas' | 'newyear' | 'winter';
const NEW_YEAR_FROM = Date.parse('2026-12-27T00:00:00+01:00');
const WINTER_FROM = Date.parse('2027-01-03T00:00:00+01:00');
export const giveawaySeason = (now = Date.now()): Season =>
  now < NEW_YEAR_FROM ? 'christmas' : now < WINTER_FROM ? 'newyear' : 'winter';
export const seasonEmoji: Record<Season, string> = { christmas: '🎄', newyear: '🎆', winter: '❄️' };
