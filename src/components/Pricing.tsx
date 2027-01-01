import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from '../home/ui';
import { getPricingDetails } from './SignUpPage';
import { useSiteCopy } from '../i18n';
import { fill } from '../home/copy';

interface PricingProps {
  onSelectPlan: (planName: string, calculatedPrice: number) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const { t } = useLanguage();
  const S = useSiteCopy();
  const [unitCount, setUnitCount] = useState<number>(18);

  // The channel manager is the paid part (the CRS is free). Same prices as the sign-up page:
  // Hotels: $20/mo for 1–3 rooms, +$5 per extra room. Villas: $15/mo for 1–2 units, +$6 per extra unit.
  const hotelMonthly = getPricingDetails('hotel', unitCount).monthlyTotal;
  const vrMonthly = getPricingDetails('villa', unitCount).monthlyTotal;

  // Estimated savings comparison against legacy systems
  const legacyPMSCost = Math.round(unitCount * 22 + 250);
  const savingsMonthly = Math.max(0, legacyPMSCost - hotelMonthly);

  const P = S.pricing;

  const FeatureList: React.FC<{ items: Array<{ title: string; desc: string }>; header: string; dark?: boolean; cols?: boolean }> = ({ items, header, dark, cols }) => (
    <div className="mb-8 flex-grow">
      <p className={`text-[12px] font-extrabold uppercase tracking-wider pb-2 mb-3 border-b-2 border-dashed ${dark ? 'text-white/80 border-white/25' : 'text-ink border-ink/20'}`}>
        {header}
      </p>
      <div className={cols ? 'grid sm:grid-cols-2 gap-x-8 gap-y-3' : 'space-y-3'}>
        {items.map((feat, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <span className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 ${dark ? 'bg-zmoon border-zmoon' : 'bg-zmint border-ink'}`}>
              <span className="material-symbols-outlined text-[16px] text-ink">check</span>
            </span>
            <div>
              <span className={`font-bold block text-[14.5px] ${dark ? 'text-white' : 'text-ink'}`}>{feat.title}</span>
              <span className={`text-[12.5px] font-medium ${dark ? 'text-white/65' : 'text-ink/60'}`}>{feat.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="pricing" className="relative py-16 sm:py-24 bg-white dots-ink border-b-[3px] border-ink scroll-mt-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8">
        <SectionHead badge={t.pricing.badge} title={P.title} subtitle={P.subtitle} center />

        {/* Free: the CRS, for every property */}
        <div className="mt-12 bg-white rounded-3xl stk-lg overflow-hidden flex flex-col">
          <div className="bg-zmint border-b-[3px] border-ink px-6 sm:px-8 py-5">
            <span className="inline-block bg-white text-ink stk-sm rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
              {P.freeBadge}
            </span>
            <h3 className="mt-2 font-display font-extrabold text-ink text-[28px] sm:text-[32px] leading-tight">{P.freeTitle}</h3>
          </div>
          <div className="p-6 sm:p-8 flex flex-col flex-1">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[56px] sm:text-[68px] font-extrabold text-ink leading-none">$0</span>
              <span className="text-ink/60 font-bold text-[16px]">{P.freePer}</span>
            </div>
            <p className="mt-2 mb-6 text-[13px] text-ink/60 font-medium">{P.freeDesc}</p>
            <FeatureList items={P.freeFeatures} header={P.freeHeader} cols />
            <button
              onClick={() => onSelectPlan('Zleeper CRS', 0)}
              className="stk-btn w-full sm:w-auto sm:self-start px-8 py-3.5 bg-zmint text-ink rounded-xl font-extrabold text-[15px]"
            >
              {P.freeCta}
            </button>
          </div>
        </div>

        {/* Paid: the channel manager, priced by rooms */}
        <div className="mt-16 max-w-2xl mx-auto text-center">
          <h3 className="font-display font-extrabold text-ink text-[26px] sm:text-[32px] leading-tight">{P.cmTitle}</h3>
          <p className="mt-3 text-[15px] text-ink/70 font-medium">{P.cmSub}</p>
        </div>

        {/* Price estimator */}
        <div className="mt-10 max-w-2xl mx-auto bg-[#eaf2ff] dots-blue rounded-3xl stk-lg p-5 sm:p-7">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <span className="font-display font-extrabold text-ink text-[18px] sm:text-[20px]">{P.calculatorTitle}</span>
            <span className="bg-white stk-sm rounded-lg px-3 py-1 font-display font-extrabold text-ink text-[15px]">
              {fill(unitCount === 1 ? S.pricing.unitOne : S.pricing.unitMany, { n: unitCount })}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={unitCount}
            onChange={(e) => setUnitCount(Number(e.target.value))}
            aria-label={P.calculatorTitle}
            className="mt-5 w-full accent-[#0058bc] cursor-pointer h-2.5"
          />
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white stk-sm rounded-xl p-3">
              <span className="text-[11px] text-ink/60 uppercase font-extrabold block">{t.pricing.hotelsTitle} ($20 + $5/{S.pricing.perRoom})</span>
              <span className="font-display text-[22px] font-extrabold text-ink">${hotelMonthly}{S.signup.mo}</span>
            </div>
            <div className="bg-white stk-sm rounded-xl p-3">
              <span className="text-[11px] text-ink/60 uppercase font-extrabold block">{t.pricing.vrTitle} ($15 + $6/{S.pricing.perUnit})</span>
              <span className="font-display text-[22px] font-extrabold text-ink">${vrMonthly}{S.signup.mo}</span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-zmint stk-sm rounded-xl p-3 -rotate-1">
              <span className="text-[11px] text-ink uppercase font-extrabold block">{t.pricing.estSavings || 'Est. Monthly Savings'}</span>
              <span className="font-display text-[22px] font-extrabold text-ink">${savingsMonthly}{S.signup.mo}</span>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-14 grid md:grid-cols-2 gap-8 sm:gap-10 items-stretch">
          <div className="bg-white rounded-3xl stk-lg overflow-hidden flex flex-col">
            <div className="bg-zblue dots-light border-b-[3px] border-ink px-6 sm:px-8 py-5">
              <span className="inline-block bg-white text-ink stk-sm rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
                {t.pricing.hotelCardBadge || 'Boutique & Commercial'}
              </span>
              <h3 className="mt-2 font-display font-extrabold text-white text-[28px] sm:text-[32px] leading-tight">{t.pricing.hotelsTitle}</h3>
            </div>
            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[56px] sm:text-[68px] font-extrabold text-ink leading-none">$20</span>
                <span className="text-ink/60 font-bold text-[16px]">{t.pricing.perRoomMo || '/ mo for 1–3 rooms'}</span>
              </div>
              <p className="mt-2 text-[13px] font-extrabold text-zblue">{t.pricing.hotelMinMax || '+$5/mo for each extra room'}</p>
              <p className="mt-1 mb-6 text-[13px] text-ink/60 font-medium">{t.pricing.hotelsDesc}</p>
              <FeatureList items={P.cmFeatures} header={P.cmHeader} />
              <button
                onClick={() => onSelectPlan('Hotel / Motel', hotelMonthly)}
                className="stk-btn w-full py-3.5 bg-zblue text-white rounded-xl font-extrabold text-[15px]"
              >
                {P.trialCta}
              </button>
            </div>
          </div>

          <div className="relative bg-ink stars-bg rounded-3xl stk-lg overflow-hidden flex flex-col" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
            <span className="absolute top-5 right-5 bg-zmoon text-ink stk-sm rounded-lg px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider rotate-3">
              {t.pricing.mostPopular}
            </span>
            <div className="border-b-[3px] border-white/20 px-6 sm:px-8 py-5">
              <span className="inline-block bg-zmint text-ink rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider border-2 border-ink">
                {t.pricing.vrCardBadge || 'Multi-Property & Villas'}
              </span>
              <h3 className="mt-2 font-display font-extrabold text-white text-[28px] sm:text-[32px] leading-tight">{t.pricing.vrTitle}</h3>
            </div>
            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[56px] sm:text-[68px] font-extrabold text-white leading-none">$15</span>
                <span className="text-white/60 font-bold text-[16px]">{t.pricing.perUnitMo || '/ mo for 1–2 units'}</span>
              </div>
              <p className="mt-2 text-[13px] font-extrabold text-zmoon">{t.pricing.vrMin || '+$6/mo for each extra unit'}</p>
              <p className="mt-1 mb-6 text-[13px] text-white/60 font-medium">{t.pricing.vrDesc}</p>
              <FeatureList items={P.cmFeatures} header={P.cmHeader} dark />
              <button
                onClick={() => onSelectPlan('Villa', vrMonthly)}
                className="stk-btn w-full py-3.5 bg-zmoon text-ink rounded-xl font-extrabold text-[15px]"
              >
                {P.trialCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
