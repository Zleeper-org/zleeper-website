import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Koala, SectionHead } from '../home/ui';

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
  const faqList = t.faq.items || faqs;
  // Track open items by question, so filtering never opens the wrong answer.
  const [open, setOpen] = useState<string[]>(() => (faqList[0] ? [faqList[0].question] : []));
  const [searchFilter, setSearchFilter] = useState('');

  const toggleFAQ = (q: string) => setOpen((prev) => (prev.includes(q) ? prev.filter((x) => x !== q) : [...prev, q]));

  const needle = searchFilter.toLowerCase();
  const filteredFaqs = faqList.filter((f) => f.question.toLowerCase().includes(needle) || f.answer.toLowerCase().includes(needle));

  return (
    <section id="faq" className="relative py-16 sm:py-24 bg-white dots-ink border-b-[3px] border-ink scroll-mt-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHead badge={t.faq.badge} title={t.faq.title} subtitle={t.faq.subtitle} />
          <div className="mt-6 flex items-center gap-2 bg-white rounded-xl border-[2.5px] border-ink px-3 py-2.5 focus-within:ring-4 focus-within:ring-zmoon/60">
            <span className="material-symbols-outlined text-ink/60">search</span>
            <input
              type="text"
              placeholder={t.faq.placeholder}
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              aria-label={t.faq.placeholder}
              className="flex-1 bg-transparent outline-none text-[15px] font-semibold text-ink placeholder:text-ink/40"
            />
          </div>
          <div className="hidden lg:flex mt-8 items-end gap-3">
            <Koala mood="happy" className="w-20 h-20 animate-bob" />
            <span className="relative bg-zmoon stk rounded-2xl px-3 py-2 font-display font-extrabold text-ink text-[15px] mb-10 -rotate-2">
              sales@zleeperglobal.com
            </span>
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = open.includes(faq.question);
              return (
                <div key={faq.question} className={`rounded-2xl stk overflow-hidden transition-colors ${isOpen ? 'bg-[#eaf2ff]' : 'bg-white'}`}>
                  <button
                    onClick={() => toggleFAQ(faq.question)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 text-left flex justify-between items-center gap-3 font-display font-extrabold text-ink text-[17px] sm:text-[19px] leading-snug"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`w-8 h-8 rounded-lg border-2 border-ink flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? 'bg-zmoon rotate-45' : 'bg-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                        <p className="px-4 sm:px-5 pb-5 text-ink/75 text-[15px] font-medium leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <p className="bg-white stk rounded-2xl p-6 text-center text-ink/70 font-semibold">
              No matching questions found. Feel free to contact our live support!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
