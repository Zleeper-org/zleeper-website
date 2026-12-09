import React from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  setActiveNav: (nav: string) => void;
  onOpenTrialModal: () => void;
  onOpenPrivacy?: () => void;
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
  onOpenBlog,
  onOpenTop5OtasArticle,
  onOpenPmsVsCmArticle,
  onOpenBenefitsArticle,
  onOpenHowItWorksArticle,
  onOpenWhatIsArticle,
  onOpenWhyUseArticle,
}) => {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#0f172a] text-white pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <ZleeperLogo className="w-10 h-10 glow-neon" />
              <span className="font-headline-md text-2xl tracking-tight font-extrabold text-white">
                Zleeper
              </span>
            </div>
            <p className="text-white/50 font-body-sm leading-relaxed max-w-[240px]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Modules Navigation */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#00d2ff]">
              {t.footer.modules}
            </h4>
            <nav className="flex flex-col gap-3.5 text-white/60 font-body-sm">
              <a
                href="/connectivities"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveNav('connectivities');
                }}
                className="hover:text-white transition-colors flex items-center gap-1.5 font-semibold text-white/90"
              >
                <span className="material-symbols-outlined text-[15px] text-[#00d2ff]">hub</span>
                <span>OTA &amp; Channel Connectivities</span>
              </a>
              <a
                href="#features"
                onClick={() => setActiveNav('features')}
                className="hover:text-white transition-colors"
              >
                Channel Manager
              </a>
              <a
                href="#features"
                onClick={() => setActiveNav('features')}
                className="hover:text-white transition-colors"
              >
                Front Office (PMS)
              </a>
              <a
                href="#features"
                onClick={() => setActiveNav('features')}
                className="hover:text-white transition-colors"
              >
                Business Analytics
              </a>
              <a
                href="#features"
                onClick={() => setActiveNav('features')}
                className="hover:text-white transition-colors"
              >
                Booking Engine
              </a>
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenBlog) onOpenBlog();
                }}
                className="text-white hover:text-[#00d2ff] font-bold transition-colors flex items-center gap-1 pt-1 border-t border-slate-800"
              >
                <span className="material-symbols-outlined text-[15px] text-[#00d2ff]">auto_stories</span>
                <span>Blog & Insights Hub (6 Guides)</span>
              </a>
              <a
                href="/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenTop5OtasArticle) onOpenTop5OtasArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="text-[#00d2ff] hover:underline font-semibold transition-colors flex items-center gap-1 text-xs"
              >
                <span>★ Sign Up for Top 5 OTAs (SEA & AU)</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
              <a
                href="/blog/hotel-channel-manager-vs-pms/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenPmsVsCmArticle) onOpenPmsVsCmArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="hover:text-white transition-colors flex items-center gap-1 text-xs text-white/90"
              >
                <span>• Channel Manager vs PMS</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
              <a
                href="/blog/benefits-of-hotel-channel-manager/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenBenefitsArticle) onOpenBenefitsArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="hover:text-white transition-colors flex items-center gap-1 text-xs text-white/90"
              >
                <span>• Benefits of Channel Manager</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
              <a
                href="/blog/how-does-a-hotel-channel-manager-work/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenHowItWorksArticle) onOpenHowItWorksArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="hover:text-white transition-colors flex items-center gap-1 text-xs text-white/90"
              >
                <span>• How Channel Manager Works</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
              <a
                href="/blog/what-is-a-hotel-channel-manager/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenWhatIsArticle) onOpenWhatIsArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="hover:text-white transition-colors flex items-center gap-1 text-xs text-white/80"
              >
                <span>• What is a Channel Manager?</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
              <a
                href="/blog/why-use-hotel-channel-manager/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenWhyUseArticle) onOpenWhyUseArticle();
                  else if (onOpenBlog) onOpenBlog();
                }}
                className="hover:text-white transition-colors flex items-center gap-1 text-xs text-white/70"
              >
                <span>• 10 Reasons to Choose Zleeper</span>
                <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
              </a>
            </nav>
          </div>

          {/* Company Links */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#00d2ff]">
              {t.footer.company}
            </h4>
            <nav className="flex flex-col gap-3.5 text-white/60 font-body-sm">
              <a
                href="#case-studies"
                onClick={() => setActiveNav('case-studies')}
                className="hover:text-white transition-colors"
              >
                {t.nav.caseStudies}
              </a>
              <a href="#pricing" onClick={() => setActiveNav('pricing')} className="hover:text-white transition-colors">
                {t.nav.pricing}
              </a>
              <a href="#demo" onClick={() => setActiveNav('demo')} className="hover:text-white transition-colors">
                {t.nav.demo}
              </a>
              {onOpenBlog && (
                <a
                  href="/blog/why-use-hotel-channel-manager/"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBlog();
                  }}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Blog & Insights</span>
                  <span className="text-[9px] bg-blue-600/60 text-white px-1.5 py-0.5 rounded font-bold uppercase">
                    New
                  </span>
                </a>
              )}
              <button onClick={onOpenTrialModal} className="text-left hover:text-white transition-colors">
                {t.nav.freeTrial}
              </button>
              {onOpenPrivacy && (
                <button onClick={onOpenPrivacy} className="text-left text-[#00d2ff] hover:underline font-semibold transition-colors flex items-center gap-1">
                  <span>Privacy Policy</span>
                  <span className="material-symbols-outlined text-[14px]">shield</span>
                </button>
              )}
            </nav>
          </div>

          {/* Connect Details */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#00d2ff]">
              {t.footer.contact}
            </h4>
            <div className="flex flex-col gap-4 text-white/70 font-body-sm">
              <a
                href="mailto:sales@zleeperglobal.com"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <span className="material-symbols-outlined text-[#00d2ff] text-[20px] shrink-0 mt-0.5">mail</span>
                <span className="break-all group-hover:underline">sales@zleeperglobal.com</span>
              </a>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#00d2ff] text-[20px] shrink-0 mt-0.5">call</span>
                <div className="flex flex-col gap-1">
                  <a href="tel:+61411390244" className="hover:text-white transition-colors">
                    +61 411 390 244 <span className="text-[#00d2ff] font-bold text-xs">(AU)</span>
                  </a>
                  <a href="tel:+6285121361998" className="hover:text-white transition-colors">
                    +62 851 2136 1998 <span className="text-[#00d2ff] font-bold text-xs">(ID)</span>
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#00d2ff] text-[20px] shrink-0 mt-0.5">location_on</span>
                <span>Sydney, NSW, Australia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p className="text-white/40 text-[12px] font-medium">
              {t.footer.rights}
            </p>
            {onOpenPrivacy && (
              <button
                onClick={onOpenPrivacy}
                className="text-white/60 hover:text-[#00d2ff] text-[12px] font-semibold underline underline-offset-4 transition-colors"
              >
                Privacy Policy
              </button>
            )}
          </div>
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer text-white/70 hover:text-white">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.411 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.341-3.369-1.341-.454-1.152-1.11-1.459-1.11-1.459-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </div>
            <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer text-white/70 hover:text-white">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
