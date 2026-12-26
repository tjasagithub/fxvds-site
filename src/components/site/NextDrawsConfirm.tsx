'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import NextDraws from '@/components/site/NextDraws';

type State = 'wait' | 'ok' | 'old' | 'fail';

/** Page behind the button in the confirmation email. Opening it in a browser confirms; programs that only load links do not. */
export default function NextDrawsConfirm({ d, lang }: { d: Dictionary['next']; lang: string }) {
  const [state, setState] = useState<State>('wait');
  const started = useRef(false);
  const c = d.confirm;

  const confirm = useCallback(async () => {
    const token = window.location.hash.slice(1);
    if (!token) return setState('old');
    const key = `next-draws-${token.slice(-32)}`;
    try {
      if (sessionStorage.getItem(key)) return setState('ok'); // page reloaded
    } catch {}
    setState('wait');
    try {
      const r = await fetch('/api/next-draws', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ step: 'confirm', token }),
      });
      if (r.ok) {
        try {
          sessionStorage.setItem(key, '1');
        } catch {}
      }
      setState(r.ok ? 'ok' : r.status === 410 ? 'old' : 'fail');
    } catch {
      setState('fail');
    }
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void confirm();
  }, [confirm]);

  const h1 = 'f-h m-0 text-[36px] font-extrabold leading-[1.1] text-navy sm:text-[46px]';
  const p = 'mb-0 mt-4 text-[18px] leading-[1.55] text-navy';
  return (
    <div role="status">
      {state === 'wait' && <p className={p}>{c.wait}</p>}
      {state === 'ok' && (
        <>
          <h1 className={h1}>{c.okTitle}</h1>
          <p className={p}>{c.ok}</p>
        </>
      )}
      {state === 'old' && (
        <>
          <h1 className={h1}>{c.oldTitle}</h1>
          <p className={p}>{c.old}</p>
          <div className="mt-6 rounded-[24px] bg-cloud p-6 sm:p-8">
            <NextDraws d={d} lang={lang} from="winter" heading={false} />
          </div>
        </>
      )}
      {state === 'fail' && (
        <>
          <h1 className={h1}>{c.failTitle}</h1>
          <p className={p}>{c.fail}</p>
          <button type="button" onClick={() => void confirm()} className="f-btn mt-6 rounded-full bg-emerald px-7 py-[14px] text-[17px] font-semibold text-white">
            {c.retry}
          </button>
        </>
      )}
    </div>
  );
}
