import React from 'react';
import { OTAChannel } from '../data/otaChannels';

interface OTALogoProps {
  ota: OTAChannel;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  className?: string;
}

export const OTALogo: React.FC<OTALogoProps> = ({
  ota,
  size = 'md',
  showName = true,
  className = '',
}) => {
  // Dimension styles
  const iconBoxSize = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const symbolSize = size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-[22px]' : 'text-[18px]';
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg font-black' : 'text-sm sm:text-base font-extrabold';

  // Specific high-fidelity brand SVGs for major OTAs
  const renderBrandSvg = () => {
    switch (ota.id) {
      case 'booking-com':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#003580] text-white rounded-lg font-black font-sans tracking-tight text-[11px] select-none">
            <span className="text-[#00d2ff]">B.</span>
          </div>
        );

      case 'airbnb':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF5A5F] text-white rounded-lg">
            <svg viewBox="0 0 32 32" className="w-4 h-4 fill-white">
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533.991 6.86 13.882c2.193 4.437 1.624 8.798-1.528 11.66-2.584 2.348-6.196 2.448-9.02.668l-.669-.452-.927-.723-.927.723c-2.613 1.641-6.046 1.637-8.627-.512-3.327-2.77-4.043-7.143-1.921-11.688l7.207-14.569c1.288-2.306 2.743-3.249 4.751-3.249h.517zm0 2.5c-1.127 0-2.115.654-3.082 2.387l-.427.81-7.126 14.407c-1.748 3.743-1.192 7.158 1.455 9.362 1.996 1.662 4.698 1.667 6.753.332l1.64-1.28 1.787 1.394c2.203 1.39 4.962 1.277 6.994-.57 2.456-2.229 2.898-5.594 1.139-9.155l-.358-.697-6.848-13.858c-.967-1.733-1.955-2.387-3.082-2.387h-.845zm0 11.25a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5zm0 2.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5z" />
            </svg>
          </div>
        );

      case 'agoda':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#1070e0] text-white rounded-lg font-bold text-[10px] tracking-tight">
            <span className="text-[#00D47E] font-black">a</span>
            <span className="text-white">g</span>
            <span className="text-[#FFB800]">o</span>
            <span className="text-[#FF5A5F]">d</span>
            <span className="text-white">a</span>
          </div>
        );

      case 'expedia':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#00256B] text-[#FFD200] rounded-lg">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
        );

      case 'traveloka':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#007CE8] text-white rounded-lg">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5v-3.5h-2v3.5l-3.5-2 1-3.5L5 9.5l4-1 1-3.5 2 3.5 4 1-3.5 1.5 1 3.5-2.5 2z" />
            </svg>
          </div>
        );

      case 'tiket':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#0064D2] text-[#FFD200] rounded-lg font-black text-[11px]">
            <span>t<span className="text-[#FFD200]">.</span></span>
          </div>
        );

      case 'trip-com':
      case 'trip-com-old':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#2577E3] text-white rounded-lg font-bold text-[10px]">
            <span>Trip</span>
          </div>
        );

      case 'vrbo':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#1C3C6B] text-white rounded-lg font-black text-[10px] tracking-tighter">
            <span>Vrbo</span>
          </div>
        );

      case 'klook':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF5722] text-white rounded-lg font-black text-[11px]">
            <span>K!</span>
          </div>
        );

      case 'hostelworld':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF6060] text-white rounded-lg font-black text-[10px]">
            <span>HW</span>
          </div>
        );

      case 'air-asia':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#ED1B24] text-white rounded-lg font-black text-[9px]">
            <span>AirAsia</span>
          </div>
        );

      case 'qantas-jetstar':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#E0001B] text-white rounded-lg font-black text-[9px]">
            <span>Qantas</span>
          </div>
        );

      case 'rakuten-travel':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#BF0000] text-white rounded-lg font-black text-[10px]">
            <span>R</span>
          </div>
        );

      case 'cleartrip':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#F37023] text-white rounded-lg font-black text-[10px]">
            <span>CT</span>
          </div>
        );

      case 'despegar':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#6C5CE7] text-white rounded-lg font-black text-[10px]">
            <span>D.</span>
          </div>
        );

      case 'check-24':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#004990] text-[#FFD200] rounded-lg font-black text-[9px]">
            <span>C24</span>
          </div>
        );

      case 'fliggy':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF5722] text-white rounded-lg font-black text-[10px]">
            <span>飞</span>
          </div>
        );

      case 'meituan':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FFC107] text-[#333] rounded-lg font-black text-[10px]">
            <span>美</span>
          </div>
        );

      case 'goibibo':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#EC5B24] text-white rounded-lg font-black text-[10px]">
            <span>go</span>
          </div>
        );

      case 'hoteltonight':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#3D348B] text-white rounded-lg font-bold text-[10px]">
            <span>HT</span>
          </div>
        );

      case 'lastminute-com':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF0055] text-white rounded-lg font-black text-[9px]">
            <span>lm</span>
          </div>
        );

      case 'bedandbreakfast-eu':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#E05A47] text-white rounded-lg font-bold text-[10px]">
            <span>B&B</span>
          </div>
        );

      case 'hopper-hotels':
        return (
          <div className="flex items-center justify-center w-full h-full bg-[#FF6F59] text-white rounded-lg font-black text-[10px]">
            <span>Hp</span>
          </div>
        );

      default:
        return null;
    }
  };

  const brandSvg = ota.hasBrandLogo ? renderBrandSvg() : null;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`${iconBoxSize} rounded-lg flex items-center justify-center shrink-0 shadow-2xs overflow-hidden transition-transform`}
        style={{
          backgroundColor: brandSvg ? 'transparent' : `${ota.color}15`,
          color: ota.color,
          border: brandSvg ? 'none' : `1px solid ${ota.color}30`,
        }}
      >
        {brandSvg ? (
          brandSvg
        ) : (
          <span className={`material-symbols-outlined ${symbolSize}`}>{ota.icon}</span>
        )}
      </div>

      {showName && (
        <span className={`${textSize} text-[#0f172a] whitespace-nowrap tracking-tight`}>
          {ota.name}
        </span>
      )}
    </div>
  );
};
