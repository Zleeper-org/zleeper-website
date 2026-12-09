import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { trackDemoLeadEvent } from '../utils/metaPixel';

export const DemoRequest: React.FC = () => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Boutique Hotel');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setIsSubmitting(true);

    try {
      await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'demo_request',
          name: fullName,
          email,
          phone,
          location,
          propertyType,
          message,
        }),
      });

      // Track Meta Ads Pixel & CAPI Lead Events
      await trackDemoLeadEvent({
        name: fullName,
        email,
        phone,
        location,
        propertyType,
      });
    } catch (err) {
      console.error('Demo API error:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="demo" className="py-24 sm:py-32 px-4 sm:px-8 bg-white/50">
      <div className="max-w-[900px] mx-auto glass p-8 sm:p-16 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border border-white/60">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0058bc]/10 text-[#0058bc] text-xs font-bold uppercase tracking-wider mb-3">
            {t.demoRequest.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a] mb-3">
            {t.demoRequest.title}
          </h2>
          <p className="text-[#414755] font-body-lg">
            {t.demoRequest.subtitle}
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#00D47E]/15 border border-[#00D47E]/30 text-[#006a3c] p-8 rounded-2xl text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
            <span className="material-symbols-outlined text-[48px] text-[#00D47E]">check_circle</span>
            <h3 className="font-headline-md text-2xl font-bold">{t.demoRequest.sentTitle}</h3>
            <p className="text-sm font-medium max-w-md mx-auto leading-relaxed">
              {t.demoRequest.sentText}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`mailto:sales@zleeperglobal.com?subject=${encodeURIComponent(`Demo Walkthrough Request from ${fullName}`)}&body=${encodeURIComponent(`Demo Request Inquiry:\n\nFull Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nProperty Location: ${location || 'N/A'}\nProperty Type: ${propertyType}\nNotes: ${message || 'None'}\n`)}`}
                className="px-6 py-2.5 bg-[#0f172a] text-white rounded-xl text-sm font-bold shadow-md hover:bg-[#0058bc] transition-all inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">mail</span>
                Open Email Client (sales@zleeperglobal.com)
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setLocation('');
                  setMessage('');
                }}
                className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-xl text-sm font-bold hover:bg-gray-300 transition-all"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.fullName}
              </label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.email}
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@property.com"
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.phone}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.location}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bali, Indonesia or Miami, USA"
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.propertyType}
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium text-gray-800"
              >
                <option value="Boutique Hotel">Boutique Hotel</option>
                <option value="Vacation Rental">Vacation Rental</option>
                <option value="Bed & Breakfast">Bed &amp; Breakfast</option>
                <option value="Multi-unit Hotel">Multi-unit Hotel</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[13px] font-extrabold text-[#0f172a] uppercase tracking-widest ml-1">
                {t.demoRequest.message}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="..."
                className="p-4 rounded-2xl border border-gray-200 bg-white/70 focus:border-[#0058bc] focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-sm font-medium resize-none"
              ></textarea>
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-[#0f172a] text-white rounded-2xl font-bold shadow-xl hover:bg-[#0058bc] transition-all glow-primary text-base active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    {t.demoRequest.submitting}
                  </>
                ) : (
                  t.demoRequest.submitBtn
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
