import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '../globals.css';
import { getDictionary } from '@/lib/get-dictionary';
import { i18n, isLocale } from '@/i18n.config';
import { KeepDiscountCode } from '@/components/site/DiscountCode';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : i18n.defaultLocale;
  const dictionary = await getDictionary(lang);
  const languages: Record<string, string> = {};
  i18n.locales.forEach((l) => (languages[l] = `${siteUrl}/${l}`));

  return {
    metadataBase: new URL(siteUrl),
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: { canonical: `${siteUrl}/${lang}`, languages },
    openGraph: {
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      url: `${siteUrl}/${lang}`,
      siteName: 'FXVDS',
      type: 'website',
    },
    icons: { icon: '/favicon.svg' },
  };
}

export const viewport: Viewport = { themeColor: '#ffffff' };

export default async function LangLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : i18n.defaultLocale;
  return (
    <html lang={lang}>
      <body>
        {children}
        <KeepDiscountCode />
      </body>
    </html>
  );
}
