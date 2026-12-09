import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const MigrationBanner: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-8 bg-[#0058bc]/5 border-y border-[#0058bc]/10 relative z-10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-16 text-center sm:text-left text-xs sm:text-sm font-bold text-[#0f172a]">
        <div className="flex items-center gap-2.5 hover:text-[#0058bc] transition-colors">
          <span className="material-symbols-outlined text-[#0058bc] text-[20px] sm:text-[24px]">support_agent</span>
          <span>{t.migration.dataMigration}</span>
        </div>
        <div className="flex items-center gap-2.5 hover:text-[#0058bc] transition-colors">
          <span className="material-symbols-outlined text-[#0058bc] text-[20px] sm:text-[24px]">forum</span>
          <span>{t.migration.liveSupport}</span>
        </div>
        <div className="flex items-center gap-2.5 hover:text-[#0058bc] transition-colors">
          <span className="material-symbols-outlined text-[#0058bc] text-[20px] sm:text-[24px]">bolt</span>
          <span>{t.migration.setupTime}</span>
        </div>
      </div>
    </section>
  );
};
