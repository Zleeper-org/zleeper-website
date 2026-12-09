import React, { useState } from 'react';
import { DashboardMockup } from './DashboardMockup';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onStartTrial: () => void;
  onBookDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartTrial, onBookDemo }) => {
  const { t } = useLanguage();
  const [dashboardZoomed, setDashboardZoomed] = useState(false);

  return (
    <section id="hero" className="relative px-4 sm:px-8 pb-16 sm:pb-20 pt-6 sm:pt-12 overflow-hidden w-full max-w-full">
      {/* Background Mesh Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-full h-[800px] bg-mesh-gradient -z-10 blur-3xl opacity-60 pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
        {/* Left Column Text & CTAs */}
        <div className="relative z-10 space-y-6 sm:space-y-8 w-full">
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass border border-[#0058bc]/20 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0058bc] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0058bc]"></span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0058bc] uppercase tracking-[0.15em] sm:tracking-[0.2em]">
              {t.hero.badge}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display-lg text-[#0f172a] leading-[1.1] tracking-tight break-words">
            {t.hero.titleLine1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0058bc] to-[#00d2ff]">
              {t.hero.titleLine2}
            </span>
          </h1>

          {/* Subheading */}
          <p className="font-body-lg text-[#414755] max-w-[540px] leading-relaxed text-sm sm:text-base">
            {t.hero.subheading}
          </p>

          {/* CTA Buttons */}
          <div className="space-y-3 sm:space-y-4 w-full">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <button
                onClick={onStartTrial}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-[#0058bc] text-white rounded-2xl font-bold text-label-md shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2.5 glow-primary group"
              >
                <span>{t.hero.startTrial}</span>
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
              <button
                onClick={onBookDemo}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 glass text-[#171c1f] rounded-2xl font-bold text-label-md hover:bg-white transition-all shadow-md hover:shadow-lg border border-white/60 text-center"
              >
                {t.hero.bookDemo}
              </button>
            </div>
            <p className="text-xs sm:text-label-sm text-[#414755] flex items-center gap-2 font-medium">
              <span className="material-symbols-outlined text-[#00D47E] text-[18px] shrink-0">verified</span>
              {t.hero.noCard}
            </p>
          </div>

          {/* Ratings & Social Proof Badge */}
          <div className="flex flex-col gap-2.5 pt-4 border-t border-gray-200/60 max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-[#FFB800]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[18px] sm:text-[20px] fill-1">
                    star
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-label-md font-bold text-[#0f172a]">{t.hero.rating}</p>
            </div>
            <p className="text-xs sm:text-label-sm text-[#414755]">{t.hero.trustedBy}</p>
          </div>
        </div>

        {/* Right Column Interactive Dashboard Preview */}
        <div className="relative lg:-mr-12 xl:-mr-24 group w-full max-w-full">
          <div className="absolute -inset-4 sm:-inset-16 bg-gradient-to-tr from-[#0058bc]/30 to-[#00d2ff]/20 blur-[80px] -z-10 group-hover:opacity-100 opacity-70 transition-opacity duration-700"></div>
          
          <div
            onClick={() => setDashboardZoomed(!dashboardZoomed)}
            className={`relative transition-all duration-500 cursor-pointer w-full ${
              dashboardZoomed ? 'scale-105 z-30' : 'animate-float hover:scale-[1.02]'
            }`}
            title="Click to inspect live dashboard preview"
          >
            <div className="glass p-2 sm:p-3 rounded-2xl sm:rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(2,12,27,0.25)] border border-white/60 w-full overflow-hidden">
              <DashboardMockup />
            </div>

            {/* Floating Glass Metric Badge */}
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 glass-dark px-4 py-3 rounded-2xl shadow-2xl border border-white/20 hidden md:flex items-center gap-3 backdrop-blur-2xl z-20 pointer-events-none">
              <div className="w-9 h-9 bg-[#00D47E]/20 rounded-xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#00D47E] text-[20px]">trending_up</span>
              </div>
              <div>
                <p className="text-white/70 text-[9px] font-bold uppercase tracking-wider">Automated RevPAR</p>
                <p className="text-white text-sm font-extrabold">+22.4% Avg Yield</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
