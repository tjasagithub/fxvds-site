'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { WIN_CODE, winOpen } from '@/lib/win';
import NextDraws from '@/components/site/NextDraws';

type State = 'idle' | 'sending' | 'done' | 'error';

/** Name + email for the free yearly server; shows "closed" and the sign-up for the next draws by itself after the last day. */
export default function WinForm({ d, next, lang }: { d: Dictionary['win']; next: Dictionary['next']; lang: string }) {
  const [open, setOpen] = useState(true);
  const [state, setState] = useState<State>('idle');
  useEffect(() => setOpen(winOpen()), []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending');
    try {
      const r = await fetch('/api/win', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: f.get('name'), email: f.get('email'), website: f.get('website'), lang }),
      });
      setState(r.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  const box = 'mx-auto mt-8 max-w-[440px] rounded-[24px] bg-white p-6 text-left shadow-[0_18px_50px_rgba(11,42,31,.12)] lg:mx-0';
  if (!open || state === 'done') {
    return (
      <div className={box}>
        <div role="status">
          <p className="m-0 text-[22px] font-bold tracking-[-0.02em] text-navy">{open ? d.successTitle : d.closedTitle}</p>
          <p className="mb-0 mt-2 text-[17px] leading-[1.5] text-[#5B6275]">{open ? d.success : d.closed}</p>
        </div>
        {open ? (
          <div className="mt-5 border-t border-[#E5E5EA] pt-4">
            <p className="m-0 text-[17px] font-bold tracking-[-0.01em] text-navy">{d.afterTitle}</p>
            <p className="mb-0 mt-1 text-[16px] leading-[1.5] text-[#5B6275]">
              {d.tryText}{' '}
              <a href={`/${lang}?code=${WIN_CODE}#plans`} className="whitespace-nowrap font-semibold text-emerald">
                {d.tryLink}
              </a>
            </p>
          </div>
        ) : (
          <div className="mt-6 border-t border-[#E5E5EA] pt-6">
            <NextDraws d={next} lang={lang} from="win" />
          </div>
        )}
      </div>
    );
  }

  const label = 'mb-1 block text-[14px] font-semibold text-navy';
  const input =
    'block w-full rounded-[14px] border border-[#8A90A0] bg-white px-4 py-3 text-[16px] text-navy focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30';
  return (
    <form onSubmit={submit} className={box}>
      <label htmlFor="win-name" className={label}>
        {d.name}
      </label>
      <input id="win-name" name="name" type="text" required minLength={2} maxLength={80} autoComplete="name" className={input} />
      <label htmlFor="win-email" className={`${label} mt-4`}>
        {d.email}
      </label>
      <input id="win-email" name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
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
        {d.fine}
        <br />
        <a href="#rules" className="underline">
          {d.termsLink}
        </a>
        {' · '}
        <a href={`/${lang}/legal#privacy`} className="underline">
          {d.privacyLink}
        </a>
      </p>
    </form>
  );
}
