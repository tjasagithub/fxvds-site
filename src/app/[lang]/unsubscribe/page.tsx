import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import Unsubscribe from '@/components/site/Unsubscribe';

/** Takes an address off the list for draws and offers. Reached only from our emails: not in the menu, not on Google. */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = await getDictionary(isLocale(lang) ? lang : 'en');
  return { title: d.next.stop.metaTitle, robots: { index: false }, referrer: 'no-referrer' };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} suffix="/unsubscribe" />
      <main id="main" className="mx-auto min-h-[50vh] max-w-[560px] px-6 pb-20 pt-14">
        <Unsubscribe d={d.next.stop} placeholder={d.next.placeholder} />
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
