import React, { useState } from 'react';
import { BOOKING_ENGINE_PARTNERS, BookingEnginePartner } from '../data/bookingEngines';
import { useLanguage } from '../context/LanguageContext';

interface BookingEngineSectionProps {
  onOpenSignUp?: (channelName?: string) => void;
}

const DEFAULT_BOOKING_ENGINE_TRANSLATIONS = {
  badge: 'Direct Revenue Generation',
  title: 'Booking Engine Direct Revenue Generation',
  subtitle: 'Drive commission-free bookings straight to your bottom line. Zleeper delivers ultra-fast 2-way live rate and inventory synchronization directly with your hotel website booking engines.',
  statZeroCommission: '0% Commission Direct Bookings',
  statParity: '0.1s Instant Parity Update',
  statGoogleAds: 'Google Hotel Ads Free Links',
  statSaveMargins: 'Save 15–25% OTA Margins',
  searchPlaceholder: 'Search booking engines (e.g. D-EDGE, Avvio, Roiback, Allora)...',
  directSyncBtn: 'Direct Sync',
  bottomBadge: 'Universal Direct Booking Connectivity',
  bottomTitle: 'Using another custom website booking engine?',
  bottomDesc: 'Zleeper seamlessly bridges your existing direct website cart, PMS, and payment gateways with 0.1-second rate updates and zero commission fees.',
  connectEngineBtn: 'Connect Direct Booking Engine',
};

export const BookingEngineSection: React.FC<BookingEngineSectionProps> = ({ onOpenSignUp }) => {
  const { t } = useLanguage();
  const rawBeT = t.connectivity?.bookingEngine || {};
  const beT = {
    ...DEFAULT_BOOKING_ENGINE_TRANSLATIONS,
    ...rawBeT,
    // Ensure all keys have non-empty fallbacks
    badge: rawBeT.badge || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.badge,
    title: rawBeT.title || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.title,
    subtitle: rawBeT.subtitle || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.subtitle,
    statZeroCommission: rawBeT.statZeroCommission || rawBeT.highlightZeroCommission || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.statZeroCommission,
    statParity: rawBeT.statParity || rawBeT.highlightInstantParity || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.statParity,
    statGoogleAds: rawBeT.statGoogleAds || rawBeT.highlightGoogleAds || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.statGoogleAds,
    statSaveMargins: rawBeT.statSaveMargins || rawBeT.highlightSaveMargins || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.statSaveMargins,
    searchPlaceholder: rawBeT.searchPlaceholder || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.searchPlaceholder,
    directSyncBtn: rawBeT.directSyncBtn || rawBeT.directParity || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.directSyncBtn,
    bottomBadge: rawBeT.bottomBadge || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.bottomBadge,
    bottomTitle: rawBeT.bottomTitle || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.bottomTitle,
    bottomDesc: rawBeT.bottomDesc || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.bottomDesc,
    connectEngineBtn: rawBeT.connectEngineBtn || rawBeT.connectBtn || DEFAULT_BOOKING_ENGINE_TRANSLATIONS.connectEngineBtn,
  };

  const [selectedPartner, setSelectedPartner] = useState<BookingEnginePartner | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleConnectEngine = (engineName?: string) => {
    setSelectedPartner(null);
    if (onOpenSignUp) {
      onOpenSignUp(engineName || 'Direct Booking Engine');
    } else {
      window.open('https://zleeperglobal.com/sign-up', '_blank');
    }
  };

  const filteredEngines = BOOKING_ENGINE_PARTNERS.filter(
    (be) =>
      be.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      be.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      be.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      be.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-indigo-50/30 to-white relative overflow-hidden border-b border-gray-200/50">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3.5 mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 shadow-2xs">
            <span className="material-symbols-outlined text-[16px] text-indigo-600">payments</span>
            <span className="text-[11px] font-extrabold text-indigo-700 uppercase tracking-widest">
              {beT.badge}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f172a] max-w-3xl tracking-tight">
            {beT.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-medium leading-relaxed">
            {beT.subtitle}
          </p>

          {/* Value Highlights Pill Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-700 font-bold pt-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-emerald-600">verified</span>
              <span>{beT.statZeroCommission}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-indigo-600">bolt</span>
              <span>{beT.statParity}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-[#0058bc]">hotel_class</span>
              <span>{beT.statGoogleAds}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-purple-600">savings</span>
              <span>{beT.statSaveMargins}</span>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-md mx-auto mb-10 relative">
          <input
            type="text"
            placeholder={beT.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-11 pr-10 text-sm bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-600 shadow-xs transition-all text-slate-800 placeholder-slate-400 font-medium"
          />
          <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-slate-400 text-[20px]">
            search
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              {t.connectivity?.ota?.clear || 'Clear'}
            </button>
          )}
        </div>

        {/* Booking Engine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {filteredEngines.map((engine) => {
            return (
              <div
                key={engine.id}
                onClick={() => setSelectedPartner(engine)}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-indigo-400 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                {/* Top Accent Strip on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-all opacity-0 group-hover:opacity-100"
                  style={{ backgroundColor: engine.color }}
                />

                <div>
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-2xs transition-transform group-hover:scale-105"
                      style={{ backgroundColor: engine.color }}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {engine.icon}
                      </span>
                    </div>

                    {engine.badge && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">
                        {engine.badge}
                      </span>
                    )}
                  </div>

                  {/* Engine Title & Tagline */}
                  <h3 className="text-base font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                    {engine.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 mt-1">
                    {engine.tagline}
                  </p>

                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                    {engine.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {engine.features.slice(0, 3).map((feat, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold px-2 py-0.5 bg-slate-50 text-slate-600 rounded-md border border-slate-200/60"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer: Conversion Metric + Sync Status */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-600">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span>
                    <span>{engine.conversionRate}</span>
                  </div>

                  <span className="text-[11px] font-bold text-indigo-600 group-hover:underline flex items-center gap-0.5">
                    <span>{beT.directSyncBtn}</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredEngines.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">search_off</span>
            <p className="text-sm font-bold text-slate-800">
              No booking engine found matching &quot;{searchQuery}&quot;
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Zleeper supports any custom or proprietary web booking engine via open Webhook & REST API.
            </p>
          </div>
        )}

        {/* Bottom Banner Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-[#0058bc] via-indigo-700 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-extrabold tracking-wide backdrop-blur-xs">
              <span className="material-symbols-outlined text-[15px] text-emerald-400">check_circle</span>
              <span>{beT.bottomBadge}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              {beT.bottomTitle}
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl font-normal leading-relaxed">
              {beT.bottomDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => handleConnectEngine('Direct Booking Engine')}
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{beT.connectEngineBtn}</span>
              <span className="material-symbols-outlined text-[18px]">bolt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Booking Engine Detail Modal */}
      {selectedPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setSelectedPartner(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0"
                style={{ backgroundColor: selectedPartner.color }}
              >
                <span className="material-symbols-outlined text-[30px]">
                  {selectedPartner.icon}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {selectedPartner.badge || 'Direct Engine'}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  {selectedPartner.name}
                </h3>
                <p className="text-xs font-bold text-slate-500">{selectedPartner.tagline}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {selectedPartner.description}
            </p>

            {/* Features List */}
            <div className="space-y-2 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Direct Integration Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {selectedPartner.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Sync Highlights */}
            <div className="flex items-center justify-between p-3.5 bg-indigo-50 rounded-2xl border border-indigo-100 mb-6">
              <div>
                <div className="text-[11px] font-bold text-slate-500">Live 2-Way Sync Latency</div>
                <div className="text-sm font-black text-indigo-900">&lt; 100ms Instant Updates</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-bold text-slate-500">Commission Rate</div>
                <div className="text-sm font-black text-emerald-600">0% Direct to Hotel</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => handleConnectEngine(selectedPartner.name)}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Connect {selectedPartner.name} with Zleeper</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

