import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from '../home/ui';

const reviews = [
  {
    quote: `"Zleeper changed our business. The channel manager is bulletproof, and we've seen a massive jump in direct revenue."`,
    avatar: 'SM',
    name: 'Sarah Miller',
    tag: '+35% Direct Revenue • Hotel Manager',
  },
  {
    quote: `"As a BnB owner, I needed something simple but powerful. Zleeper is both. The automated rates saved me hours every week."`,
    avatar: 'DL',
    name: 'David Lang',
    tag: '12h Saved/Week • BnB Owner',
  },
  {
    quote: `"Syncing 10+ properties across Airbnb and VRBO was a nightmare. Zleeper fixed it in one day. Truly a single source of truth."`,
    avatar: 'RK',
    name: 'Rita Khan',
    tag: 'Zero Overbookings • VR Host',
  },
];

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const reviewList = t.testimonials.reviews || reviews;
  const tilt = ['-rotate-[1deg]', 'rotate-[0.8deg] md:translate-y-6', '-rotate-[0.6deg]'];
  const avatarBg = ['bg-zmoon', 'bg-zmint', 'bg-[#ffb3c7]'];

  return (
    <section className="relative py-16 sm:py-24 bg-zblue dots-light border-b-[3px] border-ink overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <SectionHead badge={t.testimonials.badge} title={t.testimonials.title} subtitle={t.testimonials.subtitle} dark center />

        <div className="mt-12 sm:mt-16 grid md:grid-cols-3 gap-6 sm:gap-8 md:pb-6">
          {reviewList.map((rev, idx) => (
            <figure
              key={idx}
              className={`relative bg-white rounded-3xl stk-lg p-6 sm:p-8 flex flex-col transition-transform hover:-translate-y-1.5 ${tilt[idx % 3]}`}
            >
              {/* speech-bubble tail */}
              <span className="absolute -bottom-[15px] left-10 w-6 h-6 bg-white border-r-[3px] border-b-[3px] border-ink rotate-45" aria-hidden="true" />
              <div className="flex items-center gap-0.5 text-zmoon" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1", WebkitTextStroke: '1px #0a1f44' }}>
                    star
                  </span>
                ))}
              </div>
              <blockquote className="mt-4 text-ink text-[16px] sm:text-[17px] font-semibold leading-relaxed flex-1">{rev.quote}</blockquote>
              <figcaption className="mt-6 pt-5 border-t-2 border-dashed border-ink/20 flex items-center gap-3">
                <span className={`w-12 h-12 rounded-2xl stk-sm flex items-center justify-center font-display font-extrabold text-ink text-[17px] shrink-0 ${avatarBg[idx % 3]}`}>
                  {rev.avatar}
                </span>
                <div>
                  <p className="font-display font-extrabold text-ink text-[17px] leading-tight">{rev.name}</p>
                  <p className="mt-1 inline-block text-[11.5px] font-extrabold text-ink bg-zmint/40 border-[1.5px] border-ink rounded-md px-1.5 py-0.5">{rev.tag}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
