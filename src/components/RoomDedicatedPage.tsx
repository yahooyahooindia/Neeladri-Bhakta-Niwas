import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { RoomInfo, Language, PageRoute } from '../types';
import { Bed, Check, MessageSquare, Phone, Calendar, ArrowLeft, ShieldCheck, Clock } from 'lucide-react';
import { trackWhatsAppClick, trackCallClick } from '../utils/analytics';

interface RoomDedicatedPageProps {
  room: RoomInfo;
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onOpenInquiryForm: (roomName: string) => void;
}

export const RoomDedicatedPage: React.FC<RoomDedicatedPageProps> = ({
  room,
  currentLang,
  onNavigate,
  onOpenInquiryForm,
}) => {
  const otherRooms = ROOMS_DATA.filter((r) => r.id !== room.id);

  const handleWhatsAppBooking = () => {
    trackWhatsAppClick(`Dedicated Page: ${room.name}`, room.name);
    window.open(
      `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(room.whatsappMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handlePhoneCall = () => {
    trackCallClick(`Dedicated Page: ${room.name}`);
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FFF3E2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#30251D]/60 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B77A16] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <button onClick={() => onNavigate('family-hotel-rooms')} className="hover:text-[#B77A16] cursor-pointer">
            Rooms
          </button>
          <span>/</span>
          <span className="text-[#B77A16] font-medium">{room.name}</span>
        </nav>

        {/* Top Header Block */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-6 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {room.tagline} · Puri Accommodation
            </span>
          </div>

          {/* Dedicated H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-3 text-balance">
            {room.name} in Puri
          </h1>

          <p className="text-sm sm:text-base text-[#30251D]/75 font-light max-w-3xl text-balance">
            {room.description}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: Authentic Room Image & Visual Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#E9D7BC] shadow-lg bg-white relative">
              <img
                src={room.image}
                alt={`Neeladri Bhakta Niwas ${room.name} in Puri`}
                className="w-full h-80 sm:h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-[#30251D]/90 backdrop-blur-xs text-[#FFF3E2] px-4 py-2 rounded-md text-xs sm:text-sm font-medium flex items-center gap-2 border border-[#E9D7BC]/20">
                <Bed className="w-4 h-4 text-[#E9D7BC]" />
                <span>{room.sleepingSpaces}</span>
              </div>
            </div>

            {/* Room Features */}
            <div className="bg-white rounded-xl p-6 border border-[#E9D7BC] shadow-xs">
              <h2 className="font-serif text-xl font-bold text-[#30251D] mb-4">
                Room Highlights & Sleeping Comfort
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#30251D]/85">
                    <Check className="w-4 h-4 text-[#B77A16] shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Amenities */}
            <div className="bg-white rounded-xl p-6 border border-[#E9D7BC] shadow-xs">
              <h2 className="font-serif text-xl font-bold text-[#30251D] mb-4">
                Included Amenities & Facilities
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#FFF9F0] border border-[#E9D7BC] text-xs text-[#30251D] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B77A16] shrink-0" />
                    <span className="font-medium truncate">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room-Specific SEO Descriptive Content */}
            <div className="bg-white rounded-xl p-6 border border-[#E9D7BC] shadow-xs space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#30251D]">
                Detailed Overview: {room.name} in Puri
              </h2>

              {room.id === 'double-bed' && (
                <div className="text-xs sm:text-sm text-[#30251D]/80 space-y-2 leading-relaxed font-light">
                  <p>
                    When searching for a comfortable <strong>double bed hotel in puri</strong>, couples and devotional travelers look for a quiet, spotless refuge close to the temple. Our <strong>double bed room in puri</strong> is thoughtfully appointed with clean cotton linens, ambient bedside lamps, and an attached sanitary bathroom.
                  </p>
                  <p>
                    As a dedicated <strong>double bed room hotel in puri</strong> situated on Grand Road, Neeladri Bhakta Niwas offers the perfect <strong>2 person room in puri</strong> where you can recharge in absolute peace after attending early morning temple rituals.
                  </p>
                </div>
              )}

              {room.id === 'triple-bed' && (
                <div className="text-xs sm:text-sm text-[#30251D]/80 space-y-2 leading-relaxed font-light">
                  <p>
                    For parents traveling with a teenager or small groups of friends, reserving a <strong>triple bed room in puri</strong> provides individual sleeping comfort without having to book two separate rooms. Our popular <strong>triple sharing room puri</strong> configuration features three dedicated sleeping spaces and ample luggage area.
                  </p>
                  <p>
                    Recognized as a leading <strong>3 bed room hotel in puri</strong>, we ensure that every guest in this <strong>3 person hotel room in puri</strong> enjoys fresh linens, dependable 24/7 water supply, and attentive housekeeping throughout their pilgrimage.
                  </p>
                </div>
              )}

              {room.id === 'four-bed' && (
                <div className="text-xs sm:text-sm text-[#30251D]/80 space-y-2 leading-relaxed font-light">
                  <p>
                    Our premier <strong>four bed room in puri</strong> is specifically crafted for larger households, pilgrim groups, and families with children. As a sought-after <strong>4 bed family room puri</strong>, this spacious unit provides four separate, comfortable beds so everyone can stay together safely.
                  </p>
                  <p>
                    Devotees comparing options for a <strong>four bed room hotel in puri</strong> or searching for an expansive <strong>4 person hotel room in puri</strong> will find that our <strong>4 bed room in puri</strong> on Grand Road delivers exceptional cleanliness, attached bathroom facilities, and generous floor space at direct reception tariffs.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Direct Booking Card & Tariff Note */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#E9D7BC] shadow-md sticky top-28">
              <span className="text-[11px] font-semibold tracking-wider text-[#B77A16] uppercase block mb-1">
                Direct Hotel Booking
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#30251D] mb-2">
                {room.name}
              </h3>
              
              <div className="p-4 rounded-lg bg-[#FFF9F0] border border-[#E9D7BC] mb-6">
                <span className="text-xs text-[#30251D]/60 uppercase tracking-wide block font-semibold">
                  Room Tariff
                </span>
                <span className="font-serif text-2xl font-bold text-[#B77A16]">
                  {room.priceNote}
                </span>
                <p className="text-xs text-[#30251D]/70 mt-1">
                  Transparent pricing directly from reception without third-party commission.
                </p>
              </div>

              {/* Dedicated Booking CTAs */}
              <div className="space-y-3">
                <button
                  onClick={handleWhatsAppBooking}
                  className="w-full py-3.5 px-4 rounded-md bg-[#B77A16] hover:bg-[#986510] active:scale-[0.99] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book {room.name} on WhatsApp</span>
                </button>

                <button
                  onClick={() => onOpenInquiryForm(room.name)}
                  className="w-full py-3 px-4 rounded-md border border-[#E9D7BC] bg-[#FFF3E2]/50 hover:bg-[#FFF3E2] text-[#30251D] text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#B77A16]" />
                  <span>Fill Booking Form</span>
                </button>

                <a
                  href={HOTEL_INFO.phoneHref}
                  onClick={handlePhoneCall}
                  className="w-full py-2.5 px-4 rounded-md border border-[#30251D]/20 hover:border-[#30251D] text-[#30251D] text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B77A16]" />
                  <span>Call Reception: {HOTEL_INFO.phone}</span>
                </a>
              </div>

              {/* Verified Trust Badges */}
              <div className="mt-6 pt-6 border-t border-[#E9D7BC]/70 space-y-2 text-xs text-[#30251D]/75">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span>Verified location on Grand Road near Police Station</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span>Fast check-in assistance & 24/7 staff support</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Room Options */}
        <div className="border-t border-[#E9D7BC] pt-12">
          <h2 className="font-serif text-2xl font-bold text-[#30251D] mb-6 text-center">
            Explore Other Room Categories at Neeladri Bhakta Niwas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {otherRooms.map((other) => (
              <div
                key={other.id}
                onClick={() => onNavigate(other.slug)}
                className="bg-white rounded-xl border border-[#E9D7BC] p-5 flex items-center gap-4 cursor-pointer hover:shadow-md hover:border-[#B77A16] transition-all"
              >
                <img
                  src={other.image}
                  alt={other.name}
                  className="w-20 h-20 rounded-lg object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#30251D]">
                    {other.name}
                  </h3>
                  <p className="text-xs text-[#B77A16] font-semibold">
                    {other.sleepingSpaces}
                  </p>
                  <p className="text-xs text-[#30251D]/60 mt-0.5">
                    View room specifications →
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center pt-10">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B77A16] hover:text-[#986510] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Hotel Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
};
