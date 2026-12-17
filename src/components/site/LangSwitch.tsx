'use client';

import type { Locale } from '@/i18n.config';

/** EN · DE switch. `suffix` is the path after the language, e.g. "" or "/legal". */
export default function LangSwitch({ lang, suffix = '' }: { lang: Locale; suffix?: string }) {
  const set = (l: Locale) => {
    document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`;
  };
  const item = (l: Locale, label: string) =>
    l === lang ? (
      <span className="font-semibold text-navy" aria-current="true">
        {label}
      </span>
    ) : (
      <a href={`/${l}${suffix}`} onClick={() => set(l)} className="text-[#5B6275]" hrefLang={l} data-lang-link={l}>
        {label}
      </a>
    );
  return (
    <span className="text-[13px] text-[#5B6275]">
      {item('en', 'EN')} · {item('de', 'DE')}
    </span>
  );
}
