/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { RoomModal } from './components/RoomModal';
import { BookingForm } from './components/BookingForm';
import { Amenities } from './components/Amenities';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Footer } from './components/Footer';
import { FAQSection } from './components/FAQSection';
import { SEOHead } from './components/SEOHead';
import { TempleAccommodationPage } from './components/TempleAccommodationPage';
import { BrandAccommodationPage } from './components/BrandAccommodationPage';
import { FamilyAccommodationPage } from './components/FamilyAccommodationPage';
import { RoomDedicatedPage } from './components/RoomDedicatedPage';
import { BudgetAccommodationPage } from './components/BudgetAccommodationPage';
import { BeachAccommodationPage } from './components/BeachAccommodationPage';
import { HomepageContent } from './components/HomepageContent';
import { KeywordMappingView } from './components/KeywordMappingView';
import { ROOMS_DATA, SEO_PAGE_METADATA } from './data/hotelData';
import { Language, PageRoute, RoomInfo } from './types';

// Map pathnames to routes
const pathToRoute = (pathname?: string): PageRoute => {
  if (!pathname || typeof pathname !== 'string') return 'home';
  const clean = pathname.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
  if (clean === 'neeladri-bhakta-niwas-puri') return 'brand-puri';
  if (clean === 'hotel-near-jagannath-temple-puri') return 'temple-accommodation';
  if (clean === 'family-hotel-rooms-puri') return 'family-hotel-rooms';
  if (clean === 'double-bed-room-puri') return 'double-bed-room';
  if (clean === 'triple-bed-room-puri') return 'triple-bed-room';
  if (clean === 'four-bed-room-puri') return 'four-bed-room';
  if (clean === '5-bed-family-group-room-puri') return 'five-bed-group-room';
  if (clean === 'budget-hotel-puri') return 'budget-hotel';
  if (clean === 'hotel-in-puri-near-beach') return 'beach-accommodation';
  if (clean === 'keyword-mapping') return 'keyword-mapping';
  return 'home';
};

const routeToPath = (route: PageRoute): string => {
  return SEO_PAGE_METADATA[route]?.path || '/';
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
  const [preselectedRoomForForm, setPreselectedRoomForForm] = useState<string>('Double Bed Room');

  // Handle URL history routing and synchronization
  useEffect(() => {
    const handleLocationChange = () => {
      try {
        const detected = pathToRoute(window.location ? window.location.pathname : '/');
        setCurrentRoute(detected);
      } catch {
        setCurrentRoute('home');
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    setCurrentRoute(route);
    const path = routeToPath(route);
    try {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
    } catch {
      // In strict sandboxes where pushState might be restricted
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    // If not on a page with booking form, switch to home first
    if (currentRoute === 'keyword-mapping') {
      handleNavigate('home');
    }
    setTimeout(() => {
      const element = document.getElementById('booking');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  const scrollToRooms = () => {
    if (currentRoute !== 'home') {
      handleNavigate('home');
    }
    setTimeout(() => {
      const element = document.getElementById('rooms');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  const handleSelectRoomForInquiry = (roomName: string) => {
    setPreselectedRoomForForm(roomName);
    scrollToBooking();
  };

  // Find room for dedicated room pages
  const doubleBedRoom = ROOMS_DATA.find((r) => r.slug === 'double-bed-room') || ROOMS_DATA[0];
  const tripleBedRoom = ROOMS_DATA.find((r) => r.slug === 'triple-bed-room') || ROOMS_DATA[1];
  const fourBedRoom = ROOMS_DATA.find((r) => r.slug === 'four-bed-room') || ROOMS_DATA[2];
  const fiveBedRoom = ROOMS_DATA.find((r) => r.slug === 'five-bed-group-room') || ROOMS_DATA[3];

  return (
    <div className="min-h-screen bg-[#FFF3E2] text-[#30251D] flex flex-col font-sans selection:bg-[#E9D7BC] selection:text-[#30251D]">
      {/* Dynamic SEO Meta, Titles, Canonical, and Schema.org Structured Data */}
      <SEOHead currentRoute={currentRoute} />

      {/* Header & Navigation */}
      <Header
        currentLang={currentLang}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onLanguageChange={setCurrentLang}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onBookNowClick={scrollToBooking}
      />

      {/* Mobile Full-Screen Navigation Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onBookNowClick={scrollToBooking}
        onNavigate={handleNavigate}
      />

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <>
            {/* Hero Section */}
            <Hero
              currentLang={currentLang}
              onExploreRoomsClick={scrollToRooms}
              onBookYourStayClick={scrollToBooking}
            />

            {/* About Us Section */}
            <About currentLang={currentLang} />

            {/* Rooms Section */}
            <Rooms
              currentLang={currentLang}
              onViewDetails={(room) => setSelectedRoom(room)}
              onNavigate={handleNavigate}
            />

            {/* In-Depth Homepage SEO Content Section */}
            <HomepageContent
              onNavigate={handleNavigate}
              onBookNowClick={scrollToBooking}
            />

            {/* Booking Inquiry Form */}
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />

            {/* Amenities Section */}
            <Amenities currentLang={currentLang} />

            {/* Gallery Section */}
            <Gallery currentLang={currentLang} onNavigate={handleNavigate} />

            {/* Guest FAQ Section */}
            <FAQSection currentLang={currentLang} />

            {/* Location Section */}
            <Location currentLang={currentLang} />

            {/* Contact Section */}
            <Contact currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'brand-puri' && (
          <>
            <BrandAccommodationPage
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onViewRoomDetails={(room) => setSelectedRoom(room)}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'temple-accommodation' && (
          <>
            <TempleAccommodationPage
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onViewRoomDetails={(room) => setSelectedRoom(room)}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'family-hotel-rooms' && (
          <>
            <FamilyAccommodationPage
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onViewRoomDetails={(room) => setSelectedRoom(room)}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'double-bed-room' && (
          <>
            <RoomDedicatedPage
              room={doubleBedRoom}
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onOpenInquiryForm={handleSelectRoomForInquiry}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom="Double Bed Room"
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'triple-bed-room' && (
          <>
            <RoomDedicatedPage
              room={tripleBedRoom}
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onOpenInquiryForm={handleSelectRoomForInquiry}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom="Triple Bed Room"
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'four-bed-room' && (
          <>
            <RoomDedicatedPage
              room={fourBedRoom}
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onOpenInquiryForm={handleSelectRoomForInquiry}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom="Four Bed Room"
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'five-bed-group-room' && (
          <>
            <RoomDedicatedPage
              room={fiveBedRoom}
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onOpenInquiryForm={handleSelectRoomForInquiry}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom="5+ Bed Family Group Room"
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'budget-hotel' && (
          <>
            <BudgetAccommodationPage
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onViewRoomDetails={(room) => setSelectedRoom(room)}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'beach-accommodation' && (
          <>
            <BeachAccommodationPage
              currentLang={currentLang}
              onNavigate={handleNavigate}
              onViewRoomDetails={(room) => setSelectedRoom(room)}
            />
            <BookingForm
              currentLang={currentLang}
              preselectedRoom={preselectedRoomForForm}
            />
            <FAQSection currentLang={currentLang} />
          </>
        )}

        {currentRoute === 'keyword-mapping' && (
          <KeywordMappingView onNavigate={handleNavigate} />
        )}
      </main>

      {/* Room Details Modal */}
      <RoomModal
        room={selectedRoom}
        isOpen={!!selectedRoom}
        onClose={() => setSelectedRoom(null)}
        currentLang={currentLang}
        onSelectForBookingForm={handleSelectRoomForInquiry}
      />


      {/* Mobile-only Sticky Booking Bar */}
      <MobileStickyBar currentLang={currentLang} />

      {/* Classic Premium Footer */}
      <Footer currentLang={currentLang} onNavigate={handleNavigate} />
    </div>
  );
}
