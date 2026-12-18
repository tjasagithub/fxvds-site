'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { giveawayOpen, giveawaySeason, seasonEmoji, type Season } from '@/lib/giveaway';

/** Thin bar at the very top of the home page; hides itself after the giveaway ends. */
export default function GiveawayBar({ d }: { d: Dictionary['giveaway'] }) {
  const [open, setOpen] = useState(true);
  const [season, setSeason] = useState<Season>(giveawaySeason());
  useEffect(() => {
    setOpen(giveawayOpen());
    setSeason(giveawaySeason());
  }, []);
  if (!open) return null;
  return (
    <div className="bg-ink px-4 py-[9px] text-center text-[13px] text-white md:text-[14px]">
      <span aria-hidden="true" suppressHydrationWarning>{seasonEmoji[season]} </span>
      <span suppressHydrationWarning>{d.bar.replace('{name}', d.names[season])}</span>{' '}
      <a href="#giveaway" className="font-semibold text-gold-light">
        {d.barLink}
      </a>
    </div>
  );
}
