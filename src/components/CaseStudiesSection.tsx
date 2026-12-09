import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { useLanguage } from '../context/LanguageContext';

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
    <section id="case-studies-section" className="py-24 sm:py-32 px-4 sm:px-8 bg-white/60 relative">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0058bc]/10 text-[#0058bc] text-xs font-bold uppercase tracking-wider">
            {t.caseStudies.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a]">
            {t.caseStudies.title}
          </h2>
          <p className="text-[#414755] font-body-lg max-w-xl mx-auto">
            {t.caseStudies.subtitle}
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {caseStudiesList.map((study) => {
            const isActive = selectedStudy.id === study.id;
            return (
              <button
                key={study.id}
                onClick={() => setSelectedId(study.id)}
                className={`px-3.5 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-sm ${
                  isActive
                    ? 'bg-[#0058bc] text-white shadow-lg glow-primary scale-102 sm:scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {study.propertyName} ({study.units} {t.caseStudies.unitsLabel || 'units'})
              </button>
            );
          })}
        </div>

        {/* Selected Case Study Highlight Card */}
        <div className="glass p-6 sm:p-12 rounded-2xl sm:rounded-[2.5rem] border border-white/80 shadow-2xl grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0058bc] bg-[#0058bc]/10 px-3 py-1 rounded-full uppercase">
              {selectedStudy.type} • {selectedStudy.location}
            </div>

            <h3 className="font-headline-lg text-2xl sm:text-3xl text-[#0f172a]">
              {selectedStudy.propertyName}
            </h3>

            <div className="p-6 bg-[#0058bc]/5 rounded-2xl border border-[#0058bc]/15">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#0058bc] block">
                {selectedStudy.heroStat}
              </span>
              <span className="text-xs font-extrabold text-[#0f172a] uppercase tracking-wider block mt-1">
                {selectedStudy.statLabel}
              </span>
            </div>

            <p className="text-[#0f172a] font-body-lg italic leading-relaxed">
              "{selectedStudy.quote}"
            </p>

            <div className="pt-2">
              <p className="font-bold text-[#0f172a] text-base">{selectedStudy.author}</p>
              <p className="text-xs text-gray-500 font-medium">{selectedStudy.role}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-72 border border-slate-200/80">
              <img
                src={selectedStudy.image}
                alt={selectedStudy.propertyName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-red-50/80 p-5 rounded-2xl border border-red-200/60">
                <span className="text-[10px] font-extrabold text-[#ba1a1a] uppercase tracking-wider block mb-1">
                  {t.caseStudies.beforeLabel}
                </span>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  {selectedStudy.before}
                </p>
              </div>

              <div className="bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200/60">
                <span className="text-[10px] font-extrabold text-[#006a3c] uppercase tracking-wider block mb-1">
                  {t.caseStudies.afterLabel}
                </span>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  {selectedStudy.after}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
