import React from 'react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';
import { Language, PageRoute, RoomInfo } from '../types';
import { Tag, ShieldCheck, Check, MessageSquare, Phone, ArrowLeft, Percent, AlertCircle } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface BudgetPageProps {
  currentLang: Language;
  onNavigate: (route: PageRoute) => void;
  onViewRoomDetails: (room: RoomInfo) => void;
}

export const BudgetAccommodationPage: React.FC<BudgetPageProps> = ({
  currentLang,
  onNavigate,
  onViewRoomDetails,
}) => {
  const handleBudgetInquiry = () => {
    trackWhatsAppClick('Budget SEO Page', 'Affordable Tariff Inquiry');
    const msg = `Hello Neeladri Bhakta Niwas,

I am looking for affordable, clean room accommodation in Puri.

Check-in Date:
Check-out Date:
Number of Guests:
Room Category:

Please share the current direct room rates and availability.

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
          <span className="text-[#B77A16] font-medium">Affordable Accommodation in Puri</span>
        </nav>

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Honest & Transparent Hospitality
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          {/* Exact H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-5 text-balance">
            Affordable Accommodation in Puri
          </h1>

          <p className="text-base sm:text-lg text-[#30251D]/80 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            Looking for a clean, reliable, and <strong>affordable hotel in puri</strong>? Neeladri Bhakta Niwas on Grand Road provides genuine direct rates with zero middleman commissions, offering dependable <strong>budget accommodation in puri</strong> for yatris and families.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleBudgetInquiry}
              className="px-6 py-3.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contact Us for Room Prices on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Comprehensive SEO Content Section Incorporating Budget Keywords */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] p-6 sm:p-10 mb-16 shadow-sm space-y-6 text-sm sm:text-base text-[#30251D]/85 leading-relaxed font-light">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
            Genuine Value vs. Unrealistic Low-Cost Accommodation Claims in Puri
          </h2>
          <p>
            When tourists and yatris search online for <strong>cheap hotels in puri</strong> or look for a <strong>puri hotel low price</strong>, they are rightfully seeking fair value. If you are comparing a <strong>low price hotel in puri</strong> or researching options where <strong>puri hotel price low</strong> deals are advertised, it is crucial to ensure that baseline standards of hygiene and comfort are not compromised. Many travelers who book a generic <strong>hotel puri cheap</strong> listing or an unverified <strong>hotel in puri at low price</strong> find that heavily advertised deep-discount offers often cut corners on daily cleaning, running water, or security.
          </p>
          <p>
            Similarly, guests comparing a <strong>low price hotel in puri sea beach</strong> frequently encounter cramped quarters situated far from local transport. At Neeladri Bhakta Niwas, our approach to being recognized among the <strong>best budget hotel in puri</strong> choices is grounded in honesty: we provide spotless, well-maintained <strong>cheap rooms in puri</strong> that deliver exceptional comfort, situated centrally on Grand Road near Town Police Station.
          </p>

          {/* Honest Consumer Guidance Box addressing under 500 / 1000 searches */}
          <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 sm:p-8 space-y-4 my-8">
            <div className="flex items-center gap-2 text-[#B77A16]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-serif text-xl font-bold text-[#30251D]">
                A Note on Searches for "Lodge in Puri Under 500" & "Hotel Price Under 1000"
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#30251D]/80 leading-relaxed">
              Every month, thousands of budget-conscious pilgrims search for terms like <strong>lodge in puri under 500</strong>, <strong>puri hotel price under 1000</strong>, <strong>dharamshala in puri low price</strong>, or <strong>puri dharamshala low price</strong>.
            </p>
            <p className="text-xs sm:text-sm text-[#30251D]/80 leading-relaxed">
              It is important for prospective guests to know the reality of such claims: in today's hospitality environment, listings quoting ₹500 or ₹1000 often represent shared dormitory beds without private attached washrooms, or run-down lodges with erratic water and electricity. To protect our guests' pilgrimage experience, <strong>Neeladri Bhakta Niwas does not make deceptive claims of ₹500 rooms</strong>. Instead, we offer high-standard, private Double, Triple, and Four Bed rooms at honest, direct-from-reception tariffs that represent outstanding value.
            </p>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#30251D]">
            How to Secure Direct Puri Hotel Booking Low Price Without Commission
          </h3>
          <p>
            The single most effective way to achieve genuine value and book a comfortable <strong>hotel in puri at low price</strong> is by contacting the hotel reception directly. Online booking agencies typically charge hoteliers significant platform commissions, which inflates the final price paid by the customer.
          </p>
          <p>
            By inquiring directly through our website or messaging our WhatsApp front desk, you skip all intermediary fees. Our staff will quote direct seasonal tariffs for our Double Bed, Triple Bed, and Four Bed accommodations, ensuring you enjoy the best rate available for your specific dates.
          </p>
        </div>

        {/* Room Categories */}
        <div className="mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D] text-center mb-8">
            Available Room Types for Every Budget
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
                    alt={`${room.name} affordable hotel Puri`}
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#30251D]">
                      {room.name}
                    </h3>
                    <p className="text-xs text-[#B77A16] font-semibold mb-2">
                      {room.sleepingSpaces}
                    </p>
                    <p className="text-xs text-[#30251D]/75 line-clamp-3 mb-3 font-light">
                      {room.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <div className="text-xs text-[#30251D]/60 mb-2">
                    Tariff: <strong className="text-[#30251D]">Contact Us for Room Prices</strong>
                  </div>
                  <button
                    onClick={() => {
                      trackWhatsAppClick('Budget Page Room', room.name);
                      window.open(
                        `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(room.whatsappMessage)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    className="w-full py-2.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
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
