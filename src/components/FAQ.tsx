import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How long does it take to set up?',
    answer:
      'Most properties are fully live in under 24 hours. Our migration team handles the heavy lifting, importing your existing bookings from other systems at no extra cost.',
  },
  {
    question: 'How fast is the channel synchronization?',
    answer:
      'We use ultra-fast 2-way XML/API connections. When a booking happens on Booking.com, all other channels are updated in under 30 seconds, virtually eliminating double bookings.',
  },
  {
    question: 'Can I use my own payment processor?',
    answer:
      'Yes! Zleeper integrates with Stripe, PayPal, and 20+ other global payment gateways. You maintain full control over your funds and payout schedules.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'All plans include 24/7 live chat and email support. Enterprise and Hotel plans also include a dedicated account manager and priority phone support.',
  },
  {
    question: 'Is there a long-term contract?',
    answer:
      'No. Zleeper is a month-to-month subscription. You can cancel or change your plan at any time with no penalty fees.',
  },
  {
    question: 'Do you charge commission on bookings?',
    answer:
      'Never. We believe in transparent SaaS pricing. You pay your monthly subscription per room/unit, and keep 100% of your booking revenue.',
  },
];

export const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [searchFilter, setSearchFilter] = useState('');

  const faqList = t.faq.items || faqs;

  const toggleFAQ = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  const filteredFaqs = faqList.filter(
    (f) =>
      f.question.toLowerCase().includes(searchFilter.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0058bc]/10 text-[#0058bc] text-xs font-bold uppercase tracking-wider">
            {t.faq.badge}
          </div>
          <h2 className="font-headline-lg text-[32px] sm:text-[40px] text-[#0f172a]">
            {t.faq.title}
          </h2>
          <p className="text-[#414755] font-body-md">{t.faq.subtitle}</p>

          {/* Quick FAQ Filter */}
          <div className="pt-2">
            <input
              type="text"
              placeholder={t.faq.placeholder}
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full max-w-md px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0058bc]/20 shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, originalIndex) => {
              const isOpen = openIndices.includes(originalIndex);
              return (
                <div
                  key={originalIndex}
                  className="glass rounded-2xl border border-white/60 overflow-hidden shadow-sm transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFAQ(originalIndex)}
                    className="w-full p-4 sm:p-6 text-left cursor-pointer flex justify-between items-center font-bold text-[#0f172a] text-base sm:text-lg hover:text-[#0058bc] transition-colors gap-3"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined transition-transform duration-300 text-[#0058bc] shrink-0 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    >
                      add
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[#414755] font-body-md leading-relaxed animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-500 py-8">
              No matching questions found. Feel free to contact our live support!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
