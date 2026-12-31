import type { Dictionary } from '@/lib/dictionary';
import MonthYear from './MonthYear';

const h2 = 'm-0 text-[32px] font-extrabold leading-[1.07] tracking-[-0.04em] md:text-[40px]';

export function Dedicated({ d }: { d: Dictionary['dedicated'] }) {
  return (
    <section className="bg-cloud px-6 py-[72px] text-center md:py-[72px]">
      <p className="mb-3 text-[17px] font-semibold text-mute md:text-[19px]">{d.eyebrow}</p>
      <h2 className={h2}>{d.title}</h2>
      <p className="mx-auto mt-[18px] max-w-[640px] text-[17px] leading-[1.45] text-mute md:text-[19px]">{d.text}</p>
      <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-1 gap-10 md:mt-16 md:grid-cols-3">
        {d.stats.map((s) => (
          <div key={s.n}>
            <div className="text-[52px] font-extrabold leading-none tracking-[-0.04em] md:text-[46px]">{s.n}</div>
            <div className="mt-3 text-[17px] text-mute">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Features({ d }: { d: Dictionary['features'] }) {
  return (
    <section id="copy-trading" className="px-6 py-[72px] md:py-[72px]">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex min-h-[190px] flex-col justify-end rounded-[24px] bg-black px-7 py-9 text-white md:col-span-2 md:px-10">
          <p className="mb-2 text-[15px] font-semibold text-[#86868B]">{d.copyEyebrow}</p>
          <h2 className="m-0 text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] md:text-[30px]">{d.copyTitle}</h2>
          <p className="mt-3 max-w-[560px] text-[16px] leading-[1.4] text-[#A1A1A6]">{d.copyText}</p>
        </div>
        {d.cards.map((c) => (
          <div key={c.t} className="rounded-[20px] bg-cloud p-7">
            <h3 className="m-0 text-[20px] font-bold tracking-[-0.02em]">{c.t}</h3>
            <p className="mt-2 text-[16px] text-mute md:text-[15px]">{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Real quotes from clients, only with their permission (sent by Tjasa, 31 Dec 2026). Never invented ones. */
export function Quotes({ d }: { d: Dictionary['quotes'] }) {
  return (
    <section id="clients" className="px-6 pb-[72px] text-center">
      <h2 className={h2}>{d.title}</h2>
      <div className={`mx-auto mt-10 grid max-w-[1000px] grid-cols-1 gap-5 text-left md:mt-12 ${d.items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {d.items.map((q) => (
          <figure key={q.name} className="m-0 flex flex-col justify-between gap-6 rounded-[24px] bg-cloud p-7 md:p-8">
            <blockquote className="m-0 text-[19px] font-medium leading-[1.45] tracking-[-0.01em] text-ink">{q.text}</blockquote>
            <figcaption className="text-[15px]">
              <span className="font-semibold text-ink">{q.name}</span>
              <span className="text-mute"> · {q.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mx-auto mb-0 mt-5 max-w-[1000px] text-[13px] leading-[1.5] text-mute">{d.fine}</p>
    </section>
  );
}

export function Steps({ d }: { d: Dictionary['steps'] }) {
  return (
    <section className="px-6 py-[72px] text-center md:py-[72px]">
      <h2 className={h2}>{d.title}</h2>
      <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-1 gap-10 text-left md:mt-16 md:grid-cols-3">
        {d.items.map((s) => (
          <div key={s.n}>
            <div className="text-[42px] font-extrabold leading-none tracking-[-0.04em] text-ink">{s.n}</div>
            <div className="mt-4 text-[24px] font-bold tracking-[-0.02em]">{s.t}</div>
            <p className="mt-2 text-[17px] leading-[1.5] text-mute">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

type Col = Dictionary['compare']['us'];

function CompareCard({ c, rows, dark }: { c: Col; rows: Dictionary['compare']['rows']; dark: boolean }) {
  const line = dark ? 'border-[#333]' : 'border-[#E5E5EA]';
  const label = dark ? 'text-[#A1A1A6]' : 'text-mute';
  const row = (l: string, v: string) => (
    <div className={`mt-[18px] border-t ${line} pt-[18px]`}>
      <div className={`text-[13px] ${label}`}>{l}</div>
      <div className="mt-1 text-[19px] font-semibold">{v}</div>
    </div>
  );
  return (
    <div
      className={`rounded-[24px] px-8 py-10 ${dark ? 'bg-black text-white shadow-[0_0_0_2px_#B8954A]' : 'bg-white text-ink'}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="text-[24px] font-extrabold tracking-[-0.02em]">{c.name}</div>
        {c.badge ? (
          <span className="rounded-full border border-gold px-[10px] py-1 text-[12px] font-semibold text-gold-light">
            {c.badge}
          </span>
        ) : null}
      </div>
      <div className={`mt-1 text-[15px] ${label}`}>{c.sub}</div>
      <div className="mt-[10px]">
        {row(rows.cpu, c.cpu)}
        {row(rows.ram, c.ram)}
        {row(rows.shared, c.shared)}
        <div className={`mt-[18px] border-t ${line} pt-[18px]`}>
          <div className={`text-[13px] ${label}`}>{rows.price}</div>
          <div className={`mt-1 text-[36px] font-extrabold tracking-[-0.03em] ${dark ? '' : 'text-mute'}`}>{c.price}</div>
        </div>
      </div>
    </div>
  );
}

export function Compare({ d, lang }: { d: Dictionary['compare']; lang: string }) {
  return (
    <section className="bg-cloud px-6 py-[72px] text-center md:py-[72px]">
      <h2 className={h2}>
        {d.title1}
        <br />
        {d.title2}
      </h2>
      <p className="mx-auto mt-4 max-w-[620px] text-[19px] leading-[1.45] text-mute">{d.sub}</p>
      <div className="mx-auto mt-14 grid max-w-[820px] grid-cols-1 gap-5 text-left md:grid-cols-2">
        <CompareCard c={d.us} rows={d.rows} dark />
        <CompareCard c={d.other} rows={d.rows} dark={false} />
      </div>
      <p className="mx-auto mt-7 max-w-[600px] text-[17px] leading-[1.5] text-ink">
        {d.line} <strong className="font-semibold">{d.lineBold}</strong>
      </p>
      <p className="mt-5 text-[12px] text-mute">
        {d.source.split('{month}')[0]}
        <MonthYear lang={lang} />
        {d.source.split('{month}')[1]}
      </p>
    </section>
  );
}

export function Security({ d }: { d: Dictionary['security'] }) {
  return (
    <section id="security" className="bg-black px-6 py-[72px] text-center text-white md:py-[72px]">
      <p className="mb-3 text-[17px] font-semibold text-gold-light md:text-[19px]">{d.eyebrow}</p>
      <h2 className={h2}>{d.title}</h2>
      <p className="mt-5 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[24px]">{d.sub}</p>
      <p className="mx-auto mt-[14px] max-w-[620px] text-[17px] leading-[1.5] text-[#A1A1A6]">{d.text}</p>
      <div className="mx-auto mt-14 grid max-w-[1000px] grid-cols-1 gap-10 text-left md:grid-cols-3">
        {d.items.map((i) => (
          <div key={i.t}>
            <div className="text-[19px] font-bold">{i.t}</div>
            <p className="mt-2 text-[17px] leading-[1.5] text-[#A1A1A6]">{i.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq({ d }: { d: Dictionary['faq'] }) {
  return (
    <section id="faq" className="mx-auto max-w-[760px] px-6 pb-20 pt-[72px] md:pt-[72px]">
      <h2 className="mb-8 text-center text-[34px] font-extrabold tracking-[-0.04em] md:text-[40px]">{d.title}</h2>
      {d.items.map((q) => (
        <details key={q.q} className="border-t border-[#D2D2D7] py-[22px]">
          <summary className="flex justify-between gap-4 text-[17px] font-semibold md:text-[17px]">
            {q.q}
            <span aria-hidden="true" className="f-plus text-emerald transition-transform">
              +
            </span>
          </summary>
          <p className="mt-3 text-[17px] leading-[1.55] text-mute">{q.a}</p>
        </details>
      ))}
    </section>
  );
}

export function Contact({ d }: { d: Dictionary['contact'] }) {
  return (
    <section id="support" className="px-6 pb-[72px] pt-10 text-center md:pb-[72px]">
      <h2 className="m-0 text-[32px] font-extrabold tracking-[-0.04em] md:text-[40px]">{d.title}</h2>
      <div className="mt-7 flex flex-wrap justify-center gap-[22px] text-[19px]">
        <a href="mailto:info@fxvds.com">{d.email}</a>
        <a href="https://t.me/fxvds_support" target="_blank" rel="noopener noreferrer">
          {d.telegram}
        </a>
      </div>
    </section>
  );
}
