import { i18n } from '@/i18n.config';

/** Tells Google that a page is a page of its own, in both languages. Without this it inherits the address of the home page. */
export function ownAddress(lang: string, path: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fxvds.com';
  return {
    canonical: `${siteUrl}/${lang}${path}`,
    languages: Object.fromEntries(i18n.locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
  };
}
