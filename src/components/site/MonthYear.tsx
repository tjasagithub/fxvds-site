'use client';

import { useEffect, useState } from 'react';

const format = (lang: string) =>
  new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date());

/** The current month and year in the visitor's browser, e.g. "January 2027" / "Januar 2027". */
export default function MonthYear({ lang }: { lang: string }) {
  const [text, setText] = useState(() => format(lang));
  useEffect(() => setText(format(lang)), [lang]);
  return <span suppressHydrationWarning>{text}</span>;
}
