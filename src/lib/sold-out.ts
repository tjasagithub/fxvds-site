'use client';

import { useEffect, useState } from 'react';
import type { LocationId, PlanId } from '@/lib/plans';

/** Which plans are sold out where, e.g. { germany: ['fxvds_16'] }. Kept up to date by itself, looked up when the page opens. */
const SOURCE = 'https://panel.fxvds.com/sold-out.json';
export type SoldOut = Partial<Record<LocationId, PlanId[]>>;

/** No answer, or an odd one = nothing is sold out: the order buttons must never disappear because of a fault. */
export function useSoldOut(): SoldOut {
  const [soldOut, setSoldOut] = useState<SoldOut>({});
  useEffect(() => {
    const stop = new AbortController();
    const late = setTimeout(() => stop.abort(), 8000);
    fetch(SOURCE, { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d === 'object' && Object.values(d).every(Array.isArray)) setSoldOut(d as SoldOut);
      })
      .catch(() => {})
      .finally(() => clearTimeout(late));
    return () => stop.abort();
  }, []);
  return soldOut;
}
