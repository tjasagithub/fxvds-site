'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { checkoutUrl, locations, plans, type LocationId, type PlanId } from '@/lib/plans';
import { friendBoxOpen } from '@/lib/giveaway';
import { CodeText, useCodeOffer } from './DiscountCode';
import { WINTER_CODE } from '@/lib/winter-offer';
import WinterOffer, { WinterDays } from './WinterOffer';
import SoldOutBox from './SoldOutBox';
import { useSoldOut } from '@/lib/sold-out';

/** €90, €22.50 / 90 €, 22,50 € */
const eur = (n: number, lang: string) => {
  const t = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return lang === 'de' ? `${t.replace('.', ',')} €` : `€${t}`;
};
const mail = (subject: string) => `mailto:info@fxvds.com?subject=${encodeURIComponent(subject)}`;

export default function Plans({ d, c, winter, lang }: { d: Dictionary['plans']; c: Dictionary['code']; winter: Dictionary['winterOffer']; lang: string }) {
  const [loc, setLoc] = useState<LocationId>('germany');
  // The bring-a-friend box shows once the winter giveaway is over (6 Jan 2027), so the two offers never show together.
  const [friendOn, setFriendOn] = useState(false);
  useEffect(() => setFriendOn(friendBoxOpen()), []);
  const { code, offer } = useCodeOffer(); // from a link like fxvds.com/go/marco20
  const soldOut = useSoldOut();
  const isSoldOut = (p: PlanId, l: LocationId) => !!soldOut[l]?.includes(p);
  const surcharge = locations.find((l) => l.id === loc)?.surcharge ?? 0;
  const locName = d.locations[loc];

  return (
    <section id="plans" className="bg-cloud px-6 py-[72px] md:py-[72px]">
      <h2 className="m-0 text-center text-[32px] font-extrabold leading-[1.07] tracking-[-0.04em] md:text-[40px]">{d.title}</h2>
      <p className="mt-4 text-center text-[19px] text-mute">{d.sub}</p>
      <WinterOffer d={winter} place="plans" />
      {/* Whoever comes from "Get 30% off ›" lands here: the green bar is far up, so the discount has to be visible here too. */}
      {code && offer !== undefined && offer !== false && (
        <p className="mx-auto mb-0 mt-3 max-w-[640px] text-center text-[16px] text-emerald [text-wrap:balance]" data-code-line>
          <CodeText d={c} code={code} offer={offer} />
          {code === WINTER_CODE && <WinterDays d={winter} />}
        </p>
      )}

      <div className="mt-10 flex flex-col items-center gap-3">
        <span id="loc-label" className="text-[17px] font-bold tracking-[-0.01em] text-ink md:text-[19px]">
          {d.locationLabel}
        </span>
        <div role="radiogroup" aria-labelledby="loc-label" className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white p-[6px] shadow-[0_2px_12px_rgba(0,0,0,.08)]">
          {locations.map((l) => {
            const active = l.id === loc;
            return (
              <button
                key={l.id}
                type="button"
                role="radio"
                aria-checked={active}
                data-loc={l.id}
                onClick={() => setLoc(l.id)}
                className={`rounded-full px-4 py-2 text-[16px] font-semibold transition-colors md:px-6 md:py-[9px] ${
                  active ? 'bg-emerald text-white' : 'text-ink hover:bg-cloud'
                }`}
              >
                {d.locations[l.id]}
                {l.surcharge > 0 && <span className={active ? 'text-white/80' : 'text-mute'}> +{eur(l.surcharge, lang)}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-9 text-center text-[17px] font-bold tracking-[-0.01em] text-ink md:text-[19px]">{d.plansLabel}</div>

      <div className="mx-auto mt-5 grid max-w-[1080px] grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div
            key={p.id}
            id={p.flagship ? 'fxvds-8' : undefined}
            className={`flex scroll-mt-24 flex-col items-center rounded-[22px] bg-white px-5 py-7 text-center ${
              p.flagship ? 'shadow-[0_0_0_2px_#1D1D1F]' : ''
            }`}
          >
            <div className={`mb-[6px] text-[12px] font-semibold uppercase tracking-[0.04em] ${p.flagship ? 'text-ink' : 'text-transparent'}`}>
              {p.flagship ? d.flagship : '·'}
            </div>
            <div className="text-[20px] font-bold tracking-[-0.02em]">{p.name}</div>
            <div className="mt-2 text-[30px] font-extrabold tracking-[-0.03em]">
              <span data-price={p.price} className={offer ? 'text-emerald' : undefined}>
                {eur(((p.price + surcharge) * (100 - (offer ? offer.percent : 0))) / 100, lang)}
              </span>
              <span className="text-[15px] font-medium text-mute">{d.perMonth}</span>
            </div>
            {offer && (
              <div className="mb-1 text-[14px] font-medium text-ink" data-then>
                {d.priceThen.replace('{months}', String(offer.months)).replace('{price}', eur(p.price + surcharge, lang))}
              </div>
            )}
            <div className="h-5 text-[14px] text-mute" data-loc-note>
              {(surcharge > 0 ? d.locationNote : d.locationLine).replace('{location}', locName)}
            </div>
            <div className="my-4 w-full border-t border-[#E5E5EA]" />
            <div className="text-[21px] font-bold tracking-[-0.02em]">
              {p.cores} {d.vcpu}
            </div>
            <div className="mt-[2px] text-[14px] text-mute">{d.dedicated}</div>
            <div className="mt-3 text-[21px] font-bold tracking-[-0.02em]">{p.ramGb} GB</div>
            <div className="mt-[2px] text-[14px] text-mute">{d.ram}</div>
            <div className="mt-3 text-[21px] font-bold tracking-[-0.02em]">{p.diskGb} GB</div>
            <div className="mt-[2px] text-[14px] text-mute">{d.nvme}</div>
            {isSoldOut(p.id, loc) ? (
              <SoldOutBox
                key={loc}
                d={d.soldOut}
                names={d.locations}
                plan={p.id}
                loc={loc}
                free={locations.map((l) => l.id).filter((l) => !isSoldOut(p.id, l))}
                onChoose={setLoc}
                lang={lang}
              />
            ) : (
              <a
                href={checkoutUrl(p.id, loc, lang, code)}
                className="f-btn mt-6 rounded-full bg-emerald px-[22px] py-[10px] text-[15px] font-medium text-white"
                data-plan={p.id}
                data-location={loc}
                data-href-germany={checkoutUrl(p.id, 'germany', lang, code)}
                data-href-new_york={checkoutUrl(p.id, 'new_york', lang, code)}
                data-href-london={checkoutUrl(p.id, 'london', lang, code)}
              >
                {d.cta}
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-5 box-border max-w-[1080px] rounded-[22px] bg-white px-6 py-7 md:px-10">
        <div className="text-center text-[18px] font-bold tracking-[-0.02em]">{d.includedTitle}</div>
        <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 md:grid-cols-2 lg:grid-cols-3">
          {d.included.map((i) => (
            <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.45]">
              <span aria-hidden="true" className="font-bold text-ink">
                ✓
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`mx-auto mt-5 grid max-w-[1080px] grid-cols-1 gap-5 ${friendOn ? 'md:grid-cols-2' : ''}`}>
        <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-white p-7 md:p-8">
          <div>
            <div className="text-[22px] font-extrabold tracking-[-0.03em]">{d.customTitle}</div>
            <p className="mt-[10px] text-[17px] leading-[1.5] text-mute">{d.customText}</p>
          </div>
          <a href={mail(d.customSubject)} className="text-[17px]">
            {d.customLink}
          </a>
        </div>
        {friendOn && (
          <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-ink p-7 text-white md:p-8">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#A1A1A6]">{d.friendEyebrow}</div>
              <div className="mt-[6px] text-[22px] font-extrabold tracking-[-0.03em]">{d.friendTitle}</div>
              <p className="mt-[10px] text-[17px] leading-[1.5] text-[#C7CCD6]">{d.friendText}</p>
            </div>
            <a href={mail(d.friendSubject)} className="text-[17px] text-emerald-mint">
              {d.friendLink}
            </a>
          </div>
        )}
      </div>

      <p className="mx-auto mt-7 max-w-[1080px] text-center text-[14px] leading-[1.7] text-mute">
        {d.addons}
        <br />
        {d.cheaper} <a href={mail(d.cheaperSubject)}>{d.cheaperLink}</a>
      </p>
    </section>
  );
}
