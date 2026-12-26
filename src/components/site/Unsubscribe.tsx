'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';

/** Unsubscribe from draws and offers. The link in our emails is /unsubscribe#<address in hex>: already filled in, one click is enough. */
export default function Unsubscribe({ d, placeholder }: { d: Dictionary['next']['stop']; placeholder: string }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  useEffect(() => {
    const hex = /^(?:[0-9a-f]{2})+$/.exec(window.location.hash.slice(1))?.[0].match(/../g);
    if (!hex) return;
    const v = new TextDecoder().decode(Uint8Array.from(hex, (x) => parseInt(x, 16)));
    if (/^[^\s@]+@[^\s@]+$/.test(v)) setEmail(v);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/next-draws', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ step: 'stop', email }),
      });
      setState(r.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  const h1 = 'f-h m-0 text-[36px] font-extrabold leading-[1.1] text-navy sm:text-[46px]';
  if (state === 'done') {
    return (
      <div role="status">
        <h1 className={h1}>{d.doneTitle}</h1>
        <p className="mb-0 mt-4 text-[18px] leading-[1.55] text-navy">{d.done}</p>
      </div>
    );
  }
  return (
    <form onSubmit={submit}>
      <h1 className={h1}>{d.title}</h1>
      <p className="mb-0 mt-4 text-[18px] leading-[1.55] text-navy">{d.text}</p>
      <label htmlFor="stop-email" className="mb-1 mt-6 block text-[14px] font-semibold text-navy">
        {placeholder}
      </label>
      <input
        id="stop-email"
        type="email"
        required
        maxLength={200}
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="block w-full rounded-[14px] border border-[#8A90A0] bg-white px-4 py-3 text-[16px] text-navy focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
      />
      <button type="submit" disabled={state === 'sending'} className="f-btn mt-5 rounded-full bg-emerald px-7 py-[14px] text-[17px] font-semibold text-white disabled:opacity-60">
        {state === 'sending' ? d.sending : d.button}
      </button>
      {state === 'error' && (
        <p role="alert" className="mb-0 mt-3 text-[15px] text-[#B3261E]">
          {d.error}
        </p>
      )}
    </form>
  );
}
