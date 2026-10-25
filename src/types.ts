export type Language = 'en' | 'hi' | 'or';

export type PageRoute =
  | 'home'
  | 'temple-accommodation'
  | 'brand-puri'
  | 'family-hotel-rooms'
  | 'double-bed-room'
  | 'triple-bed-room'
  | 'four-bed-room'
  | 'five-bed-group-room'
  | 'budget-hotel'
  | 'beach-accommodation'
  | 'keyword-mapping';

export interface RoomInfo {
  id: string;
  name: string;
  hindiName: string;
  odiaName: string;
  tagline: string;
  description: string;
  sleepingSpaces: string;
  details: string[];
  amenities: string[];
  image: string;
  priceNote: string;
  whatsappMessage: string;
  slug: PageRoute;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'rooms' | 'exterior' | 'interior' | 'double-bed' | 'triple-bed' | 'four-bed' | 'five-bed-group';
  roomCategoryLabel?: string;
  src: string;
  alt: string;
  caption: string;
  roomSlug?: PageRoute;
  whatsappMessage?: string;
}

export interface BookingInquiry {
  guestName: string;
  mobileNumber: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: string;
  specialRequest: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface KeywordMappingItem {
  keyword: string;
  intent: string;
  targetPage: string;
  pageRoute: PageRoute;
  type: 'Primary' | 'Secondary';
  suggestedTitle: string;
  suggestedHeading: string;
  internalLinkAnchor: string;
  contentLocation: string;
  isUsed: boolean;
}

