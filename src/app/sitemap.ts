import { MetadataRoute } from 'next';
import { i18n } from '@/i18n.config';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

const seoSlugs: Record<string, Record<string, string>> = { germany: { en: en.seo.germany.slug, de: de.seo.germany.slug } };

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';

  const routes = ['', '/legal'].flatMap((route) =>
    i18n.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${route}`,
      lastModified: new Date().toISOString(),
      alternates: {
        languages: i18n.locales.reduce((acc, lang) => {
          acc[lang] = `${siteUrl}/${lang}${route}`;
          return acc;
        }, {} as Record<string, string>),
      },
    }))
  );

  const seoRoutes = Object.values(seoSlugs).flatMap((slugs) =>
    i18n.locales.map((locale) => ({
      url: `${siteUrl}/${locale}/${slugs[locale]}`,
      lastModified: new Date().toISOString(),
      alternates: {
        languages: i18n.locales.reduce((acc, lang) => {
          acc[lang] = `${siteUrl}/${lang}/${slugs[lang]}`;
          return acc;
        }, {} as Record<string, string>),
      },
    }))
  );

  return [...routes, ...seoRoutes];
}
