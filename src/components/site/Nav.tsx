import type { Locale } from '@/i18n.config';
import type { Dictionary } from '@/lib/dictionary';
import LangSwitch from './LangSwitch';

export default function Nav({
  d,
  lang,
  home = true,
  suffix,
}: {
  d: Dictionary['nav'];
  lang: Locale;
  home?: boolean;
  suffix?: string;
}) {
  const h = (id: string) => (home ? `#${id}` : `/${lang}#${id}`);
  return (
    <nav className="sticky top-0 z-20 border-b border-[#ECEEF5] bg-white/85 backdrop-blur-xl backdrop-saturate-[1.8]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:p-2">
        {d.skip}
      </a>
      <div className="mx-auto flex h-14 max-w-[1000px] items-center justify-between gap-4 px-[22px] text-[13px]">
        <a href={`/${lang}`} className="f-h text-[17px] font-extrabold tracking-[-0.01em] text-navy hover:no-underline">
          FXVDS
        </a>
        <span className="hidden gap-7 md:flex">
          <a href={h('plans')} className="text-navy">{d.plans}</a>
          <a href={h('copy-trading')} className="text-navy">{d.copy}</a>
          <a href={h('security')} className="text-navy">{d.security}</a>
          <a href={h('faq')} className="text-navy">{d.faq}</a>
          <a href={h('support')} className="text-navy">{d.support}</a>
        </span>
        <span className="flex items-center gap-4">
          <LangSwitch lang={lang} suffix={suffix ?? (home ? '' : '/legal')} />
          <a href="https://panel.fxvds.com" className="whitespace-nowrap text-navy max-[359px]:hidden">{d.login}</a>
          <a href={h('plans')} className="f-btn rounded-full bg-emerald px-[15px] py-[7px] text-[12px] font-semibold text-white">
            {d.cta}
          </a>
        </span>
      </div>
    </nav>
  );
}
