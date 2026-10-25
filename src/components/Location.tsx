import React from 'react';
import { HOTEL_INFO, NEARBY_LANDMARKS, TRANSLATIONS } from '../data/hotelData';
import { Language } from '../types';
import { MapPin, Navigation, Phone, ExternalLink } from 'lucide-react';

interface LocationProps {
  currentLang: Language;
}

export const Location: React.FC<LocationProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#FFF3E2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {t.location}
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4">
            {t.locationHeading}
          </h2>

          <p className="font-serif text-lg text-[#30251D]/75 font-normal text-balance">
            Conveniently situated right on Grand Road, within easy reach of the Shree Jagannath Temple.
          </p>
        </div>

        {/* Content Split: Details on left, Google Maps on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Address card & nearby landmarks */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#E9D7BC] shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-[#30251D] mb-2">
                {HOTEL_INFO.name}
              </h3>
              
              <div className="flex items-start gap-3 mt-4 text-[#30251D]/80">
                <MapPin className="w-5 h-5 text-[#B77A16] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium leading-relaxed">
                    {HOTEL_INFO.address}
                  </p>
                  <p className="text-xs text-[#B77A16] font-semibold mt-1">
                    Landmark: Near Town Police Station
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#E9D7BC]/70 text-[#30251D]/80">
                <Phone className="w-5 h-5 text-[#B77A16] shrink-0" />
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="text-sm font-semibold hover:text-[#B77A16] transition-colors"
                >
                  {HOTEL_INFO.phone}
                </a>
              </div>

              {/* Get Directions Button */}
              <div className="mt-6">
                <a
                  href={HOTEL_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#B77A16] hover:bg-[#986510] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all shadow-sm cursor-pointer"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.getDirections}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
                </a>
              </div>
            </div>

            {/* Proximity / Landmark distances */}
            <div className="bg-[#FFF9F0] rounded-xl p-6 border border-[#E9D7BC]">
              <h4 className="font-serif text-base font-semibold text-[#30251D] mb-3">
                Key Distances & Connectivity
              </h4>
              <ul className="space-y-2.5">
                {NEARBY_LANDMARKS.map((landmark, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between text-xs sm:text-sm text-[#30251D]/85 border-b border-[#E9D7BC]/40 pb-2 last:border-none last:pb-0"
                  >
                    <span className="font-medium">{landmark.name}</span>
                    <span className="text-[#B77A16] font-mono text-[11px] sm:text-xs">
                      {landmark.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E9D7BC] shadow-md bg-white min-h-[380px] sm:min-h-[460px] flex flex-col">
            <div className="p-3 bg-[#FFF9F0] border-b border-[#E9D7BC] flex items-center justify-between text-xs text-[#30251D]/70 px-4">
              <span className="font-semibold text-[#30251D]">Interactive Map View</span>
              <span className="text-[11px] text-[#B77A16]">Grand Road, Puri, Odisha</span>
            </div>
            <div className="relative flex-1 w-full h-full min-h-[340px]">
              <iframe
                title="Neeladri Bhakta Niwas Location on Grand Road Puri"
                src={HOTEL_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
