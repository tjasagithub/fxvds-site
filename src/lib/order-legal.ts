import deTexts from '@/messages/de.json';
import enTexts from '@/messages/en.json';

/**
 * The right of withdrawal and the terms at the end of the order email, taken from the legal page, so they are always the same.
 * German law wants them in the email itself: a link to the website is not enough (§ 312f (2) BGB).
 */
type Block = { h?: string; p?: string[] };

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

function parts(lang: 'en' | 'de') {
  const L = (lang === 'de' ? deTexts : enTexts).legal;
  return {
    title: lang === 'de' ? 'Für Ihre Unterlagen: Widerrufsrecht und AGB' : 'For your records: right of withdrawal and terms',
    sections: [L.withdrawal, L.terms] as { title: string; blocks: Block[] }[],
  };
}

export function legalHtml(lang: 'en' | 'de') {
  const { title, sections } = parts(lang);
  const body = sections
    .map(
      (s) =>
        `<div style="font-size:14px; font-weight:bold; color:#4A5364; padding-top:20px;">${esc(s.title)}</div>` +
        s.blocks
          .map(
            (b) =>
              (b.h ? `<div style="font-weight:bold; color:#4A5364; padding-top:10px;">${esc(b.h)}</div>` : '') +
              (b.p ?? []).map((t) => `<div style="padding-top:3px;">${esc(t)}</div>`).join('')
          )
          .join('')
    )
    .join('');
  return `
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; font-family:Helvetica, Arial, sans-serif;">
  <tr><td style="padding:26px 40px 12px 40px; font-size:12px; line-height:1.6; color:#6B7280; text-align:left;">
    <div style="font-size:11px; letter-spacing:1px; color:#6B7280;">${esc(title)}</div>${body}
  </td></tr>
</table>
`;
}

export function legalText(lang: 'en' | 'de') {
  const { title, sections } = parts(lang);
  return ['', '----------', title, ...sections.flatMap((s) => ['', s.title.toUpperCase(), ...s.blocks.flatMap((b) => ['', ...(b.h ? [b.h] : []), ...(b.p ?? [])])])];
}
