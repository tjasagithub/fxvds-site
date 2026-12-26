import { plans, type PlanId } from '@/lib/plans';
import type { Locale } from '@/i18n.config';

/**
 * Free yearly server for a trading community: sign-up page /win (EN + DE).
 * Everything that can change is here; texts, rules and emails follow by themselves.
 * After a change of PRIZE or the dates, also redo the two preview pictures public/win-en.png and win-de.png.
 */
export const PRIZE: PlanId = 'fxvds_4';
/** The code of this community: 30% off the first 3 months, new clients only. The page carries it by itself (green line, all links). */
export const WIN_CODE = 'ANTONNEL30';
/** Entries count until this moment (Berlin time, CET = UTC+1). */
export const WIN_END = Date.parse('2027-01-16T00:00:00+01:00');
export const winOpen = (now = Date.now()) => now < WIN_END;

const dates: Record<Locale, Record<'last' | 'draw' | 'delete', string>> = {
  en: { last: '15\u00a0January', draw: '16\u00a0January', delete: '28\u00a0February 2027' },
  de: { last: '15.\u00a0Januar', draw: '16.\u00a0Januar', delete: '28.\u00a0Februar 2027' },
};

/** Fills {code}, {prize}, {prizeDash}, {cores}, {ram}, {disk}, {worth}, {last}, {draw}, {delete} in every text of the page. */
export function fillWin<T>(value: T, lang: Locale): T {
  const p = plans.find((x) => x.id === PRIZE)!;
  const worth = p.price * 12;
  const vars: Record<string, string> = {
    prize: p.name.replace(' ', '\u00a0'),
    code: WIN_CODE,
    prizeDash: p.name.replace(' ', '-'),
    cores: String(p.cores),
    ram: String(p.ramGb),
    disk: String(p.diskGb),
    worth: lang === 'de' ? `${worth.toLocaleString('de-DE')} €` : `€${worth.toLocaleString('en-US')}`,
    ...dates[lang],
  };
  const walk = (v: unknown): unknown =>
    typeof v === 'string'
      ? v.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m)
      : Array.isArray(v)
        ? v.map(walk)
        : v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
          : v;
  return walk(value) as T;
}
