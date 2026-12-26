'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { codeFromSearch, KNOWN_CODES, type Offer } from '@/lib/discount-code';

/** The code from the address (?code=MARCO20), or null. */
export function useDiscountCode() {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => setCode(codeFromSearch(window.location.search)), []);
  return code;
}

/**
 * Keeps the code while somebody reads other pages or changes the language: it is added to links inside fxvds.com.
 * `fixed`: a page made for one community carries its code also when it is not in the address (fxvds.com/win).
 */
export function KeepDiscountCode({ fixed }: { fixed?: string }) {
  useEffect(() => {
    const code = codeFromSearch(window.location.search) ?? fixed;
    if (!code) return;
    const keep = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || a.getAttribute('href')?.startsWith('#')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.searchParams.has('code')) return;
      url.searchParams.set('code', code);
      a.href = url.pathname + url.search + url.hash;
    };
    const events = ['pointerdown', 'click'] as const; // click also covers the keyboard
    events.forEach((n) => document.addEventListener(n, keep, true));
    return () => events.forEach((n) => document.removeEventListener(n, keep, true));
  }, [fixed]);
  return null;
}

/** Thin bar at the top, only for visitors who come through a link with a code, or on a page with its own code (`fixed`). */
export function DiscountCodeBar({ d, fixed, href = '#plans' }: { d: Dictionary['code']; fixed?: string; href?: string }) {
  const code = useDiscountCode() ?? fixed;
  const known = code ? KNOWN_CODES[code] : undefined;
  // undefined = still asking Stripe, null = the code works but we can't say what it gives, false = there is no such code
  const [asked, setAsked] = useState<Offer | null | false | undefined>(undefined);
  useEffect(() => {
    if (!code || known) return;
    let here = true;
    fetch(`/api/code?code=${code}`, { signal: AbortSignal.timeout(5000) })
      .then((r) => (r.ok ? r.json() : {}))
      .then((r: { offer?: Offer | null; unknown?: boolean }) => (r.unknown ? false : (r.offer ?? null)))
      .catch(() => null)
      .then((r) => here && setAsked(r));
    return () => {
      here = false;
    };
  }, [code, known]);
  const offer = known ?? asked;
  if (!code || offer === undefined || offer === false) return null;
  const title = offer && d.offer.replace('{percent}', String(offer.percent)).replace('{months}', String(offer.months));
  const [before, after] = (offer ? d.barOffer : d.bar).split('{code}');
  return (
    <div className="bg-emerald px-4 py-[9px] text-center text-[13px] text-white md:text-[14px]" data-code-bar>
      {title && <strong className="font-bold">{title} </strong>}
      {before}
      <strong className="font-bold">{code}</strong>
      {after}{' '}
      <a href={href} className="whitespace-nowrap font-semibold text-white underline">
        {d.link}
      </a>
    </div>
  );
}
