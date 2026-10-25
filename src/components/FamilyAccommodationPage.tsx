import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { Language, PageRoute, RoomInfo } from '../types';
import { Users, Bed, Check, MessageSquare, ShieldCheck, HeartHandshake, Home, ArrowRight } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface FamilyPageProps {
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onViewRoomDetails: (room: RoomInfo) => void;
}

export const FamilyAccommodationPage: React.FC<FamilyPageProps> = ({
  currentLang,
  onNavigate,
  onViewRoomDetails,
}) => {
  const handleFamilyInquiry = () => {
    trackWhatsAppClick('Family SEO Page', 'Family Room Inquiry');
    const msg = `Hello Neeladri Bhakta Niwas,

I would like to inquire about family hotel rooms in Puri for my family visit.

Number of Family Members (Adults + Children):
Preferred Room Type:
Check-in Date:
Check-out Date:

Please share the best options and availability.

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
          <span className="text-[#B77A16] font-medium">Family Hotel Rooms in Puri</span>
        </nav>

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Family-Friendly Accommodation on Grand Road
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          {/* Exact H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-5 text-balance">
            Comfortable Family Rooms in Puri
          </h1>

          <p className="text-base sm:text-lg text-[#30251D]/80 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            Planning a pilgrimage or holiday with parents, elders, and children? Neeladri Bhakta Niwas is a dedicated <strong>family hotel in puri</strong> offering spacious Double, Triple, and Four Bed rooms on Grand Road near Town Police Station.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleFamilyInquiry}
              className="px-6 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire for Family Stay on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* 800-1000 Words In-Depth Family Travel Content */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-sm space-y-6 text-sm sm:text-base text-[#30251D]/85 leading-relaxed font-light">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
            Choosing the Right Family Room Hotel in Puri for a Peaceful Holiday
          </h2>
          <p>
            Traveling as a family unit brings immense joy, particularly on a holy visit to Jagannath Puri. However, finding genuine <strong>hotel rooms for family in puri</strong> requires careful planning. When guests evaluate what distinguishes the <strong>best hotel in puri for family</strong> stays, their top priorities are quiet surroundings, sanitary bathrooms, reliable hot water, and flexible room capacities that eliminate the need to split relatives across distant wings.
          </p>
          <p>
            At Neeladri Bhakta Niwas, we have structured our accommodation specifically around family needs. Instead of offering only standard one-bed layouts, we offer a thoughtful range of <strong>family rooms in puri</strong>. Whether you are looking for an intimate <strong>2 person room in puri</strong> for a couple, a versatile <strong>triple bed room in puri</strong>, or an expansive <strong>4 bed family room puri</strong>, our hotel provides clean, tranquil sleeping environments located conveniently on Grand Road near Town Police Station.
          </p>

          <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 my-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#30251D]">
              Our Three Distinct Family Room Options
            </h3>
            <p className="text-xs sm:text-sm text-[#30251D]/80">
              Depending on the size of your group, choose from our three authentic room configurations:
            </p>

            <div className="space-y-4">
              <div className="border-b border-[#E9D7BC] pb-4">
                <h4 className="font-serif font-bold text-base text-[#30251D]">
                  1. Double Bed Room (Ideal for Couples & 2 Guests)
                </h4>
                <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed">
                  Our <strong>double bed hotel in puri</strong> option features a spacious double bed, quiet ceiling fans or AC, clean attached bath, and restful lighting. It provides the ideal intimate retreat for parents or couples visiting the temple.
                </p>
              </div>

              <div className="border-b border-[#E9D7BC] pb-4">
                <h4 className="font-serif font-bold text-base text-[#30251D]">
                  2. Triple Bed Room & Triple Sharing Layout (Ideal for 3 Guests)
                </h4>
                <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed">
                  As a leading <strong>3 bed room hotel in puri</strong>, we offer three individual sleeping spaces in our popular <strong>triple sharing room puri</strong> configuration. Parents traveling with a teenager or three companions traveling together can enjoy their own sleeping area with ample floor space for suitcases.
                </p>
              </div>

              <div className="border-b border-[#E9D7BC] pb-4">
                <h4 className="font-serif font-bold text-base text-[#30251D]">
                  3. Four Bed Room (Flagship 4-Person Hotel Room in Puri)
                </h4>
                <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed">
                  Our premier <strong>four bed room hotel in puri</strong> accommodation provides four dedicated sleeping spaces in an expansive layout. For larger households seeking a cohesive <strong>family suite room in puri</strong> experience without exorbitant luxury rates, this large <strong>4 person hotel room in puri</strong> keeps everyone comfortably together under one roof.
                </p>
              </div>

              <div>
                <h4 className="font-serif font-bold text-base text-[#30251D]">
                  4. 5+ Bed Family Group Room (Group Accommodation in Puri)
                </h4>
                <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed">
                  For joint families, pilgrimage parties, and large traveling groups, our <strong>5 bed family room in puri</strong> and <strong>family group room in puri</strong> category provides the ultimate <strong>group accommodation in puri</strong>. This <strong>large family room in puri</strong> eliminates the need to split families into separate floors and provides a cohesive <strong>family group hotel room puri</strong> experience. Contact us directly for availability and exact layout details.
                </p>
              </div>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#30251D] pt-2">
            Why Neeladri Bhakta Niwas is Recommended as a Puri Hotel for Family Stays
          </h3>
          <p>
            When relatives ask what qualities define the <strong>best family hotel in puri</strong> or the <strong>best hotel for family in puri</strong>, seasoned yatris emphasize location safety, hygiene, and elder care. Neeladri Bhakta Niwas is situated along Grand Road, right next to the Town Police Station. Devotees comparing various <strong>hotels in puri for family</strong> or reviewing different <strong>family hotels in puri</strong> consistently prefer our peaceful atmosphere. If you are searching for a respectful <strong>hotel for family in puri</strong> or a dedicated <strong>hotel in puri for family stay</strong>, our property provides the security and quiet that families value most.
          </p>
          <p>
            Many guests also inquire whether we are a <strong>family hotel in puri near beach</strong> or compare us to properties claiming to be the <strong>best family hotel in puri near beach</strong>. We provide transparent guidance: while coastal resorts sit on humid, traffic-choked beachfronts, staying on Grand Road places you just ~1.2 km from Shree Jagannath Temple, while the beach is a quick 10-minute drive (~2.5 km) away. This makes Neeladri Bhakta Niwas widely recognized among the <strong>best hotels in puri for family</strong> trips, providing peaceful, reliable <strong>family accommodation in puri</strong> that serves all age groups. devotess researching <strong>puri hotels for family</strong> appreciate that our quiet nighttime hours ensure restful sleep for babies and elderly grandparents alike.
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#30251D] pt-2">
            Hassle-Free Family Room Booking in Puri via WhatsApp
          </h3>
          <p>
            Coordinating a <strong>family hotel booking in puri</strong> should be straightforward. Rather than guessing whether an online portal will allocate adjacent rooms, you can complete your <strong>family room booking in puri</strong> directly with our front desk through WhatsApp (+91 84097 34586).
          </p>
          <p>
            Share your arrival dates, number of family members (adults and children), and any specific mobility preferences such as ground-floor preference for seniors. Our front desk staff will confirm availability and quote direct, seasonal room tariffs with total clarity.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="space-y-8 mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D] text-center">
            Explore Our Family Room Configurations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS_DATA.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-xl border border-[#E9D7BC] overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <img
                    src={room.image}
                    alt={`${room.name} family accommodation Puri`}
                    className="w-full h-52 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B77A16]">
                      {room.tagline}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#30251D] mt-1 mb-2">
                      {room.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#30251D]/75 font-light leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <div className="space-y-1.5 border-t border-[#E9D7BC]/50 pt-3">
                      {room.details.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#30251D]/85">
                          <Check className="w-3.5 h-3.5 text-[#B77A16] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() => onViewRoomDetails(room)}
                    className="w-full py-2.5 rounded-md border border-[#E9D7BC] text-xs font-semibold text-[#30251D] hover:bg-[#FFF3E2] transition-colors cursor-pointer"
                  >
                    View Room Specifications
                  </button>
                  <button
                    onClick={() => {
                      trackWhatsAppClick('Family Room Card', room.name);
                      window.open(
                        `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(room.whatsappMessage)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    className="w-full py-2.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire About This Room</span>
                  </button>
                </div>
              </div>
            ))}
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
