import React, { useState, useMemo } from 'react';
import { ALL_OTA_CHANNELS } from '../data/otaChannels';
import { OTALogo } from './OTALogo';
import { useLanguage } from '../context/LanguageContext';

interface SocialProofProps {
  onOpenSignUp?: (channelName?: string) => void;
}

export const SocialProof: React.FC<SocialProofProps> = ({ onOpenSignUp }) => {
  const { t } = useLanguage();
  const otaT = t.connectivity?.ota || {
    badge: '300+ OTAs & Distribution Channels Connected',
    title: 'Live 2-Way Sync Across Every Major Booking Channel & Bedbank',
    searchPlaceholder: 'Search 170+ OTAs (e.g. Booking, Agoda, Airbnb, Almosafer)...',
    browseAllBtn: 'Browse All Channels (170+)',
    clear: 'Clear',
    statDirect: '170+ Direct OTA Connections',
    statSpeed: 'Instant 0.1s 2-Way Update',
    statGuaranteed: 'Zero Double Booking Guarantee',
    foundCount: 'Supported Channels Found',
    viewFullCatalog: 'View full channel catalog →',
    connectBtn: 'Connect',
    modalTitle: 'Supported OTAs & Booking Channels',
    modalSubtitle: 'Direct 2-way rate, availability, and reservation synchronization across APAC, Australia, Europe, India, and the Americas.',
    modalSearchPlaceholder: 'Filter by OTA name or channel...',
    showingCount: 'Showing {count} of {total} connected channels',
    connectAllBtn: 'Connect Channels via Zleeper',
    closeBtn: 'Close',
    noChannelsFound: 'No channels found matching',
    customApiNote: 'Zleeper supports any custom iCal or direct API channel. Contact us to connect custom inventory.',
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConnectChannel = (channelName?: string) => {
    if (isModalOpen) setIsModalOpen(false);
    if (onOpenSignUp) {
      onOpenSignUp(channelName);
    } else {
      window.open('https://zleeperglobal.com/sign-up', '_blank');
    }
  };

  // Categories list
  const categories = useMemo(() => {
    const cats = Array.from(new Set(ALL_OTA_CHANNELS.map((o) => o.category)));
    return ['All', ...cats];
  }, []);

  // Filtered OTAs for quick search preview
  const filteredOTAs = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return ALL_OTA_CHANNELS.filter(
      (ota) =>
        ota.name.toLowerCase().includes(query) ||
        ota.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Filtered OTAs for modal directory
  const modalFilteredOTAs = useMemo(() => {
    return ALL_OTA_CHANNELS.filter((ota) => {
      const matchesCat = selectedCategory === 'All' || ota.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        ota.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        ota.category.toLowerCase().includes(searchQuery.toLowerCase().trim());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Create four distinct slices for continuous marquee display
  const marqueeRow1 = useMemo(() => ALL_OTA_CHANNELS.slice(0, 42), []);
  const marqueeRow2 = useMemo(() => ALL_OTA_CHANNELS.slice(42, 85), []);
  const marqueeRow3 = useMemo(() => ALL_OTA_CHANNELS.slice(85, 128), []);
  const marqueeRow4 = useMemo(() => ALL_OTA_CHANNELS.slice(128, 171), []);

  return (
    <section id="connectivities" className="py-14 sm:py-16 border-b border-gray-200/50 bg-gradient-to-b from-white/70 via-blue-50/20 to-white/90 relative overflow-hidden scroll-mt-20">
      <div id="ota-channels" className="max-w-[1440px] mx-auto px-4 md:px-8 relative">
        <div className="flex flex-col items-center gap-3.5 mb-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0058bc]/10 border border-[#0058bc]/20 shadow-2xs">
            <span className="material-symbols-outlined text-[16px] text-[#0058bc]">hub</span>
            <span className="text-[11px] font-extrabold text-[#0058bc] uppercase tracking-widest">
              {otaT.badge}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#0f172a] max-w-2xl">
            {otaT.title}
          </h2>

          {/* Interactive OTA Quick Checker & Search Bar with Clean, Spacious Layout */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-2xl mt-2">
            <div className="relative flex-1 w-full">
              <input
                type="text"
                placeholder={otaT.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-11 pr-10 text-sm bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#0058bc]/25 focus:border-[#0058bc] shadow-xs transition-all text-slate-800 placeholder-slate-400 font-medium"
              />
              <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-slate-400 text-[20px]">
                search
              </span>

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  {otaT.clear}
                </button>
              )}
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-5 py-3 bg-white hover:bg-blue-50 text-[#0058bc] border border-blue-200 hover:border-blue-300 rounded-2xl text-xs font-extrabold shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">list_alt</span>
              <span>{otaT.browseAllBtn}</span>
            </button>
          </div>

          {/* Search Result Instant Chips */}
          {searchQuery && (
            <div className="w-full max-w-2xl bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-blue-200/80 shadow-xl mt-1 text-left space-y-3 z-30 relative animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00D47E]"></span>
                  <span>{filteredOTAs.length} {otaT.foundCount}</span>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-xs font-bold text-[#0058bc] hover:underline"
                >
                  {otaT.viewFullCatalog}
                </button>
              </div>

              {filteredOTAs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {filteredOTAs.map((ota) => (
                    <div
                      key={ota.id}
                      onClick={() => handleConnectChannel(ota.name)}
                      className="p-2.5 bg-slate-50/80 hover:bg-blue-50/60 rounded-xl border border-slate-200/80 hover:border-blue-300 transition-all flex items-center justify-between gap-2 shadow-2xs cursor-pointer group"
                    >
                      <OTALogo ota={ota} size="sm" />
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[9px] font-extrabold text-blue-600 group-hover:text-blue-700 bg-blue-50 group-hover:bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200 flex items-center gap-0.5">
                          <span>{otaT.connectBtn}</span>
                          <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                        </span>
                        <span className="text-[8px] text-slate-400 font-medium">{ota.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 text-center bg-blue-50/50 rounded-xl">
                  <p className="text-xs font-bold text-slate-800">
                    &quot;{searchQuery}&quot; connects seamlessly via Zleeper custom iCal & Direct Open API!
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {otaT.customApiNote}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Quick Stats bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-slate-500 font-semibold pt-1">
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-emerald-500">check_circle</span>
              {otaT.statDirect}
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-[#0058bc]">sync</span>
              {otaT.statSpeed}
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="material-symbols-outlined text-[16px] text-purple-600">lock</span>
              {otaT.statGuaranteed}
            </span>
          </div>
        </div>

        {/* Marquee Rows Container - Slow, smooth & readable speeds */}
        <div className="space-y-4 sm:space-y-5">
          {/* Row 1 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '95s' }}
            >
              {[...marqueeRow1, ...marqueeRow1].map((ota, idx) => (
                <div
                  key={`${ota.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <OTALogo ota={ota} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '115s' }}
            >
              {[...marqueeRow2, ...marqueeRow2].map((ota, idx) => (
                <div
                  key={`${ota.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <OTALogo ota={ota} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '105s' }}
            >
              {[...marqueeRow3, ...marqueeRow3].map((ota, idx) => (
                <div
                  key={`${ota.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <OTALogo ota={ota} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 4 */}
          <div className="overflow-hidden relative group">
            <div
              className="animate-marquee grayscale hover:grayscale-0 transition-all duration-500 opacity-85 hover:opacity-100 flex gap-8 sm:gap-12 py-2 items-center"
              style={{ animationDuration: '125s' }}
            >
              {[...marqueeRow4, ...marqueeRow4].map((ota, idx) => (
                <div
                  key={`${ota.id}-${idx}`}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-xl border border-slate-200/60 shadow-2xs hover:shadow-sm transition-all"
                >
                  <OTALogo ota={ota} size="md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive All-Channels Directory Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/50 via-white to-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0058bc] text-2xl">hub</span>
                  <h3 className="text-xl font-black text-[#0f172a]">
                    {otaT.modalTitle} ({ALL_OTA_CHANNELS.length})
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  {otaT.modalSubtitle}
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
                  placeholder={otaT.modalSearchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20 focus:border-[#0058bc]"
                />
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
                  search
                </span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    {otaT.clear}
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
                        ? 'bg-[#0058bc] text-white shadow-xs'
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
                {modalFilteredOTAs.map((ota) => (
                  <div
                    key={ota.id}
                    onClick={() => handleConnectChannel(ota.name)}
                    className="p-3 bg-slate-50/80 hover:bg-blue-50/70 rounded-xl border border-slate-200/80 hover:border-blue-300 transition-all flex items-center justify-between gap-3 shadow-2xs group cursor-pointer"
                  >
                    <OTALogo ota={ota} size="md" />
                    <div className="flex flex-col items-end shrink-0">
                      <span className="text-[10px] font-extrabold text-blue-600 group-hover:text-blue-700 bg-blue-50 group-hover:bg-blue-100 px-2 py-0.5 rounded border border-blue-200 flex items-center gap-1">
                        <span>{otaT.connectBtn}</span>
                        <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold mt-0.5">
                        {ota.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {modalFilteredOTAs.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">search_off</span>
                  <p className="text-sm font-bold text-slate-700">
                    {otaT.noChannelsFound} &quot;{searchQuery}&quot;
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {otaT.customApiNote}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span>
                {otaT.showingCount
                  ? otaT.showingCount.replace('{count}', String(modalFilteredOTAs.length)).replace('{total}', String(ALL_OTA_CHANNELS.length))
                  : `Showing ${modalFilteredOTAs.length} of ${ALL_OTA_CHANNELS.length} connected channels`}
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleConnectChannel('All Channels')}
                  className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{otaT.connectAllBtn}</span>
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  {otaT.closeBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

