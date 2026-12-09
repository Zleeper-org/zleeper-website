import React, { useState } from 'react';

export const DashboardMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'revenue' | 'occupancy' | 'channels'>('revenue');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Revenue Daily Data
  const dailyRevenue = [
    { date: 'Mon 26', direct: 1800, airbnb: 1400, booking: 1200, total: 4400 },
    { date: 'Tue 27', direct: 2200, airbnb: 1800, booking: 1600, total: 5600 },
    { date: 'Wed 28', direct: 1900, airbnb: 2100, booking: 1800, total: 5800 },
    { date: 'Thu 29', direct: 2500, airbnb: 2400, booking: 2100, total: 7000 },
    { date: 'Fri 30', direct: 3100, airbnb: 2800, booking: 2600, total: 8500 },
    { date: 'Sat 31', direct: 3400, airbnb: 3200, booking: 2900, total: 9500 },
    { date: 'Sun 01', direct: 2800, airbnb: 2200, booking: 2050, total: 7050 },
  ];

  // Occupancy Daily Data (%)
  const dailyOccupancy = [
    { date: 'Mon 26', rate: 65 },
    { date: 'Tue 27', rate: 78 },
    { date: 'Wed 28', rate: 82 },
    { date: 'Thu 29', rate: 88 },
    { date: 'Fri 30', rate: 96 },
    { date: 'Sat 31', rate: 100 },
    { date: 'Sun 01', rate: 81 },
  ];

  return (
    <div className="w-full bg-[#0f172a] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 text-slate-800 text-xs select-none font-sans">
      
      {/* Sleek Browser Window Chrome */}
      <div className="h-9 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-3 sm:px-4">
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
        </div>

        {/* URL Pill */}
        <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-full text-[10px] font-mono text-slate-300 border border-slate-800 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="truncate">zleeper.io/analytics</span>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-400">
          <span>Live Sync</span>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-3 sm:p-5 bg-slate-50 space-y-3 sm:space-y-4">
        
        {/* Top Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
          {/* Property Branding & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#0058bc] flex items-center justify-center text-white font-black text-xs sm:text-sm shadow-sm">
              Z
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-xs sm:text-sm leading-none">
                Hotel Electric Diamond
              </h2>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">Aug 24 – Sep 02, 2026</p>
            </div>
          </div>

          {/* Interactive Mode Tabs */}
          <div className="flex items-center bg-slate-200/70 p-0.5 rounded-lg text-[10px] sm:text-[11px] font-extrabold text-slate-600">
            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-2.5 sm:px-3 py-1 rounded-md transition-all ${
                activeTab === 'revenue'
                  ? 'bg-white text-[#0058bc] shadow-sm font-black'
                  : 'hover:text-slate-900'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setActiveTab('occupancy')}
              className={`px-2.5 sm:px-3 py-1 rounded-md transition-all ${
                activeTab === 'occupancy'
                  ? 'bg-white text-[#0058bc] shadow-sm font-black'
                  : 'hover:text-slate-900'
              }`}
            >
              Occupancy
            </button>
            <button
              onClick={() => setActiveTab('channels')}
              className={`px-2.5 sm:px-3 py-1 rounded-md transition-all ${
                activeTab === 'channels'
                  ? 'bg-white text-[#0058bc] shadow-sm font-black'
                  : 'hover:text-slate-900'
              }`}
            >
              OTAs Share
            </button>
          </div>
        </div>

        {/* 4 Clean Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80 shadow-2xs">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Total Revenue</p>
            <p className="text-sm sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">$42,850</p>
            <span className="text-[9px] font-extrabold text-emerald-600 inline-block mt-0.5">
              ▲ +18.4%
            </span>
          </div>

          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80 shadow-2xs">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Occupancy</p>
            <p className="text-sm sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">84.2%</p>
            <span className="text-[9px] font-extrabold text-blue-600 inline-block mt-0.5">
              103 nights booked
            </span>
          </div>

          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80 shadow-2xs">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">ADR (Avg Rate)</p>
            <p className="text-sm sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">$145.00</p>
            <span className="text-[9px] font-extrabold text-slate-500 inline-block mt-0.5">
              Optimized
            </span>
          </div>

          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-slate-200/80 shadow-2xs">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">RevPAR</p>
            <p className="text-sm sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">$122.08</p>
            <span className="text-[9px] font-extrabold text-emerald-600 inline-block mt-0.5">
              ▲ Peak Yield
            </span>
          </div>
        </div>

        {/* Dynamic Visual Content Box */}
        {activeTab === 'revenue' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* Interactive Stacked Revenue Chart */}
            <div className="lg:col-span-8 bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Revenue Breakdown</h3>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-600">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#0058bc]"></span> Direct
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#ff385c]"></span> Airbnb
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#00d2ff]"></span> Booking
                  </span>
                </div>
              </div>

              {/* Stacked Bars with Hover Tooltips */}
              <div className="h-32 sm:h-36 flex items-end justify-between gap-2 pt-6 px-1 border-b border-slate-100 relative">
                {dailyRevenue.map((item, idx) => {
                  const maxVal = 10000;
                  const directH = (item.direct / maxVal) * 100;
                  const airbnbH = (item.airbnb / maxVal) * 100;
                  const bookingH = (item.booking / maxVal) * 100;
                  const isHovered = hoveredBar === idx;

                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group relative"
                    >
                      {/* Tooltip on Hover */}
                      {isHovered && (
                        <div className="absolute -top-7 bg-slate-900 text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow-lg z-20 whitespace-nowrap">
                          {item.date}: ${item.total.toLocaleString()}
                        </div>
                      )}

                      {/* Stacked Bar */}
                      <div
                        className={`w-full max-w-[24px] sm:max-w-[28px] h-24 sm:h-28 rounded-t overflow-hidden flex flex-col justify-end transition-all ${
                          isHovered ? 'scale-110 brightness-110 shadow-md' : 'opacity-95'
                        }`}
                      >
                        <div style={{ height: `${bookingH}%` }} className="bg-[#00d2ff] w-full shrink-0"></div>
                        <div style={{ height: `${airbnbH}%` }} className="bg-[#ff385c] w-full shrink-0"></div>
                        <div style={{ height: `${directH}%` }} className="bg-[#0058bc] w-full shrink-0"></div>
                      </div>

                      <span className="text-[9px] font-bold text-slate-500 mt-1.5">{item.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Share Donut Chart */}
            <div className="lg:col-span-4 bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Revenue by Channel</h3>

              <div className="flex items-center justify-center py-2 relative">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="4.5" />
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0058bc" strokeWidth="4.5" strokeDasharray="45 55" strokeDashoffset="0" />
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ff385c" strokeWidth="4.5" strokeDasharray="32 68" strokeDashoffset="-45" />
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#00d2ff" strokeWidth="4.5" strokeDasharray="23 77" strokeDashoffset="-77" />
                </svg>
                <div className="absolute text-center">
                  <span className="text-xs font-black text-slate-900 block">$42.8k</span>
                  <span className="text-[8px] font-bold text-slate-400 block">Total</span>
                </div>
              </div>

              <div className="space-y-1 text-[10px] font-bold border-t border-slate-100 pt-2">
                <div className="flex justify-between text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#0058bc]"></span> Direct Booking
                  </span>
                  <span>45%</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff385c]"></span> Airbnb
                  </span>
                  <span>32%</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00d2ff]"></span> Booking.com
                  </span>
                  <span>23%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'occupancy' && (
          <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Daily Occupancy Rate (%)</h3>
                <p className="text-[10px] text-slate-400">Target occupancy threshold: 80%</p>
              </div>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                Avg: 84.2%
              </span>
            </div>

            <div className="h-32 sm:h-36 flex items-end justify-between gap-3 pt-4 px-2 border-b border-slate-100 relative">
              {/* 80% Goal Reference Line */}
              <div className="absolute top-[20%] left-0 right-0 border-b border-dashed border-emerald-400/60 z-0"></div>

              {dailyOccupancy.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end relative z-10 group">
                  <div className="w-full max-w-[28px] bg-slate-100 rounded-t h-full flex flex-col justify-end overflow-hidden">
                    <div
                      style={{ height: `${item.rate}%` }}
                      className={`w-full transition-all duration-500 ${
                        item.rate >= 80 ? 'bg-[#0058bc]' : 'bg-slate-400'
                      }`}
                    ></div>
                  </div>
                  <span className="text-[9px] font-extrabold text-slate-700 mt-1.5">{item.rate}%</span>
                  <span className="text-[9px] font-bold text-slate-400">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'channels' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Direct Site</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">0% Fee</span>
              </div>
              <p className="text-base font-black text-slate-900">$19,280.00</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#0058bc] h-full w-[45%] rounded-full"></div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">46 Nights booked</p>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Airbnb</span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Synced</span>
              </div>
              <p className="text-base font-black text-slate-900">$13,712.00</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#ff385c] h-full w-[32%] rounded-full"></div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">33 Nights booked</p>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Booking.com</span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Synced</span>
              </div>
              <p className="text-base font-black text-slate-900">$9,858.00</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#00d2ff] h-full w-[23%] rounded-full"></div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">24 Nights booked</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
