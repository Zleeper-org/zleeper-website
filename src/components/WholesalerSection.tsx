import React, { useState, useMemo } from 'react';
import { WHOLESALER_PARTNERS, WholesalerPartner } from '../data/wholesalerPartners';
import { useLanguage } from '../context/LanguageContext';

interface WholesalerLogoProps {
  partner: WholesalerPartner;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  className?: string;
}

export const WholesalerLogo: React.FC<WholesalerLogoProps> = ({
  partner,
  size = 'md',
  showName = true,
  className = '',
}) => {
  const iconBoxSize = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const symbolSize = size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-[22px]' : 'text-[18px]';
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg font-black' : 'text-sm sm:text-base font-extrabold';

  const renderBrandSvg = () => {
    switch (partner.id) {
      case 'hotelbeds':
      case 'bedsonline':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#E4002B] text-white rounded-lg font-black text-[10px] select-none tracking-tighter">
            <span>hb</span>
          </div>
        );

      case 'flight-centre':
      case 'flight-centre-wholesale':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#E0001B] text-white rounded-lg font-black text-[9px] select-none">
            <span>FC</span>
          </div>
        );

      case 'tbo-holidays':
      case 'tbo-tek-travels':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#EC5B24] text-white rounded-lg font-black text-[10px] select-none">
            <span>TBO</span>
          </div>
        );

      case 'emirates-holidays':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#D71921] text-white rounded-lg font-serif font-black text-[11px] select-none">
            <span>EK</span>
          </div>
        );

      case 'luxury-escapes':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#1E293B] text-[#D4AF37] rounded-lg font-serif font-bold text-[10px] select-none">
            <span>LE</span>
          </div>
        );

      case 'secret-escapes':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#0F172A] text-white rounded-lg font-bold text-[10px] select-none">
            <span>SE</span>
          </div>
        );

      case 'yalago':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#E11D48] text-white rounded-lg font-black text-[9px] select-none tracking-tighter">
            <span>YALA</span>
          </div>
        );

      case 'helloworld-travel':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#2563EB] text-white rounded-lg font-black text-[9px] select-none">
            <span>HW</span>
          </div>
        );

      case 'jtb':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#D71921] text-white rounded-lg font-black text-[10px] select-none">
            <span>JTB</span>
          </div>
        );

      case 'exo-travel':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#EA580C] text-white rounded-lg font-black text-[10px] select-none">
            <span>EXO</span>
          </div>
        );

      case 'discova':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#0058bc] text-white rounded-lg font-black text-[9px] select-none">
            <span>DISC</span>
          </div>
        );

      case 'andbeyond':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#2D3748] text-[#E2E8F0] rounded-lg font-serif font-bold text-[12px] select-none">
            <span>&B</span>
          </div>
        );

      case 'panorama-destination':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#0058bc] text-white rounded-lg font-bold text-[10px] select-none">
            <span>PD</span>
          </div>
        );

      case 'wilderness-safaris':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#78350F] text-[#FEF3C7] rounded-lg font-serif font-bold text-[11px] select-none">
            <span>WS</span>
          </div>
        );

      default:
        return null;
    }
  };

  const brandSvg = partner.hasLogo ? renderBrandSvg() : null;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`${iconBoxSize} rounded-lg flex items-center justify-center shrink-0 shadow-2xs overflow-hidden transition-transform`}
        style={{
          backgroundColor: brandSvg ? 'transparent' : `${partner.color}15`,
          color: partner.color,
          border: brandSvg ? 'none' : `1px solid ${partner.color}30`,
        }}
      >
        {brandSvg ? (
          brandSvg
        ) : (
          <span className={`material-symbols-outlined ${symbolSize}`}>{partner.icon}</span>
        )}
      </div>

      {showName && (
        <span className={`${textSize} text-[#0f172a] whitespace-nowrap tracking-tight`}>
          {partner.name}
        </span>
      )}
    </div>
  );
};

interface WholesalerSectionProps {
  onOpenSignUp?: (channelName?: string) => void;
}

export const WholesalerSection: React.FC<WholesalerSectionProps> = ({ onOpenSignUp }) => {
  const { t } = useLanguage();
  const wT = t.connectivity?.wholesaler || {
    badge: '100+ Wholesalers, Bedbanks & DMCs Partnered',
    title: 'Contract Directly with Global Bedbanks, Inbound DMCs & Tour Operators',
    subtitle: 'Expand beyond retail OTAs. Distribute static, dynamic, and opaque rates directly to Flight Centre, Hotelbeds, dnata, TBO Holidays, AOT Group, Luxury Escapes, and top inbound operators worldwide.',
    searchPlaceholder: 'Search 100+ Wholesalers & DMCs (e.g. Hotelbeds, Flight Centre, AOT, dnata)...',
    browseAllBtn: 'Browse All Wholesalers (100+)',
    foundCount: 'Wholesaler & DMC Partners Found',
    viewFullCatalog: 'View full wholesale catalog →',
    connectBtn: 'Connect',
    modalTitle: 'Connected Wholesalers, Bedbanks & DMCs',
    modalSubtitle: 'Distribute contracted, FIT, group, and dynamic wholesale rates with instant 2-way room mapping.',
    connectPartnerBtn: 'Connect {name} via Zleeper',
    connectAllBtn: 'Connect Wholesalers via Zleeper',
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConnectWholesaler = (partnerName?: string) => {
    if (isModalOpen) setIsModalOpen(false);
    if (onOpenSignUp) {
      onOpenSignUp(partnerName || 'Wholesaler Channels');
    } else {
      window.open('https://zleeperglobal.com/sign-up', '_blank');
    }
  };

  // Categories list
  const categories = useMemo(() => {
    const cats = Array.from(new Set(WHOLESALER_PARTNERS.map((p) => p.category)));
    return ['All', ...cats];
  }, []);

  // Filtered partners for instant search
  const filteredPartners = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return WHOLESALER_PARTNERS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.region && p.region.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Filtered partners for modal directory
  const modalFilteredPartners = useMemo(() => {
    return WHOLESALER_PARTNERS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        (p.region && p.region.toLowerCase().includes(searchQuery.toLowerCase().trim()));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Split into 3 continuous marquee rows
  const marqueeRow1 = useMemo(() => WHOLESALER_PARTNERS.slice(0, 36), []);
  const marqueeRow2 = useMemo(() => WHOLESALER_PARTNERS.slice(36, 72), []);
  const marqueeRow3 = useMemo(() => WHOLESALER_PARTNERS.slice(72, 108), []);

  return (
    <section className="py-14 sm:py-16 border-b border-gray-200/50 bg-gradient-to-b from-white/90 via-slate-50/50 to-white/80 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative">
        <div className="flex flex-col items-center gap-3.5 mb-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-2xs">
            <span className="material-symbols-outlined text-[16px] text-emerald-700">corporate_fare</span>
            <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-widest">
              {wT.badge}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#0f172a] max-w-3xl">
            {wT.title}
          </h2>

          <p className="text-sm text-slate-500 max-w-2xl font-medium">
            {wT.subtitle}
          </p>

          {/* Interactive Wholesaler Quick Checker & Search Bar with Clean, Spacious Layout */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-2xl mt-2">
            <div className="relative flex-1 w-full">
              <input
                type="text"
                placeholder={wT.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-11 pr-10 text-sm bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-600/25 focus:border-emerald-600 shadow-xs transition-all text-slate-800 placeholder-slate-400 font-medium"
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

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-5 py-3 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 hover:border-emerald-300 rounded-2xl text-xs font-extrabold shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">domain_verification</span>
              <span>{wT.browseAllBtn}</span>
            </button>
          </div>

          {/* Search Result Instant Chips */}
          {searchQuery && (
            <div className="w-full max-w-2xl bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-emerald-200/80 shadow-xl mt-1 text-left space-y-3 z-30 relative animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{filteredPartners.length} {wT.foundCount}</span>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-xs font-bold text-emerald-700 hover:underline"
                >
                  {wT.viewFullCatalog}
                </button>
              </div>

              {filteredPartners.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {filteredPartners.map((partner) => (
                    <div
                      key={partner.id}
                      onClick={() => handleConnectWholesaler(partner.name)}
                      className="p-2.5 bg-slate-50/80 hover:bg-emerald-50/70 rounded-xl border border-slate-200/80 hover:border-emerald-300 transition-all flex items-center justify-between gap-2 shadow-2xs cursor-pointer group"
                    >
                      <WholesalerLogo partner={partner} size="sm" />
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[9px] font-extrabold text-emerald-700 group-hover:text-emerald-800 bg-emerald-50 group-hover:bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                          <span>{wT.connectBtn}</span>
                          <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                        </span>
                        <span className="text-[8px] text-slate-400 font-medium">{partner.region || partner.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 text-center bg-emerald-50/50 rounded-xl">
                  <p className="text-xs font-bold text-slate-800">
                    &quot;{searchQuery}&quot; connects via Zleeper open B2B rate plan & GDS Gateway!
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Zleeper supports any GDS, Bedbank API, or custom Tour Operator contract rates with live allotment controls.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Quick Stats bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-slate-500 font-semibold pt-1">
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-emerald-600">verified</span>
              100+ Bedbanks & DMC Partners
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-[#0058bc]">hotel_class</span>
              FIT & Group Allotment Sync
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-purple-600">price_change</span>
              Dynamic & Opaque B2B Rates
            </span>
          </div>
        </div>

        {/* Marquee Rows Container - Slow, smooth & readable speeds */}
        <div className="space-y-4 sm:space-y-5">
          {/* Row 1 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '100s' }}
            >
              {[...marqueeRow1, ...marqueeRow1].map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <WholesalerLogo partner={partner} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '120s' }}
            >
              {[...marqueeRow2, ...marqueeRow2].map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <WholesalerLogo partner={partner} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '110s' }}
            >
              {[...marqueeRow3, ...marqueeRow3].map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <WholesalerLogo partner={partner} size="md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive All-Wholesalers Directory Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 via-white to-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-700 text-2xl">corporate_fare</span>
                  <h3 className="text-xl font-black text-[#0f172a]">
                    {wT.modalTitle} ({WHOLESALER_PARTNERS.length})
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  {wT.modalSubtitle}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Modal Filter & Search Controls */}
            <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50/50 space-y-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter by wholesaler name, region, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
                />
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
                  search
                </span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    {t.connectivity?.ota?.clear || 'Clear'}
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-h-24">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Channels Grid */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-white">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {modalFilteredPartners.map((partner) => (
                  <div
                    key={partner.id}
                    onClick={() => handleConnectWholesaler(partner.name)}
                    className="p-3 bg-slate-50/80 hover:bg-emerald-50/70 rounded-xl border border-slate-200/80 hover:border-emerald-300 transition-all flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
                  >
                    <WholesalerLogo partner={partner} size="md" />
                    <div className="flex flex-col items-end shrink-0">
                      <span className="text-[10px] font-extrabold text-emerald-700 group-hover:text-emerald-800 bg-emerald-50 group-hover:bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                        <span>{wT.connectBtn}</span>
                        <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold mt-0.5 max-w-[120px] text-right truncate">
                        {partner.region || partner.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {modalFilteredPartners.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">search_off</span>
                  <p className="text-sm font-bold text-slate-700">No partners found matching &quot;{searchQuery}&quot;</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Zleeper supports any custom B2B rate plan, GDS, or Bedbank API. Contact us to configure your custom wholesaler contracts.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span>Showing {modalFilteredPartners.length} of {WHOLESALER_PARTNERS.length} wholesale partners</span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleConnectWholesaler('All Wholesalers')}
                  className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{wT.connectAllBtn}</span>
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  {t.connectivity?.ota?.closeBtn || 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

