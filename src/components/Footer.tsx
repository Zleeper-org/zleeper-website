import React from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { useLanguage } from '../context/LanguageContext';
import { useSiteCopy } from '../i18n';
import { fill } from '../home/copy';
import { Koala } from '../home/ui';
import { cookieCopy } from '../consent/CookieBanner';
import { openCookieSettings } from '../consent/consent';

interface FooterProps {
  setActiveNav: (nav: string) => void;
  onOpenTrialModal: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onOpenBlog?: () => void;
  onOpenTop5OtasArticle?: () => void;
  onOpenPmsVsCmArticle?: () => void;
  onOpenBenefitsArticle?: () => void;
  onOpenHowItWorksArticle?: () => void;
  onOpenWhatIsArticle?: () => void;
  onOpenWhyUseArticle?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveNav,
  onOpenTrialModal,
  onOpenPrivacy,
  onOpenTerms,
  onOpenBlog,
  onOpenTop5OtasArticle,
  onOpenPmsVsCmArticle,
  onOpenBenefitsArticle,
  onOpenHowItWorksArticle,
  onOpenWhatIsArticle,
  onOpenWhyUseArticle,
}) => {
  const { t, currentLang } = useLanguage();
  const go = (fn?: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (fn) fn();
    else if (onOpenBlog) onOpenBlog();
  };
  const link = 'text-white/70 hover:text-zmoon transition-colors font-semibold';
  const heading = 'inline-block bg-white text-ink rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.14em] mb-5';

  const F = useSiteCopy().footer;
  const guides: Array<[string, string, (() => void) | undefined]> = [
    ['/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/', F.articles[0], onOpenTop5OtasArticle],
    ['/blog/hotel-channel-manager-vs-pms/', F.articles[1], onOpenPmsVsCmArticle],
    ['/blog/benefits-of-hotel-channel-manager/', F.articles[2], onOpenBenefitsArticle],
    ['/blog/how-does-a-hotel-channel-manager-work/', F.articles[3], onOpenHowItWorksArticle],
    ['/blog/what-is-a-hotel-channel-manager/', F.articles[4], onOpenWhatIsArticle],
    ['/blog/why-use-hotel-channel-manager/', F.articles[5], onOpenWhyUseArticle],
  ];

  return (
    <footer className="relative bg-ink stars-bg text-white pt-16 sm:pt-20 pb-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Closing call to action */}
        <div className="relative bg-zmoon rounded-3xl stk-lg p-6 sm:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between" style={{ boxShadow: '7px 7px 0 #1f7aff' }}>
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="hidden sm:flex w-20 h-20 rounded-2xl bg-white stk items-center justify-center shrink-0 -rotate-3">
              <Koala mood="sleepy" className="w-16 h-16" />
            </span>
            <p className="font-display font-extrabold text-ink text-[26px] sm:text-[36px] leading-tight max-w-[620px]">{t.footer.tagline}</p>
          </div>
          <button onClick={onOpenTrialModal} className="stk-btn shrink-0 bg-ink text-white rounded-xl px-6 py-3.5 font-extrabold text-[15px] flex items-center justify-center gap-2">
            {t.nav.freeTrial}
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.2fr_1.1fr] gap-10 sm:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <ZleeperLogo className="w-11 h-11" />
              <span className="font-display text-[28px] tracking-tight font-extrabold text-white">Zleeper</span>
            </div>
            <a
              href="/connectivities"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav('connectivities');
              }}
              className="mt-6 inline-flex items-center gap-2 bg-zblue text-white border-2 border-white rounded-xl px-3 py-2 text-[13px] font-extrabold hover:bg-zsky transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">hub</span>
              {F.connectivities}
            </a>
          </div>

          {/* Modules */}
          <div>
            <p className={heading}>{t.footer.modules}</p>
            <nav className="flex flex-col gap-3 text-[14.5px]">
              {F.modules.map((m) => (
                <a key={m} href="#features" onClick={() => setActiveNav('features')} className={link}>
                  {m}
                </a>
              ))}
            </nav>
          </div>

          {/* Guides */}
          <div>
            <a href="/blog/" onClick={go(onOpenBlog)} className={`${heading} hover:bg-zmoon transition-colors`}>
              {fill(F.blogHub, { n: 6 })}
            </a>
            <nav className="flex flex-col gap-2.5 text-[13.5px]">
              {guides.map(([href, label, fn]) => (
                <a key={href} href={href} onClick={go(fn)} className={`${link} flex items-center gap-1`}>
                  {label}
                  <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Company & contact */}
          <div>
            <p className={heading}>{t.footer.company}</p>
            <nav className="flex flex-col gap-3 text-[14.5px]">
              <a href="#case-studies" onClick={() => setActiveNav('case-studies')} className={link}>{t.nav.caseStudies}</a>
              <a href="#pricing" onClick={() => setActiveNav('pricing')} className={link}>{t.nav.pricing}</a>
              <a href="#demo" onClick={() => setActiveNav('demo')} className={link}>{t.nav.demo}</a>
              {onOpenPrivacy && (
                <button onClick={onOpenPrivacy} className={`${link} text-left flex items-center gap-1`}>
                  {F.privacy}
                  <span className="material-symbols-outlined text-[15px]">shield</span>
                </button>
              )}
              {onOpenTerms && (
                <button onClick={onOpenTerms} className={`${link} text-left`}>
                  {F.terms}
                </button>
              )}
              <button onClick={openCookieSettings} className={`${link} text-left`}>
                {cookieCopy(currentLang).settings}
              </button>
            </nav>

            <p className={`${heading} mt-8`}>{t.footer.contact}</p>
            <div className="flex flex-col gap-3 text-[14px] text-white/80 font-semibold">
              <a href="mailto:sales@zleeperglobal.com" className="flex items-center gap-2.5 hover:text-zmoon transition-colors break-all">
                <span className="material-symbols-outlined text-zmoon text-[19px] shrink-0">mail</span>
                sales@zleeperglobal.com
              </a>
              <a href="tel:+61411390244" className="flex items-center gap-2.5 hover:text-zmoon transition-colors">
                <span className="material-symbols-outlined text-zmoon text-[19px] shrink-0">call</span>
                +61 411 390 244 <span className="text-[11px] font-extrabold bg-white/15 rounded px-1">AU</span>
              </a>
              <a href="tel:+6285121361998" className="flex items-center gap-2.5 hover:text-zmoon transition-colors">
                <span className="material-symbols-outlined text-zmoon text-[19px] shrink-0">call</span>
                +62 851 2136 1998 <span className="text-[11px] font-extrabold bg-white/15 rounded px-1">ID</span>
              </a>
              <span className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-zmoon text-[19px] shrink-0">location_on</span>
                Sydney, NSW, Australia
              </span>
            </div>
          </div>
        </div>

        {/* Left-aligned: the chat button floats bottom right. */}
        <div className="mt-14 pt-6 border-t-2 border-dashed border-white/15 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-8 gap-y-3 text-[12.5px]">
          <p className="text-white/50 font-semibold">{t.footer.rights}</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {onOpenPrivacy && (
              <button onClick={onOpenPrivacy} className="text-white/60 hover:text-zmoon font-semibold underline underline-offset-4 transition-colors">
                {F.privacy}
              </button>
            )}
            {onOpenTerms && (
              <button onClick={onOpenTerms} className="text-white/60 hover:text-zmoon font-semibold underline underline-offset-4 transition-colors">
                {F.terms}
              </button>
            )}
            <button onClick={openCookieSettings} className="text-white/60 hover:text-zmoon font-semibold underline underline-offset-4 transition-colors">
              {cookieCopy(currentLang).settings}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
