import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { trackRegistrationEvent } from '../utils/metaPixel';
import { Koala } from '../home/ui';
import { useSiteCopy, useLocale } from '../i18n';
import { fill } from '../home/copy';

interface SignUpPageProps {
  onBack: () => void;
  initialChannel?: string;
  initialPropertyType?: 'hotel' | 'villa';
}

export const getPricingDetails = (type: 'hotel' | 'villa', roomCount: number) => {
  const count = Math.max(1, Math.floor(roomCount || 1));
  if (type === 'villa') {
    // Villa: 1-2 rooms = $14/month. Extra rooms after 2 = +$7/room/month
    const monthlyTotal = count <= 2 ? 14 : 14 + (count - 2) * 7;
    return {
      propertyType: 'villa' as const,
      typeName: 'Villa / Vacation Rental',
      baseTierLabel: '1–2 Rooms Base Tier ($14/mo)',
      baseRooms: 2,
      basePrice: 14,
      extraRoomRate: 7,
      monthlyTotal,
      perRoomNote: count <= 2
        ? '$14.00 / month (1–2 Rooms Base Tier)'
        : `$14 base (1–2 rms) + $${(count - 2) * 7} for extra rooms ($7/room) = $${monthlyTotal}.00 / month`,
      summaryRate: count <= 2
        ? '$14.00 USD / month (Base 1–2 Rooms)'
        : `$${monthlyTotal}.00 USD / mo ($14 base + $${(count - 2) * 7} for extra rooms)`,
    };
  } else {
    // Hotel: 1-4 rooms = $20/month. Extra rooms after 4 = +$5/room/month
    const monthlyTotal = count <= 4 ? 20 : 20 + (count - 4) * 5;
    return {
      propertyType: 'hotel' as const,
      typeName: 'Hotel / Resort',
      baseTierLabel: '1–4 Rooms Base Tier ($20/mo)',
      baseRooms: 4,
      basePrice: 20,
      extraRoomRate: 5,
      monthlyTotal,
      perRoomNote: count <= 4
        ? '$20.00 / month (1–4 Rooms Base Tier)'
        : `$20 base (1–4 rms) + $${(count - 4) * 5} for extra rooms ($5/room) = $${monthlyTotal}.00 / month`,
      summaryRate: count <= 4
        ? '$20.00 USD / month (Base 1–4 Rooms)'
        : `$${monthlyTotal}.00 USD / mo ($20 base + $${(count - 4) * 5} for extra rooms)`,
    };
  }
};

const COUNTRY_OPTIONS = [
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', defaultCurrency: 'IDR', defaultLang: 'id', phonePrefix: '+62' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', defaultCurrency: 'VND', defaultLang: 'vi', phonePrefix: '+84' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', defaultCurrency: 'THB', defaultLang: 'th', phonePrefix: '+66' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', defaultCurrency: 'MYR', defaultLang: 'en', phonePrefix: '+60' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', defaultCurrency: 'SGD', defaultLang: 'en', phonePrefix: '+65' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', defaultCurrency: 'PHP', defaultLang: 'en', phonePrefix: '+63' },
  { code: 'CN', name: 'China', flag: '🇨🇳', defaultCurrency: 'CNY', defaultLang: 'zh-CN', phonePrefix: '+86' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', defaultCurrency: 'JPY', defaultLang: 'ja', phonePrefix: '+81' },
  { code: 'US', name: 'United States', flag: '🇺🇸', defaultCurrency: 'USD', defaultLang: 'en', phonePrefix: '+1' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', defaultCurrency: 'GBP', defaultLang: 'en', phonePrefix: '+44' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', defaultCurrency: 'AUD', defaultLang: 'en', phonePrefix: '+61' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', defaultCurrency: 'EUR', defaultLang: 'es', phonePrefix: '+34' },
  { code: 'FR', name: 'France', flag: '🇫🇷', defaultCurrency: 'EUR', defaultLang: 'fr', phonePrefix: '+33' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', defaultCurrency: 'EUR', defaultLang: 'de', phonePrefix: '+49' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', defaultCurrency: 'EUR', defaultLang: 'it', phonePrefix: '+39' },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', defaultCurrency: 'CHF', defaultLang: 'de', phonePrefix: '+41' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', defaultCurrency: 'AED', defaultLang: 'en', phonePrefix: '+971' },
  { code: 'OTHER', name: 'Other Country', flag: '🌐', defaultCurrency: 'USD', defaultLang: 'en', phonePrefix: '+' },
];

const CURRENCY_OPTIONS = [
  { code: 'USD', label: 'USD ($) - US Dollar' },
  { code: 'IDR', label: 'IDR (Rp) - Indonesian Rupiah' },
  { code: 'VND', label: 'VND (₫) - Vietnamese Dong' },
  { code: 'CNY', label: 'CNY (¥) - Chinese Yuan' },
  { code: 'EUR', label: 'EUR (€) - Euro' },
  { code: 'GBP', label: 'GBP (£) - British Pound' },
  { code: 'AUD', label: 'AUD (A$) - Australian Dollar' },
  { code: 'SGD', label: 'SGD (S$) - Singapore Dollar' },
  { code: 'MYR', label: 'MYR (RM) - Malaysian Ringgit' },
  { code: 'THB', label: 'THB (฿) - Thai Baht' },
  { code: 'JPY', label: 'JPY (¥) - Japanese Yen' },
  { code: 'PHP', label: 'PHP (₱) - Philippine Peso' },
  { code: 'CHF', label: 'CHF (Fr) - Swiss Franc' },
  { code: 'CAD', label: 'CAD (C$) - Canadian Dollar' },
  { code: 'AED', label: 'AED (د.إ) - UAE Dirham' },
];

const LANGUAGE_OPTIONS = [
  { code: 'English', label: 'English' },
  { code: 'Bahasa Indonesia', label: 'Bahasa Indonesia' },
  { code: 'Tiếng Việt', label: 'Tiếng Việt' },
  { code: '简体中文', label: '简体中文' },
  { code: '繁體中文', label: '繁體中文' },
  { code: 'Español', label: 'Español' },
  { code: 'Français', label: 'Français' },
  { code: 'Deutsch', label: 'Deutsch' },
  { code: '日本語', label: '日本語' },
  { code: 'Русский', label: 'Русский' },
  { code: 'ไทย', label: 'ไทย' },
];

export const SignUpPage: React.FC<SignUpPageProps> = ({ onBack, initialChannel, initialPropertyType }) => {
  // The context exposes the active language as currentLang.
  const { currentLang: language } = useLanguage();
  const L = useSiteCopy().signup;
  const locale = useLocale();

  // Form states
  // Back from a cancelled Stripe Checkout: keep the plan type and explain what happened.
  const returnParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const cancelledPayment = returnParams?.get('payment') === 'cancelled';
  const returnType = returnParams?.get('type') === 'villa' ? 'villa' : returnParams?.get('type') === 'hotel' ? 'hotel' : undefined;
  const [propertyType, setPropertyType] = useState<'hotel' | 'villa'>(returnType || initialPropertyType || 'hotel');
  const [propertyName, setPropertyName] = useState('');
  const [rooms, setRooms] = useState<number>(4);
  const [propertyAddress, setPropertyAddress] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('Indonesia');
  const [currency, setCurrency] = useState('IDR');
  const [mainLanguage, setMainLanguage] = useState('Bahasa Indonesia');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');

  // UI / submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(cancelledPayment ? L.errors.cancelled : '');
  const errorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (errorMessage) errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [errorMessage]);
  const [stripeCheckoutUrl, setStripeCheckoutUrl] = useState<string | null>(null);
  const [isRedirectingToStripe, setIsRedirectingToStripe] = useState(false);
  const [subscriptionDetails, setSubscriptionDetails] = useState<{
    propertyType: 'hotel' | 'villa';
    rooms: number;
    monthlyTotal: number;
    trialDays: number;
    isDemo?: boolean;
  }>({
    propertyType: 'hotel',
    rooms: 4,
    monthlyTotal: 20,
    trialDays: 14,
  });

  const handlePropertyTypeChange = (type: 'hotel' | 'villa') => {
    setPropertyType(type);
    if (type === 'villa') {
      if (rooms === 4) setRooms(2);
    } else {
      if (rooms === 2) setRooms(4);
    }
  };

  // Calculate dynamic trial end date (14 days from now)
  const regionName = (code: string, fallback: string) => {
    try {
      return new Intl.DisplayNames([locale], { type: 'region' }).of(code) || fallback;
    } catch {
      return fallback;
    }
  };
  const currencyLabel = (code: string, fallback: string) => {
    try {
      const name = new Intl.DisplayNames([locale], { type: 'currency' }).of(code);
      const sym = fallback.match(/\(([^)]*)\)/)?.[1];
      return name ? `${code}${sym ? ` (${sym})` : ''} - ${name}` : fallback;
    } catch {
      return fallback;
    }
  };

  const getTrialEndDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Set smart default values based on current active language
  useEffect(() => {
    if (language === 'vi') {
      setCountry('Vietnam');
      setCurrency('VND');
      setMainLanguage('Tiếng Việt');
    } else if (language === 'zh-CN') {
      setCountry('China');
      setCurrency('CNY');
      setMainLanguage('简体中文');
    } else if (language === 'id') {
      setCountry('Indonesia');
      setCurrency('IDR');
      setMainLanguage('Bahasa Indonesia');
    } else if (language === 'es') {
      setCountry('Spain');
      setCurrency('EUR');
      setMainLanguage('Español');
    } else if (language === 'fr') {
      setCountry('France');
      setCurrency('EUR');
      setMainLanguage('Français');
    } else if (language === 'de') {
      setCountry('Germany');
      setCurrency('EUR');
      setMainLanguage('Deutsch');
    } else if (language === 'ja') {
      setCountry('Japan');
      setCurrency('JPY');
      setMainLanguage('日本語');
    } else {
      setCountry('United States');
      setCurrency('USD');
      setMainLanguage('English');
    }
  }, [language]);

  useEffect(() => {
    if (initialPropertyType) {
      setPropertyType(initialPropertyType);
      if (initialPropertyType === 'villa') {
        setRooms(2);
      } else {
        setRooms(4);
      }
    }
  }, [initialPropertyType]);

  const currentPricing = getPricingDetails(propertyType, rooms);

  // Real-time verification helpers
  const isEmailMatching = confirmEmail.length > 0 && email.trim().toLowerCase() === confirmEmail.trim().toLowerCase();
  const isEmailMismatched = confirmEmail.length > 0 && email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase();
  const isRoomsValid = rooms >= 1;

  const handleCountryChange = (selectedCountryName: string) => {
    setCountry(selectedCountryName);
    const countryObj = COUNTRY_OPTIONS.find((c) => c.name === selectedCountryName);
    if (countryObj) {
      if (countryObj.defaultCurrency) setCurrency(countryObj.defaultCurrency);
      const matchedLang = LANGUAGE_OPTIONS.find((l) =>
        countryObj.defaultLang === 'id' ? l.code === 'Bahasa Indonesia' :
        countryObj.defaultLang === 'vi' ? l.code === 'Tiếng Việt' :
        countryObj.defaultLang === 'zh-CN' ? l.code === '简体中文' :
        countryObj.defaultLang === 'ja' ? l.code === '日本語' :
        countryObj.defaultLang === 'es' ? l.code === 'Español' :
        countryObj.defaultLang === 'fr' ? l.code === 'Français' :
        countryObj.defaultLang === 'de' ? l.code === 'Deutsch' :
        l.code === 'English'
      );
      if (matchedLang) setMainLanguage(matchedLang.code);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Front-end verification
    if (!propertyName.trim()) {
      setErrorMessage(L.errors.name);
      return;
    }
    if (!rooms || rooms < 1) {
      setErrorMessage(L.errors.rooms);
      return;
    }
    if (!propertyAddress.trim()) {
      setErrorMessage(L.errors.address);
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMessage(L.errors.person);
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMessage(L.errors.phone);
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage(L.errors.email);
      return;
    }
    if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
      setErrorMessage(L.errors.emailMatch);
      return;
    }

    setIsSubmitting(true);
    const roomCount = Math.max(1, Number(rooms) || (propertyType === 'villa' ? 2 : 4));
    const pricing = getPricingDetails(propertyType, roomCount);
    const monthlyTotal = pricing.monthlyTotal;

    try {
      // 1. Submit registration inquiry to server
      await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'signup',
          propertyType,
          propertyName: propertyName.trim(),
          rooms: roomCount,
          propertyAddress: propertyAddress.trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          fullName: `${firstName.trim()} ${lastName.trim()}`,
          name: `${firstName.trim()} ${lastName.trim()}`,
          phone: phoneNumber.trim(),
          country,
          currency,
          mainLanguage,
          email: email.trim().toLowerCase(),
          location: `${propertyAddress.trim()}, ${country}`,
          selectedPlan: `Zleeper OS Subscription - ${pricing.typeName} (${roomCount} rooms @ $${monthlyTotal}/mo, 14-day trial)`,
          message: `New User Sign Up & Stripe Subscription:\n- Property Type: ${pricing.typeName}\n- Property: ${propertyName.trim()} (${roomCount} units)\n- Address: ${propertyAddress.trim()}, ${country}\n- Currency: ${currency}\n- Language: ${mainLanguage}\n- Plan Breakdown: ${pricing.summaryRate}\n- Monthly Cost: $${monthlyTotal} USD/month\n- Free Trial: 14 Days ($0.00 today)\n- Contact: ${firstName.trim()} ${lastName.trim()} (${phoneNumber.trim()})\n- Email: ${email.trim()}`,
        }),
      });

      // 2. Track Meta Ads CompleteRegistration event
      await trackRegistrationEvent({
        propertyName: propertyName.trim(),
        email: email.trim(),
        phone: phoneNumber.trim(),
        location: `${propertyAddress.trim()}, ${country}`,
        planName: `Property Sign Up & Subscription (${pricing.typeName} - ${roomCount} units - $${monthlyTotal}/mo)`,
      });

      // 3. Create Stripe Checkout Session with 14 days free trial
      const stripeRes = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyType,
          propertyName: propertyName.trim(),
          rooms: roomCount,
          propertyAddress: propertyAddress.trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim().toLowerCase(),
          phone: phoneNumber.trim(),
          country,
          currency,
          returnUrl: window.location.origin,
        }),
      });

      const stripeData = await stripeRes.json();

      setSubscriptionDetails({
        propertyType,
        rooms: roomCount,
        monthlyTotal,
        trialDays: 14,
        isDemo: Boolean(stripeData.demoMode),
      });

      // Go straight to payment: Stripe Checkout, or (local dev without keys) the success page.
      const nextUrl: string | undefined = stripeData.url || stripeData.simulationUrl;
      if (!stripeRes.ok || !nextUrl) {
        throw new Error(stripeData.error || 'Checkout could not be created');
      }
      setStripeCheckoutUrl(nextUrl);
      setIsRedirectingToStripe(true);
      window.location.href = nextUrl;
      return;
    } catch (err: any) {
      console.error('Sign up & Stripe error:', err);
      // Still show success view with fallback
      setSubscriptionDetails({
        propertyType,
        rooms: roomCount,
        monthlyTotal,
        trialDays: 14,
        isDemo: true,
      });
      // Never show the success page when payment could not start.
      setErrorMessage(L.errors.payment);
      setIsSubmitting(false);
    }
    // No finally: the page is navigating away, so the button keeps its loading state.
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setErrorMessage('');
    setStripeCheckoutUrl(null);
    setIsRedirectingToStripe(false);
    onBack();
  };

  const handleProceedToStripe = () => {
    setIsRedirectingToStripe(true);
    if (stripeCheckoutUrl) {
      window.location.href = stripeCheckoutUrl;
    } else {
      const roomCount = Math.max(1, Number(rooms) || (propertyType === 'villa' ? 2 : 4));
      const pricing = getPricingDetails(propertyType, roomCount);
      window.location.href = `/payment-success?property=${encodeURIComponent(propertyName.trim() || 'Property')}&property_type=${propertyType}&rooms=${roomCount}&monthly_total=${pricing.monthlyTotal}`;
    }
  };

  const field =
    'w-full px-4 py-3 rounded-xl border-[2.5px] border-ink bg-white text-ink text-[15px] font-semibold placeholder:text-ink/35 outline-none focus:ring-4 focus:ring-zmoon/70 transition-shadow';
  const selectField = `${field} appearance-none pr-10 cursor-pointer`;
  const roomTiers =
    propertyType === 'villa'
      ? [
          { count: 2, label: '1–2 ($14)' },
          { count: 3, label: '3 ($21)' },
          { count: 4, label: '4 ($28)' },
          { count: 5, label: '5 ($35)' },
          { count: 6, label: '6 ($42)' },
        ]
      : [
          { count: 4, label: '1–4 ($20)' },
          { count: 5, label: '5 ($25)' },
          { count: 6, label: '6 ($30)' },
          { count: 7, label: '7 ($35)' },
          { count: 10, label: '10 ($50)' },
        ];

  return (
    <section className="relative -mt-20 pt-28 sm:pt-32 pb-16 sm:pb-24 bg-zblue dots-light border-b-[3px] border-ink min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-12 items-start">
        {/* ── Left: pitch + live plan summary ── */}
        <aside className="lg:sticky lg:top-28">
          <button
            type="button"
            onClick={handleResetAndClose}
            className="stk-btn bg-white text-ink rounded-xl px-3 py-1.5 text-[13px] font-extrabold inline-flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            {L.back}
          </button>

          <h1 className="mt-7 font-display font-extrabold tracking-tight text-ink flex flex-col items-start gap-2.5">
            <span className="bg-white rounded-xl px-3 sm:px-4 pb-1 stk -rotate-[1.5deg] text-[26px] sm:text-[36px] leading-tight">{L.h1a}</span>
            <span className="bg-zmoon rounded-2xl px-3 sm:px-5 pb-1.5 stk-lg rotate-[1deg] ml-3 sm:ml-6 text-[36px] sm:text-[54px] leading-[1.05]">{L.h1b}</span>
          </h1>
          <p className="mt-6 text-white/90 text-[15px] sm:text-[17px] font-medium leading-relaxed max-w-[460px]">
            {L.intro}
          </p>

          {initialChannel && (
            <p className="mt-5 inline-flex items-center gap-2 bg-white text-ink stk-sm rounded-lg px-3 py-1.5 text-[13px] font-extrabold">
              <span className="material-symbols-outlined text-[18px] text-zblue">hub</span>
              {fill(L.connecting, { x: initialChannel })}
            </p>
          )}

          {/* Live plan summary */}
          <div className="mt-7 bg-white rounded-3xl stk-lg overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-3 bg-[#eaf2ff] border-b-[3px] border-ink">
              <Koala mood="happy" className="w-10 h-10" />
              <div>
                <p className="font-display font-extrabold text-ink text-[18px] leading-tight">{L.planTitle}</p>
                <p className="text-[12px] font-bold text-ink/60">{L.planSub}</p>
              </div>
            </div>
            <dl className="px-5 py-4 space-y-2.5 text-[14px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink/60 font-semibold">{L.propType}</dt>
                <dd className="font-bold text-ink flex items-center gap-1">
                  <span className="material-symbols-outlined text-[17px] text-zblue">{propertyType === 'villa' ? 'villa' : 'hotel'}</span>
                  {propertyType === 'villa' ? L.villa : L.hotel}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/60 font-semibold">{L.rooms}</dt>
                <dd className="font-bold text-ink">{rooms}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/60 font-semibold">{L.pricing}</dt>
                <dd className="font-bold text-ink text-right">{propertyType === 'villa' ? L.villaPrice : L.hotelPrice}</dd>
              </div>
            </dl>
            <div className="grid grid-cols-2 border-t-[3px] border-ink">
              <div className="p-4 bg-zmint border-r-[3px] border-ink">
                <p className="text-[11px] font-extrabold text-ink uppercase tracking-wider">{L.dueToday}</p>
                <p className="font-display font-extrabold text-ink text-[28px] leading-none mt-1">$0.00</p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-extrabold text-ink/60 uppercase tracking-wider">{L.after}</p>
                <p className="font-display font-extrabold text-ink text-[28px] leading-none mt-1">
                  ${currentPricing.monthlyTotal}
                  <span className="text-[14px] text-ink/50">{L.mo}</span>
                </p>
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-2 text-white font-bold text-[14px]">
            {L.perks.map((x) => (
              <li key={x} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-zmoon border-2 border-ink flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px] text-ink">check</span>
                </span>
                {x}
              </li>
            ))}
          </ul>

        </aside>

        {/* ── Right: form or success ── */}
        <div className="bg-white rounded-3xl stk-lg p-5 sm:p-9" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
          {isSuccess ? (
            <div id="signup-success-view" className="space-y-6">
              <div className="text-center">
                <span className="inline-flex w-16 h-16 rounded-2xl bg-zmint stk items-center justify-center -rotate-3">
                  <span className="material-symbols-outlined text-[36px] text-ink">verified</span>
                </span>
                <p className="mt-4 text-[12px] font-extrabold text-zblue uppercase tracking-widest">{L.ready}</p>
                <h2 className="mt-1 font-display font-extrabold text-ink text-[28px] sm:text-[34px] leading-tight">{fill(L.welcome, { name: firstName || L.host })}</h2>
                <p className="mt-2 text-[15px] text-ink/70 font-medium max-w-lg mx-auto leading-relaxed">
                  {(() => {
                    const [pre, post] = L.registered.split('{p}');
                    const vars = { n: fill(rooms === 1 ? L.room : L.roomsN, { n: rooms }), type: propertyType === 'villa' ? L.villa : L.hotel };
                    return (<>{fill(pre, vars)}<strong className="text-ink">{propertyName}</strong>{fill(post || '', vars)}</>);
                  })()}
                </p>
              </div>

              <dl className="rounded-2xl border-[2.5px] border-ink divide-y-2 divide-dashed divide-ink/15 text-[14px]">
                {[
                  [L.sumProperty, propertyName],
                  [L.propType, propertyType === 'villa' ? L.villa : L.hotel],
                  [L.rooms, fill(rooms === 1 ? L.room : L.roomsN, { n: rooms })],
                  [L.sumPlan, propertyType === 'villa' ? L.villaPlan : L.hotelPlan],
                  [L.dueToday, '$0.00 USD'],
                  [L.sumMonthly, `$${subscriptionDetails.monthlyTotal}.00 USD${L.mo}`],
                  [L.sumFirstBill, getTrialEndDate()],
                  [L.sumEmail, email],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                    <dt className="text-ink/60 font-semibold">{k}</dt>
                    <dd className="font-bold text-ink text-right break-all">{v}</dd>
                  </div>
                ))}
              </dl>

              <button
                id="stripe-checkout-redirect-btn"
                onClick={handleProceedToStripe}
                disabled={isRedirectingToStripe}
                className="stk-btn w-full py-4 px-4 bg-zblue text-white rounded-xl font-extrabold flex flex-col items-center gap-1 disabled:opacity-70"
              >
                {isRedirectingToStripe ? (
                  <span className="flex items-center gap-2 text-[15px]">
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    {L.redirecting}
                  </span>
                ) : (
                  <>
                    <span className="flex items-center gap-2 text-[15px] sm:text-[16px]">
                      <span className="material-symbols-outlined text-[20px] text-zmoon">lock</span>
                      {fill(L.proceed, { p: subscriptionDetails.monthlyTotal })}
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </span>
                    <span className="text-[12px] font-semibold text-white/85">{L.trialNote}</span>
                  </>
                )}
              </button>

              <div className="rounded-2xl bg-[#eaf2ff] border-2 border-ink p-4 text-[13px]">
                <p className="font-extrabold text-ink flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-zblue">verified_user</span>
                  {L.trialTitle}
                </p>
                <p className="mt-1 text-ink/70 font-medium leading-relaxed">
                  {fill(L.trialBody, { p: subscriptionDetails.monthlyTotal, d: getTrialEndDate() })}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  id="proceed-login-portal-btn"
                  href="https://crs.zleeperglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stk-btn flex-1 py-3 bg-white text-ink rounded-xl font-extrabold text-[14px] flex items-center justify-center gap-2"
                >
                  {L.portal}
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                </a>
                <button id="done-signup-btn" onClick={handleResetAndClose} className="stk-btn py-3 px-6 bg-white text-ink rounded-xl font-extrabold text-[14px]">
                  {L.back}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-9" noValidate>
              {errorMessage && (
                <div ref={errorRef} role="alert" className="flex items-start gap-2 bg-[#ffe3df] border-[2.5px] border-ink rounded-xl px-4 py-3 text-[14px] font-bold text-ink">
                  <span className="material-symbols-outlined text-zcoral text-[20px]">error</span>
                  {errorMessage}
                </div>
              )}

              {/* Step 1 */}
              <fieldset className="space-y-5">
                <StepTitle n={1} title={L.step1} />
                <div>
                  <FieldLabel>{L.typeLabel}</FieldLabel>
                  <div className="mt-2 grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label={L.typeLabel}>
                    {([
                      ['hotel', 'hotel', L.hotel, L.hotelBase, fill(L.perRoomExtra, { n: 5 })],
                      ['villa', 'villa', L.villa, L.villaBase, fill(L.perRoomExtra, { n: 7 })],
                    ] as const).map(([val, icon, title, base, extra]) => {
                      const on = propertyType === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => handlePropertyTypeChange(val)}
                          className={`stk-btn text-left rounded-2xl p-4 flex items-start gap-3 ${on ? 'bg-[#eaf2ff]' : 'bg-white'}`}
                        >
                          <span className={`w-11 h-11 rounded-xl border-2 border-ink flex items-center justify-center shrink-0 ${on ? 'bg-zblue text-white' : 'bg-white text-ink'}`}>
                            <span className="material-symbols-outlined text-[24px]">{icon}</span>
                          </span>
                          <span className="flex-1">
                            <span className="font-display font-extrabold text-ink text-[18px] block leading-tight">{title}</span>
                            <span className="text-[13px] font-semibold text-ink/65 block mt-0.5">
                              {base} · {L.extra} <span className="text-zblue font-extrabold">{extra}</span>
                            </span>
                          </span>
                          <span className={`w-6 h-6 rounded-full border-[2.5px] border-ink flex items-center justify-center shrink-0 ${on ? 'bg-zmoon' : 'bg-white'}`}>
                            {on && <span className="material-symbols-outlined text-[16px] text-ink">check</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block">
                  <FieldLabel required>{L.propName}</FieldLabel>
                  <input
                    id="signup-property-name"
                    type="text"
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    placeholder={propertyType === 'villa' ? L.phVilla : L.phHotel}
                    className={`${field} mt-2`}
                  />
                </label>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <FieldLabel required>{L.roomsLabel}</FieldLabel>
                    <span className="text-[13px] font-extrabold text-zblue">${currentPricing.monthlyTotal}/mo</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" aria-label={L.fewer} onClick={() => setRooms(Math.max(1, rooms - 1))} className="stk-btn w-12 h-12 rounded-xl bg-white font-extrabold text-ink text-[20px]">−</button>
                    <input
                      id="signup-rooms"
                      type="number"
                      min={1}
                      value={rooms}
                      onChange={(e) => setRooms(Math.max(1, parseInt(e.target.value) || 0))}
                      aria-label={L.roomsLabel}
                      className={`${field} !w-28 text-center font-display font-extrabold text-[20px]`}
                    />
                    <button type="button" aria-label={L.more} onClick={() => setRooms(rooms + 1)} className="stk-btn w-12 h-12 rounded-xl bg-white font-extrabold text-ink text-[20px]">+</button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {roomTiers.map((tier) => (
                      <button
                        key={tier.count}
                        type="button"
                        onClick={() => setRooms(tier.count)}
                        className={`rounded-lg border-2 border-ink px-2.5 py-1 text-[12.5px] font-extrabold transition-colors ${rooms === tier.count ? 'bg-zmoon text-ink' : 'bg-white text-ink/75 hover:bg-[#eaf2ff]'}`}
                      >
                        {tier.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[12.5px] font-semibold text-ink/55">{(() => {
                    const v = propertyType === 'villa' ? { p: 14, n: 2, r: 7 } : { p: 20, n: 4, r: 5 };
                    const extraRooms = Math.max(0, rooms - v.n);
                    return extraRooms === 0
                      ? fill(L.baseNote, v)
                      : fill(L.extraNote, { ...v, x: extraRooms * v.r, t: currentPricing.monthlyTotal });
                  })()}</p>
                </div>

                <label className="block">
                  <FieldLabel required>{L.address}</FieldLabel>
                  <input
                    id="signup-property-address"
                    type="text"
                    value={propertyAddress}
                    onChange={(e) => setPropertyAddress(e.target.value)}
                    placeholder={L.phAddress}
                    className={`${field} mt-2`}
                  />
                </label>
              </fieldset>

              {/* Step 2 */}
              <fieldset className="space-y-5">
                <StepTitle n={2} title={L.step2} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <FieldLabel required>{L.first}</FieldLabel>
                    <input id="signup-first-name" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder={L.phFirst} className={`${field} mt-2`} />
                  </label>
                  <label className="block">
                    <FieldLabel required>{L.last}</FieldLabel>
                    <input id="signup-last-name" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder={L.phLast} className={`${field} mt-2`} />
                  </label>
                </div>
                <label className="block">
                  <FieldLabel required>{L.phone}</FieldLabel>
                  <input id="signup-phone" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder={L.phPhone} className={`${field} mt-2`} />
                </label>
                <div className="grid sm:grid-cols-3 gap-4">
                  <label className="block">
                    <FieldLabel>{L.country}</FieldLabel>
                    <SelectWrap>
                      <select value={country} onChange={(e) => handleCountryChange(e.target.value)} className={selectField}>
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.flag} {c.code === 'OTHER' ? L.otherCountry : regionName(c.code, c.name)}
                          </option>
                        ))}
                      </select>
                    </SelectWrap>
                  </label>
                  <label className="block">
                    <FieldLabel>{L.currency}</FieldLabel>
                    <SelectWrap>
                      <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectField}>
                        {CURRENCY_OPTIONS.map((cur) => (
                          <option key={cur.code} value={cur.code}>
                            {currencyLabel(cur.code, cur.label)}
                          </option>
                        ))}
                      </select>
                    </SelectWrap>
                  </label>
                  <label className="block">
                    <FieldLabel>{L.mainLang}</FieldLabel>
                    <SelectWrap>
                      <select value={mainLanguage} onChange={(e) => setMainLanguage(e.target.value)} className={selectField}>
                        {LANGUAGE_OPTIONS.map((lang) => (
                          <option key={lang.code} value={lang.code}>
                            {lang.label}
                          </option>
                        ))}
                      </select>
                    </SelectWrap>
                  </label>
                </div>
              </fieldset>

              {/* Step 3 */}
              <fieldset className="space-y-5">
                <StepTitle n={3} title={L.step3} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <FieldLabel required>{L.email}</FieldLabel>
                    <input id="signup-email-address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={L.phEmail} className={`${field} mt-2`} />
                  </label>
                  <label className="block">
                    <span className="flex items-center justify-between gap-2">
                      <FieldLabel required>{L.email2}</FieldLabel>
                      {isEmailMatching && (
                        <span className="text-[12px] font-extrabold text-ink bg-zmint border-2 border-ink rounded-md px-1.5 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">check</span> {L.match}
                        </span>
                      )}
                      {isEmailMismatched && (
                        <span className="text-[12px] font-extrabold text-ink bg-zcoral border-2 border-ink rounded-md px-1.5 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">close</span> {L.mismatch}
                        </span>
                      )}
                    </span>
                    <input
                      id="signup-confirm-email"
                      type="email"
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder={L.phEmail2}
                      className={`${field} mt-2 ${isEmailMismatched ? '!border-zcoral' : isEmailMatching ? '!border-[#19c37d]' : ''}`}
                    />
                  </label>
                </div>
              </fieldset>

              <div>
                <button
                  id="submit-signup-form-btn"
                  type="submit"
                  disabled={isSubmitting || !isRoomsValid || isEmailMismatched}
                  className="stk-btn w-full py-4 px-4 bg-zblue text-white rounded-xl font-extrabold flex flex-col items-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2 text-[15px]">
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      {L.creating}
                    </span>
                  ) : (
                    <>
                      <span className="flex items-center gap-2 text-[15px] sm:text-[16px]">
                        <span className="material-symbols-outlined text-[20px] text-zmoon">lock</span>
                        {fill(L.proceed, { p: currentPricing.monthlyTotal })}
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </span>
                      <span className="text-[12px] font-semibold text-white/85">{L.trialNote}</span>
                    </>
                  )}
                </button>
                <p className="mt-3 text-[12.5px] text-center text-ink/55 font-semibold flex items-center justify-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px]">lock</span>
                  {L.secure}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const StepTitle: React.FC<{ n: number; title: string }> = ({ n, title }) => (
  <legend className="flex items-center gap-3 mb-1">
    <span className="w-9 h-9 rounded-xl bg-zmoon stk-sm flex items-center justify-center font-display font-extrabold text-ink text-[18px] -rotate-3">{n}</span>
    <span className="font-display font-extrabold text-ink text-[22px] sm:text-[24px]">{title}</span>
  </legend>
);

const FieldLabel: React.FC<{ children: React.ReactNode; required?: boolean }> = ({ children, required }) => (
  <span className="text-[13px] font-extrabold text-ink uppercase tracking-wider">
    {children}
    {required && <span className="text-zcoral"> *</span>}
  </span>
);

const SelectWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="relative block mt-2">
    {children}
    <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink/60">expand_more</span>
  </span>
);
