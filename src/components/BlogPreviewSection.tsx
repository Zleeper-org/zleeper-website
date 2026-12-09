import React from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface BlogPreviewSectionProps {
  onOpenTop5OtasArticle?: () => void;
  onOpenPmsVsCmArticle?: () => void;
  onOpenBenefitsArticle?: () => void;
  onOpenHowItWorksArticle?: () => void;
  onOpenWhatIsArticle: () => void;
  onOpenWhyUseArticle: () => void;
  onOpenBlogHub?: () => void;
}

export const BlogPreviewSection: React.FC<BlogPreviewSectionProps> = ({
  onOpenTop5OtasArticle,
  onOpenPmsVsCmArticle,
  onOpenBenefitsArticle,
  onOpenHowItWorksArticle,
  onOpenWhatIsArticle,
  onOpenWhyUseArticle,
  onOpenBlogHub,
}) => {
  return (
    <section className="py-20 bg-white border-t border-slate-100" id="insights">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="px-3.5 py-1 bg-[#0058bc]/10 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0058bc] animate-pulse" />
              Hospitality Insights & Distribution Guides
            </span>
            <h2 className="font-headline-md text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Master Modern Hotel Channel Management & PMS
            </h2>
            <p className="text-slate-600 font-body-md text-sm sm:text-base leading-relaxed">
              In-depth guides, technology comparisons, operational frameworks, and revenue management strategies for hoteliers across Australia, Southeast Asia, and globally.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenBlogHub || onOpenTop5OtasArticle || onOpenPmsVsCmArticle}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0058bc] hover:text-blue-700 transition-colors group cursor-pointer px-4 py-2 bg-blue-50/80 hover:bg-blue-100/80 rounded-xl"
            >
              <span className="material-symbols-outlined text-[18px]">auto_stories</span>
              <span>Explore All Guides (6)</span>
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* 4-Article Responsive Grid (Sorted by latest) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {/* Article 1: Sign Up for Top 5 OTAs in SEA & Australia (Newest) */}
          <div
            onClick={onOpenTop5OtasArticle || onOpenBlogHub}
            className="bg-gradient-to-br from-[#f8fbff] to-white rounded-3xl p-6 border border-cyan-300/80 shadow-[0_10px_35px_rgba(0,180,216,0.1)] hover:shadow-xl hover:border-[#00d2ff] transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden ring-2 ring-[#0058bc]/10"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-200/40 via-blue-50/20 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#0058bc] to-[#00d2ff] text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                  ★ Newest Host Guide
                </span>
                <span className="px-2 py-0.5 bg-blue-50 text-[#0058bc] text-[11px] font-semibold rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  8 Min Read
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                Where to List: Sign Up for Top 5 OTAs in SEA & Australia
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                Direct sign-up URLs, market share data, and automation tips for Booking.com, Agoda, Airbnb, Traveloka, and Tiket.com.
              </p>

              <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#0058bc] text-sm">travel_explore</span>
                  <span className="text-[11px] font-bold text-slate-800">Top 5 OTAs Guide</span>
                </div>
                <span className="text-[9px] font-extrabold text-[#0058bc] bg-blue-50 px-1.5 py-0.5 rounded">
                  Corridor 2026
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 relative z-10 mt-4">
              <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Feb 26, 2026</span>
            </div>
          </div>

          {/* Article 2: Hotel Channel Manager vs PMS */}
          <div
            onClick={onOpenPmsVsCmArticle || onOpenBlogHub}
            className="bg-gradient-to-br from-[#f8fbff] to-white rounded-3xl p-6 border border-blue-200/90 shadow-[0_10px_35px_rgba(0,88,188,0.06)] hover:shadow-xl hover:border-blue-400 transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-200/40 via-cyan-50/20 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 bg-[#0058bc] text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                  Tech Architecture
                </span>
                <span className="px-2 py-0.5 bg-blue-50 text-[#0058bc] text-[11px] font-semibold rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  8 Min Read
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                Hotel Channel Manager vs PMS: The Difference
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                Learn PMS vs Channel Manager: internal operations vs external distribution, and how Zleeper combines both.
              </p>

              <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#0058bc] text-sm">compare_arrows</span>
                  <span className="text-[11px] font-bold text-slate-800">PMS + Channel Manager</span>
                </div>
                <span className="text-[9px] font-extrabold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                  All-in-One
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 relative z-10 mt-4">
              <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Feb 23, 2026</span>
            </div>
          </div>

          {/* Article 2: Benefits of Using a Hotel Channel Manager */}
          <div
            onClick={onOpenBenefitsArticle || onOpenBlogHub}
            className="bg-gradient-to-br from-[#f8fbff] to-white rounded-3xl p-6 border border-blue-100/90 shadow-[0_10px_35px_rgba(0,88,188,0.05)] hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-100/40 via-blue-50/20 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 bg-slate-800 text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                  Strategy
                </span>
                <span className="px-2 py-0.5 bg-blue-50 text-[#0058bc] text-[11px] font-semibold rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  9 Min Read
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                Benefits of Using a Hotel Channel Manager
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                Discover the 16 core benefits: reduce overbookings, save 60+ hrs/mo, manage 300+ OTAs, and grow revenue.
              </p>

              <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#0058bc] text-sm">verified</span>
                  <span className="text-[11px] font-bold text-slate-800">16 Strategic Drivers</span>
                </div>
                <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  Operations & Rev
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 relative z-10 mt-4">
              <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Feb 22, 2026</span>
            </div>
          </div>

          {/* Article 3: How Does a Hotel Channel Manager Work? */}
          <div
            onClick={onOpenHowItWorksArticle || onOpenWhatIsArticle}
            className="bg-gradient-to-br from-[#f8fbff] to-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_10px_35px_rgba(0,88,188,0.04)] hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-100/30 via-cyan-50/20 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 bg-slate-700 text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                  Architecture
                </span>
                <span className="px-2 py-0.5 bg-blue-50 text-[#0058bc] text-[11px] font-semibold rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  8 Min Read
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                How Does a Hotel Channel Manager Work?
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                Learn step by step how a channel manager connects PMS to OTAs, pools inventory, and stops double bookings.
              </p>

              <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#0058bc] text-sm">device_hub</span>
                  <span className="text-[11px] font-bold text-slate-800">2-Way Sync Engine</span>
                </div>
                <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  Step-by-Step
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 relative z-10 mt-4">
              <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Feb 21, 2026</span>
            </div>
          </div>

          {/* Article 4: What is a Hotel Channel Manager? Complete Guide 2026 */}
          <div
            onClick={onOpenWhatIsArticle}
            className="bg-gradient-to-br from-[#f8fbff] to-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_10px_35px_rgba(0,88,188,0.04)] hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-indigo-100/30 via-purple-50/20 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs">
                  Foundations
                </span>
                <span className="px-2 py-0.5 bg-blue-50 text-[#0058bc] text-[11px] font-semibold rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  7 Min Read
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                What Is a Hotel Channel Manager?
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                Understand PMS vs Channel Manager vs Booking Engine, 2-way sync mechanics, and buyer checklist.
              </p>

              <div className="p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#0058bc] text-sm">schema</span>
                  <span className="text-[11px] font-bold text-slate-800">PMS vs CM vs Engine</span>
                </div>
                <span className="text-[9px] font-extrabold text-[#0058bc] bg-blue-50 px-1.5 py-0.5 rounded">
                  Tech Stack
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 relative z-10 mt-4">
              <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Feb 10, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
