'use client';

import { useEffect, useRef } from 'react';

/** Rules of a draw: closed and small. A link to #rules (form, confirmation email) opens them by itself. */
export default function Rules({ d }: { d: { title: string; blocks: { h: string; p: string[] }[] } }) {
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const show = () => {
      if (window.location.hash !== '#rules' || !box.current) return;
      box.current.open = true;
      box.current.scrollIntoView();
    };
    // A click on the link again, when #rules is already in the address, changes nothing there: so look at the click too.
    const click = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href="#rules"]')) setTimeout(show, 0);
    };
    show();
    window.addEventListener('hashchange', show);
    document.addEventListener('click', click);
    return () => {
      window.removeEventListener('hashchange', show);
      document.removeEventListener('click', click);
    };
  }, []);
  return (
    <details id="rules" ref={box} className="group mx-auto max-w-[760px] scroll-mt-24 border-t border-[#E5E5EA] pt-5">
      <summary className="flex cursor-pointer list-none items-center justify-center gap-2 text-[14px] font-medium text-mute hover:text-ink [&::-webkit-details-marker]:hidden">
        {d.title}
        <span aria-hidden="true" className="text-[12px] transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="mt-4">
        {d.blocks.map((b) => (
          <div key={b.h} className="mt-3">
            <h3 className="m-0 text-[13px] font-semibold text-ink">{b.h}</h3>
            {b.p.map((t) => (
              <p key={t} className="mb-0 mt-[2px] text-[13px] leading-[1.55] text-mute">
                {t}
              </p>
            ))}
          </div>
        ))}
      </div>
    </details>
  );
}
