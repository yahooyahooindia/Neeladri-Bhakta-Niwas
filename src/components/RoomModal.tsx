import React from 'react';
import { RoomInfo, Language } from '../types';
import { HOTEL_INFO } from '../data/hotelData';
import { X, Check, MessageSquare, Bed, Users, Shield, Calendar, Phone } from 'lucide-react';

interface RoomModalProps {
  room: RoomInfo | null;
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onSelectForBookingForm: (roomName: string) => void;
}

export const RoomModal: React.FC<RoomModalProps> = ({
  room,
  isOpen,
  onClose,
  currentLang,
  onSelectForBookingForm,
}) => {
  if (!isOpen || !room) return null;

  const encodedWhatsAppUrl = `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    room.whatsappMessage
  )}`;

  const displayName =
    currentLang === 'hi'
      ? room.hindiName
      : currentLang === 'or'
      ? room.odiaName
      : room.name;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#30251D]/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFF3E2] rounded-xl shadow-2xl border border-[#E9D7BC] overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9D7BC] bg-[#FFF9F0]">
          <div>
            <span className="text-[11px] font-semibold tracking-widest text-[#B77A16] uppercase">
              Room Overview
            </span>
            <h3 id="room-modal-title" className="font-serif text-2xl font-bold text-[#30251D]">
              {displayName}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#30251D]/70 hover:text-[#30251D] hover:bg-[#E9D7BC]/40 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Room Photo */}
          <div className="relative rounded-lg overflow-hidden border border-[#E9D7BC] shadow-xs">
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-64 sm:h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 left-3 bg-[#30251D]/85 backdrop-blur-xs text-[#FFF3E2] px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2">
              <Bed className="w-4 h-4 text-[#E9D7BC]" />
              <span>{room.sleepingSpaces}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#30251D] mb-2">
              About This Room
            </h4>
            <p className="text-sm sm:text-base text-[#30251D]/80 leading-relaxed font-light">
              {room.description}
            </p>
          </div>

          {/* Room Highlights Grid */}
          <div className="bg-[#FFF9F0] border border-[#E9D7BC] rounded-lg p-4">
            <h4 className="font-serif text-base font-semibold text-[#30251D] mb-3">
              Room Specifications
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.details.map((detail, index) => (
                <li key={index} className="flex items-center gap-2 text-xs sm:text-sm text-[#30251D]/85">
                  <Check className="w-4 h-4 text-[#B77A16] shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Available Amenities */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#30251D] mb-3">
              Included Amenities & Comfort
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {room.amenities.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/70 border border-[#E9D7BC] rounded-md px-3 py-2 text-xs text-[#30251D] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B77A16] shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tariff / Pricing Note */}
          <div className="p-4 rounded-lg bg-[#E9D7BC]/30 border border-[#E9D7BC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#30251D]/60 uppercase tracking-wider font-semibold">
                Room Tariff
              </p>
              <p className="font-serif text-xl font-bold text-[#30251D]">
                {room.priceNote}
              </p>
            </div>
            <p className="text-xs text-[#30251D]/70 max-w-xs">
              Direct booking inquiry via WhatsApp or phone. Rates depend on seasonal pilgrimage dates and availability.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#FFF9F0] border-t border-[#E9D7BC] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onSelectForBookingForm(room.name);
            }}
            className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-[#30251D] hover:bg-[#E9D7BC]/50 rounded-md border border-[#E9D7BC] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#B77A16]" />
            <span>Fill Inquiry Form</span>
          </button>

          <a
            href={encodedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-2.5 bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold rounded-md shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
