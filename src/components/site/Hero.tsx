import type { Dictionary } from '@/lib/dictionary';
import Candles from './Candles';
import WinterOffer from './WinterOffer';

const ring = 'conic-gradient(from 0deg,#0E6B4F,#2BA37A,#E3C77D,#B8954A,#0E6B4F)';

export default function Hero({ d, winter }: { d: Dictionary['hero']; winter?: Dictionary['winterOffer'] }) {
  return (
    <section
      className="relative overflow-hidden px-6 pt-14 text-center md:pt-16"
      style={{
        background:
          'radial-gradient(55% 45% at 15% 5%,#F3EBD7 0%,rgba(243,235,215,0) 70%),radial-gradient(45% 45% at 90% 10%,#EEF5F0 0%,rgba(238,245,240,0) 70%),radial-gradient(60% 50% at 50% 100%,#E3F0E8 0%,rgba(227,240,232,0) 70%),#fff',
      }}
    >
      <div className="f-up relative z-[1]">
        <p className="mb-[18px] inline-block rounded-full bg-[rgba(14,107,79,.08)] px-[14px] py-[6px] text-[15px] font-semibold text-emerald">
          {d.eyebrow}
        </p>
        <h1 className="f-h m-0 text-[44px] font-extrabold leading-none text-navy sm:text-[56px] lg:text-[64px]">
          {d.title1}
          <span className="f-gold-text mt-1 block leading-[1.05]">{d.title2}</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[620px] text-[18px] leading-[1.4] text-navy md:text-[19px]">{d.lead}</p>
        <p className="mt-3 text-[17px] text-[#5B6275]">{d.sub}</p>
        <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[22px]">
          <a
            href="#plans"
            className="f-btn rounded-full bg-emerald px-7 py-[15px] text-[17px] font-semibold text-white shadow-[0_10px_30px_rgba(14,107,79,.28)]"
          >
            {d.cta}
          </a>
          <a href="#plans" className="text-[17px] font-medium">
            {d.plans}
          </a>
        </div>
        {/* The room is kept free, so nothing jumps when the line appears. */}
        {winter && (
          <div className="mt-6 min-h-[92px] min-[390px]:min-h-[72px] sm:min-h-[76px] lg:min-h-[52px] max-sm:[&:lang(de)]:min-h-[94px]">
            <WinterOffer d={winter} place="hero" />
          </div>
        )}

        <div className={`flex flex-col items-center ${winter ? 'mt-6 md:mt-7' : 'mt-10 md:mt-12'}`}>
          <a
            href="#fxvds-8"
            aria-label={d.chipLink.replace(' ›', '')}
            className="f-chip relative block h-[280px] w-[280px] md:h-[260px] md:w-[260px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[10px] rounded-[64px] opacity-75 blur-[28px]"
              style={{ background: ring }}
            />
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[64px]">
              <div className="f-ring absolute inset-[-40%]" style={{ background: ring }} />
            </div>
            <div
              className="absolute inset-[4px] flex items-center justify-center rounded-[60px]"
              style={{ background: 'radial-gradient(circle at 30% 25%,#232A3D 0%,#0A0D16 70%)' }}
            >
              <div
                className="flex h-[176px] w-[176px] flex-col items-center justify-center gap-[6px] rounded-[38px] border border-[#2B3248] text-white md:h-[164px] md:w-[164px]"
                style={{ background: 'linear-gradient(145deg,#1A2032,#080A12)' }}
              >
                <span className="text-[12px] font-semibold tracking-[0.22em] text-gold-light md:text-[14px]">{d.chipTop}</span>
                <span className="f-h f-chip-text text-[36px] font-extrabold md:text-[34px]">{d.chipName}</span>
                <span className="text-[12px] text-[#8E9AB8] md:text-[13px]">{d.chipSub}</span>
              </div>
            </div>
          </a>
          <a href="#fxvds-8" className="mt-[26px] text-[17px] font-medium">
            {d.chipLink}
          </a>
        </div>
      </div>
      <Candles />
    </section>
  );
}
