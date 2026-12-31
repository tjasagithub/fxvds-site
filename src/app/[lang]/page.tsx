import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Hero from '@/components/site/Hero';
import Plans from '@/components/site/Plans';
import Footer from '@/components/site/Footer';
import Giveaway from '@/components/site/Giveaway';
import GiveawayBar from '@/components/site/GiveawayBar';
import { DiscountCodeBar } from '@/components/site/DiscountCode';
import { GIVEAWAY_ON, GIVEAWAY_RESULT } from '@/lib/giveaway';
import { Compare, Contact, Dedicated, Faq, Features, Quotes, Security, Steps } from '@/components/site/Sections';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);

  return (
    <>
      <DiscountCodeBar d={d.code} />
      {GIVEAWAY_ON && <GiveawayBar d={d.giveaway} />}
      <Nav d={d.nav} lang={lang} />
      <main id="main">
        <Hero d={d.hero} winter={GIVEAWAY_ON && !GIVEAWAY_RESULT ? d.winterOffer : undefined} />
        <Dedicated d={d.dedicated} />
        <Features d={d.features} />
        <Quotes d={d.quotes} />
        <Plans d={d.plans} c={d.code} winter={d.winterOffer} lang={lang} />
        <Steps d={d.steps} />
        <Compare d={d.compare} lang={lang} />
        <Security d={d.security} />
        {GIVEAWAY_ON && <Giveaway d={d.giveaway} offer={d.winterOffer} lang={lang} />}
        <Faq d={d.faq} />
        <Contact d={d.contact} />
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
