import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { Language, PageRoute, RoomInfo } from '../types';
import { MapPin, Navigation, MessageSquare, Check, Compass, Shield, ArrowRight, Clock, Info } from 'lucide-react';
import { trackWhatsAppClick, trackDirectionsClick } from '../utils/analytics';

interface TemplePageProps {
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onViewRoomDetails: (room: RoomInfo) => void;
}

export const TempleAccommodationPage: React.FC<TemplePageProps> = ({
  currentLang,
  onNavigate,
  onViewRoomDetails,
}) => {
  const handleTempleWhatsApp = () => {
    trackWhatsAppClick('Temple SEO Page', 'Temple Stay Inquiry');
    const msg = `Hello Neeladri Bhakta Niwas,

I am planning a visit to Shree Jagannath Temple in Puri and would like to inquire about hotel room availability and rates.

Check-in Date:
Check-out Date:
Number of Guests:
Room Preference (Double / Triple / Four Bed):

Thank you.`;
    window.open(`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FFF3E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-[#30251D]/60 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B77A16] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#B77A16] font-medium">Hotel Accommodation Near Jagannath Temple</span>
        </nav>

        {/* Hero Header Block */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Pilgrim Accommodation in Puri
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          {/* Exact Single H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-5 text-balance">
            Hotel Accommodation in Puri Near Jagannath Temple
          </h1>

          <p className="text-base sm:text-lg text-[#30251D]/80 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            Searching for a trusted <strong>hotel near jagannath temple puri</strong>? Neeladri Bhakta Niwas provides quiet, family-friendly accommodation on Grand Road near Town Police Station—conveniently situated approximately 1.2 km from the sacred Singhadwara (Lion's Gate).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={handleTempleWhatsApp}
              className="px-6 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire for Temple Stay on WhatsApp</span>
            </button>

            <a
              href={HOTEL_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirectionsClick('Temple SEO Page')}
              className="px-6 py-3.5 rounded-md border border-[#B77A16] text-[#B77A16] hover:bg-[#B77A16] hover:text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions to Temple (~1.2 km)</span>
            </a>
          </div>
        </div>

        {/* In-depth 800-1000 Words Content Section */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-sm space-y-6 text-sm sm:text-base text-[#30251D]/85 leading-relaxed font-light">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
            Peaceful Pilgrim Stay on Grand Road Near Shree Jagannath Temple
          </h2>
          <p>
            Every year, millions of devout yatris journey from across India and around the globe to seek the divine blessings of Lord Jagannath, Lord Balabhadra, and Devi Subhadra. When planning a spiritual pilgrimage to the holy city, choosing comfortable <strong>accommodation near jagannath temple puri</strong> is of supreme importance. Pilgrims frequently evaluate various <strong>hotels near jagannath temple puri orissa</strong> to find lodging that allows them to attend early morning Mangala Arati and evening Sandhya Arati without enduring exhaustingly long commutes or noisy environments.
          </p>
          <p>
            Among <strong>hotels near jagannath puri</strong>, location selection is critical. Staying directly outside the temple walls may initially sound appealing, but properties on the immediate perimeter often suffer from extreme noise, strict traffic cordons, barricaded lanes during festivals, and continuous crowd movement throughout the night. By contrast, Neeladri Bhakta Niwas provides a peaceful <strong>stay near jagannath temple puri</strong> on wide Grand Road (Bada Danda). Situated near Town Police Station, our property offers a tranquil sanctuary where families and elderly yatris can truly rest and rejuvenate.
          </p>

          <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 my-6 space-y-3">
            <h3 className="font-serif text-xl font-bold text-[#30251D]">
              Verified Location Details & Temple Distance
            </h3>
            <p>
              To maintain absolute transparency with all visiting guests, we emphasize our exact verified geography:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#30251D]/85">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                <span><strong>Actual Distance:</strong> Neeladri Bhakta Niwas is located exactly 1.2 km from the Singhadwara (Lion's Gate) entrance of Shree Jagannath Temple along Grand Road.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                <span><strong>Transit Time:</strong> An easy 5-minute ride by battery-operated toto / auto-rickshaw or a 15-minute contemplative walk down historic Bada Danda.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                <span><strong>Honest Clarification:</strong> We are an independent boutique hotel and not located inside the temple complex. We do not claim official religious trust management.</span>
              </li>
            </ul>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#30251D] pt-4">
            Recognized as the Best Hotel Near Jagannath Temple Puri for Families & Yatris
          </h3>
          <p>
            When searching for reliable <strong>hotels in puri near temple</strong> or comparing different <strong>hotels in puri near jagannath temple</strong>, travelers often struggle with cramped quarters, erratic water availability, or noisy corridors. For guests looking for a serene <strong>hotel near jagannath temple</strong> or discovering the <strong>puri jagannath temple near hotel</strong> geographical landscape, Neeladri Bhakta Niwas provides generous room proportions, round-the-clock water supply, clean attached western-style bathrooms, and respectful Odishan service.
          </p>
          <p>
            Whether your search is for quiet <strong>rooms near jagannath temple</strong>, peaceful <strong>rooms near jagannath temple puri</strong>, a single <strong>room near jagannath temple puri</strong>, or an intimate <strong>room near jagannath temple</strong> for Darshan preparation, our property caters specifically to yatri needs. Devotees frequently recommend our property as the <strong>best place to stay in puri near temple</strong> because we offer ground-floor accessibility, hot bathing water, and quiet nighttime hours away from congested temple gates, making us a standout among <strong>hotels near puri temple</strong>.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#30251D] pt-4">
            The Best Hotel in Puri Near Temple: Direct Booking Without Overbooking
          </h3>
          <p>
            Securing accommodation at the <strong>best hotel in puri near temple</strong> should be direct and hassle-free. Unlike impersonal booking engines where reservations for <strong>hotels near jagannath temple</strong> can get overbooked during major festivals, our direct reservation process connects you directly to our front desk via WhatsApp or phone. Devotees searching for the <strong>best hotel near jagannath temple puri</strong> appreciate speaking directly with our local reception team.
          </p>
          <p>
            If you are exploring <strong>rooms in puri near temple</strong> for high-demand dates like Ratha Yatra, Snana Yatra, or Kartik Purnima, we encourage reaching out well in advance. Our team will verify real-time room status, explain our Double, Triple, and Four Bed options, and quote fair seasonal tariffs without hidden convenience fees.
          </p>
        </div>

        {/* Room Categories for Temple Yatris */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D] mb-3">
              Room Options for Jagannath Puri Temple Accommodation
            </h2>
            <p className="text-xs sm:text-sm text-[#30251D]/75 font-light">
              Choose the sleeping arrangement best suited to your spiritual journey:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS_DATA.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-xl border border-[#E9D7BC] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <img
                    src={room.image}
                    alt={`${room.name} near Jagannath Temple Puri`}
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
                    <p className="text-xs text-[#30251D]/75 line-clamp-2 mb-4 font-light">
                      {room.description}
                    </p>
                    <div className="space-y-1 mb-4 text-xs text-[#30251D]/80">
                      {room.details.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#B77A16]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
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
                      trackWhatsAppClick('Temple Page Room Card', room.name);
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

        {/* Practical Pilgrim Darshan Tips */}
        <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 sm:p-8 mb-16">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#30251D] mb-3">
            Practical Guidance for Guests Seeking Hotels Near Temple in Puri
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm text-[#30251D]/80 mt-4">
            <div>
              <h3 className="font-serif font-bold text-base text-[#30251D] mb-1">Morning Mangala Arati</h3>
              <p className="font-light leading-relaxed">
                Mangala Arati is conducted early in the morning (~5:00 AM – 6:00 AM). From Grand Road, an e-rickshaw (toto) reaches the Lion Gate in under 5 minutes.
              </p>
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#30251D] mb-1">Ananda Bazar Mahaprasad</h3>
              <p className="font-light leading-relaxed">
                Divine Mahaprasad is available in Ananda Bazar inside the temple complex starting around 1:00 PM. Our reception staff can advise you on respectful timing and guidelines.
              </p>
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#30251D] mb-1">Dress Code & Locker Booths</h3>
              <p className="font-light leading-relaxed">
                Traditional attire (dhoti/kurta or saree/salwar) is customary. Footwear stands and mobile locker booths are operated right by the Singhadwara entry gates.
              </p>
            </div>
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
