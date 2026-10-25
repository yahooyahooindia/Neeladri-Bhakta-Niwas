/**
 * Conversion and Analytics Tracking for Neeladri Bhakta Niwas
 * Safely dispatches GA4 gtag events when configured without throwing errors.
 */

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...params,
        hotel_name: 'Neeladri Bhakta Niwas',
        location: 'Puri, Odisha',
      });
    }
    // Also dispatch a browser custom event for potential tag managers or local debug
    window.dispatchEvent(new CustomEvent('hotel_seo_event', { detail: { eventName, params } }));
  } catch {
    // Fail silently in sandboxed environments
  }
};

export const trackWhatsAppClick = (source: string, roomType?: string) => {
  trackEvent('whatsapp_booking_click', {
    event_category: 'Booking Conversion',
    event_label: roomType ? `Room: ${roomType} (${source})` : `General Inquiry (${source})`,
    source,
    room_type: roomType || 'General',
  });
};

export const trackCallClick = (source: string) => {
  trackEvent('call_button_click', {
    event_category: 'Contact Conversion',
    event_label: `Phone Call from ${source}`,
    source,
  });
};

export const trackFormSubmission = (roomType: string, guests: string) => {
  trackEvent('booking_inquiry_submit', {
    event_category: 'Inquiry Lead',
    event_label: `${roomType} for ${guests}`,
    room_type: roomType,
    guest_count: guests,
  });
};

export const trackDirectionsClick = (source: string) => {
  trackEvent('directions_click', {
    event_category: 'Local SEO Engagement',
    event_label: `Google Maps Navigation from ${source}`,
    source,
  });
};

export const trackPageView = (pageTitle: string, pagePath: string) => {
  trackEvent('page_view', {
    page_title: pageTitle,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    page_path: pagePath,
  });
};
