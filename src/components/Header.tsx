import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language, PageRoute } from '../types';
import { Menu, Phone, MessageSquare } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';

import { Logo } from './Logo';

interface HeaderProps {
  currentLang: Language;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenMobileMenu: () => void;
  onBookNowClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  currentRoute,
  onNavigate,
  onLanguageChange,
  onOpenMobileMenu,
  onBookNowClick,
}) => {
  const t = TRANSLATIONS[currentLang];

  const handleNavClick = (route: PageRoute, hash?: string) => {
    onNavigate(route);
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF3E2]/95 backdrop-blur-md border-b border-[#E9D7BC]/70 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <button
          onClick={() => handleNavClick('home', '#home')}
          className="flex items-center group shrink-0 text-left cursor-pointer focus:outline-none"
          aria-label="Neeladri Bhakta Niwas Home"
        >
          <Logo variant="header" />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#30251D]/80">
          <button
            onClick={() => handleNavClick('home', '#home')}
            className={`hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'home' ? 'text-[#B77A16] font-semibold' : ''
            }`}
          >
            {t.home}
          </button>
          <button
            onClick={() => handleNavClick('temple-accommodation')}
            className={`hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'temple-accommodation' ? 'text-[#B77A16] font-semibold' : ''
            }`}
          >
            Temple Stay
          </button>
          <button
            onClick={() => handleNavClick('family-hotel-rooms')}
            className={`hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'family-hotel-rooms' ? 'text-[#B77A16] font-semibold' : ''
            }`}
          >
            Family Rooms
          </button>
          <button
            onClick={() => handleNavClick('budget-hotel')}
            className={`hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'budget-hotel' ? 'text-[#B77A16] font-semibold' : ''
            }`}
          >
            Affordable Stay
          </button>
          <button
            onClick={() => handleNavClick('brand-puri')}
            className={`hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'brand-puri' ? 'text-[#B77A16] font-semibold' : ''
            }`}
          >
            Bhakta Niwas
          </button>
          <button
            onClick={() => handleNavClick('home', '#gallery')}
            className="hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.gallery}
          </button>
          <button
            onClick={() => handleNavClick('home', '#faqs')}
            className="hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.faqs || 'FAQs'}
          </button>
          <button
            onClick={() => handleNavClick('home', '#contact')}
            className="hover:text-[#B77A16] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.contact}
          </button>
        </nav>

        {/* Right Action Zone */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center bg-[#E9D7BC]/40 rounded-full p-0.5 border border-[#E9D7BC] text-xs">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-1 rounded-full font-medium transition-all ${
                currentLang === 'en'
                  ? 'bg-[#30251D] text-[#FFF3E2] shadow-xs'
                  : 'text-[#30251D]/70 hover:text-[#30251D]'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-2.5 py-1 rounded-full font-medium transition-all ${
                currentLang === 'hi'
                  ? 'bg-[#30251D] text-[#FFF3E2] shadow-xs'
                  : 'text-[#30251D]/70 hover:text-[#30251D]'
              }`}
              title="हिन्दी"
            >
              हिन्दी
            </button>
            <button
              onClick={() => onLanguageChange('or')}
              className={`px-2.5 py-1 rounded-full font-medium transition-all ${
                currentLang === 'or'
                  ? 'bg-[#30251D] text-[#FFF3E2] shadow-xs'
                  : 'text-[#30251D]/70 hover:text-[#30251D]'
              }`}
              title="ଓଡ଼ିଆ"
            >
              ଓଡ଼ିଆ
            </button>
          </div>

          {/* Quick Call Button (Desktop) */}
          <a
            href={HOTEL_INFO.phoneHref}
            onClick={() => trackCallClick('Header Top Bar')}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#B77A16]" />
            <span>{HOTEL_INFO.phone}</span>
          </a>

          {/* Primary Golden Book Now Button */}
          <button
            onClick={() => {
              trackWhatsAppClick('Header Book Now CTA', 'Direct Inquiry');
              onBookNowClick();
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide uppercase text-white bg-[#B77A16] hover:bg-[#986510] active:scale-[0.98] transition-all rounded-md shadow-sm whitespace-nowrap cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.bookNow}</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-md text-[#30251D] hover:bg-[#E9D7BC]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#B77A16]/50"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6 text-[#30251D]" />
          </button>
        </div>
      </div>
    </header>
  );
};
