import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import { GIVEAWAY_ON } from '@/lib/giveaway';
import { ownAddress } from '@/lib/own-address';

type Block = { h?: string; p?: string[]; lines?: boolean; link?: { t: string; to: string } };
type Part = { title: string; blocks: Block[] };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : 'en';
  const d = await getDictionary(lang);
  return { title: `${d.legal.title} – FXVDS`, robots: { index: true, follow: true }, alternates: ownAddress(lang, '/legal') };
}

function PartView({ id, part }: { id: string; part: Part }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-[#E5E5EA] pt-10">
      <h2 className="m-0 hyphens-auto break-words text-[28px] font-extrabold tracking-[-0.03em] md:text-[34px]">{part.title}</h2>
      {part.blocks.map((b, i) => (
        <div key={i} className="mt-5">
          {b.h && <h3 className="m-0 text-[17px] font-semibold text-ink">{b.h}</h3>}
          {b.lines ? (
            <p className="mt-1 text-[16px] leading-[1.6] text-[#424245]">
              {(b.p ?? []).map((t, j) => (
                <span key={j}>
                  {t}
                  <br />
                </span>
              ))}
            </p>
          ) : (
            (b.p ?? []).map((t, j) => (
              <p key={j} className="mt-1 text-[16px] leading-[1.6] text-[#424245]">
                {t}
              </p>
            ))
          )}
          {/* Link to the withdraw form (§ 356a BGB) in the right of withdrawal. */}
          {b.link && (
            <p className="mt-3 text-[16px] font-semibold">
              <a href={b.link.to}>{b.link.t}</a>
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

export default async function LegalPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const L = d.legal;
  // While the giveaway is off, its terms and its privacy entry are not shown (texts stay in the dictionaries).
  const order = (['imprint', 'terms', 'withdrawal', 'giveaway', 'privacy', 'cookies'] as const).filter((k) => GIVEAWAY_ON || k !== 'giveaway');
  const part = (k: (typeof order)[number]): Part => {
    const p = L[k] as Part;
    if (GIVEAWAY_ON || k !== 'privacy') return p;
    const blocks = p.blocks
      .filter((b) => !/giveaway|gewinnspiel/i.test(b.h ?? ''))
      .map((b, i) => (/^\d+\. /.test(b.h ?? '') ? { ...b, h: (b.h ?? '').replace(/^\d+/, String(i + 1)) } : b));
    return { ...p, blocks };
  };

  return (
    <>
      <Nav d={d.nav} lang={lang} home={false} />
      <main id="main" className="mx-auto max-w-[760px] px-6 pb-20 pt-14">
        <a href={`/${lang}`} className="text-[15px]">
          {L.backHome}
        </a>
        <h1 className="mt-6 text-[40px] font-extrabold tracking-[-0.04em] md:text-[48px]">{L.title}</h1>
        <p className="mt-1 text-[14px] text-mute">{L.updated}</p>
        <nav aria-label={L.title} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
          {order.map((k) => (
            <a key={k} href={`#${k}`}>
              {L.toc[k]}
            </a>
          ))}
        </nav>
        {L.germanPrevails && <p className="mt-4 text-[14px] text-mute">{L.germanPrevails}</p>}
        <div className="mt-10 flex flex-col gap-12">
          {order.map((k) => (
            <PartView key={k} id={k} part={part(k)} />
          ))}
        </div>
      </main>
      <Footer d={d.footer} lang={lang} seo={d.seo} />
    </>
  );
}
