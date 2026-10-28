import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { SEO_PAGE_METADATA, HOTEL_INFO, FAQ_DATA } from '../data/hotelData';
import { trackPageView } from '../utils/analytics';

interface SEOHeadProps {
  currentRoute: PageRoute;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ currentRoute }) => {
  const metadata = SEO_PAGE_METADATA[currentRoute] || SEO_PAGE_METADATA.home;

  useEffect(() => {
    try {
      // 1. Update document title
      if (metadata?.title) {
        document.title = metadata.title;
      }

      // 2. Track page view
      trackPageView(metadata?.title || 'Neeladri Bhakta Niwas Puri', metadata?.path || '/');

      // 3. Update Meta Description
      if (metadata?.description) {
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.setAttribute('name', 'description');
          document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', metadata.description);
      }

      // 4. Update OpenGraph Tags
      const updateOrCreateMeta = (property: string, content: string) => {
        let tag = document.querySelector(`meta[property="${property}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      };

      if (metadata?.title) updateOrCreateMeta('og:title', metadata.title);
      if (metadata?.description) updateOrCreateMeta('og:description', metadata.description);
      if (metadata?.canonical) updateOrCreateMeta('og:url', metadata.canonical);

      // 5. Update Canonical Link
      if (metadata?.canonical) {
        let canonicalTag = document.querySelector('link[rel="canonical"]');
        if (!canonicalTag) {
          canonicalTag = document.createElement('link');
          canonicalTag.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalTag);
        }
        canonicalTag.setAttribute('href', metadata.canonical);
      }

      // 6. Inject Schema.org JSON-LD
      let scriptTag = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement;
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'dynamic-seo-jsonld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }

      const breadcrumbList = (metadata?.breadcrumbs || [{ name: 'Home', url: '/' }]).map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `https://neeladribhaktaniwasbooking.com${crumb.url}`,
      }));

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbList,
      };

      const hotelSchema = {
        '@context': 'https://schema.org',
        '@type': 'Hotel',
        name: HOTEL_INFO.name,
        description: metadata?.description || 'Comfortable hotel accommodation in Puri on Grand Road',
        telephone: HOTEL_INFO.phoneHref,
        url: 'https://neeladribhaktaniwasbooking.com/',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Grand Road, Near Town Police Station',
          addressLocality: 'Puri',
          addressRegion: 'Odisha',
          postalCode: '752001',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 19.80556,
          longitude: 85.81555,
        },
        priceRange: 'Contact for rates',
        checkinTime: '11:00',
        checkoutTime: '09:00',
      };

      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (FAQ_DATA || []).map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      };

      scriptTag.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [hotelSchema, breadcrumbSchema, faqSchema],
      });
    } catch (err) {
      console.warn('Non-fatal warning in SEOHead tag update:', err);
    }
  }, [currentRoute, metadata]);

  return null;
};
