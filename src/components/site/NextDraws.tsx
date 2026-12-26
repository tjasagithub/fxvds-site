'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';

type State = 'idle' | 'sending' | 'done' | 'error';

/** "Join our next draws": email + tick box (never ticked in advance). The sign-up counts after the click in the email. */
export default function NextDraws({ d, lang, from, heading = true }: { d: Dictionary['next']; lang: string; from: 'winter' | 'win'; heading?: boolean }) {
  const [state, setState] = useState<State>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending');
    try {
      const r = await fetch('/api/next-draws', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ step: 'signup', email: f.get('email'), consent: f.get('consent') === 'yes', website: f.get('website'), lang, from }),
      });
      setState(r.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div role="status">
        <p className="m-0 text-[24px] font-extrabold tracking-[-0.02em] text-navy">{d.doneTitle}</p>
        <p className="mb-0 mt-2 text-[17px] leading-[1.5] text-navy">{d.done}</p>
      </div>
    );
  }

  const id = `next-${from}`;
  return (
    <form onSubmit={submit} className="text-left">
      {heading && (
        <>
          <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.03em] text-navy md:text-[28px]">{d.title}</h2>
          <p className="mb-0 mt-2 text-[17px] leading-[1.5] text-navy">{d.text}</p>
        </>
      )}
      <label htmlFor={`${id}-email`} className="mb-1 mt-5 block text-[14px] font-semibold text-navy">
        {d.placeholder}
      </label>
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        required
        maxLength={200}
        autoComplete="email"
        className="block w-full rounded-[14px] border border-[#8A90A0] bg-white px-4 py-3 text-[16px] text-navy focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
      />
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-[16px] leading-[1.45] text-navy">
        <input type="checkbox" name="consent" value="yes" required className="mt-[2px] h-5 w-5 flex-none accent-emerald" />
        {d.consent}
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={state === 'sending'}
        className="f-btn mt-5 w-full rounded-full bg-emerald px-6 py-[14px] text-[17px] font-semibold text-white disabled:opacity-60"
      >
        {state === 'sending' ? d.sending : d.button}
      </button>
      {state === 'error' && (
        <p role="alert" className="mb-0 mt-3 text-[15px] text-[#B3261E]">
          {d.error}
        </p>
      )}
      <p className="mb-0 mt-4 text-[13px] leading-[1.5] text-[#5B6275]">
        {d.fine}{' '}
        <a href={`/${lang}/legal#privacy`} className="underline">
          {d.privacyLink}
        </a>
      </p>
    </form>
  );
}
