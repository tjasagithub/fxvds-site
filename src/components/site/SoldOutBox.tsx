'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import type { LocationId, PlanId } from '@/lib/plans';

type State = 'idle' | 'sending' | 'done' | 'error';

/** Takes the place of the order button while a plan is sold out in the chosen location. */
export default function SoldOutBox({
  d,
  names,
  plan,
  loc,
  free,
  onChoose,
  lang,
}: {
  d: Dictionary['plans']['soldOut'];
  names: Record<LocationId, string>;
  plan: PlanId;
  loc: LocationId;
  free: LocationId[]; // where this plan can be ordered today
  onChoose: (l: LocationId) => void;
  lang: string;
}) {
  const [state, setState] = useState<State>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending');
    try {
      const r = await fetch('/api/sold-out', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: f.get('email'), website: f.get('website'), plan, location: loc, lang }),
      });
      setState(r.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  const id = `soldout-${plan}`;
  return (
    <div className="mt-6 w-full" data-soldout={`${plan}-${loc}`}>
      <p className="m-0 text-[16px] font-bold leading-[1.3] tracking-[-0.01em] text-ink [text-wrap:balance]">{d.title.replace('{location}', names[loc])}</p>
      {state === 'done' ? (
        <p role="status" className="mb-0 mt-2 text-[15px] leading-[1.45] text-emerald">
          {d.done}
        </p>
      ) : (
        <form onSubmit={submit}>
          <label htmlFor={id} className="mt-2 block text-[14px] leading-[1.45] text-mute [text-wrap:balance]">
            {d.text}
          </label>
          <input
            id={id}
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder={d.placeholder}
            className="mt-3 box-border block w-full rounded-full border border-[#8A90A0] bg-white px-4 py-[9px] text-center text-[16px] text-ink focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
          />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button
            type="submit"
            disabled={state === 'sending'}
            className="f-btn mt-2 w-full rounded-full bg-emerald px-[22px] py-[10px] text-[15px] font-medium text-white disabled:opacity-60"
          >
            {state === 'sending' ? d.sending : d.button}
          </button>
          {state === 'error' && (
            <p role="alert" className="mb-0 mt-2 text-[14px] text-[#B3261E]">
              {d.error}
            </p>
          )}
          <p className="mb-0 mt-2 text-[12px] leading-[1.4] text-mute">
            {d.fine}{' '}
            <a href={`/${lang}/legal#privacy`} className="text-mute underline">
              {d.privacyLink}
            </a>
          </p>
        </form>
      )}
      {free.length > 0 && (
        <p className="mb-0 mt-4 border-t border-[#E5E5EA] pt-4 text-[14px] leading-[1.5] text-ink [text-wrap:balance]">
          {d.other}{' '}
          {free.map((l, i) => (
            <span key={l}>
              {i > 0 && ` ${d.and} `}
              <button type="button" onClick={() => onChoose(l)} className="whitespace-nowrap font-semibold text-emerald underline underline-offset-2">
                {names[l]}
              </button>
            </span>
          ))}
          .
        </p>
      )}
    </div>
  );
}
