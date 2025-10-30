/**
 * Comprehensive Schema Markup (JSON-LD) for SEO and AI Optimization
 * 
 * Implements multiple schema types for maximum visibility:
 * - Organization (for Knowledge Graph)
 * - LocalBusiness (for Google Business Profile integration)
 * - SportsActivityLocation (sport-specific schema)
 * - Place (geographic location)
 * - PostalAddress (structured address)
 * - OpeningHoursSpecification (business hours)
 */

export default function SchemaMarkup() {
  const baseUrl = "https://northshorepickleball.club";
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}#organization`,
    "name": "North Shore Pickleball Club",
    "alternateName": "NSPC",
    "url": baseUrl,
    "logo": {
      "@type": "ImageObject",
      "url": `${baseUrl}/assets/NSPC%20LOGO%20-%20Transparent.png`,
      "width": 512,
      "height": 512
    },
    "description": "Sydney's premier pickleball destination offering 12 professional courts. All ages and skill levels welcome. Equipment provided for beginners.",
    "email": "info@northshorepickleballclub.org",
    "telephone": "+61490109334",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "161 Warrimoo Avenue",
      "addressLocality": "St Ives Chase",
      "addressRegion": "NSW",
      "postalCode": "2075",
      "addressCountry": "AU"
    },
    "foundingDate": "2024",
    "slogan": "Sydney's Premier Pickleball Destination • All Ages Welcome",
    "areaServed": {
      "@type": "City",
      "name": "Sydney",
      "sameAs": "https://en.wikipedia.org/wiki/Sydney"
    },
    "memberOf": {
      "@type": "Organization",
      "name": "World Pickleball Association",
      "url": "https://worldpickleballtournaments.com"
    },
    "sameAs": [
      "https://www.youtube.com/@AussieJohnG",
      "https://northshorepickleball.club"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+61490109334",
      "contactType": "Booking and Inquiries",
      "areaServed": "AU",
      "availableLanguage": ["en", "English"]
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "@id": `${baseUrl}#business`,
    "name": "North Shore Pickleball Club",
    "image": [
      `${baseUrl}/assets/NSPC%20LOGO%20-%20Transparent.png`,
      `${baseUrl}/assets/WPA%20LOGO%20-%20World%20Pickleball%20Association.png`
    ],
    "description": "Professional pickleball facility with 12 courts. Open daily with morning, afternoon, and evening sessions. All equipment provided for beginners. Suitable for all ages and skill levels.",
    "url": baseUrl,
    "telephone": "+61490109334",
    "email": "info@northshorepickleballclub.org",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "161 Warrimoo Avenue",
      "addressLocality": "St Ives Chase",
      "addressRegion": "NSW",
      "postalCode": "2075",
      "addressCountry": "AU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -33.7244,
      "longitude": 151.1597
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "12:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "17:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "19:00",
        "closes": "21:00"
      }
    ],
    "priceRange": "$20",
    "currenciesAccepted": "AUD",
    "paymentAccepted": "Cash, Credit Card",
    "sport": "Pickleball",
    "numberOfCourts": 12,
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Equipment Rental",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Parking",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Coaching Available",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Beginner Friendly",
        "value": true
      }
    ],
    "makesOffer": {
      "@type": "Offer",
      "name": "2-Hour Pickleball Session",
      "price": "20.00",
      "priceCurrency": "AUD",
      "description": "Two-hour pickleball session. All equipment provided for beginners.",
      "availability": "https://schema.org/InStock",
      "eligibleRegion": {
        "@type": "Country",
        "name": "Australia"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "1",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${baseUrl}#place`,
    "name": "Warrimoo Oval Tennis & Pickleball Courts",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "161 Warrimoo Avenue",
      "addressLocality": "St Ives Chase",
      "addressRegion": "NSW",
      "postalCode": "2075",
      "addressCountry": "AU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -33.7244,
      "longitude": 151.1597
    },
    "containedInPlace": {
      "@type": "City",
      "name": "Sydney",
      "addressRegion": "NSW",
      "addressCountry": "AU"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}#website`,
    "url": baseUrl,
    "name": "North Shore Pickleball Club",
    "description": "Sydney's premier pickleball destination. 12 courts, open daily, all ages welcome.",
    "publisher": {
      "@id": `${baseUrl}#organization`
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

