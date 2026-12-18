/** Winter giveaway: entries count until 15 Jan 2027, 23:59 Berlin time (CET = UTC+1). */
export const GIVEAWAY_END = Date.parse('2027-01-16T00:00:00+01:00');
export const giveawayOpen = (now = Date.now()) => now < GIVEAWAY_END;
