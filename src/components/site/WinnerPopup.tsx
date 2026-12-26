'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';

/**
 * Result of the winter giveaway as a small window over the home page (Tjasa, 26 Dec 2026: "more as a popup that opens and closes").
 * It opens only for visitors who come through fxvds.com/winner (→ /en?winner). Everybody else never sees it.
 * The first name comes from GIVEAWAY_WINNER (Netlify), and only if the winner said yes; without it: "our winner!".
 */
export default function WinnerPopup({ d, name }: { d: Dictionary['winner']; name?: string }) {
  const [show, setShow] = useState(false);
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => setShow(new URLSearchParams(window.location.search).has('winner')), []);
  useEffect(() => {
    if (!show) return;
    box.current?.showModal();
    box.current?.focus(); // the window itself, not the X
  }, [show]);

  if (!show) return null;
  const close = () => box.current?.close();
  const closed = () => {
    setShow(false);
    const url = new URL(window.location.href); // so it doesn't open again after a reload
    url.searchParams.delete('winner');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  };

  return (
    <dialog
      ref={box}
      onClose={closed}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="winner-title"
      data-winner
      tabIndex={-1}
      className="m-auto w-[calc(100%-32px)] max-w-[520px] overflow-y-auto rounded-[28px] border-0 bg-white p-0 text-center text-navy outline-none shadow-[0_30px_80px_rgba(10,13,22,.35)] backdrop:bg-[rgba(10,13,22,.55)]"
    >
      <div className="relative px-6 pb-8 pt-[60px] sm:px-10 sm:pt-12">
        <button
          type="button"
          onClick={close}
          aria-label={d.close}
          className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-cloud text-[20px] leading-none text-navy"
        >
          <span aria-hidden="true">✕</span>
        </button>
        <h2 id="winner-title" className="m-0 text-[25px] font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-[29px]">
          {`${name ? d.title.replace('{name}', name) : d.titleNoName}\u00a0🎉`}
        </h2>
        <p className="mb-0 mt-3 text-[16px]">{d.thanks}</p>
        <div className="mt-6 rounded-[20px] bg-cloud px-5 py-6">
          <h3 className="m-0 text-[19px] font-bold tracking-[-0.02em]">{d.offerTitle}</h3>
          <p className="mb-0 mt-2 text-[15px] leading-[1.55]">{d.offerText}</p>
          <a
            href="https://t.me/fxvds_support?text=Partner"
            target="_blank"
            rel="noopener noreferrer"
            className="f-btn mt-5 inline-block rounded-full bg-emerald px-6 py-3 text-[15px] font-semibold text-white"
          >
            {d.button}
          </a>
        </div>
      </div>
    </dialog>
  );
}
