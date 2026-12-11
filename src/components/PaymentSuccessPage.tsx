import React, { useEffect, useState } from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { Koala } from '../home/ui';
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
  // Real first billing date from Stripe, when we came back from Checkout.
  const [stripeTrialEnd, setStripeTrialEnd] = useState<number | null>(null);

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

    if (sessionId) {
      fetch(`/api/stripe/session/${encodeURIComponent(sessionId)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (d?.trialEnd) setStripeTrialEnd(d.trialEnd); })
        .catch(() => {});
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }, []);

  const getTrialEndDate = () => {
    const d = stripeTrialEnd ? new Date(stripeTrialEnd * 1000) : new Date();
    if (!stripeTrialEnd) d.setDate(d.getDate() + 14);
    return d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleCopySupport = () => {
    navigator.clipboard.writeText('sales@zleeperglobal.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const isVilla = paramsData.propertyType === 'villa';

  return (
    <div className="min-h-screen bg-zblue dots-light text-ink flex flex-col selection:bg-zmoon selection:text-ink">
      {/* Header: same white sticker bar as the main site */}
      <header className="sticky top-0 z-40 py-3 sm:py-4">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-8">
          <div className="bg-white rounded-2xl stk h-14 sm:h-16 px-3.5 sm:px-6 flex items-center justify-between gap-3">
            <button onClick={onBackToHome} className="flex items-center gap-2 sm:gap-3 group cursor-pointer">
              <ZleeperLogo className="w-8 h-8 sm:w-9 sm:h-9 transition-transform group-hover:scale-105" />
              <span className="font-display text-[21px] sm:text-[25px] font-extrabold text-ink tracking-tight">Zleeper</span>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={onBackToHome}
                className="stk-btn bg-white text-ink rounded-xl px-3 py-1.5 text-[13px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">home</span>
                <span className="hidden sm:inline">Return to Homepage</span>
                <span className="sm:hidden">Home</span>
              </button>
              <a
                href="https://crs.zleeperglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="stk-btn bg-zmoon text-ink rounded-xl px-3 sm:px-4 py-1.5 text-[13px] font-extrabold inline-flex items-center gap-1"
              >
                <span>CRS Login Portal</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1080px] mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-16 sm:pb-20">
        {/* Celebration header */}
        <div className="text-center">
          <span className="inline-flex w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zmint stk-lg items-center justify-center -rotate-6">
            <span className="material-symbols-outlined text-[38px] sm:text-[46px] text-ink">verified</span>
          </span>
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 bg-white text-ink stk-sm rounded-lg px-3 py-1.5 text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px] text-zblue">celebration</span>
              <span>14-Day Free Trial Activated</span>
            </span>
          </div>
          <h1 className="mt-5 font-display font-extrabold tracking-tight">
            <span className="inline-block bg-zmoon stk-lg rounded-2xl px-4 sm:px-6 pb-1.5 rotate-[-1.5deg] text-[32px] sm:text-[52px] leading-[1.1]">
              Payment Setup Complete!
            </span>
          </h1>
          <p className="mt-6 text-white/90 text-[15px] sm:text-[18px] font-medium leading-relaxed max-w-2xl mx-auto">
            Your 14-day free trial has been successfully registered for{' '}
            <strong className="text-white font-extrabold">{paramsData.property}</strong> ({paramsData.rooms} {paramsData.rooms === '1' ? 'unit' : 'units'}, {isVilla ? 'Villa' : 'Hotel'}).
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-8 items-start">
          {/* Credentials notice */}
          <section className="bg-white rounded-3xl stk-lg overflow-hidden" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
            <div className="flex items-center gap-3 px-5 sm:px-6 py-3.5 bg-[#eaf2ff] border-b-[3px] border-ink">
              <Koala mood="happy" className="w-11 h-11 shrink-0" />
              <h2 className="font-display font-extrabold text-ink text-[18px] sm:text-[20px] leading-tight flex-1">
                CRS Login Credentials Delivery
              </h2>
              <span className="bg-zcoral text-white border-2 border-ink rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                Important
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-3">
              <p className="text-[15px] sm:text-[16px] text-ink font-semibold leading-relaxed">
                Zleeper Team will contact you within{' '}
                <span className="bg-zmoon/70 px-1 rounded font-extrabold">24 business hours</span>{' '}
                to send your login details for the Centralized Reservation System (CRS).
              </p>
              <p className="text-[13px] sm:text-[14px] text-ink/65 leading-relaxed">
                Please monitor your email inbox and spam folder for an onboarding message containing your administrator account username, temporary access key, and property mapping instructions.
              </p>
            </div>
          </section>

          {/* Plan summary, same card as the sign-up page */}
          <section className="bg-white rounded-3xl stk-lg overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b-[3px] border-ink">
              <span className="text-[11px] font-extrabold text-ink/60 uppercase tracking-wider">Property Account</span>
              <span className="font-display font-extrabold text-ink text-[17px] flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-[20px] text-zblue shrink-0">{isVilla ? 'villa' : 'hotel'}</span>
                <span className="truncate">{paramsData.property}</span>
              </span>
            </div>
            <dl className="px-5 py-2 divide-y-2 divide-dashed divide-ink/10 text-[14px]">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink/60 font-semibold">Property Type & Inventory</dt>
                <dd className="font-bold text-ink text-right">
                  {isVilla ? 'Villa' : 'Hotel'} • {paramsData.rooms} {paramsData.rooms === '1' ? 'Room' : 'Rooms'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink/60 font-semibold">
                  {isVilla ? 'Monthly Rate (Villa: $14 base + $7/extra rm)' : 'Monthly Rate (Hotel: $20 base + $5/extra rm)'}
                </dt>
                <dd className="font-bold text-ink text-right whitespace-nowrap">${paramsData.monthlyTotal}.00 USD / month</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink/60 font-semibold">First Billing Date</dt>
                <dd className="font-bold text-ink text-right">{getTrialEndDate()}</dd>
              </div>
            </dl>
            <div className="p-4 bg-zmint border-t-[3px] border-ink flex items-end justify-between gap-3">
              <p className="text-[11px] font-extrabold text-ink uppercase tracking-wider">Charged Today (14-Day Trial)</p>
              <p className="font-display font-extrabold text-ink text-[26px] leading-none whitespace-nowrap">$0.00 USD</p>
            </div>
          </section>
        </div>

        <p className="mt-6 text-center text-white font-bold text-[13px] sm:text-[14px] flex items-center justify-center gap-2">
          <span className="w-6 h-6 rounded-md bg-zmoon border-2 border-ink inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[16px] text-ink">lock</span>
          </span>
          <span>14-day free trial active • No lock-in contracts • Cancel anytime in 1 click</span>
        </p>

        {/* Next steps */}
        <section className="mt-12">
          <h3 className="text-center">
            <span className="inline-block bg-white stk rounded-xl px-4 pb-0.5 rotate-[1deg] font-display font-extrabold text-ink text-[22px] sm:text-[28px]">
              What Happens Next?
            </span>
          </h3>
          <div className="mt-7 grid md:grid-cols-3 gap-5">
            {[
              { icon: 'check_circle', bg: 'bg-zmint', title: '1. Setup Verified', body: 'Your property profile and subscription trial are registered on the secure cloud cluster.' },
              { icon: 'mark_email_read', bg: 'bg-zmoon', title: '2. CRS Credentials', body: 'Our team sends your direct CRS login credentials to your email within 24 business hours.' },
              { icon: 'sync_alt', bg: 'bg-[#eaf2ff]', title: '3. OTA Sync Go-Live', body: 'Connect Booking.com, Agoda, Airbnb, Expedia, and your direct booking engine with 0% commission.' },
            ].map((s, i) => (
              <div key={s.title} className={`bg-white rounded-2xl stk p-5 ${i === 1 ? 'md:-translate-y-2' : ''}`}>
                <span className={`inline-flex w-11 h-11 rounded-xl ${s.bg} stk-sm items-center justify-center`}>
                  <span className="material-symbols-outlined text-[24px] text-ink">{s.icon}</span>
                </span>
                <p className="mt-3 font-display font-extrabold text-ink text-[18px]">{s.title}</p>
                <p className="mt-1.5 text-[14px] text-ink/65 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            id="success-open-crs-btn"
            href="https://crs.zleeperglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="stk-btn bg-zmoon text-ink rounded-2xl px-7 py-4 font-display font-extrabold text-[17px] inline-flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[22px]">login</span>
            <span>Open CRS Login Portal</span>
            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
          </a>
          <button
            id="success-return-home-btn"
            onClick={onBackToHome}
            className="stk-btn bg-white text-ink rounded-2xl px-7 py-4 font-display font-extrabold text-[17px] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">home</span>
            <span>Return to Homepage</span>
          </button>
        </div>

        {/* Support */}
        <div className="mt-8 max-w-2xl mx-auto bg-white rounded-2xl stk-sm px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px]">
          <div className="flex items-center gap-2 text-ink/70 font-semibold">
            <span className="material-symbols-outlined text-[20px] text-zblue">mail</span>
            <span>Questions regarding your credentials?</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="mailto:sales@zleeperglobal.com?subject=CRS%20Credentials%20Inquiry%20-%20Payment%20Complete"
              className="font-extrabold text-zblue hover:underline"
            >
              sales@zleeperglobal.com
            </a>
            <button
              onClick={handleCopySupport}
              className="px-2.5 py-0.5 rounded-md border-2 border-ink bg-white hover:bg-zmoon text-[12px] font-extrabold text-ink transition-colors cursor-pointer"
            >
              {copiedEmail ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-ink border-t-[3px] border-ink py-6 text-[13px] text-white/60">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <span>© 2026 Zleeper Global. All rights reserved. Hospitality OS & Channel Manager.</span>
          <div className="flex items-center gap-4 font-semibold">
            <button onClick={onBackToHome} className="hover:text-zmoon transition-colors cursor-pointer">Home</button>
            <span>•</span>
            <a href="https://crs.zleeperglobal.com" target="_blank" rel="noopener noreferrer" className="hover:text-zmoon transition-colors">CRS Portal</a>
            <span>•</span>
            <a href="mailto:support@zleeperglobal.com" className="hover:text-zmoon transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
