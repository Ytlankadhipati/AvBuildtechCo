import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://avbuildtech.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const BASE_LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'GeneralContractor'],
  '@id': `${SITE_URL}/#organization`,
  name: 'AVBUILDTECH',
  alternateName: 'AVBUILDTECH Turnkey Construction & Interiors',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-192.png`,
  image: DEFAULT_OG_IMAGE,
  description: 'Turnkey residential and commercial construction company in Lucknow, Barabanki, Sitapur & Hardoi. Honest craftsmanship, certified materials, and transparent pricing packages.',
  telephone: '+919936357740',
  email: 'avbuildtechco@gmail.com',
  priceRange: '₹1,199 - ₹1,999 per sq.ft',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sadabahar Colony, Prabhand Nagar, IIM Road',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226013',
    addressCountry: 'IN'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.9157,
    longitude: 80.8932
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:30'
    }
  ],
  areaServed: [
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'AdministrativeArea', name: 'Barabanki' },
    { '@type': 'AdministrativeArea', name: 'Sitapur' },
    { '@type': 'AdministrativeArea', name: 'Hardoi' }
  ],
  sameAs: [
    'https://wa.me/919450291020'
  ]
};

export default function SEO({
  title,
  description,
  canonicalPath = '',
  keywords,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  schema,
  breadcrumbs
}) {
  // Ensure clean canonical URL
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = canonicalPath === '/' ? SITE_URL : `${SITE_URL}${cleanPath}`;

  // Format breadcrumbs JSON-LD if provided
  let breadcrumbSchema = null;
  if (breadcrumbs && breadcrumbs.length > 0) {
    breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item.startsWith('http') ? crumb.item : `${SITE_URL}${crumb.item}`
      }))
    };
  }

  // Combine schemas into a single graph array if multiple schemas exist
  const schemasToRender = [];
  if (schema) {
    if (Array.isArray(schema)) {
      schemasToRender.push(...schema);
    } else {
      schemasToRender.push(schema);
    }
  }
  if (breadcrumbSchema) {
    schemasToRender.push(breadcrumbSchema);
  }

  return (
    <Helmet>
      {/* Standard HTML Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Tags */}
      <meta property="og:site_name" content="AVBUILDTECH" />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={title} />

      {/* JSON-LD Structured Data */}
      {schemasToRender.map((s, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
