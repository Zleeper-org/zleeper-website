import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from '../home/ui';

const caseStudiesData: CaseStudy[] = [
  {
    id: 'grand-vista',
    propertyName: 'Grand Vista Resort & Spa',
    type: 'Boutique Resort',
    location: 'Bali, Indonesia',
    units: 42,
    heroStat: '+48%',
    statLabel: 'Direct Booking Revenue Growth',
    quote: 'Moving to Zleeper saved our front desk team 15+ hours every week and doubled our direct booking share.',
    author: 'Ananda Putra',
    role: 'General Manager',
    before: 'Legacy desktop PMS, 3 distinct extranets manually managed, frequent overbookings during peak season.',
    after: 'Single Zleeper master calendar, automated 2-way sync across 12 OTAs, integrated direct booking widget.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'alpine-chalets',
    propertyName: 'Alpine Heights Luxury Chalets',
    type: 'Vacation Rental Collection',
    location: 'Zermatt, Switzerland',
    units: 18,
    heroStat: '0',
    statLabel: 'Overbookings in 18 Months',
    quote: 'The instant channel sync is bulletproof. We sync Airbnb, Vrbo, and Booking.com seamlessly with zero lag.',
    author: 'Elena Fischer',
    role: 'Operations Director',
    before: 'Spreadsheet-based booking management, 45-minute sync delays leading to double bookings.',
    after: 'Sub-30-second API updates across all channels, automated guest messaging and cleaner scheduling.',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'urban-boutique',
    propertyName: 'Urban Stay Collection',
    type: 'City Boutique Hotel',
    location: 'Barcelona, Spain',
    units: 28,
    heroStat: '+22.4%',
    statLabel: 'RevPAR Increase',
    quote: 'Dynamic pricing rules alone paid for Zleeper 10 times over in our first quarter.',
    author: 'Mateo Rossi',
    role: 'Revenue Manager',
    before: 'Static nightly rates, manual price updates once a week.',
    after: 'Automated occupancy yield pricing rules, instant OTA price adjustments based on demand.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
  },
];

export const CaseStudiesSection: React.FC = () => {
  const { t } = useLanguage();
  const caseStudiesList = t.caseStudies.items || caseStudiesData;
  const [selectedId, setSelectedId] = useState<string>(caseStudiesList[0]?.id || 'grand-vista');

  const selectedStudy = caseStudiesList.find((s) => s.id === selectedId) || caseStudiesList[0] || caseStudiesData[0];

  return (
    <section id="case-studies-section" className="relative py-16 sm:py-24 bg-[#eaf2ff] dots-blue border-b-[3px] border-ink scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <SectionHead badge={t.caseStudies.badge} title={t.caseStudies.title} subtitle={t.caseStudies.subtitle} popClass="bg-zblue text-white" />

        {/* Property tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5 sm:gap-3">
          {caseStudiesList.map((study) => {
            const isActive = selectedStudy.id === study.id;
            return (
              <button
                key={study.id}
                onClick={() => setSelectedId(study.id)}
                className={`stk-btn rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-[14px] font-extrabold ${isActive ? 'bg-zmoon text-ink' : 'bg-white text-ink'}`}
              >
                {study.propertyName} <span className="text-ink/55">· {study.units} {t.caseStudies.unitsLabel || 'units'}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStudy.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 bg-white rounded-3xl stk-lg overflow-hidden grid lg:grid-cols-12"
          >
            {/* Photo + stat */}
            <div className="relative lg:col-span-5 min-h-[260px] lg:min-h-full border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-ink">
              <img src={selectedStudy.image} alt={selectedStudy.propertyName} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <span className="absolute top-4 left-4 bg-white text-ink stk-sm rounded-lg px-2.5 py-1 text-[12px] font-extrabold">
                {selectedStudy.type} · {selectedStudy.location}
              </span>
              <div className="absolute bottom-4 left-4 bg-zmoon stk rounded-2xl px-4 py-2.5 -rotate-2">
                <span className="font-display font-extrabold text-ink text-[40px] sm:text-[48px] leading-none block">{selectedStudy.heroStat}</span>
                <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{selectedStudy.statLabel}</span>
              </div>
            </div>

            {/* Story */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col">
              <h3 className="font-display font-extrabold text-ink text-[26px] sm:text-[34px] leading-tight">{selectedStudy.propertyName}</h3>
              <blockquote className="mt-4 relative bg-[#eaf2ff] border-[2.5px] border-ink rounded-2xl p-4 sm:p-5 text-ink text-[16px] sm:text-[17px] font-semibold leading-relaxed">
                <span className="absolute -top-4 left-4 font-display font-extrabold text-[44px] leading-none text-zblue" aria-hidden="true">“</span>
                {selectedStudy.quote}
              </blockquote>
              <p className="mt-3 font-bold text-ink">
                {selectedStudy.author} <span className="text-ink/55 font-semibold">· {selectedStudy.role}</span>
              </p>

              <div className="mt-6 grid sm:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
                <div className="rounded-2xl border-[2.5px] border-ink bg-[#ffe3df] p-4">
                  <span className="inline-block bg-zcoral text-ink border-2 border-ink rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider mb-2">
                    {t.caseStudies.beforeLabel}
                  </span>
                  <p className="text-[13.5px] text-ink/80 font-medium leading-relaxed">{selectedStudy.before}</p>
                </div>
                <span className="hidden sm:flex items-center justify-center">
                  <span className="w-9 h-9 rounded-full bg-zmoon stk-sm flex items-center justify-center material-symbols-outlined text-ink text-[20px]">arrow_forward</span>
                </span>
                <div className="rounded-2xl border-[2.5px] border-ink bg-[#dcfbee] p-4">
                  <span className="inline-block bg-zmint text-ink border-2 border-ink rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider mb-2">
                    {t.caseStudies.afterLabel}
                  </span>
                  <p className="text-[13.5px] text-ink/80 font-medium leading-relaxed">{selectedStudy.after}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
