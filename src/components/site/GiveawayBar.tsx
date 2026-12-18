'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/lib/dictionary';
import { giveawayOpen } from '@/lib/giveaway';

/** Thin bar at the very top of the home page; hides itself after the giveaway ends. */
export default function GiveawayBar({ d }: { d: Dictionary['giveaway'] }) {
  const [open, setOpen] = useState(true);
  useEffect(() => setOpen(giveawayOpen()), []);
  if (!open) return null;
  return (
    <div className="bg-ink px-4 py-[9px] text-center text-[13px] text-white md:text-[14px]">
      <span aria-hidden="true">❄️ </span>
      {d.bar}{' '}
      <a href="#giveaway" className="font-semibold text-gold-light">
        {d.barLink}
      </a>
    </div>
  );
}
