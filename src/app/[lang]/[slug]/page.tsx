import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { i18n, isLocale, type Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Plans from '@/components/site/Plans';
import Footer from '@/components/site/Footer';
import { DiscountCodeBar } from '@/components/site/DiscountCode';

/** Focused landing pages for Google searches (e.g. /de/forex-vps-deutschland). The home page is not affected. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';
const pageKeys = ['germany'] as const;
type PageKey = (typeof pageKeys)[number];

export const dynamicParams = false;

export async function generateStaticParams() {
  const out: { lang: string; slug: string }[] = [];
  for (const lang of i18n.locales) {
    const d = await getDictionary(lang);
    for (const k of pageKeys) out.push({ lang, slug: d.seo[k].slug });
  }
  return out;
}

async function find(lang: Locale, slug: string) {
  const d = await getDictionary(lang);
  const key = pageKeys.find((k) => d.seo[k].slug === slug);
  return key ? { d, key } : null;
}

async function alternates(key: PageKey) {
  const languages: Record<string, string> = {};
  for (const l of i18n.locales) languages[l] = `${siteUrl}/${l}/${(await getDictionary(l)).seo[key].slug}`;
  return languages;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const hit = await find(lang, slug);
  if (!hit) return {};
  const p = hit.d.seo[hit.key];
  const url = `${siteUrl}/${lang}/${slug}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url, languages: await alternates(hit.key) },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url, siteName: 'FXVDS', type: 'website' },
  };
}

export default async function SeoPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const hit = await find(lang, slug);
  if (!hit) notFound();
  const { d } = hit;
  const p = d.seo[hit.key];
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <DiscountCodeBar d={d.code} />
      <Nav d={d.nav} lang={lang} home={false} />
      <main id="main">
        <section className="px-6 pb-14 pt-14 text-center md:pt-16">
          <p className="mb-[14px] inline-block rounded-full bg-[rgba(14,107,79,.08)] px-[14px] py-[6px] text-[15px] font-semibold text-emerald">
            {p.eyebrow}
          </p>
          <h1 className="f-h m-0 text-[40px] font-extrabold leading-[1.05] text-navy md:text-[56px]">{p.title}</h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.45] text-navy md:text-[19px]">{p.lead}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-[22px]">
            <a href="#plans" className="f-btn rounded-full bg-emerald px-7 py-[13px] text-[16px] font-semibold text-white">
              {p.cta}
            </a>
            <a href="#plans" className="text-[16px] font-medium">
              {p.plansLink}
            </a>
          </div>
        </section>

        <section className="px-6 pb-[72px]">
          <h2 className="m-0 text-center text-[28px] font-extrabold tracking-[-0.03em] md:text-[34px]">{p.pointsTitle}</h2>
          <div className="mx-auto mt-8 grid max-w-[980px] grid-cols-1 gap-4 sm:grid-cols-2">
            {p.points.map((i) => (
              <div key={i.t} className="rounded-[22px] bg-cloud p-7">
                <h3 className="m-0 text-[19px] font-bold tracking-[-0.02em]">{i.t}</h3>
                <p className="mt-2 text-[16px] leading-[1.5] text-mute">{i.d}</p>
              </div>
            ))}
          </div>
        </section>

        <Plans d={d.plans} c={d.code} winter={d.winterOffer} lang={lang} />

        <section className="mx-auto max-w-[760px] px-6 pb-20 pt-[72px]">
          <h2 className="mb-6 text-center text-[28px] font-extrabold tracking-[-0.03em] md:text-[34px]">{p.faqTitle}</h2>
          {p.faq.map((f) => (
            <details key={f.q} className="border-b border-[#E5E5EA] py-5">
              <summary className="cursor-pointer text-[17px] font-semibold">{f.q}</summary>
              <p className="mt-3 text-[16px] leading-[1.6] text-mute">{f.a}</p>
            </details>
          ))}
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
