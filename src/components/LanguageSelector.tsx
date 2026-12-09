import React, { useState, useEffect, useRef } from 'react';
import { SUPPORTED_LANGUAGES, applyGoogleTranslateLanguage } from '../utils/locationLanguage';
import { useLanguage } from '../context/LanguageContext';
import { useSiteCopy } from '../i18n';

interface LanguageSelectorProps {
  className?: string;
  isMobile?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ className = '', isMobile = false }) => {
  const { currentLang, setLanguage, countryName } = useLanguage();
  const S = useSiteCopy();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Close dropdown on outside click
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLanguage = (langCode: string) => {
    setLanguage(langCode);
    setIsOpen(false);
  };

  const currentObj = SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
          isOpen
            ? 'bg-[#0058bc]/10 border-[#0058bc] text-[#0058bc]'
            : 'bg-white/80 border-gray-200 hover:border-gray-300 text-[#0f172a] hover:bg-white shadow-sm'
        }`}
        title={`Current Language: ${currentObj.name}`}
      >
        <span className="text-base leading-none">{currentObj.flag}</span>
        <span className="uppercase text-[11px] tracking-wider font-extrabold">{currentObj.code.split('-')[0]}</span>
        <span
          className="material-symbols-outlined text-[16px] text-gray-500 transition-transform duration-200"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          expand_more
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute z-50 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2.5 animate-in fade-in zoom-in-95 duration-150 ${
            isMobile ? 'left-0 right-0 w-full min-w-[240px]' : 'right-0 w-64'
          }`}
        >
          {/* Header info / Auto-location notice */}
          {countryName && (
            <div className="mb-2 p-2 bg-[#0058bc]/5 rounded-xl border border-[#0058bc]/10 flex items-start gap-2 text-[11px] text-[#0058bc] font-medium">
              <span className="material-symbols-outlined text-sm shrink-0 mt-0.5">location_on</span>
              <div>
                {S.lang.detected} <strong className="font-bold">{countryName}</strong>
              </div>
            </div>
          )}

          <div className="text-[10px] uppercase font-extrabold tracking-widest text-gray-400 px-2 py-1 flex items-center justify-between">
            <span>{S.lang.title}</span>
            <span className="material-symbols-outlined text-xs">translate</span>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-0.5 pr-1 mt-1 scrollbar-thin">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  type="button"
                  key={lang.code}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0058bc] text-white font-bold shadow-md'
                      : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </div>
                  {isSelected && <span className="material-symbols-outlined text-sm">check</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
