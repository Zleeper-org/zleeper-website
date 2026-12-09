import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { trackRegistrationEvent } from '../utils/metaPixel';

interface ModalsProps {
  trialOpen: boolean;
  onCloseTrial: () => void;
  loginOpen: boolean;
  onCloseLogin: () => void;
  bookingOpen: boolean;
  onCloseBooking: () => void;
  bookingCheckIn: string;
  bookingCheckOut: string;
  selectedPlanName?: string;
  selectedPlanPrice?: number;
}

export const Modals: React.FC<ModalsProps> = ({
  trialOpen,
  onCloseTrial,
  loginOpen,
  onCloseLogin,
  bookingOpen,
  onCloseBooking,
  bookingCheckIn,
  bookingCheckOut,
  selectedPlanName,
  selectedPlanPrice,
}) => {
  const { t } = useLanguage();

  // Free trial form state
  const [propertyName, setPropertyName] = useState('');
  const [trialEmail, setTrialEmail] = useState('');
  const [trialPhone, setTrialPhone] = useState('');
  const [trialLocation, setTrialLocation] = useState('');
  const [trialRooms, setTrialRooms] = useState('10');
  const [trialSuccess, setTrialSuccess] = useState(false);
  const [isSubmittingTrial, setIsSubmittingTrial] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Booking confirmation state
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestsCount, setGuestsCount] = useState('2');
  const [roomType, setRoomType] = useState('Deluxe Ocean Suite ($185/night)');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleTrialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialEmail || !propertyName) return;

    setIsSubmittingTrial(true);

    try {
      await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'free_trial',
          propertyName,
          location: trialLocation,
          email: trialEmail,
          phone: trialPhone,
          rooms: trialRooms,
          selectedPlan: selectedPlanName ? `${selectedPlanName} ($${selectedPlanPrice}/mo)` : undefined,
        }),
      });

      // Track Meta Ads CompleteRegistration event (Pixel + CAPI)
      await trackRegistrationEvent({
        propertyName,
        email: trialEmail,
        phone: trialPhone,
        location: trialLocation,
        planName: selectedPlanName,
      });
    } catch (err) {
      console.error('Inquiry API error:', err);
    } finally {
      setIsSubmittingTrial(false);
      setTrialSuccess(true);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;
    window.location.href = 'https://crs.zleeperglobal.com';
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;
    setBookingConfirmed(true);
  };

  return (
    <>
      {/* 1. Trial Modal */}
      {trialOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass-dark bg-[#0f172a] text-white p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] max-w-md w-full border border-white/20 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={onCloseTrial}
              className="absolute top-5 right-5 text-white/60 hover:text-white p-1"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            {trialSuccess ? (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 bg-[#00D47E]/20 text-[#00D47E] rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[36px]">check_circle</span>
                </div>
                <h3 className="font-headline-md text-2xl font-bold">Free Trial Request Sent!</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Thank you, <strong className="text-white">{propertyName || 'Valued Property'}</strong>! Your trial request has been sent to <strong className="text-white">sales@zleeperglobal.com</strong>. Our team will contact you at <strong className="text-white">{trialEmail || 'your email'}</strong> as soon as possible to help set up your account.
                </p>
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-xs text-white/90 text-left space-y-1 font-medium">
                  <p><strong>Work Email:</strong> {trialEmail || 'N/A'}</p>
                  {trialPhone && <p><strong>Phone Number:</strong> {trialPhone}</p>}
                  {trialLocation && <p><strong>Location:</strong> {trialLocation}</p>}
                  <p><strong>Destination Email:</strong> sales@zleeperglobal.com</p>
                </div>
                {selectedPlanName && (
                  <p className="text-xs text-[#00d2ff] font-bold bg-white/10 p-2.5 rounded-xl">
                    Selected Plan: {selectedPlanName} (${selectedPlanPrice}/mo)
                  </p>
                )}
                <div className="flex flex-col gap-2 pt-2">
                  <a
                    href={`mailto:sales@zleeperglobal.com?subject=${encodeURIComponent(`Free Trial Request: ${propertyName}`)}&body=${encodeURIComponent(`Free Trial Request Details:\n\nProperty Name: ${propertyName}\nLocation: ${trialLocation || 'N/A'}\nWork Email: ${trialEmail}\nPhone: ${trialPhone || 'N/A'}\nRooms: ${trialRooms}\n`)}`}
                    className="w-full py-3 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">mail</span>
                    Open Email Client (sales@zleeperglobal.com)
                  </a>
                  <button
                    onClick={() => {
                      setTrialSuccess(false);
                      onCloseTrial();
                    }}
                    className="w-full py-3 bg-[#0058bc] text-white font-bold rounded-xl shadow-lg glow-primary hover:bg-[#00d2ff] hover:text-[#0f172a] transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleTrialSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold text-[#00d2ff] uppercase tracking-widest block mb-1">
                    14-Day Free Trial
                  </span>
                  <h3 className="font-headline-md text-2xl font-bold text-white">
                    {t.trialModal.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-1">
                    {t.trialModal.subtitle}
                  </p>
                </div>

                {selectedPlanName && (
                  <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-xs text-[#00d2ff] font-bold flex justify-between items-center">
                    <span>Plan: {selectedPlanName}</span>
                    <span>${selectedPlanPrice}/mo</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/80">{t.trialModal.propertyName}</label>
                  <input
                    required
                    type="text"
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    placeholder="e.g. Sunset Bay Boutique Hotel"
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:border-[#00d2ff]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/80">{t.trialModal.location}</label>
                  <input
                    required
                    type="text"
                    value={trialLocation}
                    onChange={(e) => setTrialLocation(e.target.value)}
                    placeholder="e.g. Bali, Indonesia or Singapore"
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:border-[#00d2ff]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">{t.trialModal.email}</label>
                    <input
                      required
                      type="email"
                      value={trialEmail}
                      onChange={(e) => setTrialEmail(e.target.value)}
                      placeholder="e.g. manager@hotel.com"
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:border-[#00d2ff]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">{t.trialModal.phone}</label>
                    <input
                      required
                      type="tel"
                      value={trialPhone}
                      onChange={(e) => setTrialPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:border-[#00d2ff]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/80">{t.trialModal.rooms}</label>
                  <select
                    value={trialRooms}
                    onChange={(e) => setTrialRooms(e.target.value)}
                    className="w-full p-3 bg-[#1e293b] border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:border-[#00d2ff]"
                  >
                    <option value="1-5">1 - 5 Units</option>
                    <option value="6-15">6 - 15 Rooms</option>
                    <option value="16-40">16 - 40 Rooms</option>
                    <option value="41+">41+ Rooms</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingTrial}
                  className="w-full py-3.5 bg-[#0058bc] text-white font-bold rounded-xl shadow-xl hover:bg-[#00d2ff] hover:text-[#0f172a] transition-all glow-primary disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmittingTrial ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                      Sending Request...
                    </>
                  ) : (
                    t.trialModal.submitBtn
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 2. Login Modal */}
      {loginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] max-w-md w-full border border-white/80 shadow-2xl relative bg-white max-h-[90vh] overflow-y-auto">
            <button
              onClick={onCloseLogin}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 p-1"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            {loginSuccess ? (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 bg-[#00D47E]/20 text-[#00D47E] rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[36px]">verified_user</span>
                </div>
                <h3 className="font-headline-md text-2xl font-bold text-[#0f172a]">
                  Logged In Successfully!
                </h3>
                <p className="text-sm text-gray-600">
                  Redirecting to Zleeper Master Control Panel...
                </p>
                <button
                  onClick={() => {
                    setLoginSuccess(false);
                    onCloseLogin();
                  }}
                  className="w-full py-3 bg-[#0f172a] text-white font-bold rounded-xl shadow-md"
                >
                  Continue to Property Manager
                </button>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-[#0058bc] rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[18px]">bed</span>
                  </div>
                  <span className="font-bold text-xl text-[#0f172a]">Zleeper Log In</span>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Email Address</label>
                  <input
                    required
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. manager@hotel.com"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Password</label>
                  <input
                    required
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0058bc] text-white font-bold rounded-xl shadow-lg hover:bg-[#004493] transition-all"
                >
                  Sign In
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 3. Direct Booking Simulator Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] max-w-lg w-full border border-white/80 shadow-2xl relative bg-white max-h-[90vh] overflow-y-auto">
            <button
              onClick={onCloseBooking}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 p-1"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            {bookingConfirmed ? (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 bg-[#00D47E]/20 text-[#006a3c] rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[36px]">task_alt</span>
                </div>
                <h3 className="font-headline-md text-2xl font-bold text-[#0f172a]">
                  Direct Booking Confirmed!
                </h3>
                <p className="text-sm text-gray-600">
                  Confirmation #ZL-{Math.floor(100000 + Math.random() * 900000)} sent to <strong className="text-gray-900">{guestEmail || 'sales@zleeperglobal.com'}</strong>.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl text-left text-xs space-y-1 border border-slate-200">
                  <p><strong>Guest:</strong> {guestName}</p>
                  <p><strong>Dates:</strong> {bookingCheckIn} → {bookingCheckOut}</p>
                  <p><strong>Room:</strong> {roomType}</p>
                  <p className="text-[#006a3c] font-bold pt-1">Zero OTA Commissions Charged ($0 fee)</p>
                </div>
                <button
                  onClick={() => {
                    setBookingConfirmed(false);
                    onCloseBooking();
                  }}
                  className="w-full py-3 bg-[#0058bc] text-white font-bold rounded-xl shadow-md"
                >
                  Close Simulator
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[#006a3c] text-[24px]">payments</span>
                  <h3 className="font-headline-md text-xl font-bold text-[#0f172a]">
                    Direct Booking Checkout Simulator
                  </h3>
                </div>

                <div className="bg-blue-50 p-3 rounded-xl text-xs text-[#0058bc] font-bold flex justify-between">
                  <span>Dates: {bookingCheckIn} → {bookingCheckOut}</span>
                  <span>Direct Engine</span>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Guest Name</label>
                  <input
                    required
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Guest Email</label>
                  <input
                    required
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="e.g. guest@example.com"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Guests</label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">2 Adults, 1 Child</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">Room Category</label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-xs"
                    >
                      <option value="Deluxe Ocean Suite ($185/night)">Deluxe Ocean Suite ($185/n)</option>
                      <option value="Standard King Room ($120/night)">Standard King Room ($120/n)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#006a3c] text-white font-bold rounded-xl shadow-lg hover:bg-[#00864e] transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  Process Zero-Fee Direct Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
