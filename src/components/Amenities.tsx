import React from 'react';
import { AMENITIES_DATA, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import {
  BedDouble,
  Users,
  MapPin,
  Moon,
  Layers,
  Home,
  PhoneCall,
  Sparkles,
  LucideIcon,
} from 'lucide-react';

interface AmenitiesProps {
  currentLang: Language;
}

const iconMap: Record<string, LucideIcon> = {
  BedDouble,
  Users,
  MapPin,
  Moon,
  Layers,
  Home,
  PhoneCall,
  Sparkles,
};

export const Amenities: React.FC<AmenitiesProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="amenities" className="py-20 sm:py-28 bg-[#FFF3E2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {t.amenities}
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4">
            {t.amenitiesHeading}
          </h2>

          <p className="font-serif text-lg text-[#30251D]/75 font-normal text-balance">
            Thoughtfully provided amenities ensuring a peaceful, restful pilgrimage in Puri.
          </p>
        </div>

        {/* Minimal Icon Grid with Golden Accents */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {AMENITIES_DATA.map((amenity) => {
            const Icon = iconMap[amenity.iconName] || Sparkles;

            return (
              <div
                key={amenity.id}
                className="bg-white/80 rounded-xl p-6 sm:p-7 border border-[#E9D7BC] shadow-xs hover:shadow-md hover:border-[#B77A16]/50 hover:-translate-y-0.5 transition-all duration-200 group flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-lg bg-[#FFF9F0] border border-[#E9D7BC] flex items-center justify-center text-[#B77A16] mb-5 group-hover:bg-[#B77A16] group-hover:text-white transition-colors duration-200">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-serif text-lg font-bold text-[#30251D] mb-2 group-hover:text-[#B77A16] transition-colors">
                  {amenity.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#30251D]/70 leading-relaxed font-light">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
