import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language, PageRoute } from '../types';
import { X, Phone, MessageSquare, MapPin } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';

import { Logo } from './Logo';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookNowClick: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  currentLang,
  onLanguageChange,
  onBookNowClick,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[currentLang];

  const handleLinkClick = (hash: string) => {
    onClose();
    onNavigate('home');
    setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handlePageClick = (route: PageRoute) => {
    onClose();
    onNavigate(route);
  };

  const handleBookNow = () => {
    trackWhatsAppClick('Mobile Menu CTA', 'Direct Booking');
    onClose();
    onBookNowClick();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 bg-[#FFF3E2] flex flex-col justify-between p-6 sm:p-8 animate-in fade-in duration-200"
    >
      {/* Top Bar with Brand & Close Button */}
      <div className="flex items-center justify-between border-b border-[#E9D7BC]/70 pb-4">
        <button
          onClick={() => {
            onClose();
            onNavigate('home');
          }}
          className="text-left cursor-pointer focus:outline-none"
        >
          <Logo variant="mobile" />
        </button>

        <button
          onClick={onClose}
          className="p-2 rounded-full text-[#30251D] hover:bg-[#E9D7BC]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#B77A16]"
          aria-label="Close menu"
        >
          <X className="w-6 h-6 text-[#30251D]" />
        </button>
      </div>

      {/* Language Selector */}
      <div className="flex justify-center my-2">
        <div className="inline-flex items-center bg-[#E9D7BC]/50 rounded-full p-1 border border-[#E9D7BC] text-xs">
          <button
            onClick={() => onLanguageChange('en')}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              currentLang === 'en'
                ? 'bg-[#30251D] text-[#FFF3E2]'
                : 'text-[#30251D]/70'
            }`}
          >
            English
          </button>
          <button
            onClick={() => onLanguageChange('hi')}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              currentLang === 'hi'
                ? 'bg-[#30251D] text-[#FFF3E2]'
                : 'text-[#30251D]/70'
            }`}
          >
            हिन्दी
          </button>
          <button
            onClick={() => onLanguageChange('or')}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              currentLang === 'or'
                ? 'bg-[#30251D] text-[#FFF3E2]'
                : 'text-[#30251D]/70'
            }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>
      </div>

      {/* Centered Serif Navigation Links */}
      <nav className="flex flex-col items-center justify-center gap-3.5 my-auto text-center py-2 overflow-y-auto max-h-[50vh]">
        <button
          onClick={() => handleLinkClick('#home')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.home}
        </button>
        <button
          onClick={() => handlePageClick('temple-accommodation')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          Temple Stay
        </button>
        <button
          onClick={() => handlePageClick('family-hotel-rooms')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          Family Rooms
        </button>
        <button
          onClick={() => handlePageClick('budget-hotel')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          Affordable Stay
        </button>
        <button
          onClick={() => handlePageClick('brand-puri')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          About Bhakta Niwas
        </button>
        <button
          onClick={() => handleLinkClick('#rooms')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.rooms}
        </button>
        <button
          onClick={() => handleLinkClick('#gallery')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.gallery}
        </button>
        <button
          onClick={() => handleLinkClick('#faqs')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.faqs || 'FAQs'}
        </button>
        <button
          onClick={() => handleLinkClick('#location')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.location}
        </button>
        <button
          onClick={() => handleLinkClick('#contact')}
          className="font-serif text-xl sm:text-2xl font-semibold text-[#30251D] hover:text-[#B77A16] transition-colors py-1 cursor-pointer"
        >
          {t.contact}
        </button>
      </nav>

      {/* Bottom Action Area */}
      <div className="space-y-4 pt-4 border-t border-[#E9D7BC]/70 text-center">
        <div className="flex items-center justify-center gap-2 text-xs text-[#30251D]/70">
          <MapPin className="w-3.5 h-3.5 text-[#B77A16]" />
          <span>Grand Road, Near Town Police Station, Puri</span>
        </div>

        <div className="flex items-center justify-center gap-4">
          <a
            href={HOTEL_INFO.phoneHref}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#30251D] hover:text-[#B77A16] py-1"
          >
            <Phone className="w-4 h-4 text-[#B77A16]" />
            <span>{HOTEL_INFO.phone}</span>
          </a>
        </div>

        {/* Golden Book Now Button */}
        <button
          onClick={handleBookNow}
          className="w-full py-3.5 px-6 rounded-md bg-[#B77A16] hover:bg-[#986510] active:scale-[0.99] text-white text-sm font-semibold tracking-wide uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t.bookNow}</span>
        </button>
      </div>
    </div>
  );
};
