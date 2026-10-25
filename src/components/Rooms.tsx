import React from 'react';
import { ROOMS_DATA, HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { RoomInfo, Language, PageRoute } from '../types';
import { Bed, Check, MessageSquare, Eye, ExternalLink } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface RoomsProps {
  currentLang: Language;
  onViewDetails: (room: RoomInfo) => void;
  onNavigate?: (route: PageRoute) => void;
}

export const Rooms: React.FC<RoomsProps> = ({ currentLang, onViewDetails, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];

  const handleWhatsAppBooking = (room: RoomInfo) => {
    trackWhatsAppClick('Homepage Room Card', room.name);
    const url = `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
      room.whatsappMessage
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-[#FFF9F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {t.rooms}
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4 text-balance">
            {t.roomsHeading}
          </h2>

          <p className="font-serif text-lg sm:text-xl text-[#30251D]/75 font-normal text-balance">
            {t.roomsSubheading}
          </p>
        </div>

        {/* 4-Category Responsive Grid: 1 col mobile, 2 tablet, 4 desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
          {ROOMS_DATA.map((room) => {
            const displayName =
              currentLang === 'hi'
                ? room.hindiName
                : currentLang === 'or'
                ? room.odiaName
                : room.name;

            return (
              <div
                key={room.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E9D7BC] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              >
                {/* 1. Large Room Photograph */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF3E2]">
                  <img
                    src={room.image}
                    alt={`${room.name} at Neeladri Bhakta Niwas Puri`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle dark gradient scrim at the bottom for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                  {/* Sleeping Space Badge in corner */}
                  <div className="absolute bottom-3 left-3 bg-[#30251D]/90 backdrop-blur-xs text-[#FFF3E2] px-3 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 shadow-sm border border-[#E9D7BC]/20">
                    <Bed className="w-3.5 h-3.5 text-[#E9D7BC]" />
                    <span>{room.sleepingSpaces}</span>
                  </div>

                  {/* Room category index */}
                  <div className="absolute top-3 right-3 bg-[#FFF3E2]/90 backdrop-blur-xs text-[#30251D] px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase border border-[#E9D7BC]">
                    {room.tagline}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* 2. Room Name with SEO link */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3
                        onClick={() => onNavigate && onNavigate(room.slug)}
                        className={`font-serif text-2xl font-bold text-[#30251D] group-hover:text-[#B77A16] transition-colors ${
                          onNavigate ? 'cursor-pointer hover:underline' : ''
                        }`}
                      >
                        {displayName}
                      </h3>
                      {onNavigate && (
                        <button
                          onClick={() => onNavigate(room.slug)}
                          className="text-[11px] font-semibold text-[#B77A16] hover:text-[#986510] inline-flex items-center gap-0.5 cursor-pointer shrink-0"
                          title="View dedicated room page"
                        >
                          <span>Page</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* 3. Short Description */}
                    <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed line-clamp-3 mb-4 font-light">
                      {room.description}
                    </p>

                    {/* 4. Details List */}
                    <div className="space-y-1.5 mb-5 pb-5 border-b border-[#E9D7BC]/60">
                      {room.details.slice(0, 3).map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#30251D]/80">
                          <Check className="w-3.5 h-3.5 text-[#B77A16] shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price Display */}
                    <div className="mb-6">
                      <span className="text-[11px] text-[#30251D]/60 uppercase tracking-wider block font-medium">
                        Tariff & Rates
                      </span>
                      <span className="font-serif text-lg font-bold text-[#B77A16]">
                        {room.priceNote}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons: View Details & Book This Room */}
                  <div className="space-y-2.5 pt-2">
                    {/* View Room Details */}
                    <button
                      onClick={() => onViewDetails(room)}
                      className="w-full py-2.5 px-4 rounded-md border border-[#E9D7BC] bg-[#FFF3E2]/50 hover:bg-[#FFF3E2] text-[#30251D] text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#B77A16]" />
                      <span>{t.viewDetails}</span>
                    </button>

                    {/* Book This Room (WhatsApp) */}
                    <button
                      onClick={() => handleWhatsAppBooking(room)}
                      className="w-full py-2.5 px-4 rounded-md bg-[#B77A16] hover:bg-[#986510] active:scale-[0.99] text-white text-xs font-semibold tracking-wide uppercase transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{t.bookThisRoom}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on genuine rates & WhatsApp booking */}
        <div className="mt-12 text-center text-xs text-[#30251D]/65 max-w-xl mx-auto">
          <p>
            * WhatsApp is used for booking inquiries and confirmation directly with the hotel management. No advance payment is collected online.
          </p>
        </div>
      </div>
    </section>
  );
};
