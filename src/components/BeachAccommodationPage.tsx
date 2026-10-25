import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { Language, PageRoute, RoomInfo } from '../types';
import { Waves, Navigation, Check, MessageSquare, ArrowLeft, MapPin } from 'lucide-react';
import { trackWhatsAppClick, trackDirectionsClick } from '../utils/analytics';

interface BeachPageProps {
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onViewRoomDetails: (room: RoomInfo) => void;
}

export const BeachAccommodationPage: React.FC<BeachPageProps> = ({
  currentLang,
  onNavigate,
  onViewRoomDetails,
}) => {
  const handleBeachWhatsApp = () => {
    trackWhatsAppClick('Beach SEO Page', 'Puri Stay Inquiry');
    const msg = `Hello Neeladri Bhakta Niwas,

I am visiting Puri and would like to inquire about room availability.

Check-in Date:
Check-out Date:
Number of Guests:

Please share the available room categories and price.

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
          <span className="text-[#B77A16] font-medium">Hotel Near Puri Sea Beach & Grand Road</span>
        </nav>

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Verified Location & Connectivity
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-5 text-balance">
            Hotel in Puri Sea Beach Connectivity & Grand Road Stay
          </h1>

          <p className="text-base sm:text-lg text-[#30251D]/80 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            Looking for <strong>hotels in puri near beach</strong> with convenient access to both Shree Jagannath Temple and Puri Sea Beach? Neeladri Bhakta Niwas on Grand Road is located approximately 2.5 km (a comfortable 10-minute drive) from the Golden Beach, offering an ideal peaceful base for visiting travelers.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={handleBeachWhatsApp}
              className="px-6 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire Room Availability on WhatsApp</span>
            </button>

            <a
              href={HOTEL_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirectionsClick('Beach SEO Page')}
              className="px-6 py-3.5 rounded-md border border-[#B77A16] text-[#B77A16] hover:bg-[#B77A16] hover:text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>View Route to Beach on Google Maps</span>
            </a>
          </div>
        </div>

        {/* Location & Beach Access Clarification */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
                Accurate Beach Distance & Travel Guide
              </h2>
              <p className="text-sm text-[#30251D]/80 leading-relaxed font-light">
                To ensure total honesty and transparency for all guests comparing a <strong>hotel near sea beach puri</strong> with lodging in the cultural town center:
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#30251D]/85">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                  <span><strong>Actual Location:</strong> Grand Road, Near Town Police Station, Puri. We are located in the central cultural heart of Puri, not beachfront or sea-facing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                  <span><strong>Distance to Puri Golden Beach:</strong> ~2.5 km (approximately 8 to 10 minutes by auto-rickshaw, toto, or taxi via VIP Road / Beach Road). Devotees seeking a <strong>hotel in puri sea beach</strong> area often find that our Grand Road location provides vastly superior peace and quick access to temple rituals.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                  <span><strong>Why Choose Grand Road:</strong> Unlike many <strong>hotels in puri near sea beach</strong> that suffer from continuous coastal horn noise, pedestrian swarms, and damp sea air, staying on Grand Road offers clean air, immediate access to Shree Jagannath Temple (~1.2 km), and easy 10-minute transit to the beach whenever you desire a seaside stroll.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#30251D]">
                Puri Distance Matrix
              </h3>
              <div className="space-y-2 text-xs text-[#30251D]/80">
                <div className="flex justify-between pb-2 border-b border-[#E9D7BC]">
                  <span>Puri Golden Beach (Blue Flag)</span>
                  <span className="font-semibold text-[#B77A16]">~2.5 km (10 min)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#E9D7BC]">
                  <span>Shree Jagannath Temple</span>
                  <span className="font-semibold text-[#B77A16]">~1.2 km (5 min)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#E9D7BC]">
                  <span>Puri Railway Station</span>
                  <span className="font-semibold text-[#B77A16]">~2.0 km (8 min)</span>
                </div>
                <div className="flex justify-between">
                  <span>Town Police Station</span>
                  <span className="font-semibold text-[#B77A16]">1 min walk</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center pt-4">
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
