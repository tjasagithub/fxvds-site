'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import WinterOffer from '@/components/site/WinterOffer';
import { giveawayOpen, giveawaySeason, seasonEmoji, type Season } from '@/lib/giveaway';

type State = 'idle' | 'sending' | 'done' | 'error';

/** Winter giveaway section with an email field; hides itself after the giveaway ends. */
export default function Giveaway({ d, offer, lang }: { d: Dictionary['giveaway']; offer: Dictionary['winterOffer']; lang: string }) {
  const [open, setOpen] = useState(true);
  const [state, setState] = useState<State>('idle');
  const [season, setSeason] = useState<Season>(giveawaySeason());
  const [mounted, setMounted] = useState(false); // new key after loading: replaces the season name from the day of the build
  useEffect(() => {
    setOpen(giveawayOpen());
    setSeason(giveawaySeason());
    setMounted(true);
  }, []);
  if (!open) return null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending');
    try {
      const r = await fetch('/api/giveaway', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: f.get('email'), website: f.get('website'), lang }),
      });
      setState(r.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  return (
    <section id="giveaway" className="scroll-mt-16 px-6 py-[72px] text-center">
      <div className="mx-auto max-w-[760px] rounded-[28px] bg-ink px-6 py-12 text-white md:px-14">
        <p key={String(mounted)} className="m-0 text-[15px] font-semibold text-gold-light" suppressHydrationWarning>
          {seasonEmoji[season]} {d.eyebrow.replace('{name}', d.names[season])}
        </p>
        <h2 className="m-0 mt-3 text-[32px] font-extrabold leading-[1.07] tracking-[-0.04em] md:text-[40px]">
          {d.title1}
          <span className="f-gold-text block">{d.title2}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.5] text-[#C7CCD6]">{d.text}</p>

        {state === 'done' ? (
          <p role="status" className="mx-auto mt-8 max-w-[480px] text-[17px] font-semibold text-emerald-mint">
            {d.success}
          </p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-[480px] flex-col gap-3 sm:flex-row">
            <label htmlFor="giveaway-email" className="sr-only">
              {d.placeholder}
            </label>
            <input
              id="giveaway-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              placeholder={d.placeholder}
              className="min-w-0 flex-1 rounded-full border border-[#3A4150] bg-[#1C212C] px-5 py-3 text-[16px] text-white placeholder:text-[#8E95A3]"
            />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button
              type="submit"
              disabled={state === 'sending'}
              className="f-btn rounded-full bg-emerald px-6 py-3 text-[16px] font-semibold text-white disabled:opacity-60"
            >
              {state === 'sending' ? d.sending : d.button}
            </button>
          </form>
        )}
        {state === 'error' && (
          <p role="alert" className="mt-3 text-[15px] text-[#FFB4A8]">
            {d.error}
          </p>
        )}
        <p className="mt-5 text-[13px] text-[#8E95A3]">
          {d.fine}{' '}
          <a href={`/${lang}/legal#giveaway`} className="text-[#C7CCD6] underline">
            {d.termsLink}
          </a>
          {' · '}
          <a href={`/${lang}/legal#privacy`} className="text-[#C7CCD6] underline">
            {d.privacyLink}
          </a>
        </p>
        <WinterOffer d={offer} place="giveaway" />
      </div>
    </section>
  );
}
