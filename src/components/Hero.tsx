import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { ArrowRight, MessageSquare, MapPin } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface HeroProps {
  currentLang: Language;
  onExploreRoomsClick: () => void;
  onBookYourStayClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  onExploreRoomsClick,
}) => {
  const t = TRANSLATIONS[currentLang];

  const heroWhatsappMessage = `Hello Neeladri Bhakta Niwas,

I want to book a comfortable stay in Puri.

Please share your available rooms, room prices and booking details.

Check-in Date:
Check-out Date:
Number of Guests:
Preferred Room Type:

Thank you.`;

  const whatsappBookingUrl = `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(heroWhatsappMessage)}`;

  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center overflow-hidden"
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
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-24 sm:py-32">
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
        <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8 text-balance font-light">
          Welcome to Neeladri Bhakta Niwas, your comfortable hotel accommodation on Grand Road in the sacred city of Puri. Enjoy a peaceful stay with your family while exploring the spiritual beauty of Shree Jagannath Temple.
        </p>

        {/* Customer-Friendly Booking Card Above Buttons */}
        <div className="max-w-2xl mx-auto mb-8 bg-[#30251D]/80 backdrop-blur-md p-5 sm:p-6 rounded-xl border border-[#E9D7BC]/40 shadow-xl text-center">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#E9D7BC] mb-2">
            Plan Your Peaceful Stay in Puri
          </h2>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light">
            Enjoy a comfortable stay at Neeladri Bhakta Niwas with your family and loved ones. Choose your room and send us your booking inquiry on WhatsApp. We’ll help you with your stay details.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            {/* Explore Our Rooms Button (Unchanged) */}
            <button
              onClick={onExploreRoomsClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-md bg-[#FFF3E2] text-[#30251D] hover:bg-white text-sm font-semibold tracking-wide transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer"
            >
              <span>{t.exploreRooms}</span>
              <ArrowRight className="w-4 h-4 text-[#B77A16]" />
            </button>

            {/* Premium Gold WhatsApp Booking Button */}
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Hero Direct Booking', 'WhatsApp to Book Your Stay')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-sm sm:text-base font-bold tracking-wide transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99] cursor-pointer border border-[#E9D7BC]/40"
            >
              <MessageSquare className="w-5 h-5 fill-current text-white shrink-0" />
              <span>WhatsApp to Book Your Stay</span>
              <ArrowRight className="w-4 h-4 text-[#FFF3E2] shrink-0" />
            </a>
          </div>

          {/* Small Subtext Below Button */}
          <p className="text-xs text-[#E9D7BC] font-medium tracking-wide mt-2">
            Send your booking inquiry directly on WhatsApp.
          </p>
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
