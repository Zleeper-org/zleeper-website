import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PricingProps {
  onSelectPlan: (planName: string, calculatedPrice: number) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const { t } = useLanguage();
  const [unitCount, setUnitCount] = useState<number>(18);

  // Hotels & BnBs: $5/room/mo, min $30/mo, max $2000/mo per property
  const hotelMonthly = Math.min(2000, Math.max(30, unitCount * 5));

  // Vacation Rentals: $7/unit/mo, min $20/mo, no max
  const vrMonthly = Math.max(20, unitCount * 7);

  // Estimated savings comparison against legacy systems
  const legacyPMSCost = Math.round(unitCount * 22 + 250);
  const savingsMonthly = Math.max(0, legacyPMSCost - hotelMonthly);

  // Shared core features for Channel Manager & FOS
  const coreFeatures = [
    { title: 'Instant 2-Way OTA Sync', desc: 'Sub-30s sync for Booking.com, Airbnb, Expedia & Agoda' },
    { title: 'Zero Overbooking Guarantee', desc: 'Automated real-time inventory locks across all channels' },
    { title: 'Front Office System (FOS Grid)', desc: 'Master calendar, walk-in management & fast check-in/out' },
    { title: 'Zero-Commission Direct Booking Engine', desc: 'Accept direct website bookings with 0% commission' },
    { title: 'Unlimited Users & Terminals', desc: 'No per-seat charges for front desk staff or managers' },
    { title: 'Free 1-on-1 Setup & Data Migration', desc: 'Zero setup fees & full assistance bringing existing bookings' },
  ];

  return (
    <section id="pricing" className="py-24 sm:py-32 px-4 sm:px-8 relative overflow-hidden bg-white/50">
      <div className="absolute inset-0 bg-mesh-gradient opacity-30 -z-10 pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0058bc]/10 text-[#0058bc] text-xs font-bold uppercase tracking-wider">
            {t.pricing.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a]">
            {t.pricing.title}
          </h2>
          <p className="text-[#414755] max-w-xl mx-auto font-body-lg">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Interactive Price Estimator Slider */}
        <div className="max-w-2xl mx-auto mb-16 glass p-6 sm:p-8 rounded-3xl border border-white/60 shadow-lg space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <span className="text-sm font-extrabold text-[#0f172a] uppercase tracking-wider">
              {t.pricing.calculatorTitle}
            </span>
            <span className="text-sm font-extrabold text-[#0058bc] bg-[#0058bc]/10 px-3.5 py-1 rounded-full">
              {unitCount} {unitCount === 1 ? 'Room / Unit' : 'Rooms / Units'}
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="100"
            value={unitCount}
            onChange={(e) => setUnitCount(Number(e.target.value))}
            className="w-full accent-[#0058bc] cursor-pointer h-2.5 bg-gray-200 rounded-lg"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-200/60 text-center">
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-extrabold block">
                {t.pricing.hotelsTitle} ($5/rm)
              </span>
              <span className="text-xl font-extrabold text-[#0f172a]">${hotelMonthly}/mo</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-extrabold block">
                {t.pricing.vrTitle} ($7/unit)
              </span>
              <span className="text-xl font-extrabold text-[#0f172a]">${vrMonthly}/mo</span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-[#00D47E]/10 p-2 rounded-xl border border-[#00D47E]/30">
              <span className="text-[10px] text-[#006a3c] uppercase font-extrabold block">
                {t.pricing.estSavings || 'Est. Monthly Savings'}
              </span>
              <span className="text-xl font-extrabold text-[#00D47E]">${savingsMonthly}/mo</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto items-stretch">
          {/* Hotels & BnBs Card */}
          <div className="glass p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] relative overflow-hidden group hover:scale-[1.02] transition-all flex flex-col border border-white/60 shadow-xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#0058bc]"></div>
            <div className="mb-6">
              <span className="text-[11px] font-extrabold text-[#0058bc] uppercase tracking-[0.2em]">
                {t.pricing.hotelCardBadge || 'Boutique & Commercial'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1">{t.pricing.hotelsTitle}</h3>
            </div>
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-6xl font-extrabold text-[#0f172a]">$5</span>
                <span className="text-[#414755] font-bold text-base sm:text-lg">{t.pricing.perRoomMo || '/ room / mo'}</span>
              </div>
              <p className="text-xs text-[#0058bc] font-bold mt-2">
                {t.pricing.hotelMinMax || 'Min $30/mo • Capped at $2,000/mo per property'}
              </p>
              <p className="text-[11px] text-[#414755] italic mt-1">
                {t.pricing.hotelsDesc}
              </p>
            </div>

            <div className="space-y-3.5 mb-8 flex-grow">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0f172a] pb-1 border-b border-gray-200/80">
                {t.pricing.coreFeaturesHeader || 'Full Channel Manager & FOS Included:'}
              </div>
              {(t.pricing.coreFeatures || coreFeatures).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm font-semibold text-[#334155]">
                  <span className="material-symbols-outlined text-[#0058bc] text-[20px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <div>
                    <span className="font-bold text-[#0f172a] block">{feat.title}</span>
                    <span className="text-xs text-gray-500 font-normal">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onSelectPlan(t.pricing.hotelsTitle, hotelMonthly)}
              className="block w-full py-4 text-center bg-[#0058bc] text-white rounded-2xl font-bold transition-all shadow-xl hover:bg-[#004493] active:scale-95 glow-primary"
            >
              {t.pricing.startTrial}
            </button>
          </div>

          {/* Vacation Rentals Card */}
          <div className="bg-[#0f172a] p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl border border-white/10 md:scale-105 glow-primary group hover:scale-[1.07] transition-all flex flex-col">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-[#00d2ff] text-[#0f172a] px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-md">
              {t.pricing.mostPopular}
            </div>
            <div className="mb-6">
              <span className="text-[11px] font-extrabold text-[#00d2ff] uppercase tracking-[0.2em]">
                {t.pricing.vrCardBadge || 'Multi-Property & Villas'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-1 text-white">{t.pricing.vrTitle}</h3>
            </div>
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-6xl font-extrabold">$7</span>
                <span className="text-white/60 font-bold text-base sm:text-lg">{t.pricing.perUnitMo || '/ unit / mo'}</span>
              </div>
              <p className="text-xs text-[#00d2ff] font-bold mt-2">
                {t.pricing.vrMin || 'Min $20/mo per property • No maximum cap'}
              </p>
              <p className="text-[11px] text-white/50 italic mt-1">
                {t.pricing.vrDesc}
              </p>
            </div>

            <div className="space-y-3.5 mb-8 flex-grow">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white/80 pb-1 border-b border-white/10">
                {t.pricing.coreFeaturesHeader || 'Full Channel Manager & FOS Included:'}
              </div>
              {(t.pricing.coreFeatures || coreFeatures).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm font-semibold text-white/90">
                  <span className="material-symbols-outlined text-[#00d2ff] text-[20px] shrink-0 mt-0.5">
                    verified
                  </span>
                  <div>
                    <span className="font-bold text-white block">{feat.title}</span>
                    <span className="text-xs text-white/60 font-normal">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onSelectPlan('Vacation Rentals', vrMonthly)}
              className="block w-full py-4 text-center bg-[#0058bc] text-white rounded-2xl font-bold hover:bg-[#00d2ff] hover:text-[#0f172a] transition-all glow-primary active:scale-95"
            >
              Claim 14-Day Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

