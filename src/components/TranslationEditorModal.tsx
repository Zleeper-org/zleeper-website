import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../utils/locationLanguage';

export const TranslationEditorModal: React.FC = () => {
  const {
    currentLang,
    setLanguage,
    t,
    isEditorOpen,
    closeEditor,
    updateTranslation,
    resetTranslations,
  } = useLanguage();

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeSubSection, setActiveSubSection] = useState<string>('ota');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  if (!isEditorOpen) return null;

  const sections = Object.keys(t).filter((key) => typeof (t as any)[key] === 'object');

  const rawSectionData = (t as any)[activeSection] || {};
  const isNestedSection =
    activeSection === 'connectivity' ||
    (typeof rawSectionData === 'object' &&
      rawSectionData !== null &&
      !Array.isArray(rawSectionData) &&
      Object.values(rawSectionData).some((v) => typeof v === 'object' && v !== null && !Array.isArray(v)));

  const subSections = isNestedSection
    ? Object.keys(rawSectionData).filter((k) => typeof rawSectionData[k] === 'object' && rawSectionData[k] !== null)
    : [];

  const currentSectionData = isNestedSection
    ? (rawSectionData[activeSubSection] || rawSectionData[subSections[0]] || {})
    : rawSectionData;

  const handleFieldChange = (key: string, val: string) => {
    if (isNestedSection) {
      const actualSub = activeSubSection in rawSectionData ? activeSubSection : subSections[0];
      updateTranslation(activeSection, key, val, actualSub);
    } else {
      updateTranslation(activeSection, key, val);
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(t, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `zleeper-translations-${currentLang}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || {
    flag: '🌐',
    name: currentLang.toUpperCase(),
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-100">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#0058bc] rounded-2xl flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-white text-[22px]">edit_note</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-white">Visual Content & Translation Editor</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  Live Preview
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Edit text and copy directly. Changes reflect immediately on the landing page.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language switch inside editor */}
            <select
              value={currentLang}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-800 text-slate-200 text-xs font-bold px-3 py-2 rounded-xl border border-slate-700 outline-none focus:ring-2 focus:ring-[#0058bc]"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>

            <button
              onClick={closeEditor}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>
        </div>

        {/* Saved Toast Bar */}
        {savedNotice && (
          <div className="bg-emerald-50 text-emerald-800 text-xs font-bold px-6 py-2 flex items-center gap-2 border-b border-emerald-200 animate-in fade-in duration-150">
            <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
            Changes saved to browser local storage &amp; preview updated!
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50">
          {/* Section Selector Sidebar */}
          <div className="w-full md:w-60 bg-white border-r border-slate-200/80 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0">
            <div className="hidden md:block px-3 py-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              Sections
            </div>
            {sections.map((sec) => {
              const isActive = activeSection === sec;
              return (
                <button
                  key={sec}
                  onClick={() => setActiveSection(sec)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all flex items-center justify-between shrink-0 capitalize ${
                    isActive
                      ? 'bg-[#0058bc] text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{sec}</span>
                  <span className={`material-symbols-outlined text-[16px] ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    chevron_right
                  </span>
                </button>
              );
            })}
          </div>

          {/* Key-Value Inputs */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 capitalize">
                  Editing "{activeSection}" {isNestedSection ? `(${activeSubSection})` : ''} Copy ({currentLangObj.flag} {currentLangObj.name})
                </h3>
                <p className="text-xs text-slate-500">Modify the fields below to customize content for this section.</p>
              </div>

              {/* Search filter */}
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Filter fields..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 outline-none focus:border-[#0058bc] w-full sm:w-48"
                />
              </div>
            </div>

            {/* Nested Sub-Section Tabs (if applicable, e.g. connectivity) */}
            {isNestedSection && subSections.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/80">
                {subSections.map((subKey) => {
                  const isSubActive = (activeSubSection in rawSectionData ? activeSubSection : subSections[0]) === subKey;
                  const labelMap: Record<string, string> = {
                    ota: 'OTA Channels',
                    wholesaler: 'Wholesalers & Bedbanks',
                    bookingEngine: 'Booking Engines',
                    metasearch: 'Metasearch Channels',
                    gds: 'GDS Gateways',
                  };
                  const displayLabel = labelMap[subKey] || subKey;

                  return (
                    <button
                      key={subKey}
                      onClick={() => setActiveSubSection(subKey)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        isSubActive
                          ? 'bg-white text-[#0058bc] shadow-xs border border-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {displayLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="grid gap-4">
              {Object.keys(currentSectionData).map((fieldKey) => {
                const val = currentSectionData[fieldKey];

                if (Array.isArray(val)) {
                  // If array (e.g. items or coreFeatures or reviews)
                  return (
                    <div key={fieldKey} className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                      <label className="text-xs font-extrabold text-[#0058bc] uppercase tracking-wider block mb-2">
                        {fieldKey} (Array of {val.length} items)
                      </label>
                      <p className="text-xs text-slate-500 italic">
                        Array editing is handled automatically. Switch languages or reset to customize array content.
                      </p>
                    </div>
                  );
                }

                if (typeof val !== 'string') return null;

                if (searchTerm && !fieldKey.toLowerCase().includes(searchTerm.toLowerCase()) && !val.toLowerCase().includes(searchTerm.toLowerCase())) {
                  return null;
                }

                const isLongText = val.length > 60 || val.includes('\n');

                return (
                  <div key={fieldKey} className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col gap-1.5 focus-within:border-[#0058bc] transition-all">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                        {fieldKey}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {val.length} chars
                      </span>
                    </div>

                    {isLongText ? (
                      <textarea
                        rows={3}
                        value={val}
                        onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 outline-none focus:bg-white focus:border-[#0058bc] transition-all"
                      />
                    ) : (
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 outline-none focus:bg-white focus:border-[#0058bc] transition-all"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              if (confirm(`Reset overrides for language "${currentLang}" back to default?`)) {
                resetTranslations();
              }
            }}
            className="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl border border-red-200 transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">restart_alt</span>
            Reset Defaults
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5"
              title="Download language dictionary JSON"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              Export JSON
            </button>

            <button
              onClick={closeEditor}
              className="px-6 py-2 bg-[#0058bc] text-white text-xs font-extrabold rounded-xl hover:bg-[#004493] transition-all shadow-md glow-primary"
            >
              Done &amp; Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
