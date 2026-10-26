import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { Language } from '../types';
import { MessageSquare, MapPin } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface HeroProps {
  currentLang: Language;
  onExploreRoomsClick: () => void;
  onBookYourStayClick?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const whatsappMessage = 'Hello Neeladri Bhakta Niwas, I want to book a room. Please share availability and price.';
  const whatsappBookingUrl = `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section
      id="home"
      className="relative min-h-[85vh] lg:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Gentle Ken Burns / Zoom Effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/regenerated_image_1792956460989.webp"
          alt="Neeladri Bhakta Niwas comfortable bedroom interior"
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite] transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured dark scrim for readability while preserving warm golden ambiance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1712]/90 via-[#261D17]/70 to-[#1E1712]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(30,23,18,0.4)_100%)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-20 sm:py-28">
        {/* Clean Kicker */}
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="h-px w-8 bg-[#E9D7BC]/80" />
          <span className="text-xs sm:text-sm font-medium tracking-[0.25em] text-[#E9D7BC] uppercase">
            Puri · Odisha · Sacred Stay
          </span>
          <div className="h-px w-8 bg-[#E9D7BC]/80" />
        </div>

        {/* Hotel Name & SEO H1 Title */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#FFF3E2] drop-shadow-sm mb-4 text-balance">
          Neeladri Bhakta Niwas – Comfortable Hotel Stay in Puri
        </h1>

        {/* Subtitle Tagline */}
        <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#E9D7BC] font-normal mb-4">
          {HOTEL_INFO.tagline}
        </p>

        {/* Secondary Heading */}
        <p className="text-base sm:text-lg md:text-xl font-medium text-white/90 tracking-wide mb-6">
          {HOTEL_INFO.subheading}
        </p>

        {/* Informative Welcome Paragraph */}
        <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10 text-balance font-light">
          Welcome to Neeladri Bhakta Niwas, your comfortable hotel accommodation on Grand Road in the sacred city of Puri. Enjoy a peaceful stay with your family while exploring the spiritual beauty of Shree Jagannath Temple.
        </p>

        {/* Single WhatsApp Check Availability Action Button */}
        <div className="flex flex-col items-center justify-center gap-3">
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('Hero Direct Booking', 'Check Availability on WhatsApp')}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-base sm:text-lg font-bold tracking-wide transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-[0.99] cursor-pointer border border-[#E9D7BC]/40"
          >
            <MessageSquare className="w-6 h-6 fill-current text-white shrink-0" />
            <span>Check Availability on WhatsApp</span>
          </a>
        </div>

        {/* Subtle Location Trust Strip */}
        <div className="mt-12 inline-flex items-center gap-2 text-xs text-[#E9D7BC]/90 font-light">
          <MapPin className="w-4 h-4 text-[#E9D7BC]" />
          <span>Grand Road, Near Town Police Station, Puri, Odisha – 752001</span>
        </div>
      </div>
    </section>
  );
};
