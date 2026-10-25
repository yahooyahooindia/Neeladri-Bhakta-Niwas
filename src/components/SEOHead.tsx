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
    // 1. Update document title
    document.title = metadata.title;

    // 2. Track page view
    trackPageView(metadata.title, metadata.path);

    // 3. Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', metadata.description);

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

    updateOrCreateMeta('og:title', metadata.title);
    updateOrCreateMeta('og:description', metadata.description);
    updateOrCreateMeta('og:url', metadata.canonical);

    // 5. Update Canonical Link
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', metadata.canonical);

    // 6. Inject Schema.org JSON-LD
    let scriptTag = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'dynamic-seo-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: metadata.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `https://neeladribhaktaniwas.in${crumb.url}`,
      })),
    };

    const hotelSchema = {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: HOTEL_INFO.name,
      description: metadata.description,
      telephone: HOTEL_INFO.phoneHref,
      url: 'https://neeladribhaktaniwas.in/',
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
      mainEntity: FAQ_DATA.map((faq) => ({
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
  }, [currentRoute, metadata]);

  return null;
};
