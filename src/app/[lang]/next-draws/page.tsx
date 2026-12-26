import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import NextDrawsConfirm from '@/components/site/NextDrawsConfirm';

/** Confirms the sign-up for the next draws and offers. Reached only from our emails: not in the menu, not on Google. */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = await getDictionary(isLocale(lang) ? lang : 'en');
  return { title: d.next.confirm.metaTitle, robots: { index: false }, referrer: 'no-referrer' };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} suffix="/next-draws" />
      <main id="main" className="mx-auto min-h-[50vh] max-w-[560px] px-6 pb-20 pt-14">
        <NextDrawsConfirm d={d.next} lang={lang} />
        <noscript>{d.next.confirm.noscript}</noscript>
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
