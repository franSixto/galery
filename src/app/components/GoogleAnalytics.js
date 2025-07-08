'use client';

import { useEffect } from 'react';
import Script from 'next/script';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    
    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });

    // Make gtag available globally
    window.gtag = gtag;
  }, []);

  // Don't render anything if GA_MEASUREMENT_ID is not provided
  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

// Utility functions for tracking custom events
export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

// Specific tracking functions for the gallery
export const trackGalleryEvent = {
  enterGallery: () => {
    trackEvent('enter_3d_gallery', {
      event_category: 'engagement',
      event_label: '3D Gallery Entry',
    });
  },
  
  viewArtwork: (artworkTitle, artworkId) => {
    trackEvent('view_artwork', {
      event_category: 'content',
      event_label: artworkTitle,
      artwork_id: artworkId,
    });
  },
  
  openLightbox: (artworkTitle) => {
    trackEvent('open_lightbox', {
      event_category: 'interaction',
      event_label: artworkTitle,
    });
  },
  
  socialClick: (platform, creator) => {
    trackEvent('social_click', {
      event_category: 'social',
      event_label: `${platform}_${creator}`,
      platform: platform,
      creator: creator,
    });
  },
  
  navigationClick: (section) => {
    trackEvent('navigation_click', {
      event_category: 'navigation',
      event_label: section,
    });
  },
  
  sponsorshipInterest: () => {
    trackEvent('sponsorship_interest', {
      event_category: 'conversion',
      event_label: 'Partnership Interest',
    });
  }
};
