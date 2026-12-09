import React, { useState } from 'react';
import { META_CHANNEL_PARTNERS, MetaChannelPartner } from '../data/metaChannels';
import { useLanguage } from '../context/LanguageContext';

interface MetaChannelsSectionProps {
  onOpenSignUp?: (channelName?: string) => void;
}

const DEFAULT_METASEARCH_TRANSLATIONS = {
  badge: 'Direct Metasearch Connectivity',
  title: 'Metasearch Channels: Win High-Intent Direct Bookers',
  subtitle: "Position your official website direct rates alongside OTAs across the world's leading price comparison search engines. Capture direct bookings with real-time ARI feeds and 0% Google Free Links.",
  statGoogleFree: 'Google Free Booking Links Included',
  statAri: 'Instant ARI (Availability, Rates & Inventory) Feed',
  statOfficialBadge: '“Official Site” Direct Badge Placement',
  connectBtn: 'Connect',
  roiBadge: 'Drive Up to 40% More Direct Web Traffic',
  roiTitle: 'Put your direct rates first on Google, TripAdvisor, Trivago & Rainmaker',
  roiDesc: 'Zleeper automatically publishes your real-time ARI feeds into Google Hotel Ads Free Booking Links and metasearch engines without requiring manual bid management.',
  activateBtn: 'Activate Metasearch Feeds',
};

export const MetaChannelsSection: React.FC<MetaChannelsSectionProps> = ({ onOpenSignUp }) => {
  const { t } = useLanguage();
  const rawMetaT = t.connectivity?.metasearch || {};
  const metaT = {
    ...DEFAULT_METASEARCH_TRANSLATIONS,
    ...rawMetaT,
    badge: rawMetaT.badge || DEFAULT_METASEARCH_TRANSLATIONS.badge,
    title: rawMetaT.title || DEFAULT_METASEARCH_TRANSLATIONS.title,
    subtitle: rawMetaT.subtitle || DEFAULT_METASEARCH_TRANSLATIONS.subtitle,
    statGoogleFree: rawMetaT.statGoogleFree || rawMetaT.highlightGoogleFree || DEFAULT_METASEARCH_TRANSLATIONS.statGoogleFree,
    statAri: rawMetaT.statAri || rawMetaT.highlightLiveBidding || DEFAULT_METASEARCH_TRANSLATIONS.statAri,
    statOfficialBadge: rawMetaT.statOfficialBadge || rawMetaT.highlightTripAdvisor || DEFAULT_METASEARCH_TRANSLATIONS.statOfficialBadge,
    connectBtn: rawMetaT.connectBtn || DEFAULT_METASEARCH_TRANSLATIONS.connectBtn,
    roiBadge: rawMetaT.roiBadge || DEFAULT_METASEARCH_TRANSLATIONS.roiBadge,
    roiTitle: rawMetaT.roiTitle || DEFAULT_METASEARCH_TRANSLATIONS.roiTitle,
    roiDesc: rawMetaT.roiDesc || DEFAULT_METASEARCH_TRANSLATIONS.roiDesc,
    activateBtn: rawMetaT.activateBtn || DEFAULT_METASEARCH_TRANSLATIONS.activateBtn,
  };

  const [selectedPartner, setSelectedPartner] = useState<MetaChannelPartner | null>(null);

  const handleConnectMeta = (partnerName?: string) => {
    setSelectedPartner(null);
    if (onOpenSignUp) {
      onOpenSignUp(partnerName || 'Metasearch Channels');
    } else {
      window.open('https://zleeperglobal.com/sign-up', '_blank');
    }
  };

  const renderBrandLogo = (id: string, color: string) => {
    switch (id) {
      case 'google-hotel-ads':
        return (
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xs border border-slate-200 shrink-0">
            <svg viewBox="0 0 24 24" className="w-7 h-7">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </div>
        );

      case 'tripadvisor':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#00AF87] text-white flex items-center justify-center shadow-xs shrink-0 font-bold">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-5.5 8c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5S4 13.88 4 12.5 5.12 10 6.5 10zm11 0c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5 1.12-2.5 2.5-2.5zM12 18.5c-2.33 0-4.32-1.45-5.12-3.5h10.24c-.8 2.05-2.79 3.5-5.12 3.5zm-5.5-5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm11 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
            </svg>
          </div>
        );

      case 'trivago':
        return (
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-xs shrink-0">
            <div className="flex items-center gap-0.5 font-black text-sm tracking-tighter">
              <span className="text-[#007FAF]">tri</span>
              <span className="text-[#C8102E]">va</span>
              <span className="text-[#F59E0B]">go</span>
            </div>
          </div>
        );

      case 'rainmaker-travel':
        return (
          <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <span className="material-symbols-outlined text-[26px]">water_drop</span>
          </div>
        );

      default:
        return (
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xs shrink-0"
            style={{ backgroundColor: color }}
          >
            <span className="material-symbols-outlined text-[26px]">travel_explore</span>
          </div>
        );
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 relative overflow-hidden border-b border-gray-200/50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3.5 mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 shadow-2xs">
            <span className="material-symbols-outlined text-[16px] text-blue-600">compare_arrows</span>
            <span className="text-[11px] font-extrabold text-blue-700 uppercase tracking-widest">
              {metaT.badge}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f172a] max-w-3xl tracking-tight">
            {metaT.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-medium leading-relaxed">
            {metaT.subtitle}
          </p>

          {/* Quick Value Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-700 font-bold pt-2">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-blue-600">check_circle</span>
              <span>{metaT.statGoogleFree}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-emerald-600">bolt</span>
              <span>{metaT.statAri}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-purple-600">badge</span>
              <span>{metaT.statOfficialBadge}</span>
            </div>
          </div>
        </div>

        {/* Metasearch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {META_CHANNEL_PARTNERS.map((partner) => {
            return (
              <div
                key={partner.id}
                onClick={() => setSelectedPartner(partner)}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                {/* Accent Top Strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 transition-all opacity-80 group-hover:opacity-100"
                  style={{ backgroundColor: partner.color }}
                />

                <div>
                  {/* Top Row: Logo & Badge */}
                  <div className="flex items-start justify-between gap-2 mb-4">
                    {renderBrandLogo(partner.id, partner.color)}
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">
                      {partner.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0058bc] transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-xs font-extrabold text-slate-500 mt-1">
                    {partner.tagline}
                  </p>

                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {partner.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-1.5 mt-4 pt-3 border-t border-slate-100">
                    {partner.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] font-semibold text-slate-700">
                        <span className="material-symbols-outlined text-[15px] text-emerald-600 shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-black text-slate-800">
                    <span className="material-symbols-outlined text-[16px] text-blue-600">groups</span>
                    <span>{partner.metric}</span>
                  </div>

                  <span className="text-xs font-bold text-blue-600 group-hover:underline flex items-center gap-0.5">
                    <span>{metaT.connectBtn}</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Metasearch Direct ROI Card */}
        <div className="mt-10 bg-gradient-to-br from-slate-900 via-slate-800 to-[#0A2540] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-700/50">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold tracking-wide border border-emerald-500/30">
              <span className="material-symbols-outlined text-[15px]">trending_up</span>
              <span>{metaT.roiBadge}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              {metaT.roiTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
              {metaT.roiDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => handleConnectMeta('All Metasearch Channels')}
              className="w-full sm:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{metaT.activateBtn}</span>
              <span className="material-symbols-outlined text-[18px]">bolt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Meta Channel Detail Modal */}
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
              {renderBrandLogo(selectedPartner.id, selectedPartner.color)}
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {selectedPartner.badge}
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

            {/* Key Capabilities */}
            <div className="space-y-2 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Metasearch Integration Highlights
              </h4>
              <div className="space-y-2 pt-1">
                {selectedPartner.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600 shrink-0">check_circle</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metasearch Feed Stats */}
            <div className="flex items-center justify-between p-3.5 bg-blue-50 rounded-2xl border border-blue-100 mb-6">
              <div>
                <div className="text-[11px] font-bold text-slate-500">ARI Feed Protocol</div>
                <div className="text-sm font-black text-blue-900">Direct Pull / Push API</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-bold text-slate-500">Free Booking Links</div>
                <div className="text-sm font-black text-emerald-600">Supported &amp; Enabled</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => handleConnectMeta(selectedPartner.name)}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Connect {selectedPartner.name} via Zleeper</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

