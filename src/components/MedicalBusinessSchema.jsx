import { useEffect } from 'react';

/**
 * MedicalBusiness + LocalBusiness schema for all OPTM clinic locations.
 * Replaces the overlapping LocalBusinessSchema + EnhancedLocalBusinessSchema.
 * Use location="delhi"|"kolkata"|"panchkula"|"all" (default: "all")
 */

const BASE_URL = 'https://optmhealthcare.com';
const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png';
const SOCIAL = [
  'https://www.facebook.com/OPTMHealthCare/',
  'https://www.linkedin.com/company/optm-health-care/',
  'https://www.instagram.com/optmhealthcare/',
];

const PHYSICIAN = {
  "@type": "Physician",
  "name": "Dr. Apurba Ganguly",
  "jobTitle": "Chief Scientist & Founder",
  "hasCredential": "PhD Biochemistry",
  "url": `${BASE_URL}/about-us`,
};

const COMMON_SERVICES = [
  { name: "AI Biomarker Diagnostic Panel", type: "MedicalProcedure", procedureType: "Diagnostic", desc: "40+ biomarker blood analysis identifying muscle age, inflammation, and metabolic root causes of chronic pain.", price: "990", currency: "INR" },
  { name: "Phyto-Molecular Therapy", type: "MedicalTherapy", desc: "Pharmaceutical-grade plant compounds targeting cartilage regeneration, inflammation, and nerve healing." },
  { name: "Movement RX Rehabilitation", type: "MedicalTherapy", desc: "Personalised biomechanics-based exercise protocol to restore joint stability and prevent recurrence." },
  { name: "Bio-Musculo Index Optimisation", type: "MedicalTest", desc: "Proprietary muscle-age vs. chronological-age assessment guiding regenerative treatment planning." },
];

function buildServices(locationName) {
  return {
    "@type": "OfferCatalog",
    "name": `${locationName} Pain Management Services`,
    "itemListElement": COMMON_SERVICES.map(s => ({
      "@type": "Offer",
      ...(s.price ? { "price": s.price, "priceCurrency": s.currency } : {}),
      "itemOffered": {
        "@type": s.type,
        "name": s.name,
        ...(s.procedureType ? { "procedureType": s.procedureType } : {}),
        "description": s.desc,
      }
    }))
  };
}

const LOCATIONS = {
  delhi: {
    key: "delhi",
    "@type": "MedicalBusiness",
    "@id": `${BASE_URL}/locations/delhi#clinic`,
    "name": "OPTM Healthcare – Delhi Pain Management Clinic",
    "alternateName": "OPTM AI Pain Management Delhi",
    "description": "Delhi's leading AI-powered pain management clinic at South Extension. Non-surgical treatment for knee osteoarthritis, sciatica, slipped disc, and chronic back pain. 89% surgery avoidance rate.",
    "url": `${BASE_URL}/pain-management-delhi`,
    "telephone": "+91-11-4059-5555",
    "email": "delhi@optmhealthcare.com",
    "priceRange": "₹₹",
    "image": LOGO_URL,
    "logo": LOGO_URL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "F-38, Block-F, South Extension-1",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110049",
      "addressCountry": "IN",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": "28.5711", "longitude": "77.2195" },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:00", "closes": "18:00"
    }],
    "medicalSpecialty": ["Pain Management","Regenerative Medicine","Physiatry","Sports Medicine"],
    "availableLanguage": ["Hindi","English","Bengali"],
    "areaServed": [
      { "@type": "City", "name": "New Delhi" },
      { "@type": "City", "name": "Gurgaon" },
      { "@type": "City", "name": "Noida" },
      { "@type": "City", "name": "Faridabad" },
    ],
    "physician": [
      PHYSICIAN,
      { "@type": "Physician", "name": "Dr. Dipti R. Kamath", "hasCredential": "MBBS, MROEM" },
    ],
    "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5", "worstRating": "1" },
    "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" },
    "paymentAccepted": ["Cash","Credit Card","Debit Card","UPI","Net Banking"],
    "currenciesAccepted": "INR",
    "sameAs": SOCIAL,
    "founder": PHYSICIAN,
  },
  kolkata: {
    key: "kolkata",
    "@type": "MedicalBusiness",
    "@id": `${BASE_URL}/locations/kolkata#clinic`,
    "name": "OPTM Healthcare – Kolkata Pain Management Clinic",
    "alternateName": "OPTM AI Pain Management Kolkata",
    "description": "Kolkata's premier AI-driven pain clinic at Gariahat. Expert non-surgical treatment for knee pain, back pain, frozen shoulder, and arthritis.",
    "url": `${BASE_URL}/pain-management-kolkata`,
    "telephone": "+91-33-4008-5555",
    "email": "kolkata@optmhealthcare.com",
    "priceRange": "₹₹",
    "image": LOGO_URL,
    "logo": LOGO_URL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "145, Rash Behari Avenue, Gariahat",
      "addressLocality": "Kolkata",
      "addressRegion": "West Bengal",
      "postalCode": "700029",
      "addressCountry": "IN",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": "22.5726", "longitude": "88.3639" },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "10:00", "closes": "20:00"
    }],
    "medicalSpecialty": ["Pain Management","Regenerative Medicine","Rheumatology"],
    "availableLanguage": ["Bengali","Hindi","English"],
    "areaServed": [
      { "@type": "City", "name": "Kolkata" },
      { "@type": "City", "name": "Howrah" },
      { "@type": "City", "name": "Ballygunge" },
      { "@type": "City", "name": "Dhakuria" },
      { "@type": "City", "name": "Tollygunge" },
    ],
    "physician": [PHYSICIAN],
    "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5", "worstRating": "1" },
    "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" },
    "paymentAccepted": ["Cash","Credit Card","Debit Card","UPI","Net Banking"],
    "currenciesAccepted": "INR",
    "sameAs": SOCIAL,
    "founder": PHYSICIAN,
  },
  panchkula: {
    key: "panchkula",
    "@type": "MedicalBusiness",
    "@id": `${BASE_URL}/locations/panchkula#clinic`,
    "name": "OPTM Healthcare – Panchkula Pain Management Clinic",
    "alternateName": "OPTM AI Pain Management Panchkula",
    "description": "Panchkula's advanced AI pain clinic in Sector 11. Non-surgical treatment for chronic pain, knee arthritis, back pain, and sports injuries serving Chandigarh and the Tricity region.",
    "url": `${BASE_URL}/pain-management-panchkula`,
    "telephone": "+91-99886-23407",
    "email": "panchkula@optmhealthcare.com",
    "priceRange": "₹₹",
    "image": LOGO_URL,
    "logo": LOGO_URL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1003, Sector 11, Near Panchkula Golf Club",
      "addressLocality": "Panchkula",
      "addressRegion": "Haryana",
      "postalCode": "134109",
      "addressCountry": "IN",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": "30.6942", "longitude": "76.8606" },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:30", "closes": "18:30"
    }],
    "medicalSpecialty": ["Pain Management","Sports Medicine","Orthopedic Rehabilitation"],
    "availableLanguage": ["Punjabi","Hindi","English"],
    "areaServed": [
      { "@type": "City", "name": "Panchkula" },
      { "@type": "City", "name": "Chandigarh" },
      { "@type": "City", "name": "Zirakpur" },
      { "@type": "City", "name": "Ambala" },
      { "@type": "City", "name": "Mohali" },
    ],
    "physician": [PHYSICIAN],
    "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5", "worstRating": "1" },
    "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" },
    "paymentAccepted": ["Cash","Credit Card","Debit Card","UPI","Net Banking"],
    "currenciesAccepted": "INR",
    "sameAs": SOCIAL,
    "founder": PHYSICIAN,
  },
  mohali: {
    key: "mohali",
    "@type": "MedicalBusiness",
    "@id": `${BASE_URL}/locations/mohali#clinic`,
    "name": "OPTM Healthcare – Mohali Pain Management Clinic",
    "alternateName": "OPTM AI Pain Management Mohali",
    "description": "Mohali's advanced AI pain clinic in Sector 71. Non-surgical treatment for chronic pain, knee arthritis, back pain, and sports injuries serving the Tricity region.",
    "url": `${BASE_URL}/pain-management-mohali`,
    "telephone": "+91-9555-9555-95",
    "email": "mohali@optmhealthcare.com",
    "priceRange": "₹₹",
    "image": LOGO_URL,
    "logo": LOGO_URL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "SCF 43, Phase 11, Sector 71, Near Mohali Market",
      "addressLocality": "Mohali",
      "addressRegion": "Punjab",
      "postalCode": "160071",
      "addressCountry": "IN",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": "30.7046", "longitude": "76.7179" },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:30", "closes": "18:30"
    }],
    "medicalSpecialty": ["Pain Management","Sports Medicine","Orthopedic Rehabilitation"],
    "availableLanguage": ["Punjabi","Hindi","English"],
    "areaServed": [
      { "@type": "City", "name": "Mohali" },
      { "@type": "City", "name": "Chandigarh" },
      { "@type": "City", "name": "Kharar" },
      { "@type": "City", "name": "Panchkula" },
    ],
    "physician": [PHYSICIAN],
    "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Mohali+Sector+71",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5", "worstRating": "1" },
    "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" },
    "paymentAccepted": ["Cash","Credit Card","Debit Card","UPI","Net Banking"],
    "currenciesAccepted": "INR",
    "sameAs": SOCIAL,
    "founder": PHYSICIAN,
  },
};

export default function MedicalBusinessSchema({ location = "all" }) {
  useEffect(() => {
    const existing = document.querySelectorAll('script[data-medical-business-schema]');
    existing.forEach(s => s.remove());

    const entries = location === "all"
      ? Object.values(LOCATIONS)
      : [LOCATIONS[location]].filter(Boolean);

    entries.forEach(loc => {
      const { key, ...schemaData } = loc;
      const schema = {
        "@context": "https://schema.org",
        ...schemaData,
        "hasOfferCatalog": buildServices(schemaData.name),
      };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-medical-business-schema', key);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-medical-business-schema]').forEach(s => s.remove());
    };
  }, [location]);

  return null;
}