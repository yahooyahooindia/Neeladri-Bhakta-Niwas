import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language, PageRoute } from '../types';
import { MapPin, Phone, MessageSquare, Navigation, ArrowUp, ExternalLink } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick, trackDirectionsClick } from '../utils/analytics';
import { Logo } from './Logo';

interface FooterProps {
  currentLang: Language;
  onNavigate?: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageNavigation = (route: PageRoute, hash?: string) => {
    if (onNavigate) {
      onNavigate(route);
      if (hash) {
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
  };

  return (
    <footer className="bg-[#30251D] text-[#FFF3E2] relative pt-16 pb-24 sm:pb-16 border-t border-[#B77A16]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FFF3E2]/10">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => handlePageNavigation('home', '#home')}
              className="text-left cursor-pointer focus:outline-none"
              aria-label="Neeladri Bhakta Niwas Home"
            >
              <Logo variant="footer" />
            </button>

            <p className="text-xs sm:text-sm text-[#FFF3E2]/75 leading-relaxed font-light max-w-sm">
              Your peaceful family accommodation in the holy city of Puri. Centrally located on Grand Road near Town Police Station for your spiritual pilgrimage and leisure visit.
            </p>

            <div className="pt-2 text-xs text-[#FFF3E2]/70 space-y-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B77A16] shrink-0 mt-0.5" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B77A16] shrink-0" />
                <a
                  href={HOTEL_INFO.phoneHref}
                  onClick={() => trackCallClick('Footer Address')}
                  className="hover:text-[#E9D7BC] font-semibold transition-colors"
                >
                  {HOTEL_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation & Dedicated SEO Pages */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#E9D7BC] tracking-wide uppercase text-xs">
              Accommodations & Pages
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#FFF3E2]/75">
              <button
                onClick={() => handlePageNavigation('home', '#home')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                {t.home}
              </button>
              <button
                onClick={() => handlePageNavigation('temple-accommodation')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Near Temple (~1.2 km)
              </button>
              <button
                onClick={() => handlePageNavigation('family-hotel-rooms')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Family Hotel Rooms
              </button>
              <button
                onClick={() => handlePageNavigation('budget-hotel')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Affordable Rates
              </button>
              <button
                onClick={() => handlePageNavigation('double-bed-room')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Double Bed Room
              </button>
              <button
                onClick={() => handlePageNavigation('triple-bed-room')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Triple Bed Room
              </button>
              <button
                onClick={() => handlePageNavigation('four-bed-room')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Four Bed Room
              </button>
              <button
                onClick={() => handlePageNavigation('five-bed-group-room')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                5+ Bed Family Group Room
              </button>
              <button
                onClick={() => handlePageNavigation('beach-accommodation')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Near Beach (~2.5 km)
              </button>
              <button
                onClick={() => handlePageNavigation('brand-puri')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                About Bhakta Niwas
              </button>
              <button
                onClick={() => handlePageNavigation('home', '#faqs')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer"
              >
                Guest FAQs
              </button>
              <button
                onClick={() => handlePageNavigation('keyword-mapping')}
                className="text-left hover:text-[#E9D7BC] transition-colors cursor-pointer text-[#E9D7BC]/90 font-medium"
              >
                SEO Keyword Matrix
              </button>
            </div>
          </div>

          {/* Column 3: Quick Direct Actions & WhatsApp Booking */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#E9D7BC] tracking-wide uppercase text-xs">
              Direct Contact & WhatsApp Booking
            </h4>
            <p className="text-xs text-[#FFF3E2]/70 leading-relaxed">
              Connect directly with hotel reception for genuine room rates, seasonal pilgrim guidance, and availability:
            </p>

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={HOTEL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('Footer CTA', 'General Inquiry')}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs font-semibold tracking-wide uppercase transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>

              <a
                href={HOTEL_INFO.phoneHref}
                onClick={() => trackCallClick('Footer Phone')}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#3D3026] hover:bg-[#4d3d30] border border-[#B77A16]/40 text-[#FFF3E2] text-xs font-semibold tracking-wide transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E9D7BC]" />
                <span>Call Now: {HOTEL_INFO.phone}</span>
              </a>

              <a
                href={HOTEL_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDirectionsClick('Footer Maps')}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#3D3026] hover:bg-[#4d3d30] border border-[#B77A16]/40 text-[#FFF3E2] text-xs font-semibold tracking-wide transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#E9D7BC]" />
                <span>Google Maps Location</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF3E2]/60">
          <p>© 2026 Neeladri Bhakta Niwas. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <span>Grand Road, Puri, Odisha 752001</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => handlePageNavigation('keyword-mapping')}
              className="hover:text-[#E9D7BC] transition-colors cursor-pointer"
            >
              SEO Strategy
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={scrollToTop}
              className="hover:text-[#E9D7BC] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
