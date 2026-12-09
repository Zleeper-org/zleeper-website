import React from 'react';

export const AnalyticsMockup: React.FC = () => {
  return (
    <div className="w-full bg-slate-900 rounded-2xl p-3 shadow-xl border border-slate-800 text-slate-100 select-none overflow-hidden text-xs">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#00d2ff] text-[18px]">query_stats</span>
          <span className="font-extrabold text-[11px] text-slate-200">Revenue &amp; ADR Performance</span>
        </div>
        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/40">
          +38.4% RevPAR
        </span>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800/80">
          <div className="text-[9px] text-slate-400 uppercase font-bold">Total Revenue</div>
          <div className="text-sm font-black text-white">$42,850</div>
          <div className="text-[9px] text-emerald-400 font-bold">↑ 22% vs last mo</div>
        </div>
        <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800/80">
          <div className="text-[9px] text-slate-400 uppercase font-bold">Avg Daily Rate</div>
          <div className="text-sm font-black text-[#00d2ff]">$148.50</div>
          <div className="text-[9px] text-emerald-400 font-bold">↑ $18.20 ADR</div>
        </div>
        <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800/80">
          <div className="text-[9px] text-slate-400 uppercase font-bold">Occupancy</div>
          <div className="text-sm font-black text-emerald-400">92.4%</div>
          <div className="text-[9px] text-slate-400 font-bold">320 room nights</div>
        </div>
      </div>

      {/* Visual Chart Bars */}
      <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60 space-y-2">
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
          <span>Channel Revenue Breakdown</span>
          <span className="text-slate-500 font-mono">This Month</span>
        </div>
        
        {/* Booking.com */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-slate-300">Booking.com (42%)</span>
            <span className="text-slate-200 font-mono">$17,997</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#0058bc] h-full rounded-full w-[42%]" />
          </div>
        </div>

        {/* Direct Web */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-emerald-400 font-extrabold">Direct Website (31% - 0% Fee)</span>
            <span className="text-emerald-400 font-mono">$13,283</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full w-[31%]" />
          </div>
        </div>

        {/* Airbnb */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-slate-300">Airbnb (27%)</span>
            <span className="text-slate-200 font-mono">$11,570</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-rose-500 h-full rounded-full w-[27%]" />
          </div>
        </div>
      </div>
    </div>
  );
};
