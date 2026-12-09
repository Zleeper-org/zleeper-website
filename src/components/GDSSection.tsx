import React, { useState } from 'react';
import { GDS_CHANNEL_PARTNERS, GDSChannelPartner } from '../data/gdsChannels';
import { useLanguage } from '../context/LanguageContext';

interface GDSSectionProps {
  onOpenSignUp?: (channelName?: string) => void;
}

export const GDSSection: React.FC<GDSSectionProps> = ({ onOpenSignUp }) => {
  const { t } = useLanguage();
  const gdsT = t.connectivity?.gds || {
    badge: 'Global Distribution System & Corporate Gateways',
    title: 'GDS & Enterprise Corporate Travel Gateways',
    subtitle: 'Distribute live rates and inventory to 450,000+ corporate travel agents, TMCs, government booking desks, and enterprise consortia worldwide through seamless 2-way GDS switches.',
    highlightAgents: 'Sabre, Amadeus, Galileo & Worldspan',
    highlightConsortiums: 'Government & High-Yield Corporate RFPs',
    highlightAmadeusSabre: 'Automated Virtual Card & Corporate Billback',
    highlightCorporateRevenue: 'High ADR Corporate Travel Demand',
    searchPlaceholder: 'Search GDS channels...',
    connectAllBtn: 'Connect GDS Gateways',
    connectBtn: 'Connect GDS',
  };

  const [selectedPartner, setSelectedPartner] = useState<GDSChannelPartner | null>(null);

  const handleConnectGDS = (partnerName?: string) => {
    setSelectedPartner(null);
    if (onOpenSignUp) {
      onOpenSignUp(partnerName || 'GDS Gateways');
    } else {
      window.open('https://zleeperglobal.com/sign-up', '_blank');
    }
  };

  const renderBrandLogo = (id: string, color: string) => {
    switch (id) {
      case 'synxis':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#E0001B] text-white flex items-center justify-center shadow-xs shrink-0 font-black text-sm tracking-tight">
            <span>SynXis</span>
          </div>
        );

      case 'hotelnetwork':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#0A2540] text-white flex items-center justify-center shadow-xs shrink-0 font-black text-xs text-center px-1">
            <span className="leading-none">Hotel<br/>Network</span>
          </div>
        );

      case 'reconline':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#0058bc] text-white flex items-center justify-center shadow-xs shrink-0 font-bold text-xs tracking-tighter">
            <span>reconline</span>
          </div>
        );

      case 'the-lido-group':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#007CBA] text-white flex items-center justify-center shadow-xs shrink-0 font-black text-xs tracking-tight">
            <span>LIDO</span>
          </div>
        );

      default:
        return (
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xs shrink-0"
            style={{ backgroundColor: color }}
          >
            <span className="material-symbols-outlined text-[26px]">hub</span>
          </div>
        );
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-slate-900/[0.02] to-white relative overflow-hidden border-b border-gray-200/50">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-blue-200/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3.5 mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/10 border border-slate-900/15 shadow-2xs">
            <span className="material-symbols-outlined text-[16px] text-slate-800">hub</span>
            <span className="text-[11px] font-extrabold text-slate-900 uppercase tracking-widest">
              {gdsT.badge}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f172a] max-w-3xl tracking-tight">
            {gdsT.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-medium leading-relaxed">
            {gdsT.subtitle}
          </p>

          {/* Quick Value Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-700 font-bold pt-2">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-slate-900">apartment</span>
              <span>{gdsT.highlightAgents}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-blue-600">badge</span>
              <span>{gdsT.highlightConsortiums}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-full border border-slate-200/80 shadow-2xs">
              <span className="material-symbols-outlined text-[16px] text-emerald-600">credit_card</span>
              <span>{gdsT.highlightAmadeusSabre}</span>
            </div>
          </div>
        </div>

        {/* GDS Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {GDS_CHANNEL_PARTNERS.map((partner) => {
            return (
              <div
                key={partner.id}
                onClick={() => setSelectedPartner(partner)}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-slate-800 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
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
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-slate-800 transition-colors">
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
                    <span className="material-symbols-outlined text-[16px] text-slate-700">business_center</span>
                    <span>{partner.metric}</span>
                  </div>

                  <span className="text-xs font-bold text-slate-800 group-hover:underline flex items-center gap-0.5">
                    <span>{gdsT.connectBtn}</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate & GDS Connection Banner */}
        <div className="mt-10 bg-gradient-to-r from-slate-950 via-slate-900 to-[#0A2540] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-800">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-200 text-xs font-extrabold tracking-wide border border-slate-700">
              <span className="material-symbols-outlined text-[15px] text-amber-400">workspace_premium</span>
              <span>Unlock Lucrative Corporate &amp; Consortia Travel Programs</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Connect to Sabre, Amadeus, HotelNetwork &amp; The Lido Group via Zleeper
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
              Eliminate manual GDS rate loading and disparity errors. Zleeper connects your property directly to major GDS switches and corporate travel agencies with sub-second rate distribution.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => handleConnectGDS('All GDS Gateways')}
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{gdsT.connectAllBtn}</span>
              <span className="material-symbols-outlined text-[18px]">bolt</span>
            </button>
          </div>
        </div>
      </div>

      {/* GDS Detail Modal */}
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
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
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
                GDS & Corporate Connectivity Highlights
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

            {/* GDS Sync Stats */}
            <div className="flex items-center justify-between p-3.5 bg-slate-100 rounded-2xl border border-slate-200 mb-6">
              <div>
                <div className="text-[11px] font-bold text-slate-500">GDS Rate Update Speed</div>
                <div className="text-sm font-black text-slate-900">Instant 2-Way Switch</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-bold text-slate-500">Corporate Settlement</div>
                <div className="text-sm font-black text-emerald-600">Automated Folio Sync</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => handleConnectGDS(selectedPartner.name)}
              className="w-full py-3.5 bg-slate-900 hover:bg-black text-white font-black text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Activate {selectedPartner.name} on Zleeper</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
