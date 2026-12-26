import type { Locale } from '@/i18n.config';
import type { Dictionary } from '@/lib/dictionary';

export default function Footer({ d, lang, seo }: { d: Dictionary['footer']; lang: Locale; seo?: Dictionary['seo'] }) {
  const l = (id: string) => `/${lang}/legal#${id}`;
  return (
    <footer className="border-t border-[#E5E5EA] bg-cloud">
      <div className="mx-auto max-w-[1000px] p-[22px] text-[12px] leading-[1.6] text-mute">
        <p className="mb-3 mt-0">{d.risk}</p>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#D2D2D7] pt-3">
          <span>{d.copyright}</span>
          <span className="flex flex-wrap gap-[18px]">
            {seo && (
              <a href={`/${lang}/${seo.germany.slug}`} className="text-[#424245]">
                {seo.germany.footerLink}
              </a>
            )}
            <a href="https://panel.fxvds.com" className="text-[#424245]">{d.login}</a>
            <a href={l('privacy')} className="text-[#424245]">{d.privacy}</a>
            <a href={l('terms')} className="text-[#424245]">{d.terms}</a>
            <a href={l('cookies')} className="text-[#424245]">{d.cookies}</a>
            <a href={l('imprint')} className="text-[#424245]">{d.imprint}</a>
          </span>
        </div>
        {/* Both buttons have to be easy to find on every page: § 312k BGB (cancel) and § 356a BGB (withdraw). */}
        <div className="mt-4 flex flex-wrap gap-2 md:justify-end">
          {[
            ['/cancel', d.cancel],
            ['/withdraw', d.withdraw],
          ].map(([path, label]) => (
            <a key={path} href={`/${lang}${path}`} className="rounded-full border border-[#86868B] bg-white px-[14px] py-[6px] font-semibold text-ink hover:no-underline">
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
