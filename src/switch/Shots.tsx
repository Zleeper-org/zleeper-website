import React, { useState } from 'react';
import { SHOTS } from './copy';
import { Icon } from './ui';

// Real screenshots of the CRS, taken with made-up demo data (a demo villa and guests).
// Files: /public/switch/app/<key>-900.webp and -1600.webp (desktop), m-<key>-780.webp (phone layout).

const src = (key: string, w: 900 | 1600) => `/switch/app/${key}-${w}.webp`;

export const Shots: React.FC = () => {
  const [active, setActive] = useState(0);
  const item = SHOTS.items[active];
  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-6 items-start">
      <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0" role="tablist">
        {SHOTS.items.map((it, i) => (
          <button
            key={it.key}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`text-left shrink-0 w-[230px] lg:w-auto rounded-2xl p-4 border-[2.5px] border-ink transition ${
              i === active ? 'bg-white shadow-[5px_5px_0_#0a1f44]' : 'bg-transparent hover:bg-white/60'
            }`}
          >
            <p className="font-display font-extrabold text-ink text-[17px]">{it.title}</p>
            <p className="mt-1 text-[13px] text-ink/65 font-medium">{it.desc}</p>
          </button>
        ))}
      </div>
      <figure className="bg-white rounded-3xl stk-lg overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b-[3px] border-ink bg-[#eaf2ff]">
          <span className="w-2.5 h-2.5 rounded-full bg-zcoral border-2 border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-zmoon border-2 border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-zmint border-2 border-ink" />
          <span className="ml-2 text-[12px] font-bold text-ink/60">crs.zleeperglobal.com</span>
        </div>
        <a key={item.key} href={src(item.key, 1600)} target="_blank" rel="noopener" className="lp-pop block bg-[#f6f8fa]" aria-label={`${item.title}: ${SHOTS.zoom}`}>
          <picture>
            {/* Phones get the CRS's own phone layout, captured at 390px wide. */}
            <source media="(max-width: 639px)" srcSet={`/switch/app/m-${item.key}-780.webp`} />
            <img
              src={src(item.key, 1600)}
              srcSet={`${src(item.key, 900)} 900w, ${src(item.key, 1600)} 1600w`}
              sizes="(min-width: 1024px) 800px, 100vw"
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </picture>
        </a>
        <figcaption className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold text-ink/50 border-t-2 border-ink/10">
          <span>{SHOTS.label}</span>
          <span className="hidden sm:inline-flex items-center gap-1"><Icon name="zoom_in" className="text-[15px]" /> {SHOTS.zoom}</span>
        </figcaption>
      </figure>
    </div>
  );
};
