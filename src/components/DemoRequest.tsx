import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteCopy } from '../i18n';
import { trackDemoLeadEvent } from '../utils/metaPixel';
import { Koala, SectionHead } from '../home/ui';

export const DemoRequest: React.FC = () => {
  const { t } = useLanguage();
  const D = useSiteCopy().demo;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Boutique Hotel');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sendError, setSendError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setIsSubmitting(true);
    setSendError('');

    try {
      const res = await fetch('/api/send-inquiry', {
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
      if (!res.ok) {
        setSendError(res.status === 429 ? D.errorTooMany : D.error);
        return;
      }

      // Track Meta Ads Pixel & CAPI Lead Events
      trackDemoLeadEvent({
        name: fullName,
        email,
        phone,
        location,
        propertyType,
      }).catch(() => {});
      setSubmitted(true);
    } catch (err) {
      console.error('Demo API error:', err);
      setSendError(D.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    'w-full px-4 py-3.5 rounded-xl border-[2.5px] border-ink bg-white text-ink text-[15px] font-semibold placeholder:text-ink/35 outline-none focus:ring-4 focus:ring-zmoon/70 transition-shadow';
  const label = 'text-[12.5px] font-extrabold text-ink uppercase tracking-wider';

  return (
    <section id="demo" className="relative py-16 sm:py-24 bg-zblue dots-light border-b-[3px] border-ink scroll-mt-20 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-14 items-center">
        <div>
          <SectionHead badge={t.demoRequest.badge} title={t.demoRequest.title} subtitle={t.demoRequest.subtitle} dark />
          <div className="hidden lg:flex mt-10 items-end gap-3">
            <Koala mood="wow" className="w-24 h-24 animate-bob" />
            <span className="bg-white stk rounded-2xl px-3.5 py-2 font-display font-extrabold text-ink text-[16px] mb-12 rotate-2">{D.tag}</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl stk-lg p-6 sm:p-9" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
          {submitted ? (
            <div className="text-center space-y-4 py-6">
              <span className="inline-flex w-16 h-16 rounded-2xl bg-zmint stk items-center justify-center">
                <span className="material-symbols-outlined text-[36px] text-ink">check</span>
              </span>
              <h3 className="font-display font-extrabold text-ink text-[26px]">{t.demoRequest.sentTitle}</h3>
              <p className="text-[15px] font-medium text-ink/70 max-w-md mx-auto leading-relaxed">{t.demoRequest.sentText}</p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`mailto:sales@zleeperglobal.com?subject=${encodeURIComponent(`Demo Walkthrough Request from ${fullName}`)}&body=${encodeURIComponent(`Demo Request Inquiry:\n\nFull Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nProperty Location: ${location || 'N/A'}\nProperty Type: ${propertyType}\nNotes: ${message || 'None'}\n`)}`}
                  className="stk-btn px-5 py-2.5 bg-ink text-white rounded-xl text-[14px] font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  {D.openEmail} (sales@zleeperglobal.com)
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
                  className="stk-btn px-5 py-2.5 bg-white text-ink rounded-xl text-[14px] font-extrabold"
                >
                  {D.another}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className={label}>{t.demoRequest.fullName}</span>
                <input required type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={D.phName} className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={label}>{t.demoRequest.email}</span>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={D.phEmail} className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={label}>{t.demoRequest.phone}</span>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={label}>{t.demoRequest.location}</span>
                <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder={D.phLocation} className={field} />
              </label>
              <div className="flex flex-col gap-2 md:col-span-2">
                <span className={label}>{t.demoRequest.propertyType}</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="radiogroup" aria-label={t.demoRequest.propertyType}>
                  {[
                    ['Boutique Hotel', 'hotel'],
                    ['Vacation Rental', 'villa'],
                    ['Bed & Breakfast', 'bed'],
                    ['Multi-unit Hotel', 'domain'],
                  ].map(([v, icon], idx) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={propertyType === v}
                      onClick={() => setPropertyType(v)}
                      className={`stk-btn rounded-xl px-2 py-2.5 text-[12.5px] font-extrabold flex flex-col items-center gap-1 ${propertyType === v ? 'bg-zmoon text-ink' : 'bg-white text-ink'}`}
                    >
                      <span className="material-symbols-outlined text-[22px]">{icon}</span>
                      {D.types[idx] || v}
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className={label}>{t.demoRequest.message}</span>
                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="..." className={`${field} resize-none`} />
              </label>
              <div className="md:col-span-2 pt-1">
                {sendError && (
                  <p role="alert" className="mb-3 flex items-start gap-2 bg-[#ffe3df] border-[2.5px] border-ink rounded-xl px-4 py-3 text-[14px] font-bold text-ink">
                    <span className="material-symbols-outlined text-zcoral text-[20px]">error</span>
                    {sendError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="stk-btn w-full py-4 bg-zblue text-white rounded-xl font-extrabold text-[16px] disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      {t.demoRequest.submitting}
                    </>
                  ) : (
                    <>
                      {t.demoRequest.submitBtn}
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
