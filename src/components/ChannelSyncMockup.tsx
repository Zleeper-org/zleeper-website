import React from 'react';

export const ChannelSyncMockup: React.FC = () => {
  return (
    <div className="w-full bg-slate-900 rounded-2xl p-2 sm:p-3 shadow-2xl border border-slate-800 text-slate-100 select-none overflow-hidden text-[11px] font-sans">
      {/* Top Browser / App Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-950/80 rounded-xl mb-2.5 border border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 block" />
          </div>
          <span className="text-[10px] font-mono font-bold text-slate-400 ml-1.5 hidden xs:inline">
            zleeper.app/calendar
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>300+ OTAs Live Synced</span>
          </div>
          <div className="text-[10px] font-semibold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md hidden sm:block">
            Hotel Electric Diamond
          </div>
        </div>
      </div>

      {/* Main Grid & Navigation Shell */}
      <div className="grid grid-cols-12 gap-2">
        {/* Compact Sidebar */}
        <div className="col-span-3 sm:col-span-2 bg-slate-950/60 p-2 rounded-xl border border-slate-800/60 hidden xs:flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 px-2 py-1.5 text-white font-black text-[12px] text-[#00d2ff]">
            <span className="material-symbols-outlined text-[16px]">bed</span>
            <span className="hidden sm:inline">Zleeper</span>
          </div>
          <div className="h-px bg-slate-800/80 my-0.5" />
          
          <div className="px-2 py-1 rounded-lg bg-[#0058bc] text-white font-extrabold text-[10px] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">calendar_month</span>
            <span className="hidden sm:inline">Calendar</span>
          </div>
          <div className="px-2 py-1 rounded-lg text-slate-400 hover:text-slate-200 font-semibold text-[10px] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">book_online</span>
            <span className="hidden sm:inline">Bookings</span>
          </div>
          <div className="px-2 py-1 rounded-lg text-slate-400 hover:text-slate-200 font-semibold text-[10px] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">hub</span>
            <span className="hidden sm:inline">OTAs</span>
          </div>
          <div className="px-2 py-1 rounded-lg text-slate-400 hover:text-slate-200 font-semibold text-[10px] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">payments</span>
            <span className="hidden sm:inline">Rates</span>
          </div>
        </div>

        {/* Main Master Front Desk Grid */}
        <div className="col-span-12 xs:col-span-9 sm:col-span-10 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 overflow-x-auto space-y-2">
          
          {/* Calendar Controls */}
          <div className="flex items-center justify-between text-[10px] text-slate-300 font-bold pb-1 border-b border-slate-800/60 min-w-[420px]">
            <div className="flex items-center gap-2">
              <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-200 font-extrabold">26 Aug - 2 Sep 2026</span>
              <span className="text-slate-500 font-medium">Auto-refresh 0.1s</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-mono text-[9px] bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
                ⚡ Zero Overbookings Guaranteed
              </span>
            </div>
          </div>

          {/* Date Headers */}
          <div className="grid grid-cols-8 gap-1 min-w-[420px] text-center text-[9px] font-extrabold text-slate-400">
            <div className="text-left pl-1 text-slate-500 font-mono uppercase">Room</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">26 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">27 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">28 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">29 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">30 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">31 Aug</div>
            <div className="bg-slate-800/40 py-1 rounded text-slate-300">1 Sep</div>
          </div>

          {/* Room Row 1 */}
          <div className="grid grid-cols-8 gap-1 min-w-[420px] items-center text-[10px]">
            <div className="font-bold text-slate-300 text-[10px] truncate pr-1">
              Deluxe 101
            </div>
            <div className="col-span-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 p-1.5 rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-1 font-bold truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">Carlos Smith</span>
              </div>
              <span className="text-[8px] bg-emerald-950/80 text-emerald-300 font-mono px-1 rounded border border-emerald-500/30 shrink-0">
                Booking.com
              </span>
            </div>
            <div className="col-span-2 bg-blue-500/20 border border-blue-500/40 text-blue-300 p-1.5 rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-1 font-bold truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <span className="truncate">Sarah C.</span>
              </div>
              <span className="text-[8px] bg-blue-950/80 text-blue-300 font-mono px-1 rounded border border-blue-500/30 shrink-0">
                Airbnb
              </span>
            </div>
            <div className="col-span-2 bg-slate-900 border border-slate-800 text-slate-500 p-1 rounded-lg text-center font-mono text-[9px] flex items-center justify-center">
              Available
            </div>
          </div>

          {/* Room Row 2 */}
          <div className="grid grid-cols-8 gap-1 min-w-[420px] items-center text-[10px]">
            <div className="font-bold text-slate-300 text-[10px] truncate pr-1">
              Suite 202
            </div>
            <div className="col-span-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 p-1.5 rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-1 font-bold truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span className="truncate">Sadie M.</span>
              </div>
              <span className="text-[8px] bg-amber-950/80 text-amber-300 font-mono px-1 rounded border border-amber-500/30 shrink-0">
                Expedia
              </span>
            </div>
            <div className="col-span-4 bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 p-1.5 rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-1 font-bold truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                <span className="truncate">Alexander Wright</span>
              </div>
              <span className="text-[8px] bg-indigo-950/80 text-indigo-300 font-mono px-1 rounded border border-indigo-500/30 shrink-0">
                Direct Booking
              </span>
            </div>
            <div className="col-span-1 bg-slate-900 border border-slate-800 text-slate-500 p-1 rounded-lg text-center font-mono text-[9px] flex items-center justify-center">
              Avail
            </div>
          </div>

          {/* Live Sync Status Bar */}
          <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between min-w-[420px] text-[9px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">sync_lock</span>
                2-Way Inventory Lock Active
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 font-mono">
              <span>Booking.com: Synced 0.1s ago</span>
              <span>Airbnb: Synced 0.2s ago</span>
              <span>Agoda: Synced 0.1s ago</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
