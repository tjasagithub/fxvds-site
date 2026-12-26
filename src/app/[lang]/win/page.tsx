import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import { fillWin, WIN_CODE } from '@/lib/win';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import WinForm from '@/components/site/WinForm';
import { Steps } from '@/components/site/Sections';
import { KeepDiscountCode } from '@/components/site/DiscountCode';

/** Free yearly server for a trading community. Reached by link only (fxvds.com/win): not in the menu, not on Google. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';
const ring = 'conic-gradient(from 0deg,#0E6B4F,#2BA37A,#E3C77D,#B8954A,#0E6B4F)';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : 'en';
  const w = fillWin((await getDictionary(lang)).win, lang);
  const url = `${siteUrl}/${lang}/win`;
  const image = { url: `${siteUrl}/win-${lang}.png`, width: 1200, height: 630 };
  return {
    title: w.metaTitle,
    description: w.metaDescription,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title: w.metaTitle, description: w.metaDescription, url, siteName: 'FXVDS', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title: w.metaTitle, description: w.metaDescription, images: [image.url] },
  };
}

export default async function WinPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const w = fillWin(d.win, lang);
  return (
    <>
      {/* No green line here: this page is about the draw. The 30% comes after signing up and in the box below (Tjasa, 26 Dec, 15:04). */}
      <KeepDiscountCode fixed={WIN_CODE} />
      <Nav d={d.nav} lang={lang} home={false} suffix="/win" />
      <main id="main">
        <section
          className="overflow-hidden px-6 pb-16 pt-12 md:pt-16"
          style={{
            background:
              'radial-gradient(55% 45% at 15% 5%,#F3EBD7 0%,rgba(243,235,215,0) 70%),radial-gradient(45% 45% at 90% 10%,#EEF5F0 0%,rgba(238,245,240,0) 70%),radial-gradient(60% 50% at 50% 100%,#E3F0E8 0%,rgba(227,240,232,0) 70%),#fff',
          }}
        >
          <div className="mx-auto grid max-w-[1000px] items-center gap-14 text-center lg:grid-cols-[1.25fr_1fr] lg:text-left">
            <div>
              <p className="m-0 mb-[18px] inline-block rounded-full bg-[rgba(14,107,79,.08)] px-[14px] py-[6px] text-[15px] font-semibold text-emerald">
                {w.eyebrow}
              </p>
              <h1 className="f-h m-0 text-[40px] font-extrabold leading-[1.04] text-navy sm:text-[52px]">
                {w.title1}
                <span className="f-gold-text block pb-[0.12em]">{w.title2}</span>
              </h1>
              <p className="mx-auto mb-0 mt-4 max-w-[500px] text-[18px] leading-[1.5] text-navy lg:mx-0">{w.text}</p>
              <WinForm d={w} lang={lang} />
            </div>
            <div aria-hidden="true" className="relative mx-auto h-[260px] w-[260px] lg:h-[320px] lg:w-[320px]">
              <div className="absolute inset-[10px] rounded-[64px] opacity-75 blur-[28px]" style={{ background: ring }} />
              <div className="absolute inset-0 overflow-hidden rounded-[64px]">
                <div className="f-ring absolute inset-[-40%]" style={{ background: ring }} />
              </div>
              <div
                className="absolute inset-[4px] flex items-center justify-center rounded-[60px]"
                style={{ background: 'radial-gradient(circle at 30% 25%,#232A3D 0%,#0A0D16 70%)' }}
              >
                <div
                  className="flex h-[176px] w-[176px] flex-col items-center justify-center gap-[6px] rounded-[38px] border border-[#2B3248] lg:h-[210px] lg:w-[210px]"
                  style={{ background: 'linear-gradient(145deg,#1A2032,#080A12)' }}
                >
                  <span className="text-[12px] font-semibold tracking-[0.16em] text-gold-light lg:text-[14px]">{w.chipTop}</span>
                  <span className="f-h f-chip-text text-[36px] font-extrabold lg:text-[42px]">{w.chipName}</span>
                  <span className="text-[13px] text-[#8E9AB8] lg:text-[14px]">{w.chipSub}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Steps d={w.steps} />

        <section className="px-6 pb-[72px] text-center">
          <div className="mx-auto max-w-[1000px] rounded-[28px] bg-cloud px-6 py-10">
            <p className="m-0 text-[24px] font-bold tracking-[-0.02em]">{w.tryTitle}</p>
            <p className="mb-0 mt-2 text-[17px] text-mute">
              {w.tryText}{' '}
              <a href={`/${lang}?code=${WIN_CODE}#plans`} className="font-medium">
                {w.tryLink}
              </a>
            </p>
          </div>
        </section>

        <section id="rules" className="scroll-mt-20 px-6 pb-20">
          <div className="mx-auto max-w-[760px] border-t border-[#E5E5EA] pt-10">
            <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.03em]">{w.rules.title}</h2>
            {w.rules.blocks.map((b) => (
              <div key={b.h} className="mt-4">
                <h3 className="m-0 text-[15px] font-semibold text-ink">{b.h}</h3>
                {b.p.map((t) => (
                  <p key={t} className="mb-0 mt-1 text-[15px] leading-[1.6] text-[#424245]">
                    {t}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
