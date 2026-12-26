import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import { GIVEAWAY_RESULT } from '@/lib/giveaway';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import NextDraws from '@/components/site/NextDraws';

/**
 * Result of the winter giveaway with the partner offer (Tjasa's text, 26 Dec 2026).
 * Reached by link only (fxvds.com/winter): not in the menu, not on Google.
 * The winner's first name comes from GIVEAWAY_WINNER (Netlify), and only if the winner said yes; without it: "our winner!".
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  // Before the draw the page doesn't exist yet, and the browser tab must not say that the giveaway is over.
  if (!GIVEAWAY_RESULT) return { title: 'Page not found – FXVDS', robots: { index: false } };
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : 'en';
  const w = (await getDictionary(lang)).winner;
  const url = `${siteUrl}/${lang}/winter`;
  return {
    title: w.metaTitle,
    description: w.metaDescription,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title: w.metaTitle, description: w.metaDescription, url, siteName: 'FXVDS', type: 'website' },
  };
}

export default async function WinnerPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || !GIVEAWAY_RESULT) notFound();
  const d = await getDictionary(lang);
  const w = d.winner;
  const name = process.env.GIVEAWAY_WINNER?.trim();
  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} suffix="/winter" />
      <main id="main">
        <section
          className="px-6 pb-16 pt-14 text-center md:pt-20"
          style={{
            background:
              'radial-gradient(55% 45% at 15% 5%,#F3EBD7 0%,rgba(243,235,215,0) 70%),radial-gradient(45% 45% at 90% 10%,#EEF5F0 0%,rgba(238,245,240,0) 70%),#fff',
          }}
        >
          <p className="m-0 mb-[18px] inline-block rounded-full bg-[rgba(14,107,79,.08)] px-[14px] py-[6px] text-[15px] font-semibold text-emerald">
            {w.eyebrow}
          </p>
          <h1 className="f-h mx-auto my-0 max-w-[820px] text-[38px] font-extrabold leading-[1.08] text-navy sm:text-[52px]">
            {`${name ? w.title.replace('{name}', name) : w.titleNoName}\u00a0🎉`}
          </h1>
          <p className="mb-0 mt-5 text-[19px] text-navy">{w.thanks}</p>
        </section>

        <section className="px-6 pb-6 pt-4">
          <div className="mx-auto max-w-[760px] rounded-[28px] bg-cloud px-6 py-12 text-center sm:px-12">
            <h2 className="m-0 text-[28px] font-extrabold tracking-[-0.03em] text-navy md:text-[34px]">{w.offerTitle}</h2>
            <p className="mx-auto mb-0 mt-4 max-w-[580px] text-[18px] leading-[1.55] text-navy">{w.offerText}</p>
            <a
              href="https://t.me/fxvds_support?text=Partner"
              target="_blank"
              rel="noopener noreferrer"
              className="f-btn mt-8 inline-block rounded-full bg-emerald px-7 py-[14px] text-[17px] font-semibold text-white"
            >
              {w.button}
            </a>
            <p className="mb-0 mt-3 text-[15px] text-mute">@fxvds_support</p>
          </div>
        </section>

        <section className="px-6 pb-24 pt-10">
          <div className="mx-auto max-w-[520px] rounded-[28px] bg-white p-6 shadow-[0_18px_50px_rgba(11,42,31,.12)] sm:p-9">
            <NextDraws d={d.next} lang={lang} from="winter" />
          </div>
        </section>
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
