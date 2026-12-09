import React, { useEffect, useState } from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { trackPaymentSuccessEvent } from '../utils/metaPixel';
import { useLocale } from '../i18n';

interface PaymentSuccessPageProps {
  onBackToHome: () => void;
}

export const PaymentSuccessPage: React.FC<PaymentSuccessPageProps> = ({ onBackToHome }) => {
  const locale = useLocale();
  const [paramsData, setParamsData] = useState<{
    property: string;
    propertyType: 'hotel' | 'villa';
    rooms: string;
    monthlyTotal: string;
    sessionId?: string;
    isDemo: boolean;
  }>({
    property: 'Your Property',
    propertyType: 'hotel',
    rooms: '4',
    monthlyTotal: '20',
    isDemo: false,
  });

  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    // 1. Update Document Title for SEO and Browser Tab
    document.title = 'Payment Setup Complete | 14-Day Free Trial Activated | Zleeper';

    // 2. Parse Query Parameters from URL
    const searchParams = new URLSearchParams(window.location.search);
    const rawProperty = searchParams.get('property') || searchParams.get('name');
    const property = rawProperty ? decodeURIComponent(rawProperty) : 'Your Property';
    const propertyType = searchParams.get('property_type') === 'villa' ? 'villa' : 'hotel';
    const rooms = searchParams.get('rooms') || (propertyType === 'villa' ? '2' : '4');
    const rawMonthly = searchParams.get('monthly_total') || searchParams.get('amount');
    
    // Calculate fallback if missing
    const roomCount = Number(rooms) || (propertyType === 'villa' ? 2 : 4);
    const defaultMonthly = propertyType === 'villa'
      ? (roomCount <= 2 ? 14 : 14 + (roomCount - 2) * 7)
      : (roomCount <= 4 ? 20 : 20 + (roomCount - 4) * 5);
    const monthlyTotal = rawMonthly || String(defaultMonthly);
    const sessionId = searchParams.get('session_id') || undefined;
    const isDemo = searchParams.get('demo') === 'true';

    setParamsData({
      property,
      propertyType,
      rooms,
      monthlyTotal,
      sessionId,
      isDemo,
    });

    // 3. Fire Meta Pixel & CAPI Tracking on this URL for custom conversion & event matching
    trackPaymentSuccessEvent({
      propertyName: property,
      rooms: Number(rooms) || 4,
      monthlyTotal: Number(monthlyTotal) || 20,
      currency: 'USD',
      sessionId,
    });

    // Scroll to top
    window.scrollTo(0, 0);
  }, []);

  const getTrialEndDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleCopySupport = () => {
    navigator.clipboard.writeText('sales@zleeperglobal.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080d1a] via-[#0b1329] to-[#0f172a] text-white flex flex-col justify-between selection:bg-[#0058bc] selection:text-white">
      {/* Top Navigation Bar */}
      <header className="border-b border-white/10 bg-[#080d1a]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div
            onClick={onBackToHome}
            className="cursor-pointer flex items-center gap-2 group"
          >
            <ZleeperLogo className="h-8 w-auto text-white" />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/80 hover:text-white px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              <span className="hidden sm:inline">Return to Homepage</span>
              <span className="sm:hidden">Home</span>
            </button>
            <a
              href="https://crs.zleeperglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white px-4 py-2 rounded-xl bg-[#0058bc] hover:bg-[#00d2ff] hover:text-[#080d1a] transition-all shadow-md cursor-pointer"
            >
              <span>CRS Login Portal</span>
              <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Success Container */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full flex-1 flex flex-col justify-center">
        <div className="bg-[#0f1b38]/90 border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden space-y-6">
          {/* Background Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#0058bc]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#00D47E]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Header & Status Indicator */}
          <div className="text-center space-y-3 relative z-10">
            <div className="w-20 h-20 bg-gradient-to-tr from-[#00D47E]/20 to-[#00d2ff]/20 text-[#00D47E] rounded-full flex items-center justify-center mx-auto border border-[#00D47E]/40 shadow-[0_0_40px_rgba(0,212,126,0.3)] animate-in zoom-in-50 duration-300">
              <span className="material-symbols-outlined text-[44px]">verified</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00D47E]/15 border border-[#00D47E]/30 rounded-full text-[#00D47E] text-xs font-extrabold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">celebration</span>
              <span>14-Day Free Trial Activated</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Payment Setup Complete!
            </h1>

            <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Your 14-day free trial has been successfully registered for{' '}
              <strong className="text-white font-bold">{paramsData.property}</strong> ({paramsData.rooms} {paramsData.rooms === '1' ? 'unit' : 'units'}, {paramsData.propertyType === 'villa' ? 'Villa' : 'Hotel'}).
            </p>
          </div>

          {/* CRUCIAL NOTICE: CRS CREDENTIALS DISPATCH WITHIN 24 BUSINESS HOURS */}
          <div className="relative z-10 bg-gradient-to-r from-[#0058bc]/25 via-[#0058bc]/15 to-[#00d2ff]/15 border-2 border-[#00d2ff]/50 p-5 sm:p-6 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center shrink-0 border border-[#00d2ff]/40">
                <span className="material-symbols-outlined text-[24px]">support_agent</span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-sm sm:text-base font-extrabold text-[#00d2ff] tracking-wide flex items-center gap-2">
                  <span>CRS Login Credentials Delivery</span>
                  <span className="px-2 py-0.5 bg-[#00d2ff]/20 text-[#00d2ff] text-[10px] font-bold rounded-md uppercase">
                    Important
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-white font-semibold leading-relaxed">
                  Zleeper Team will contact you within <span className="text-[#00d2ff] underline font-extrabold">24 business hours</span> to send the credentials for you to log in into the Centralized Reservation System (CRS).
                </p>
                <p className="text-[11px] sm:text-xs text-white/70 leading-normal">
                  Please monitor your email inbox and spam folder for an onboarding message containing your administrator account username, temporary access key, and property mapping instructions.
                </p>
              </div>
            </div>
          </div>

          {/* Property & Subscription Summary Card */}
          <div className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider">Property Account</span>
              <span className="text-sm font-extrabold text-white flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">
                  {paramsData.propertyType === 'villa' ? 'villa' : 'hotel'}
                </span>
                <span>{paramsData.property}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="bg-black/30 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between gap-1">
                <span className="text-white/60">Property Type & Inventory</span>
                <span className="text-sm font-extrabold text-[#00d2ff]">
                  {paramsData.propertyType === 'villa' ? 'Villa' : 'Hotel'} • {paramsData.rooms} {paramsData.rooms === '1' ? 'Room' : 'Rooms'}
                </span>
              </div>

              <div className="bg-black/30 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between gap-1">
                <span className="text-white/60">Charged Today (14-Day Trial)</span>
                <span className="text-sm font-extrabold text-[#00D47E]">$0.00 USD</span>
              </div>

              <div className="bg-black/30 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between gap-1">
                <span className="text-white/60">
                  {paramsData.propertyType === 'villa'
                    ? 'Monthly Rate (Villa: $14 base + $7/extra rm)'
                    : 'Monthly Rate (Hotel: $20 base + $5/extra rm)'}
                </span>
                <span className="text-sm font-extrabold text-white">${paramsData.monthlyTotal}.00 USD / month</span>
              </div>

              <div className="bg-black/30 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between gap-1">
                <span className="text-white/60">First Billing Date</span>
                <span className="text-sm font-extrabold text-white">{getTrialEndDate()}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-white/50 flex items-center gap-1.5 justify-center text-center">
              <span className="material-symbols-outlined text-xs text-[#00D47E]">lock</span>
              <span>14-day free trial active • No lock-in contracts • Cancel anytime in 1 click</span>
            </div>
          </div>

          {/* 3-Step Onboarding Roadmap */}
          <div className="relative z-10 space-y-3">
            <h3 className="text-xs font-bold text-white/60 uppercase tracking-wider text-center">
              What Happens Next?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[#00D47E] font-bold">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  <span>1. Setup Verified</span>
                </div>
                <p className="text-white/70 text-[11px] leading-relaxed">
                  Your property profile and subscription trial are registered on the secure cloud cluster.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-[#00d2ff]/30 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[#00d2ff] font-bold">
                  <span className="material-symbols-outlined text-base">mark_email_read</span>
                  <span>2. CRS Credentials</span>
                </div>
                <p className="text-white/70 text-[11px] leading-relaxed">
                  Our team sends your direct CRS login credentials to your email within 24 business hours.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-white font-bold">
                  <span className="material-symbols-outlined text-base">sync_alt</span>
                  <span>3. OTA Sync Go-Live</span>
                </div>
                <p className="text-white/70 text-[11px] leading-relaxed">
                  Connect Booking.com, Agoda, Airbnb, Expedia, and your direct booking engine with 0% commission.
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="relative z-10 pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                id="success-open-crs-btn"
                href="https://crs.zleeperglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 px-6 bg-gradient-to-r from-[#0058bc] to-[#00d2ff] hover:from-[#004bb0] hover:to-[#00bfe6] text-white font-extrabold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer shadow-[0_4px_25px_rgba(0,88,188,0.4)]"
              >
                <span className="material-symbols-outlined text-lg">login</span>
                <span>Open CRS Login Portal</span>
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>

              <button
                id="success-return-home-btn"
                onClick={onBackToHome}
                className="py-4 px-6 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/15 transition-all text-sm cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">home</span>
                <span>Return to Homepage</span>
              </button>
            </div>

            {/* Need Help / Support Line */}
            <div className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#00d2ff]">mail</span>
                <span>Questions regarding your credentials?</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="mailto:sales@zleeperglobal.com?subject=CRS%20Credentials%20Inquiry%20-%20Payment%20Complete"
                  className="font-bold text-white hover:text-[#00d2ff] underline transition-colors"
                >
                  sales@zleeperglobal.com
                </a>
                <button
                  onClick={handleCopySupport}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] text-white transition-all cursor-pointer"
                >
                  {copiedEmail ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080d1a]/80 py-6 text-center text-xs text-white/50">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 Zleeper Global. All rights reserved. Hospitality OS & Channel Manager.</span>
          <div className="flex items-center gap-4 text-white/60">
            <button onClick={onBackToHome} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>•</span>
            <a href="https://crs.zleeperglobal.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">CRS Portal</a>
            <span>•</span>
            <a href="mailto:support@zleeperglobal.com" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
