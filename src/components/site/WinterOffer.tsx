'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { WINTER_CODE, winterDaysLeft, winterOfferOpen } from '@/lib/winter-offer';
import { codeFromSearch } from '@/lib/discount-code';

type D = Dictionary['winterOffer'];

/** Days left, or null when the offer is over. Only in the browser: the page itself may have been built days ago. */
function useDays() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    if (winterOfferOpen()) setDays(winterDaysLeft());
  }, []);
  return days;
}

const until = (t: { days: string; tomorrow: string; today: string }, days: number) =>
  days === 0 ? t.today : days === 1 ? t.tomorrow : t.days.replace('{n}', String(days));

/** "Order by 5 January, 10 days left. You can join the giveaway too." The two go together, nobody has to choose. */
function DaysAndGiveaway({ d, days }: { d: D; days: number }) {
  // The box is only on the home page. There it just scrolls, from other pages the code in the address comes along.
  const { pathname, search } = window.location;
  const href = document.getElementById('giveaway') ? '#giveaway' : `/${pathname.split('/')[1]}${search}#giveaway`;
  return (
    <>
      {until(d.short, days)}{' '}
      <span className="block lg:inline">
        <a href={href} className="text-inherit underline underline-offset-2">
          {d.both}
        </a>
      </span>
    </>
  );
}

/** Behind "25% off … already filled in at checkout.": how long it still works. */
export function WinterDays({ d }: { d: D }) {
  const days = useDays();
  return days === null ? null : (
    <span className="block text-mute">
      <DaysAndGiveaway d={d} days={days} />
    </span>
  );
}

/** One calm line: 25% off until the giveaway ends. At the top of the page, above the plans and in the dark giveaway box. Hides itself. */
export default function WinterOffer({ d, place }: { d: D; place: 'hero' | 'giveaway' | 'plans' }) {
  const days = useDays();
  const [free, setFree] = useState(false); // nobody with a code sees it: Anton's users have 30%
  useEffect(() => setFree(!codeFromSearch(window.location.search)), []);
  if (days === null || !free) return null;
  const link = (color: string) => (
    <a href={`?code=${WINTER_CODE}#plans`} className={`font-semibold ${color}`}>
      {d.link}
    </a>
  );
  if (place === 'hero')
    return (
      <p className="m-0 text-[16px] text-[#5B6275] sm:text-[17px]" data-winter-offer>
        {d.leadPlans} {link('text-emerald')} <span className="block text-[14px] min-[380px]:text-[15px] sm:text-[16px]">
          <DaysAndGiveaway d={d} days={days} />
        </span>
      </p>
    );
  if (place === 'plans')
    return (
      <p className="mb-0 mt-3 text-center text-[15px] text-mute sm:text-[16px]" data-winter-offer>
        {d.leadPlans} {link('text-emerald')} <span className="block">
          <DaysAndGiveaway d={d} days={days} />
        </span>
      </p>
    );
  return (
    <div className="mx-auto mt-8 max-w-[560px] border-t border-[#2A303C] pt-6" data-winter-offer>
      <p className="m-0 text-[17px] text-white [text-wrap:balance]">
        {d.lead} {link('text-emerald-mint')}
      </p>
      <p className="mb-0 mt-2 text-[14px] leading-[1.5] text-[#C7CCD6] [text-wrap:balance]">
        {until(d.long, days)} {d.win}
      </p>
    </div>
  );
}
