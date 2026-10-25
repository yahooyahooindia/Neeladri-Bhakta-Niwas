import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { PageRoute } from '../types';
import { Bed, Users, MapPin, MessageSquare, Phone, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { trackWhatsAppClick, trackCallClick } from '../utils/analytics';

interface HomepageContentProps {
  onNavigate: (route: PageRoute) => void;
  onBookNowClick: () => void;
}

export const HomepageContent: React.FC<HomepageContentProps> = ({
  onNavigate,
  onBookNowClick,
}) => {
  return (
    <section className="py-20 bg-white border-t border-[#E9D7BC]/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Sub-Kicker */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Comfortable Stay on Grand Road
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#30251D] mb-4 text-balance">
            Your Trusted Hotel Accommodation in Puri, Odisha
          </h2>

          <p className="font-serif text-lg text-[#30251D]/75 font-normal text-balance">
            Providing peaceful pilgrim lodging, comfortable family suites, and convenient direct reservations in the holy Dham.
          </p>
        </div>

        {/* 700–1000 Words Comprehensive SEO Content */}
        <div className="prose prose-stone max-w-none space-y-8 text-sm sm:text-base text-[#30251D]/85 leading-relaxed font-light">
          {/* Section 1: Welcome & Overview */}
          <div className="space-y-4">
            <p>
              Welcome to <strong>Neeladri Bhakta Niwas</strong>, your premier destination for a peaceful and restful <strong>hotel stay in puri</strong>. Whether you are arriving for the sacred Darshan of Mahaprabhu Shree Jagannath, planning a spiritual pilgrimage with elder parents, or vacationing along the Bay of Bengal, securing the right <strong>hotel room in puri</strong> is the foundation of a memorable experience. Situated strategically on historic Grand Road (Bada Danda), adjacent to the Town Police Station, our boutique establishment is celebrated among <strong>hotels in puri odisha</strong> for offering genuine warmth, spotless sanitation, and sincere Odishan hospitality.
            </p>
            <p>
              Finding the right balance of tranquility and accessibility can be challenging among numerous <strong>hotels in puri</strong>. Many lodges situated too close to the main temple complex suffer from intense vehicular noise, pedestrian congestion, and crowded alleys, while distant resorts isolate travelers from the city's spiritual pulse. Neeladri Bhakta Niwas bridges this divide perfectly: located just ~1.2 km along Grand Road from the temple sanctum, guests enjoy an effortless 5-minute ride or a serene 15-minute walk, followed by quiet relaxation in spacious, well-appointed guest rooms.
            </p>
          </div>

          {/* Section 2: Room Categories & Family Accommodation */}
          <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-[#30251D]">
              Carefully Curated Rooms for Families, Couples & Groups
            </h3>
            <p>
              When planning a <strong>hotel room booking in puri</strong>, accommodation needs differ widely between couples, traveling yatris, and multi-generational families. At Neeladri Bhakta Niwas, we maintain four dedicated room categories designed to satisfy every travel configuration:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2">
              <div className="bg-white rounded-xl p-5 border border-[#E9D7BC] shadow-2xs flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#30251D] mb-1">Double Bed Room</h4>
                  <p className="text-xs text-[#30251D]/75 leading-relaxed mb-3">
                    Tailored for couples, solo pilgrims, or two companions seeking a quiet retreat. Features a plush double bed, crisp cotton linens, attached sanitary bathroom, and gentle ambient lighting.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('double-bed-room')}
                  className="text-xs font-semibold text-[#B77A16] hover:text-[#986510] inline-flex items-center gap-1 cursor-pointer pt-2"
                >
                  <span>Explore Double Bed Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-xl p-5 border border-[#E9D7BC] shadow-2xs flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#30251D] mb-1">Triple Bed Room</h4>
                  <p className="text-xs text-[#30251D]/75 leading-relaxed mb-3">
                    A favored choice for parents traveling with a child or small groups requiring three individual sleeping spaces. Offers ample floor area, wardrobe space, and quiet climate control.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('triple-bed-room')}
                  className="text-xs font-semibold text-[#B77A16] hover:text-[#986510] inline-flex items-center gap-1 cursor-pointer pt-2"
                >
                  <span>Explore Triple Bed Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-xl p-5 border border-[#E9D7BC] shadow-2xs flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#30251D] mb-1">Four Bed Room</h4>
                  <p className="text-xs text-[#30251D]/75 leading-relaxed mb-3">
                    Our flagship family accommodation. Four dedicated comfortable beds allow extended families and devotional groups to stay together under one roof with complete comfort and safety.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('four-bed-room')}
                  className="text-xs font-semibold text-[#B77A16] hover:text-[#986510] inline-flex items-center gap-1 cursor-pointer pt-2"
                >
                  <span>Explore Four Bed Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-xl p-5 border border-[#E9D7BC] shadow-2xs flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#30251D] mb-1">5+ Bed Family Group Room</h4>
                  <p className="text-xs text-[#30251D]/75 leading-relaxed mb-3">
                    Spacious <strong>5 bed family room in puri</strong> designed for larger families and group stays. Our <strong>family group room in puri</strong> provides convenient <strong>group accommodation in puri</strong> together.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('five-bed-group-room')}
                  className="text-xs font-semibold text-[#B77A16] hover:text-[#986510] inline-flex items-center gap-1 cursor-pointer pt-2"
                >
                  <span>Explore 5+ Bed Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Section 3: Booking & Reservation Process */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-[#30251D]">
              Seamless Hotel Room Booking in Puri via WhatsApp & Direct Phone
            </h3>
            <p>
              In an era dominated by impersonal aggregator algorithms and third-party commission markups, our guests appreciate the simplicity of direct communication. Instead of navigating a complex <strong>hotel room booking app</strong> that charges inflated service fees, guests can complete their <strong>puri hotel booking</strong> and <strong>puri hotel online booking</strong> inquiry directly with our on-site front desk in seconds. Whether you are looking for <strong>online hotel room booking</strong> or seeking advice on Mangala Arati timings, our team answers your personalized questions immediately. For smooth, verified <strong>hotel room booking</strong>, our front desk provides genuine seasonal room tariffs with zero hidden charges.
            </p>
            <p>
              When organizing a <strong>hotel booking in puri odisha</strong>, simply submit our streamlined online form or tap our WhatsApp booking button. Share your expected check-in date, check-out date, number of guests, and preferred room type. Our desk promptly confirms real-time availability and provides our genuine, non-commission seasonal tariffs. Because we collect zero advance fees blindly on our website, your <strong>online room booking in puri</strong> inquiry is transparent, safe, and backed by direct human confirmation.
            </p>
          </div>

          {/* Section 4: Location Advantages on Grand Road */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-bold text-[#30251D]">
                Prime Grand Road Location Near Town Police Station
              </h3>
              <p>
                Location defines every pilgrimage. Neeladri Bhakta Niwas provides unparalleled peace of mind by being located on Grand Road right by the Town Police Station. Whether you need a <strong>puri room booking</strong> during peak festive periods such as Ratha Yatra, Chandan Yatra, or Kartik month, or are searching for a serene <strong>hotel near puri</strong> railway station (~2.0 km away), our central position ensures you spend your precious time in worship rather than stranded in traffic.
              </p>
              <p>
                For travelers seeking to combine temple visits with seaside relaxation, Puri Sea Beach and the Blue Flag Golden Beach are just a short 2.5 km drive (~10 minutes) away, giving you the best of both cultural immersion and coastal leisure.
              </p>
            </div>

            <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-xl p-6 space-y-4">
              <h4 className="font-serif text-lg font-bold text-[#30251D]">
                Direct Reservation Quick Actions
              </h4>
              <p className="text-xs text-[#30251D]/75">
                Reach our reception directly to inquire about room availability, festive tariffs, or to arrange your <strong>hotel room booking online</strong>:
              </p>

              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    trackWhatsAppClick('Homepage Content Section', 'Direct Inquiry');
                    window.open(HOTEL_INFO.whatsappBaseUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="w-full py-3 px-4 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquire via WhatsApp (+91 84097 34586)</span>
                </button>

                <a
                  href={HOTEL_INFO.phoneHref}
                  onClick={() => trackCallClick('Homepage Content Section')}
                  className="w-full py-2.5 px-4 rounded-md bg-[#30251D] hover:bg-[#48372b] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#E9D7BC]" />
                  <span>Call Reception: {HOTEL_INFO.phone}</span>
                </a>

                <button
                  onClick={onBookNowClick}
                  className="w-full py-2.5 px-4 rounded-md border border-[#E9D7BC] bg-white hover:bg-[#FFF3E2] text-[#30251D] text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#B77A16]" />
                  <span>Fill Online Room Booking in Puri Form</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
