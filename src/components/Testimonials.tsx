import React from 'react';
import { useLanguage } from '../context/LanguageContext';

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

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f6fafd]">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D47E]/15 text-[#006a3c] text-xs font-bold uppercase tracking-wider">
            {t.testimonials.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a]">{t.testimonials.title}</h2>
          <p className="text-[#414755] font-body-lg">{t.testimonials.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviewList.map((rev, idx) => (
            <div
              key={idx}
              className="glass p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/60"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-1 text-[#FFB800]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[20px] fill-1">
                      star
                    </span>
                  ))}
                </div>
                <p className="text-[#0f172a] font-body-lg italic leading-relaxed">{rev.quote}</p>
              </div>
              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-gray-200/50">
                <div className="w-12 h-12 rounded-full bg-[#0058bc]/10 flex items-center justify-center text-[#0058bc] font-extrabold text-lg shadow-inner">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-[#0f172a] text-base">{rev.name}</h4>
                  <p className="text-label-sm text-[#00D47E] font-extrabold">{rev.tag}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
