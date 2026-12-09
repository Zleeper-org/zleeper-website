import React from 'react';
import { StickerHeading } from './ui';
import { useHomeCopy } from './copy';

const STYLE = [
  { head: 'bg-zblue', icon: 'hotel', iconBg: 'bg-white' },
  { head: 'bg-zmoon', icon: 'bed', iconBg: 'bg-white' },
  { head: 'bg-zmint', icon: 'villa', iconBg: 'bg-white' },
  { head: 'bg-ink', icon: 'domain', iconBg: 'bg-zmoon' },
];

export const Audience: React.FC<{ onStartTrial: () => void }> = ({ onStartTrial }) => {
  const c = useHomeCopy().audience;
  return (
    <section className="relative py-16 sm:py-24 bg-white dots-ink border-b-[3px] border-ink">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <StickerHeading lead={c.k1} pop={c.k2} />
        <p className="mt-4 max-w-[620px] text-ink/70 text-[16px] sm:text-[18px] font-medium">{c.sub}</p>
        <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.items.map((it, i) => (
            <div key={it.title} className={`group bg-white rounded-3xl stk-lg overflow-hidden flex flex-col transition-transform hover:-translate-y-1.5 ${i % 2 ? 'lg:rotate-[0.6deg]' : 'lg:-rotate-[0.6deg]'}`}>
              <div className={`${STYLE[i].head} dots-light h-28 border-b-[3px] border-ink flex items-center justify-center`}>
                <span className={`${STYLE[i].iconBg} w-16 h-16 rounded-2xl stk flex items-center justify-center group-hover:animate-wiggle`}>
                  <span className="material-symbols-outlined text-[34px] text-ink">{STYLE[i].icon}</span>
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-extrabold text-ink text-[22px] leading-tight">{it.title}</h3>
                <p className="mt-2 text-[14px] text-ink/70 font-medium leading-relaxed">{it.desc}</p>
                <ul className="mt-4 space-y-1.5 mb-5">
                  {it.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[13.5px] font-bold text-ink">
                      <span className="material-symbols-outlined text-[18px] text-zblue">check_circle</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={onStartTrial} className="mt-auto stk-btn bg-white text-ink rounded-xl px-4 py-2.5 text-[14px] font-extrabold flex items-center justify-center gap-1.5">
                  {c.cta}
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
