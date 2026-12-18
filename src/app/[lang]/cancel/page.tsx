import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import CancelForm from '@/components/site/CancelForm';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = await getDictionary(isLocale(lang) ? lang : 'en');
  return { title: `${d.cancel.title} – FXVDS`, robots: { index: false } };
}

export default async function CancelPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} suffix="/cancel" />
      <main id="main" className="mx-auto max-w-[620px] px-6 pb-20 pt-14">
        <a href={`/${lang}`} className="text-[15px]">
          {d.legal.backHome}
        </a>
        <h1 className="mt-6 text-[40px] font-extrabold tracking-[-0.04em] md:text-[48px]">{d.cancel.title}</h1>
        <p className="mt-3 text-[17px] leading-[1.55] text-mute">{d.cancel.intro}</p>
        <CancelForm d={d.cancel} lang={lang} />
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
