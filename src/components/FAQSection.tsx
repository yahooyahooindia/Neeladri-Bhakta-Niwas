import React, { useState } from 'react';
import { FAQ_DATA, HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { ChevronDown, MessageSquare, HelpCircle } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface FAQSectionProps {
  currentLang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsAppInquiry = () => {
    trackWhatsAppClick('FAQ Section', 'General Question');
    window.open(HOTEL_INFO.whatsappBaseUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faqs" className="py-20 sm:py-28 bg-[#FFF9F0] relative border-t border-[#E9D7BC]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {t.faqs || 'Frequently Asked Questions'}
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4 text-balance">
            Hotel & Booking FAQs
          </h2>

          <p className="font-serif text-base sm:text-lg text-[#30251D]/75 font-normal text-balance">
            Helpful answers to common questions about our room categories, Grand Road location, and WhatsApp reservations.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-[#E9D7BC] shadow-xs transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full py-4.5 px-6 text-left flex items-center justify-between gap-4 hover:bg-[#FFFDF9] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFF3E2] text-[#B77A16] font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-[#E9D7BC]">
                      {index + 1}
                    </span>
                    <span className="font-serif text-base sm:text-lg font-bold text-[#30251D] leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B77A16] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#30251D]/80 leading-relaxed font-light border-t border-[#E9D7BC]/40 bg-[#FFFDF9]/60">
                    <p className="mt-2">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Assistance Banner */}
        <div className="mt-12 bg-[#FFF3E2] border border-[#E9D7BC] rounded-xl p-6 sm:p-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-serif text-xl font-bold text-[#30251D]">
              Have More Questions Before Booking?
            </h3>
            <p className="text-xs sm:text-sm text-[#30251D]/75 mt-1">
              Our front desk on Grand Road is available directly on WhatsApp for instant assistance.
            </p>
          </div>

          <button
            onClick={handleWhatsAppInquiry}
            className="shrink-0 px-6 py-3 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
};
