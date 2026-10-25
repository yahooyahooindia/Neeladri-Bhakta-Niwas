import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { Phone, MessageSquare, Navigation, MapPin } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick, trackDirectionsClick } from '../utils/analytics';

interface ContactProps {
  currentLang: Language;
}

export const Contact: React.FC<ContactProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FFF9F0] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-8 h-px bg-[#B77A16]" />
          <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
            {t.contact}
          </span>
          <span className="w-8 h-px bg-[#B77A16]" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4">
          Connect With Us
        </h2>

        <p className="font-serif text-lg text-[#30251D]/75 font-normal mb-10 max-w-xl mx-auto">
          We are delighted to assist your family with reservations and pilgrimage stay inquiries in Puri.
        </p>

        {/* Contact Card */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#E9D7BC] shadow-lg max-w-2xl mx-auto">
          {/* Logo Crest */}
          <div className="w-14 h-14 rounded-full border border-[#B77A16] flex items-center justify-center bg-[#FFF3E2] mx-auto mb-5 shadow-xs">
            <span className="font-serif text-[#B77A16] font-bold text-xl">NB</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D] mb-3">
            {HOTEL_INFO.name}
          </h3>

          <div className="flex items-center justify-center gap-2 text-[#30251D]/80 text-sm sm:text-base mb-2">
            <MapPin className="w-4 h-4 text-[#B77A16] shrink-0" />
            <span>Grand Road, Near Town Police Station</span>
          </div>

          <p className="text-xs sm:text-sm text-[#30251D]/70 mb-6">
            Puri, Odisha – 752001, India
          </p>

          <div className="inline-flex items-center gap-2 bg-[#FFF3E2] border border-[#E9D7BC] rounded-full px-5 py-2 mb-8">
            <Phone className="w-4 h-4 text-[#B77A16]" />
            <span className="text-xs text-[#30251D]/70">Direct Contact:</span>
            <a
              href={HOTEL_INFO.phoneHref}
              onClick={() => trackCallClick('Contact Section Direct')}
              className="font-bold text-sm text-[#30251D] hover:text-[#B77A16] transition-colors"
            >
              {HOTEL_INFO.phone}
            </a>
          </div>

          {/* Golden Action Buttons: Call Now, WhatsApp Booking, Get Directions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Call Now */}
            <a
              href={HOTEL_INFO.phoneHref}
              onClick={() => trackCallClick('Contact Section Button')}
              className="py-3 px-4 rounded-md bg-[#30251D] hover:bg-[#48372b] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#E9D7BC]" />
              <span>{t.callNow}</span>
            </a>

            {/* WhatsApp Booking */}
            <a
              href={HOTEL_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Contact Section Button', 'Direct Inquiry')}
              className="py-3 px-4 rounded-md bg-[#B77A16] hover:bg-[#986510] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </a>

            {/* Get Directions */}
            <a
              href={HOTEL_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirectionsClick('Contact Section Button')}
              className="py-3 px-4 rounded-md border border-[#B77A16] text-[#B77A16] hover:bg-[#B77A16] hover:text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>{t.getDirections}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
