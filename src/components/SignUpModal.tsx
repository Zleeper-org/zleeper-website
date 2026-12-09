import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { trackRegistrationEvent } from '../utils/metaPixel';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  { code: '简体中文', label: '简体中文 (Simplified Chinese)' },
  { code: '繁體中文', label: '繁體中文 (Traditional Chinese)' },
  { code: 'Español', label: 'Español (Spanish)' },
  { code: 'Français', label: 'Français (French)' },
  { code: 'Deutsch', label: 'Deutsch (German)' },
  { code: '日本語', label: '日本語 (Japanese)' },
  { code: 'Русский', label: 'Русский (Russian)' },
  { code: 'ไทย', label: 'ไทย (Thai)' },
];

export const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose, initialChannel, initialPropertyType }) => {
  const { language } = useLanguage();

  // Form states
  const [propertyType, setPropertyType] = useState<'hotel' | 'villa'>(initialPropertyType || 'hotel');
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
  const [errorMessage, setErrorMessage] = useState('');
  const [stripeCheckoutUrl, setStripeCheckoutUrl] = useState<string | null>(null);
  const [isRedirectingToStripe, setIsRedirectingToStripe] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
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

  const handleCopySignUpLink = () => {
    const shareUrl = 'https://zleeperglobal.com/sign-up';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      }).catch(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      });
    } else {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Calculate dynamic trial end date (14 days from now)
  const getTrialEndDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
  }, [language, isOpen]);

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

  if (!isOpen) return null;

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
      setErrorMessage('Please enter your Property Name.');
      return;
    }
    if (!rooms || rooms < 1) {
      setErrorMessage('Please specify at least 1 room / unit for your property.');
      return;
    }
    if (!propertyAddress.trim()) {
      setErrorMessage('Please enter the Property Address.');
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMessage('Please provide both First Name and Last Name.');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMessage('Please provide a valid Phone Number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid Email Address.');
      return;
    }
    if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
      setErrorMessage('Email Address and Re-entered Email Address do not match.');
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

      if (stripeData.url) {
        setStripeCheckoutUrl(stripeData.url);
      } else if (stripeData.simulationUrl) {
        setStripeCheckoutUrl(stripeData.simulationUrl);
      } else {
        setStripeCheckoutUrl(`/payment-success?property=${encodeURIComponent(propertyName.trim())}&property_type=${propertyType}&rooms=${roomCount}&monthly_total=${monthlyTotal}`);
      }

      setIsSuccess(true);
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
      setStripeCheckoutUrl(`/payment-success?property=${encodeURIComponent(propertyName.trim())}&property_type=${propertyType}&rooms=${roomCount}&monthly_total=${monthlyTotal}`);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setErrorMessage('');
    setStripeCheckoutUrl(null);
    setIsRedirectingToStripe(false);
    onClose();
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

  return (
    <div
      id="signup-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      <div
        id="signup-modal-container"
        className="glass-dark bg-[#0b1329] text-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2rem] max-w-2xl w-full border border-white/20 shadow-2xl relative my-auto max-h-[92vh] flex flex-col"
      >
        {/* Close Button */}
        <button
          id="close-signup-modal-btn"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/60 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-all focus:outline-none"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-[22px] block">close</span>
        </button>

        {isSuccess ? (
          /* Success / Payment Transition View */
          <div id="signup-success-view" className="text-center space-y-4 sm:space-y-5 py-2 sm:py-4 overflow-y-auto pr-1">
            <div className="w-14 h-14 sm:w-18 sm:h-18 bg-[#00D47E]/20 text-[#00D47E] rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(0,212,126,0.3)]">
              <span className="material-symbols-outlined text-[36px] sm:text-[44px]">verified</span>
            </div>

            <div>
              <span className="text-[11px] font-extrabold text-[#00d2ff] uppercase tracking-widest block mb-1">
                Account & Subscription Ready 🎉
              </span>
              <h3 className="font-headline-md text-xl sm:text-2xl font-extrabold text-white">
                Welcome to Zleeper, {firstName || 'Host'}!
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1.5 max-w-lg mx-auto leading-relaxed">
                Your property <strong className="text-white">{propertyName}</strong> ({rooms} {rooms === 1 ? 'room' : 'rooms'}, {propertyType === 'villa' ? 'Villa' : 'Hotel'}) has been registered. You have a <strong>14-day free trial</strong> ($0.00 charged today).
              </p>
            </div>

            {/* Subscription & Pricing Summary Card */}
            <div className="bg-white/10 p-4 sm:p-5 rounded-2xl border border-white/15 text-left text-xs sm:text-sm text-white/90 space-y-2.5 max-w-lg mx-auto">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Property:</span>
                <span className="font-bold text-white text-right">{propertyName}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Property Type:</span>
                <span className="font-bold text-white capitalize flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">
                    {propertyType === 'villa' ? 'villa' : 'hotel'}
                  </span>
                  {propertyType === 'villa' ? 'Villa / Vacation Rental' : 'Hotel / Resort'}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Registered Units / Rooms:</span>
                <span className="font-bold text-[#00d2ff]">{rooms} units</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Pricing Plan:</span>
                <span className="font-medium text-white text-right">
                  {propertyType === 'villa'
                    ? 'Villa Plan ($14 base for 1–2 rms + $7/extra rm)'
                    : 'Hotel Plan ($20 base for 1–4 rms + $5/extra rm)'}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Due Today (14-Day Free Trial):</span>
                <span className="font-bold text-[#00D47E] text-base">$0.00 USD</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">Monthly After 14 Days:</span>
                <span className="font-bold text-white">${subscriptionDetails.monthlyTotal}.00 USD / mo</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/60">First Billing Date:</span>
                <span className="font-medium text-white">{getTrialEndDate()}</span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-white/60">Login Email:</span>
                <span className="font-bold text-[#00d2ff]">{email}</span>
              </div>
            </div>

            {/* High-Converting Payment Action Button - Moved directly below the form details */}
            <div className="space-y-3 max-w-lg mx-auto pt-1">
              <button
                id="stripe-checkout-redirect-btn"
                onClick={handleProceedToStripe}
                disabled={isRedirectingToStripe}
                className="w-full py-4 px-4 sm:px-6 bg-gradient-to-r from-[#0058bc] via-[#2563eb] to-[#00d2ff] hover:from-[#004bb0] hover:to-[#00bfe6] text-white font-extrabold rounded-2xl shadow-xl transition-all flex flex-col items-center justify-center gap-1 text-center cursor-pointer shadow-[0_8px_30px_rgba(0,88,188,0.45)] border border-cyan-300/30 group hover:scale-[1.01]"
              >
                {isRedirectingToStripe ? (
                  <div className="flex items-center justify-center gap-2 py-1">
                    <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                    <span className="text-sm sm:text-base font-bold">Redirecting to Secure Payment...</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold leading-snug">
                      <span className="material-symbols-outlined text-lg sm:text-xl text-[#00d2ff]">lock</span>
                      <span>Proceed to payment to activate your account (${subscriptionDetails.monthlyTotal}/mo)</span>
                      <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-white/95 font-medium tracking-wide">
                      Get 14 days trial, you will be charged after trial ended
                    </span>
                  </>
                )}
              </button>

              {/* Secure 14-Day Free Trial Notice (no Stripe brand name) */}
              <div className="bg-[#0058bc]/15 border border-[#0058bc]/30 p-3 rounded-xl text-xs text-white/90 text-left space-y-1">
                <div className="flex items-center gap-2 font-bold text-[#00d2ff]">
                  <span className="material-symbols-outlined text-base">verified_user</span>
                  <span>14-Day Free Trial Activation ($0.00 Charged Today)</span>
                </div>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  Your 14-day trial begins immediately. No charge today. If you choose to keep using Zleeper, your account will be billed ${subscriptionDetails.monthlyTotal}/month starting {getTrialEndDate()}. You can cancel anytime with 1 click.
                </p>
              </div>

              {/* Secondary Navigation */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  id="proceed-login-portal-btn"
                  href="https://crs.zleeperglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/15 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <span>Go to CRS Login Portal</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
                <button
                  id="done-signup-btn"
                  onClick={handleResetAndClose}
                  className="py-3 px-6 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-semibold rounded-xl transition-all text-xs sm:text-sm border border-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Registration Form View */
          <div className="flex flex-col overflow-hidden">
            {/* Header */}
            <div className="mb-3 sm:mb-5 pr-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#0058bc] flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[16px]">domain_add</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-[#00d2ff] uppercase tracking-wider">
                    New Property Sign Up
                  </span>
                </div>

                {/* Shareable Link Button */}
                <a
                  href="https://zleeperglobal.com/sign-up"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopySignUpLink}
                  title="Direct URL: https://zleeperglobal.com/sign-up"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full text-[11px] text-[#00d2ff] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {copiedLink ? 'done' : 'open_in_new'}
                  </span>
                  <span className="font-mono text-[10px]">
                    {copiedLink ? 'Copied URL!' : 'zleeperglobal.com/sign-up'}
                  </span>
                </a>
              </div>

              {initialChannel && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-black text-emerald-300 my-1.5 animate-in fade-in">
                  <span className="material-symbols-outlined text-[14px]">link</span>
                  <span>Connecting Channel: {initialChannel}</span>
                </div>
              )}

              <h3 className="font-headline-md text-xl sm:text-2xl font-extrabold text-white">
                Register Your Property on Zleeper
              </h3>
              <p className="text-xs text-white/70 mt-1">
                {propertyType === 'hotel'
                  ? 'Hotel Plan: $20/month for 1–4 rooms (+$5/extra room). Includes 14-day free trial ($0.00 today).'
                  : 'Villa Plan: $14/month for 1–2 rooms (+$7/extra room). Includes 14-day free trial ($0.00 today).'}
              </p>
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div id="signup-error-banner" className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-xs text-red-200 flex items-center gap-2">
                <span className="material-symbols-outlined text-base flex-shrink-0 text-red-400">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Scrollable Form */}
            <form onSubmit={handleSubmit} className="overflow-y-auto pr-1 sm:pr-2 space-y-4 sm:space-y-5 text-left text-xs sm:text-sm">
              {/* SECTION 1: PROPERTY INFORMATION */}
              <div className="bg-white/5 p-3.5 sm:p-4 rounded-xl border border-white/10 space-y-3.5">
                <div className="flex items-center gap-2 pb-1 border-b border-white/10">
                  <span className="text-[11px] font-bold text-[#00d2ff] uppercase tracking-wider">
                    1. Property Details & Type
                  </span>
                </div>

                {/* 1. Property Type Selector: Hotel or Villa */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-white/90 flex items-center justify-between">
                    <span>1. Type of Property <span className="text-red-400">*</span></span>
                    <span className="text-[10px] text-[#00d2ff] font-semibold">Select Hotel or Villa</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Hotel Option */}
                    <button
                      type="button"
                      id="signup-property-type-hotel"
                      onClick={() => handlePropertyTypeChange('hotel')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                        propertyType === 'hotel'
                          ? 'bg-[#0058bc]/30 border-[#00d2ff] shadow-[0_0_15px_rgba(0,210,255,0.25)] ring-1 ring-[#00d2ff]'
                          : 'bg-white/5 border-white/15 hover:bg-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[20px] text-[#00d2ff]">hotel</span>
                          <span className="font-extrabold text-white text-xs sm:text-sm">Hotel / Resort</span>
                        </div>
                        {propertyType === 'hotel' ? (
                          <span className="material-symbols-outlined text-sm text-[#00d2ff]">check_circle</span>
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-white/30" />
                        )}
                      </div>
                      <p className="text-[10.5px] text-white/80 leading-snug">
                        1–4 rooms: <strong className="text-white font-bold">$20/mo</strong> • Extra: <strong className="text-[#00d2ff]">+$5/room</strong>
                      </p>
                    </button>

                    {/* Villa Option */}
                    <button
                      type="button"
                      id="signup-property-type-villa"
                      onClick={() => handlePropertyTypeChange('villa')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                        propertyType === 'villa'
                          ? 'bg-[#0058bc]/30 border-[#00d2ff] shadow-[0_0_15px_rgba(0,210,255,0.25)] ring-1 ring-[#00d2ff]'
                          : 'bg-white/5 border-white/15 hover:bg-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[20px] text-[#00d2ff]">villa</span>
                          <span className="font-extrabold text-white text-xs sm:text-sm">Villa</span>
                        </div>
                        {propertyType === 'villa' ? (
                          <span className="material-symbols-outlined text-sm text-[#00d2ff]">check_circle</span>
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-white/30" />
                        )}
                      </div>
                      <p className="text-[10.5px] text-white/80 leading-snug">
                        1–2 rooms: <strong className="text-white font-bold">$14/mo</strong> • Extra: <strong className="text-[#00d2ff]">+$7/room</strong>
                      </p>
                    </button>
                  </div>
                </div>

                {/* 2. Property Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-white/90 flex items-center justify-between">
                    <span>2. Property Name <span className="text-red-400">*</span></span>
                  </label>
                  <input
                    id="signup-property-name"
                    required
                    type="text"
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    placeholder={propertyType === 'villa' ? "e.g. Villa Samudra Beachfront" : "e.g. Sunset Paradise Resort & Villas"}
                    className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff] focus:ring-1 focus:ring-[#00d2ff]"
                  />
                </div>

                {/* 3. Number of rooms / units & 4. Property Address */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Rooms / units */}
                  <div className="space-y-1.5 sm:col-span-1">
                    <label className="text-xs font-semibold text-white/90 flex items-center justify-between">
                      <span>3. Rooms / Units <span className="text-red-400">*</span></span>
                      <span className="text-[10px] text-[#00d2ff] font-bold">
                        {propertyType === 'villa' ? 'Min 1-2 rms ($14)' : 'Min 1-4 rms ($20)'}
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="signup-rooms-count"
                        required
                        type="number"
                        min="1"
                        value={rooms}
                        onChange={(e) => setRooms(Math.max(1, parseInt(e.target.value) || 0))}
                        className={`w-full p-2.5 sm:p-3 bg-white/10 border rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:ring-1 ${
                          !isRoomsValid
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
                            : 'border-white/20 focus:border-[#00d2ff] focus:ring-[#00d2ff]'
                        }`}
                      />
                    </div>

                    {/* Quick room selection chips */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {propertyType === 'hotel' ? (
                        <>
                          {[
                            { count: 4, label: '1–4 Rms ($20)' },
                            { count: 5, label: '5 ($25)' },
                            { count: 6, label: '6 ($30)' },
                            { count: 7, label: '7 ($35)' },
                            { count: 10, label: '10 ($50)' },
                          ].map((tier) => (
                            <button
                              key={tier.count}
                              type="button"
                              onClick={() => setRooms(tier.count)}
                              className={`text-[9.5px] px-2 py-0.5 rounded-md border font-medium transition-all ${
                                rooms === tier.count
                                  ? 'bg-[#00d2ff] text-[#080d1a] border-[#00d2ff] font-bold'
                                  : 'bg-white/5 text-white/75 border-white/10 hover:bg-white/10'
                              }`}
                            >
                              {tier.label}
                            </button>
                          ))}
                        </>
                      ) : (
                        <>
                          {[
                            { count: 2, label: '1–2 Rms ($14)' },
                            { count: 3, label: '3 ($21)' },
                            { count: 4, label: '4 ($28)' },
                            { count: 5, label: '5 ($35)' },
                            { count: 6, label: '6 ($42)' },
                          ].map((tier) => (
                            <button
                              key={tier.count}
                              type="button"
                              onClick={() => setRooms(tier.count)}
                              className={`text-[9.5px] px-2 py-0.5 rounded-md border font-medium transition-all ${
                                rooms === tier.count
                                  ? 'bg-[#00d2ff] text-[#080d1a] border-[#00d2ff] font-bold'
                                  : 'bg-white/5 text-white/75 border-white/10 hover:bg-white/10'
                              }`}
                            >
                              {tier.label}
                            </button>
                          ))}
                        </>
                      )}
                    </div>

                    <p className="text-[10px] text-white/60 pt-0.5">
                      {currentPricing.perRoomNote}
                    </p>
                  </div>

                  {/* 4. Property Address */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-semibold text-white/90">
                      4. Property Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="signup-property-address"
                      required
                      type="text"
                      value={propertyAddress}
                      onChange={(e) => setPropertyAddress(e.target.value)}
                      placeholder="e.g. Jl. Pantai Batu Bolong No. 88, Canggu"
                      className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff] focus:ring-1 focus:ring-[#00d2ff]"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: OWNER / MANAGER & LOCALIZATION */}
              <div className="bg-white/5 p-3.5 sm:p-4 rounded-xl border border-white/10 space-y-3">
                <div className="flex items-center gap-2 pb-1 border-b border-white/10">
                  <span className="text-[11px] font-bold text-[#00d2ff] uppercase tracking-wider">
                    2. Owner / Manager & Settings
                  </span>
                </div>

                {/* 4. First Name & 5. Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      4. First Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="signup-first-name"
                      required
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Alex"
                      className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      5. Last Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="signup-last-name"
                      required
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Nugroho"
                      className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff]"
                    />
                  </div>
                </div>

                {/* 6. Phone Number */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-white/90">
                    6. Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="signup-phone-number"
                    required
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. +62 812 3456 7890"
                    className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff]"
                  />
                </div>

                {/* 7. Country, 8. Currency, 9. Main Language */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* 7. Country */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      7. Country <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="signup-country"
                      value={country}
                      onChange={(e) => handleCountryChange(e.target.value)}
                      className="w-full p-2.5 sm:p-3 bg-[#131d38] border border-white/20 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-[#00d2ff]"
                    >
                      {COUNTRY_OPTIONS.map((c) => (
                        <option key={c.name} value={c.name} className="bg-[#131d38] text-white">
                          {c.flag} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 8. Currency */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      8. Currency <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="signup-currency"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full p-2.5 sm:p-3 bg-[#131d38] border border-white/20 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-[#00d2ff]"
                    >
                      {CURRENCY_OPTIONS.map((cur) => (
                        <option key={cur.code} value={cur.code} className="bg-[#131d38] text-white">
                          {cur.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 9. Main Language */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      9. Main Language <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="signup-main-language"
                      value={mainLanguage}
                      onChange={(e) => setMainLanguage(e.target.value)}
                      className="w-full p-2.5 sm:p-3 bg-[#131d38] border border-white/20 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-[#00d2ff]"
                    >
                      {LANGUAGE_OPTIONS.map((lang) => (
                        <option key={lang.code} value={lang.code} className="bg-[#131d38] text-white">
                          {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 3: CREDENTIALS & FRONT-END VERIFICATION */}
              <div className="bg-white/5 p-3.5 sm:p-4 rounded-xl border border-white/10 space-y-3">
                <div className="flex items-center gap-2 pb-1 border-b border-white/10">
                  <span className="text-[11px] font-bold text-[#00d2ff] uppercase tracking-wider">
                    3. Account Contact & Login Email
                  </span>
                </div>

                {/* 10. Email Address & 11. Re-enter Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* 10. Email Address */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90">
                      10. Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="signup-email-address"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. manager@resort.com"
                      className="w-full p-2.5 sm:p-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:border-[#00d2ff]"
                    />
                  </div>

                  {/* 11. Re-enter Email Address (Verified on front end) */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white/90 flex items-center justify-between">
                      <span>11. Re-enter Email <span className="text-red-400">*</span></span>
                      {isEmailMatching && (
                        <span className="text-[10px] text-[#00D47E] font-bold flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">check</span> Match
                        </span>
                      )}
                      {isEmailMismatched && (
                        <span className="text-[10px] text-red-400 font-bold flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">close</span> Mismatch
                        </span>
                      )}
                    </label>
                    <input
                      id="signup-confirm-email"
                      required
                      type="email"
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder="Re-enter your email to verify"
                      className={`w-full p-2.5 sm:p-3 bg-white/10 border rounded-xl text-white text-xs sm:text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 ${
                        isEmailMismatched
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
                          : isEmailMatching
                          ? 'border-[#00D47E] focus:border-[#00D47E] focus:ring-[#00D47E]'
                          : 'border-white/20 focus:border-[#00d2ff] focus:ring-[#00d2ff]'
                      }`}
                    />
                    {isEmailMismatched && (
                      <p className="text-[10px] text-red-400 font-medium">Email addresses do not match.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 4: SUBSCRIPTION PLAN & 14-DAY TRIAL CALCULATION */}
              <div className="bg-gradient-to-r from-[#0058bc]/20 to-[#635BFF]/20 p-3.5 sm:p-4 rounded-xl border border-[#635BFF]/40 space-y-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#00d2ff] text-base">payments</span>
                    <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                      Subscription Summary & 14-Day Free Trial
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#00D47E]/20 text-[#00D47E] font-extrabold px-2 py-0.5 rounded-full">
                    14 Days Free
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-[10px] text-white/60 block">Property Type</span>
                    <span className="font-bold text-white text-xs sm:text-sm capitalize flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px] text-[#00d2ff]">
                        {propertyType === 'villa' ? 'villa' : 'hotel'}
                      </span>
                      {currentPricing.typeName}
                    </span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-[10px] text-white/60 block">Pricing Formula</span>
                    <span className="font-bold text-white text-[11px] sm:text-xs">
                      {propertyType === 'villa' ? '$14 (1–2 rms) + $7/rm' : '$20 (1–4 rms) + $5/rm'}
                    </span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-[10px] text-white/60 block">Rooms Selected</span>
                    <span className="font-bold text-[#00d2ff] text-xs sm:text-sm">{rooms} {rooms === 1 ? 'unit' : 'units'}</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-white/60 block">Monthly Rate</span>
                    <span className="font-bold text-[#00D47E] text-xs sm:text-sm">${currentPricing.monthlyTotal}.00 / mo</span>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-black/30 p-2.5 rounded-lg border border-white/10 text-xs">
                  <div>
                    <span className="text-[11px] text-white/70 block">Amount Due Today:</span>
                    <span className="text-sm font-extrabold text-[#00D47E]">$0.00 (14-Day Free Trial)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-white/60 block">First charge after trial:</span>
                    <span className="text-xs font-bold text-white">{getTrialEndDate()} (${currentPricing.monthlyTotal}/mo)</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-white/60 justify-center">
                  <span className="material-symbols-outlined text-[13px] text-[#00D47E]">lock</span>
                  <span>Secured 256-bit encrypted checkout • Cancel anytime before trial ends</span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-1">
                <button
                  id="submit-signup-form-btn"
                  type="submit"
                  disabled={isSubmitting || !isRoomsValid || isEmailMismatched}
                  className="w-full py-4 px-4 sm:px-6 bg-gradient-to-r from-[#0058bc] via-[#2563eb] to-[#00d2ff] hover:from-[#004bb0] hover:to-[#00bfe6] text-white font-extrabold rounded-2xl shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center justify-center gap-1 text-center cursor-pointer shadow-[0_8px_30px_rgba(0,88,188,0.45)] border border-cyan-300/30 group hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2 py-1">
                      <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                      <span className="text-sm sm:text-base font-bold">Creating Account & Preparing Payment...</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold leading-snug">
                        <span className="material-symbols-outlined text-lg sm:text-xl text-[#00d2ff]">lock</span>
                        <span>Proceed to payment to activate your account (${currentPricing.monthlyTotal}/mo)</span>
                        <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
                      </div>
                      <span className="text-[11px] sm:text-xs text-white/95 font-medium tracking-wide">
                        Get 14 days trial, you will be charged after trial ended
                      </span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-white/60 mt-2 font-medium">
                  $0.00 charged today. Get 14 days trial, you will be charged after trial ended.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
