'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';

type State = { status: 'idle' | 'sending' | 'done' | 'error'; receivedAt?: string; email?: string; message?: string };

const input =
  'mt-1 block w-full rounded-[12px] border border-[#D2D2D7] bg-white px-4 py-3 text-[16px] text-ink focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/20';

/** Asks only what the law allows: name, contract, email for the confirmation (§ 356a BGB). Never a reason. */
export default function WithdrawForm({ d, lang }: { d: Dictionary['withdraw']; lang: string }) {
  const [state, setState] = useState<State>({ status: 'idle' });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (!data.name?.trim() || !data.email?.trim() || !data.contract?.trim()) {
      setState({ status: 'error', message: d.required });
      return;
    }
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/withdraw', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error();
      setState({ status: 'done', receivedAt: body.receivedAt, email: data.email.trim() });
    } catch {
      setState({ status: 'error', message: d.error });
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="mt-8 rounded-[20px] bg-[#F1F7F4] p-6">
        <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.02em]">{d.doneTitle}</h2>
        <p className="mt-2 break-words text-[16px] leading-[1.6] text-[#424245]">
          {d.doneText.replace('{time}', state.receivedAt ?? '').replace('{email}', state.email ?? '')}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 flex flex-col gap-5" noValidate>
      <label className="text-[15px] font-semibold">
        {d.name}
        <input name="name" autoComplete="name" required maxLength={100} className={input} />
      </label>
      <label className="text-[15px] font-semibold">
        {d.contract}
        <input name="contract" required maxLength={200} className={input} />
      </label>
      <label className="text-[15px] font-semibold">
        {d.email}
        <input name="email" type="email" autoComplete="email" required maxLength={200} className={input} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="m-0 text-[16px] leading-[1.6]">{d.statement}</p>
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
