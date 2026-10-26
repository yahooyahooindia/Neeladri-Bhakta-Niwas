import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { Phone, MessageSquare } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';

interface MobileStickyBarProps {
  currentLang: Language;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-[#FFF3E2]/95 backdrop-blur-md border-t border-[#E9D7BC] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-lg flex items-center gap-2">
      {/* WhatsApp Booking Golden Button - Now Full Width */}
      <a
        href={HOTEL_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('Mobile Sticky Bar', 'Sticky WhatsApp Booking')}
        className="flex-1 py-3 px-4 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-sm font-bold tracking-wide uppercase flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 fill-current" />
        <span>{t.whatsappBooking}</span>
      </a>
    </div>
  );
};
