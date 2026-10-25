import React, { useState, useEffect } from 'react';
import { GALLERY_DATA, HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { GalleryImage, Language, PageRoute } from '../types';
import { X, ChevronLeft, ChevronRight, Maximize2, MessageSquare, Bed, Check } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface GalleryProps {
  currentLang: Language;
  onNavigate?: (route: PageRoute) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'all'
      ? GALLERY_DATA
      : activeCategory === 'property'
      ? GALLERY_DATA.filter((img) => img.category === 'exterior' || img.category === 'interior')
      : GALLERY_DATA.filter((img) => img.category === activeCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex]);

  const handlePrev = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev === 0 ? GALLERY_DATA.length - 1 : (prev as number) - 1
    );
  };

  const handleNext = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev === GALLERY_DATA.length - 1 ? 0 : (prev as number) + 1
    );
  };

  const handleWhatsAppBooking = (img: GalleryImage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const msg = img.whatsappMessage || HOTEL_INFO.defaultWhatsappMessage;
    trackWhatsAppClick('Gallery Image Card', img.title);
    const url = `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const categories = [
    { id: 'all', label: 'All Room Photos' },
    { id: 'double-bed', label: 'Double Bed Room' },
    { id: 'triple-bed', label: 'Triple Bed Room' },
    { id: 'four-bed', label: 'Four Bed Room' },
    { id: 'five-bed-group', label: '5+ Bed Family Group Room' },
  ];

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FFF9F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              {t.gallery}
            </span>
            <span className="w-8 h-px bg-[#B77A16]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4">
            {t.galleryHeading}
          </h2>

          <p className="font-serif text-lg text-[#30251D]/80 font-normal max-w-2xl mx-auto">
            Explore authentic room photos of our Double Bed, Triple Bed, Four Bed, and 5+ Bed Family Group Rooms at Neeladri Bhakta Niwas, Puri.
          </p>
        </div>

        {/* Filter Segmented Controls */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-10 overflow-x-auto pb-3 no-scrollbar scroll-smooth">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === tab.id
                  ? 'bg-[#30251D] text-[#FFF3E2] shadow-sm'
                  : 'bg-white text-[#30251D]/75 hover:text-[#30251D] border border-[#E9D7BC] hover:border-[#B77A16]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => {
            const globalIndex = GALLERY_DATA.findIndex((img) => img.id === image.id);

            return (
              <div
                key={image.id}
                onClick={() => setSelectedImageIndex(globalIndex)}
                className="group relative rounded-xl overflow-hidden border border-[#E9D7BC] bg-white cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col aspect-[4/3]"
              >
                {/* Image Asset */}
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Top Badge Overlay */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-[#30251D]/85 backdrop-blur-xs text-[#FFF3E2] px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide border border-[#E9D7BC]/30 shadow-xs">
                    {image.roomCategoryLabel || 'Neeladri Bhakta Niwas'}
                  </span>
                </div>

                {/* Expand icon top right */}
                <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#30251D]/60 backdrop-blur-xs flex items-center justify-center text-white opacity-90 group-hover:bg-[#B77A16] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Hover overlay with title & details */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1712]/90 via-[#1E1712]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
                  <div className="flex items-end justify-between gap-2">
                    <div className="flex-1 pr-2">
                      <p className="font-serif text-lg font-bold text-[#FFF3E2] leading-snug">
                        {image.title}
                      </p>
                      <p className="text-xs text-[#E9D7BC]/90 font-light line-clamp-2 mt-1">
                        {image.caption}
                      </p>
                    </div>

                    {image.whatsappMessage && (
                      <button
                        onClick={(e) => handleWhatsAppBooking(image, e)}
                        className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-md shrink-0 transition-all hover:scale-105"
                        title="Enquire on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-current" />
                        <span>Enquire</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery bottom callout for WhatsApp inquiry */}
        <div className="mt-12 bg-white rounded-xl p-6 sm:p-8 border border-[#E9D7BC] text-center max-w-3xl mx-auto shadow-sm">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#30251D] mb-2">
            Looking for Room Availability in Puri?
          </h3>
          <p className="text-sm text-[#30251D]/80 mb-5">
            Contact us directly on WhatsApp to check room rates, family occupancy, and instant booking assistance.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
                'Hello Neeladri Bhakta Niwas, I am viewing your photo gallery and would like to enquire about room availability and pricing.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Gallery Bottom CTA', 'General Inquiry')}
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-lg font-medium text-sm transition-all shadow-md hover:scale-[1.02]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Enquire on WhatsApp (+91 84097 34586)</span>
            </a>
            <a
              href="#rooms"
              className="inline-flex items-center justify-center gap-2 bg-[#30251D] hover:bg-[#B77A16] text-[#FFF3E2] px-6 py-3 rounded-lg font-medium text-sm transition-all shadow-md"
            >
              <Bed className="w-4 h-4" />
              <span>View All 4 Room Categories</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1E1712]/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedImageIndex(null)}
        >
          {/* Top Bar with counter, badge & close */}
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white/90 pb-3 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-wider bg-white/10 px-2.5 py-1 rounded-md text-[#E9D7BC]">
                {selectedImageIndex + 1} / {GALLERY_DATA.length}
              </span>
              <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-[#E9D7BC]/90">
                {GALLERY_DATA[selectedImageIndex].roomCategoryLabel || 'Neeladri Bhakta Niwas'}
              </span>
            </div>

            <button
              onClick={() => setSelectedImageIndex(null)}
              className="p-2 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer"
              aria-label="Close image viewer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Center Image Container with navigation arrows */}
          <div
            className="relative max-w-5xl w-full flex-1 flex items-center justify-center my-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-[#30251D]/80 text-white hover:bg-[#B77A16] transition-colors cursor-pointer shadow-lg"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Displayed Image */}
            <img
              src={GALLERY_DATA[selectedImageIndex].src}
              alt={GALLERY_DATA[selectedImageIndex].alt}
              className="max-h-[70vh] sm:max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-[#30251D]/80 text-white hover:bg-[#B77A16] transition-colors cursor-pointer shadow-lg"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption & Actions at bottom */}
          <div
            className="w-full max-w-3xl text-center text-white/90 pt-3 border-t border-white/10 flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h4 className="font-serif text-lg sm:text-2xl font-bold text-[#E9D7BC]">
                {GALLERY_DATA[selectedImageIndex].title}
              </h4>
              <p className="text-xs sm:text-sm text-white/80 mt-1 font-light max-w-2xl mx-auto">
                {GALLERY_DATA[selectedImageIndex].caption}
              </p>
            </div>

            {/* Action buttons inside Lightbox */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {GALLERY_DATA[selectedImageIndex].whatsappMessage && (
                <button
                  onClick={(e) => handleWhatsAppBooking(GALLERY_DATA[selectedImageIndex], e)}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Enquire for This Room on WhatsApp</span>
                </button>
              )}

              {GALLERY_DATA[selectedImageIndex].roomSlug && onNavigate && (
                <button
                  onClick={() => {
                    const slug = GALLERY_DATA[selectedImageIndex].roomSlug;
                    setSelectedImageIndex(null);
                    if (slug) onNavigate(slug);
                  }}
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  View Room Details Page
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
