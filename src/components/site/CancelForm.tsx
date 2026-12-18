'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';

type State = { status: 'idle' | 'sending' | 'done' | 'error'; receivedAt?: string; email?: string; message?: string };

const input =
  'mt-1 block w-full rounded-[12px] border border-[#D2D2D7] bg-white px-4 py-3 text-[16px] text-ink focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/20';

export default function CancelForm({ d, lang }: { d: Dictionary['cancel']; lang: string }) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const [kind, setKind] = useState<'ordinary' | 'extraordinary'>('ordinary');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries()) as Record<string, string>;
    if (!data.name?.trim() || !data.email?.trim() || !data.contract?.trim()) {
      setState({ status: 'error', message: d.required });
      return;
    }
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/cancel', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, kind, lang }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error();
      setState({ status: 'done', receivedAt: body.receivedAt, email: data.email });
    } catch {
      setState({ status: 'error', message: d.error });
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="mt-8 rounded-[20px] bg-[#F1F7F4] p-6">
        <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.02em]">{d.doneTitle}</h2>
        <p className="mt-2 text-[16px] leading-[1.6] text-[#424245]">
          {d.doneText.replace('{time}', state.receivedAt ?? '').replace('{email}', state.email ?? '')}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 flex flex-col gap-5" noValidate>
      <label className="text-[15px] font-semibold">
        {d.name}
        <input name="name" autoComplete="name" required className={input} />
      </label>
      <label className="text-[15px] font-semibold">
        {d.email}
        <input name="email" type="email" autoComplete="email" required className={input} />
      </label>
      <label className="text-[15px] font-semibold">
        {d.contract}
        <input name="contract" required className={input} />
      </label>
      <fieldset className="m-0 border-0 p-0">
        <legend className="text-[15px] font-semibold">{d.kind}</legend>
        {(['ordinary', 'extraordinary'] as const).map((k) => (
          <label key={k} className="mt-2 flex items-center gap-3 text-[16px]">
            <input type="radio" name="kindRadio" checked={kind === k} onChange={() => setKind(k)} className="h-5 w-5 accent-emerald" />
            {d[k]}
          </label>
        ))}
      </fieldset>
      {kind === 'extraordinary' && (
        <label className="text-[15px] font-semibold">
          {d.reason}
          <textarea name="reason" rows={3} className={input} />
        </label>
      )}
      <label className="text-[15px] font-semibold">
        {d.date}
        <input name="date" type="date" className={input} />
        <span className="mt-1 block text-[13px] font-normal text-mute">{d.dateHint}</span>
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === 'error' && (
        <p role="alert" className="m-0 text-[15px] text-[#B42318]">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={state.status === 'sending'}
        className="f-btn self-start rounded-full bg-emerald px-7 py-[14px] text-[17px] font-semibold text-white disabled:opacity-60"
      >
        {state.status === 'sending' ? d.sending : d.submit}
      </button>
    </form>
  );
}
