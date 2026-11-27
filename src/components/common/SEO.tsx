import React, { useEffect } from 'react';
import { COMPANY_DATA } from '../../data/company';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  type?: 'website' | 'article' | 'product';
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalUrl,
  ogImage = 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
  type = 'website',
  schema,
}) => {
  useEffect(() => {
    // 1. Update Title
    document.title = title;

    // 2. Update Meta Description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);

    // 3. OpenGraph Tags
    const absoluteOgImage = ogImage.startsWith('http')
      ? ogImage
      : `${window.location.origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;

    const ogTags: Record<string, string> = {
      'og:title': title,
      'og:description': description,
      'og:type': type,
      'og:image': absoluteOgImage,
      'og:site_name': COMPANY_DATA.name,
      'og:url': canonicalUrl || window.location.href,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': absoluteOgImage,
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      let meta = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(property.startsWith('twitter:') ? 'name' : 'property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    });

    // 4. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl || window.location.href);

    // 5. JSON-LD Schema
    const scriptId = 'json-ld-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const defaultLocalBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': ['MotorcycleDealer', 'LocalBusiness', 'AutoRepair'],
      name: COMPANY_DATA.name,
      image: ogImage,
      telephone: COMPANY_DATA.phoneDisplay,
      url: window.location.origin,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${COMPANY_DATA.address.street}, ${COMPANY_DATA.address.number}`,
        addressLocality: COMPANY_DATA.address.city,
        addressRegion: COMPANY_DATA.address.stateCode,
        postalCode: COMPANY_DATA.address.zipCode,
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: COMPANY_DATA.geo.latitude,
        longitude: COMPANY_DATA.geo.longitude,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          opens: '08:00',
          closes: '12:00',
        },
      ],
      priceRange: '$$',
    };

    const finalSchema = schema ? (Array.isArray(schema) ? [defaultLocalBusinessSchema, ...schema] : [defaultLocalBusinessSchema, schema]) : defaultLocalBusinessSchema;

    script.textContent = JSON.stringify(finalSchema, null, 2);

    window.scrollTo(0, 0);
  }, [title, description, canonicalUrl, ogImage, type, schema]);

  return null;
};
