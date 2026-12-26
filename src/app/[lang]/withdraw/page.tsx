import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import WithdrawForm from '@/components/site/WithdrawForm';
import { ownAddress } from '@/lib/own-address';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : 'en';
  const d = await getDictionary(lang);
  return { title: `${d.withdraw.title} – FXVDS`, robots: { index: false }, alternates: ownAddress(lang, '/withdraw') };
}

export default async function WithdrawPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} suffix="/withdraw" />
      <main id="main" className="mx-auto max-w-[620px] px-6 pb-20 pt-14">
        <a href={`/${lang}`} className="text-[15px]">
          {d.legal.backHome}
        </a>
        <h1 className="mt-6 text-[40px] font-extrabold leading-[1.1] tracking-[-0.04em] md:text-[48px]">{d.withdraw.title}</h1>
        <p className="mt-3 text-[17px] leading-[1.55] text-mute">{d.withdraw.intro}</p>
        <p className="mt-2 text-[15px] text-mute">
          {d.withdraw.notThis}{' '}
          <a href={`/${lang}/cancel`} className="whitespace-nowrap">
            {d.withdraw.notThisLink}
          </a>
        </p>
        <WithdrawForm d={d.withdraw} lang={lang} />
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
