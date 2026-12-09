import React from 'react';

interface FloatingEditTriggerProps {
  onOpenMetaAds: () => void;
}

export const FloatingEditTrigger: React.FC<FloatingEditTriggerProps> = ({ onOpenMetaAds }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col sm:flex-row items-end sm:items-center gap-2">
      {/* Meta Ads Tracking Button */}
      <button
        onClick={onOpenMetaAds}
        className="px-3.5 py-2.5 bg-[#0b1329] hover:bg-[#0058bc] text-white rounded-2xl shadow-xl font-extrabold text-xs flex items-center gap-2 border border-blue-400/30 transition-all duration-300 hover:scale-105 active:scale-95 group"
        title="Meta Ads Pixel & Conversions API (CAPI) Settings"
      >
        <span className="p-1 bg-blue-500/20 rounded-lg group-hover:bg-white/20 transition-colors">
          <span className="material-symbols-outlined text-[16px] text-blue-300">ads_click</span>
        </span>
        <span className="hidden sm:inline">Meta Ads Pixel</span>
      </button>
    </div>
  );
};
