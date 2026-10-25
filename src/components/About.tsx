import React from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { Compass, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';

interface AboutProps {
  currentLang: Language;
}

export const About: React.FC<AboutProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FFF3E2] relative overflow-hidden">
      {/* Decorative Golden Accent Lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E9D7BC] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Hotel Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-lg overflow-hidden shadow-xl border border-[#E9D7BC] bg-[#E9D7BC]/30">
              <img
                src="/src/assets/images/regenerated_image_1792954535772.webp"
                alt="Neeladri Bhakta Niwas hotel exterior on Grand Road Puri"
                className="w-full h-[360px] sm:h-[460px] object-cover transition-transform duration-700 hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#30251D]/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-serif text-lg font-semibold text-[#FFF3E2]">
                  Neeladri Bhakta Niwas
                </p>
                <p className="text-xs text-[#E9D7BC] font-medium flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Grand Road, Near Town Police Station, Puri</span>
                </p>
              </div>
            </div>

            {/* Golden decorative accent badge */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#30251D] text-[#FFF3E2] p-5 rounded-md border border-[#B77A16] shadow-xl max-w-[220px]">
              <p className="font-serif text-2xl font-bold text-[#E9D7BC]">Puri, Odisha</p>
              <p className="text-xs text-[#FFF3E2]/80 mt-1 leading-snug">
                Ideal sacred destination stay for yatris & families.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Text & Values */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#B77A16]" />
              <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
                {t.aboutUs}
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#30251D] leading-tight mb-6 text-balance">
              {t.aboutHeading}
            </h2>

            {/* Core Description Prose */}
            <div className="space-y-4 text-sm sm:text-base text-[#30251D]/80 leading-relaxed font-light mb-8">
              <p>
                Welcome to <strong>{HOTEL_INFO.name}</strong>, a comfortable accommodation located on Grand Road, near Town Police Station, Puri, Odisha.
              </p>
              <p>
                We welcome visitors and families looking for a comfortable place to stay while exploring the spiritual and cultural beauty of Puri.
              </p>
              <p>
                Our goal is to provide a peaceful environment, comfortable accommodation, and warm hospitality for every guest.
              </p>
            </div>

            {/* Verified Authentic Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E9D7BC]">
              <div className="flex flex-col gap-1.5">
                <div className="w-8 h-8 rounded-full bg-[#E9D7BC]/40 flex items-center justify-center text-[#B77A16]">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-semibold text-[#30251D]">Prime Location</h3>
                <p className="text-xs text-[#30251D]/70 leading-snug">
                  Steps away from Grand Road spiritual processions.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="w-8 h-8 rounded-full bg-[#E9D7BC]/40 flex items-center justify-center text-[#B77A16]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-semibold text-[#30251D]">Family Peaceful</h3>
                <p className="text-xs text-[#30251D]/70 leading-snug">
                  Safe and restful atmosphere for pilgrims of all ages.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="w-8 h-8 rounded-full bg-[#E9D7BC]/40 flex items-center justify-center text-[#B77A16]">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-semibold text-[#30251D]">Warm Hospitality</h3>
                <p className="text-xs text-[#30251D]/70 leading-snug">
                  Courteous service and helpful local travel advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
