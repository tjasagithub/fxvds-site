/** Giveaway: entries count until 5 Jan 2027, 23:59 Berlin time (CET = UTC+1), then everything hides itself; draw on 6 Jan; Tjasa, 25 Dec 2026. */
export const GIVEAWAY_END = Date.parse('2027-01-06T00:00:00+01:00');
/** true = bar, form, terms and entries are shown; false = everything about it is hidden. */
export const GIVEAWAY_ON: boolean = true;
/** Result page fxvds.com/winter: stays "not found" until the draw on 6 Jan. Then set to true and publish (first name: GIVEAWAY_WINNER). */
export const GIVEAWAY_RESULT: boolean = false;
export const giveawayOpen = (now = Date.now()) => GIVEAWAY_ON && now < GIVEAWAY_END;
/** The bring-a-friend box under the plans shows when the giveaway is over (it replaced the test-pilot box; Tjasa, 25 Dec 2026). */
/** Off since 31 Dec 2026 (Tjasa): the free month for friends is private. true = the box shows again after the giveaway. */
const FRIEND_BOX_ON: boolean = false;
export const friendBoxOpen = (now = Date.now()) => FRIEND_BOX_ON && now >= GIVEAWAY_END;

/** Same giveaway, seasonal name: Christmas until 26 Dec, New Year 27 Dec – 2 Jan, then winter. */
export type Season = 'christmas' | 'newyear' | 'winter';
const NEW_YEAR_FROM = Date.parse('2026-12-27T00:00:00+01:00');
const WINTER_FROM = Date.parse('2027-01-03T00:00:00+01:00');
export const giveawaySeason = (now = Date.now()): Season =>
  now < NEW_YEAR_FROM ? 'christmas' : now < WINTER_FROM ? 'newyear' : 'winter';
export const seasonEmoji: Record<Season, string> = { christmas: '🎄', newyear: '🎆', winter: '❄️' };
