import React, { useState, useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';
import { useSiteCopy } from '../i18n';
import { fill } from '../home/copy';

interface HeaderProps {
  onOpenTrialModal: () => void;
  onOpenSignUpModal?: () => void;
  onOpenLoginModal: () => void;
  onOpenBlog?: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenTrialModal,
  onOpenSignUpModal,
  onOpenLoginModal,
  onOpenBlog,
  activeNav,
  setActiveNav,
}) => {
  const { t } = useLanguage();
  const S = useSiteCopy();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveNav(id);
    setMobileMenuOpen(false);
    if (id === 'connectivities') {
      if (window.location.pathname !== '/connectivities') {
        window.history.pushState({}, '', '/connectivities');
      }
      setTimeout(() => {
        const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 30);
      return;
    }

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setTimeout(() => {
      if (id === 'case-studies') {
        const el = document.getElementById('case-studies-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 30);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-3 sm:py-4'}`}>
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 md:px-8">
        <div className="bg-white rounded-2xl stk h-14 sm:h-16 px-3.5 sm:px-6 flex items-center justify-between transition-all">
          {/* Logo & Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none"
          >
            <ZleeperLogo className="w-8 h-8 sm:w-9 sm:h-9 transition-transform group-hover:scale-105" />
            <span className="font-display text-[21px] sm:text-[25px] font-extrabold text-ink tracking-tight">Zleeper</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'connectivities' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="/connectivities"
              onClick={(e) => handleNavClick(e, 'connectivities')}
            >
              {t.nav.connectivities || 'Connectivities'}
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'features' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="#features"
              onClick={(e) => handleNavClick(e, 'features')}
            >
              {t.nav.features}
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'zleepi' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="#zleepi"
              onClick={(e) => handleNavClick(e, 'zleepi')}
            >
              Zleepi AI
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'pricing' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="#pricing"
              onClick={(e) => handleNavClick(e, 'pricing')}
            >
              {t.nav.pricing}
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'case-studies' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="#case-studies"
              onClick={(e) => handleNavClick(e, 'case-studies')}
            >
              {t.nav.caseStudies}
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'faq' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
            >
              {t.nav.faq}
            </a>
            <a
              className={`text-label-md font-bold transition-colors ${activeNav === 'blog' ? 'text-[#0058bc]' : 'text-[#414755] hover:text-[#0058bc]'}`}
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenBlog) onOpenBlog();
              }}
            >
              {S.header.blog}
            </a>
          </nav>

          {/* Actions & Language Selector */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector (Top Right) */}
            <LanguageSelector />

            <a
              href="https://crs.zleeperglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-3.5 py-2 text-label-md font-bold text-[#414755] hover:text-[#0058bc] transition-colors rounded-xl hover:bg-white/50 items-center justify-center"
            >
              {t.nav.login}
            </a>
            <button
              id="header-signup-btn"
              onClick={onOpenSignUpModal || onOpenTrialModal}
              className="hidden sm:inline-flex px-5 py-2 bg-zmoon text-ink rounded-xl text-label-md font-extrabold stk-btn cursor-pointer items-center justify-center"
            >
              {t.nav.signUp || 'Sign Up'}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#0f172a] hover:text-[#0058bc] rounded-lg"
              aria-label={S.header.menu}
            >
              <span className="material-symbols-outlined text-[28px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-6 bg-white stk rounded-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="/connectivities"
              onClick={(e) => handleNavClick(e, 'connectivities')}
            >
              {t.nav.connectivities || 'Connectivities'}
            </a>
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="#features"
              onClick={(e) => handleNavClick(e, 'features')}
            >
              {t.nav.features}
            </a>
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="#zleepi"
              onClick={(e) => handleNavClick(e, 'zleepi')}
            >
              Zleepi AI
            </a>
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="#pricing"
              onClick={(e) => handleNavClick(e, 'pricing')}
            >
              {t.nav.pricing}
            </a>
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="#case-studies"
              onClick={(e) => handleNavClick(e, 'case-studies')}
            >
              {t.nav.caseStudies}
            </a>
            <a
              className="text-label-md font-bold text-[#414755] hover:text-[#0058bc] py-2 border-b border-gray-100"
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
            >
              {t.nav.faq}
            </a>
            <a
              className="text-label-md font-bold text-[#0058bc] py-2 border-b border-gray-100 flex items-center justify-between"
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (onOpenBlog) onOpenBlog();
              }}
            >
              <span>{S.header.blog}</span>
              <span className="text-[10px] bg-[#0058bc]/10 px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wide">
                {fill(S.header.guides, { n: 6 })}
              </span>
            </a>
            <div className="py-2 border-b border-gray-100 flex items-center justify-between">
              <span className="text-label-md font-bold text-[#414755]">{S.header.language}</span>
              <LanguageSelector isMobile={true} />
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <a
                href="https://crs.zleeperglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 text-center text-label-md font-bold text-[#414755] bg-gray-100 rounded-xl hover:bg-gray-200 block"
              >
                {t.nav.login}
              </a>
              <button
                id="mobile-header-signup-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenSignUpModal) onOpenSignUpModal();
                  else onOpenTrialModal();
                }}
                className="w-full py-3 text-center text-label-md font-extrabold text-ink bg-zmoon rounded-xl stk-btn cursor-pointer"
              >
                {t.nav.signUp || 'Sign Up'}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
