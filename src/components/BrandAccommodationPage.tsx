import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { Language, PageRoute, RoomInfo } from '../types';
import { MapPin, Phone, MessageSquare, Navigation, Check, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';
import { trackWhatsAppClick, trackCallClick, trackDirectionsClick } from '../utils/analytics';

interface BrandPageProps {
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onViewRoomDetails: (room: RoomInfo) => void;
}

export const BrandAccommodationPage: React.FC<BrandPageProps> = ({
  currentLang,
  onNavigate,
  onViewRoomDetails,
}) => {
  const handleBrandWhatsApp = () => {
    trackWhatsAppClick('Brand Page Header CTA', 'Neeladri Bhakta Niwas Booking');
    const msg = `Hello Neeladri Bhakta Niwas,

I would like to inquire about booking a room at Neeladri Bhakta Niwas in Puri.

Check-in Date:
Check-out Date:
Number of Guests:
Room Preference (Double / Triple / Four Bed):

Please share availability and current booking rates.

Thank you.`;
    window.open(`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FFF3E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#30251D]/60 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B77A16] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#B77A16] font-medium">Neeladri Bhakta Niwas Puri</span>
        </nav>

        {/* Hero Header Block */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Official Property Information & Reservations
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          {/* Exact H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-5 text-balance">
            Neeladri Bhakta Niwas Puri
          </h1>

          <p className="text-base sm:text-lg text-[#30251D]/80 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            Welcome to the direct information portal for <strong>Neeladri Bhakta Niwas</strong>, a trusted, peaceful boutique accommodation located on Grand Road near Town Police Station in Puri, Odisha.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={handleBrandWhatsApp}
              className="px-6 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Neeladri Bhakta Niwas Online Booking via WhatsApp</span>
            </button>

            <a
              href={HOTEL_INFO.phoneHref}
              onClick={() => trackCallClick('Brand Page Call')}
              className="px-6 py-3.5 rounded-md bg-[#30251D] hover:bg-[#48372b] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#E9D7BC]" />
              <span>Contact Number: {HOTEL_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Comprehensive Brand Narrative Incorporating Target Keywords */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-sm space-y-6 text-sm sm:text-base text-[#30251D]/85 leading-relaxed font-light">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
            Authentic Hospitality at Bhakta Niwas Puri on Grand Road
          </h2>
          <p>
            When searching for <strong>neeladri bhakta niwas puri</strong> or exploring options for <strong>bhakta niwas in puri</strong>, yatris and vacationers seek a sanctuary that combines spiritual serenity with modern lodging standards. <strong>Neeladri Bhakta Niwas</strong> was established to provide respectful, immaculate, and affordable accommodation along the sacred path of Mahaprabhu Shree Jagannath.
          </p>
          <p>
            Many pilgrims researching <strong>jagannath puri bhakta niwas online booking</strong>, <strong>bhakta niwas puri online booking</strong>, or <strong>bhakta niwas puri room booking</strong> often encounter confusing aggregator directories or third-party reservation brokers. Whether your search is for <strong>puri bhakta niwas</strong> or <strong>bhakta niwas jagannath puri</strong>, our independent guest house provides direct personal service with zero middleman surcharge.
          </p>
          <p>
            Devotees also frequently search using the alternate spelling <strong>niladri bhakta niwas</strong> or <strong>niladri bhakta niwas puri</strong>. We confirm that whether you spell our name Neeladri or Niladri, you are contacting our official property located on Grand Road near Town Police Station in Puri.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 pt-4 border-t border-[#E9D7BC]">
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#30251D]">
                Verified Business Details & Direct Contact Numbers
              </h3>
              <p>
                To ensure total transparency and protect travelers against misleading advertisements, please confirm our authentic credentials for <strong>neeladri bhakta niwas puri odisha</strong>:
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#30251D]/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                  <span><strong>Full Address:</strong> Grand Road, Near Town Police Station, Puri, Odisha – 752001, India</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span><strong>Neeladri Bhakta Niwas Contact Number:</strong> 84097 34586</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span><strong>Neeladri Bhakta Niwas Puri Contact Number:</strong> 84097 34586 (or <strong>niladri bhakta niwas puri contact number</strong>: 84097 34586)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span><strong>WhatsApp Desk:</strong> +91 84097 34586</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span><strong>Landmark:</strong> Adjacent to Town Police Station on Grand Road</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#E9D7BC] shadow-sm">
              <img
                src="/src/assets/images/hotel_exterior_grand_road_1792949429027.jpg"
                alt="Neeladri Bhakta Niwas Puri property exterior"
                className="w-full h-56 sm:h-64 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-3 bg-[#FFF9F0] text-xs text-[#30251D]/75 border-t border-[#E9D7BC] flex items-center justify-between">
                <span>Grand Road Facade</span>
                <span className="text-[#B77A16] font-semibold">Puri – 752001</span>
              </div>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#30251D] pt-4">
            How to Complete Your Neeladri Bhakta Niwas Room Booking
          </h3>
          <p>
            Whether your search was inspired by queries for <strong>bhakta niwas puri</strong>, <strong>bhakta niwas puri room booking</strong>, or <strong>bhakta niwas jagannath puri</strong>, reserving your room with us is straightforward and secure:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[#30251D]/80">
            <li><strong>Step 1:</strong> Select from our verified rooms (Double Bed Room, Triple Bed Room, Four Bed Room, or 5+ Bed Family Group Room).</li>
            <li><strong>Step 2:</strong> Tap the WhatsApp booking button or call our direct contact line (84097 34586).</li>
            <li><strong>Step 3:</strong> Share your expected check-in date, check-out date, and total number of family members.</li>
            <li><strong>Step 4:</strong> Our reception desk verifies current room availability and quotes your genuine tariff with zero middleman surcharge.</li>
          </ol>
          <p className="text-xs text-[#30251D]/70 italic">
            * Note: While travelers often search for "jagannath bhakta niwas puri" or "bhakta niwas in puri", please note that Neeladri Bhakta Niwas operates as an independent, private guest house on Grand Road and is not managed by the Shree Jagannath Temple Administration (SJTA).
          </p>
        </div>

        {/* Room Categories Section */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D] mb-2">
              Neeladri Bhakta Niwas Rooms
            </h2>
            <p className="text-xs sm:text-sm text-[#30251D]/75 font-light">
              Explore the four distinct room configurations ready for your pilgrimage stay:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS_DATA.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-xl border border-[#E9D7BC] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <img
                    src={room.image}
                    alt={`${room.name} at Neeladri Bhakta Niwas Puri`}
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#30251D] mb-1">
                      {room.name}
                    </h3>
                    <p className="text-xs text-[#B77A16] font-semibold mb-2">
                      {room.sleepingSpaces}
                    </p>
                    <p className="text-xs text-[#30251D]/75 line-clamp-3 mb-4 font-light">
                      {room.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <button
                    onClick={() => onViewRoomDetails(room)}
                    className="w-full py-2 rounded-md border border-[#E9D7BC] text-xs font-semibold text-[#30251D] hover:bg-[#FFF3E2] transition-colors cursor-pointer"
                  >
                    View Room Specifications
                  </button>
                  <button
                    onClick={() => {
                      trackWhatsAppClick('Brand Room Card', room.name);
                      window.open(
                        `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(room.whatsappMessage)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    className="w-full py-2 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire About This Room</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Google Maps Directions Section */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h3 className="font-serif text-2xl font-bold text-[#30251D]">
              Visit Neeladri Bhakta Niwas in Person
            </h3>
            <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed font-light">
              We are located on Grand Road (Bada Danda), Near Town Police Station, Puri, Odisha – 752001. E-rickshaws (totos) and auto-rickshaws can easily take you from Puri Railway Station (~2.0 km) to our entrance in 8–10 minutes.
            </p>
            <div className="pt-2">
              <a
                href={HOTEL_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDirectionsClick('Brand Page Maps')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#30251D] hover:bg-[#48372b] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#E9D7BC]" />
                <span>Open Google Maps Directions</span>
              </a>
            </div>
          </div>

          <div className="w-full lg:w-96 rounded-xl overflow-hidden border border-[#E9D7BC] shadow-xs h-56">
            <iframe
              title="Neeladri Bhakta Niwas Puri Map"
              src={HOTEL_INFO.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#B77A16] hover:text-[#986510] cursor-pointer"
          >
            <span>← Back to Hotel Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
};
