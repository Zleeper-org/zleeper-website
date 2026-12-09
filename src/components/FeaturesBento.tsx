import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChannelSyncMockup } from './ChannelSyncMockup';
import { AnalyticsMockup } from './AnalyticsMockup';

interface FeaturesBentoProps {
  onOpenBookingModal: (checkIn: string, checkOut: string) => void;
}

interface Room {
  id: string;
  number: string;
  status: 'CLEAN' | 'OCCUPIED' | 'VACANT' | 'DIRTY';
  guest?: string;
}

export const FeaturesBento: React.FC<FeaturesBentoProps> = ({ onOpenBookingModal }) => {
  const { t } = useLanguage();
  // Interactive Room Status State
  const [rooms, setRooms] = useState<Room[]>([
    { id: '1', number: 'Room 101', status: 'CLEAN', guest: 'Sarah Connor' },
    { id: '2', number: 'Room 204', status: 'OCCUPIED', guest: 'Marcus Vance' },
    { id: '3', number: 'Room 302', status: 'VACANT' },
  ]);

  // Dynamic Pricing Interactive Slider
  const [occupancyRate, setOccupancyRate] = useState<number>(78);
  const baseRate = 120;
  const yieldMultiplier = occupancyRate > 75 ? 1.35 : occupancyRate > 50 ? 1.15 : 1.0;
  const dynamicPrice = Math.round(baseRate * yieldMultiplier);

  // Booking Engine State
  const [checkInDate, setCheckInDate] = useState('2026-08-24');
  const [checkOutDate, setCheckOutDate] = useState('2026-08-28');

  const toggleRoomStatus = (roomId: string) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== roomId) return r;
        const nextStatus: Room['status'] =
          r.status === 'CLEAN'
            ? 'OCCUPIED'
            : r.status === 'OCCUPIED'
            ? 'DIRTY'
            : r.status === 'DIRTY'
            ? 'VACANT'
            : 'CLEAN';
        return { ...r, status: nextStatus };
      })
    );
  };

  return (
    <section id="features" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#F8FAFC] relative overflow-hidden grid-pattern">
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0058bc]/10 text-[#0058bc] text-xs font-bold uppercase tracking-wider">
            {t.features.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a]">
            {t.features.title}
          </h2>
          <p className="text-[#414755] max-w-[600px] mx-auto font-body-lg">
            {t.features.subtitle}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Module 1: Instant 2-Way Channel Sync */}
          <div className="md:col-span-7 glass-feature p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col gap-6 sm:gap-8 group hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3.5 py-1 bg-blue-100 text-blue-700 text-[10px] sm:text-[11px] font-extrabold rounded-full uppercase tracking-wider">
                {t.features.syncBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">{t.features.syncTitle}</h3>
              <p className="text-[#414755] leading-relaxed font-body-md text-sm sm:text-base">
                {t.features.syncDesc}
              </p>
            </div>
            <div className="relative mt-auto pt-2 sm:pt-4">
              <ChannelSyncMockup />
            </div>
          </div>

          {/* Module 2: Front Office System (PMS) */}
          <div className="md:col-span-5 glass-feature p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col gap-6 group hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3.5 py-1 bg-indigo-100 text-indigo-700 text-[10px] sm:text-[11px] font-extrabold rounded-full uppercase tracking-wider">
                {t.features.pmsBadge}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0f172a]">{t.features.pmsTitle}</h3>
              <p className="text-[#414755] font-body-sm leading-relaxed text-sm">
                {t.features.pmsDesc}
              </p>
            </div>

            {/* Interactive Room Cards */}
            <div className="mt-auto space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-1">
                <span>FRONT DESK LIVE STATUS</span>
                <span className="text-[10px] text-[#0058bc] italic">(Click room to cycle)</span>
              </div>
              {rooms.map((room) => {
                const isClean = room.status === 'CLEAN';
                const isOccupied = room.status === 'OCCUPIED';
                const isDirty = room.status === 'DIRTY';
                return (
                  <button
                    key={room.id}
                    onClick={() => toggleRoomStatus(room.id)}
                    className="w-full bg-white p-3 sm:p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between shadow-sm hover:border-[#0058bc] transition-all text-left group/room"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          isClean
                            ? 'bg-[#00D47E]'
                            : isOccupied
                            ? 'bg-[#FFB800]'
                            : isDirty
                            ? 'bg-[#ba1a1a]'
                            : 'bg-slate-300'
                        }`}
                      ></div>
                      <div>
                        <span className="text-xs sm:text-sm font-bold text-slate-800">{room.number}</span>
                        {room.guest && (
                          <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">{room.guest}</p>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-[9px] sm:text-[10px] font-extrabold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded uppercase tracking-wider transition-all shrink-0 ${
                        isClean
                          ? 'text-[#006a3c] bg-[#00D47E]/15'
                          : isOccupied
                          ? 'text-[#996e00] bg-[#FFB800]/20'
                          : isDirty
                          ? 'text-[#ba1a1a] bg-[#ba1a1a]/10'
                          : 'text-slate-600 bg-slate-100'
                      }`}
                    >
                      {room.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Module 3: Channel Rates & Markups */}
          <div className="md:col-span-4 glass-feature p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col gap-6 group hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3.5 py-1 bg-cyan-100 text-cyan-700 text-[10px] sm:text-[11px] font-extrabold rounded-full uppercase tracking-wider">
                {t.features.rateBadge}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0f172a]">{t.features.rateTitle}</h3>
              <p className="text-[#414755] font-body-sm leading-relaxed text-sm">
                {t.features.rateDesc}
              </p>
            </div>

            {/* Interactive Pricing Gauge */}
            <div className="mt-auto pt-4 bg-white/60 p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span>Occupancy Yield Threshold</span>
                <span className="text-[#0058bc] font-extrabold">{occupancyRate}% Occupied</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={occupancyRate}
                onChange={(e) => setOccupancyRate(Number(e.target.value))}
                className="w-full accent-[#0058bc] cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">
                    Base Nightly Rate
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-gray-500">${baseRate}/night</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#0058bc] uppercase font-bold tracking-wider block">
                    Adjusted Nightly Rate
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-[#0f172a]">${dynamicPrice}/night</span>
                </div>
              </div>
            </div>
          </div>

          {/* Module 4: Powerful Analytics */}
          <div className="md:col-span-8 glass-feature p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col md:flex-row gap-6 sm:gap-8 group hover:-translate-y-1 transition-all duration-300">
            <div className="flex-1 space-y-4">
              <span className="inline-flex items-center px-3.5 py-1 bg-slate-100 text-slate-700 text-[10px] sm:text-[11px] font-extrabold rounded-full uppercase tracking-wider">
                {t.features.analyticsBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                {t.features.analyticsTitle}
              </h3>
              <p className="text-[#414755] font-body-md leading-relaxed text-sm sm:text-base">
                {t.features.analyticsDesc}
              </p>
            </div>
            <div className="flex-1 relative">
              <AnalyticsMockup />
            </div>
          </div>

          {/* Module 5: Direct Booking Engine */}
          <div className="md:col-span-12 glass-feature p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] flex flex-col lg:flex-row gap-8 sm:gap-10 group items-center hover:-translate-y-1 transition-all duration-300">
            <div className="lg:w-1/2 space-y-4 sm:space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 bg-emerald-100 text-emerald-700 text-[10px] sm:text-[11px] font-extrabold rounded-full uppercase tracking-wider">
                {t.features.directBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                {t.features.directTitle}
              </h3>
              <p className="text-[#414755] font-body-lg leading-relaxed text-sm sm:text-base">
                {t.features.directDesc}
              </p>
              <div className="flex flex-wrap gap-4 sm:gap-6">
                <div className="flex items-center gap-2 text-[#006a3c] font-bold text-xs sm:text-sm">
                  <span className="material-symbols-outlined text-[18px] sm:text-[20px] shrink-0">verified</span>
                  Mobile First Checkout
                </div>
                <div className="flex items-center gap-2 text-[#006a3c] font-bold text-xs sm:text-sm">
                  <span className="material-symbols-outlined text-[18px] sm:text-[20px] shrink-0">verified</span>
                  20+ Payment Gateways
                </div>
              </div>
            </div>

            {/* Interactive Booking Widget Simulator */}
            <div className="lg:w-1/2 w-full glass p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl border-slate-200 shadow-sm bg-white/50">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200/80 w-full">
                <div className="h-9 sm:h-10 bg-slate-50 border-b border-slate-100 flex items-center px-3 sm:px-4 justify-between gap-2">
                  <div className="flex gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-slate-500 font-bold truncate max-w-[170px] sm:max-w-none">
                    zleeper.booking.com/my-hotel
                  </div>
                  <div className="w-4 shrink-0"></div>
                </div>
                <div className="p-4 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Check-in
                      </label>
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Check-out
                      </label>
                      <input
                        type="date"
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenBookingModal(checkInDate, checkOutDate)}
                    className="w-full py-3.5 sm:py-4 bg-[#0058bc] text-white rounded-xl font-bold text-xs sm:text-sm shadow-lg shadow-[#0058bc]/20 hover:bg-[#004493] active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">lock</span>
                    Complete Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
