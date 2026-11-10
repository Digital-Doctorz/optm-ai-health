import { useEffect } from 'react';

/**
 * Enhanced LocalBusiness Schema with Physician Association
 * Complete medical clinic structured data for each location
 */
export default function EnhancedLocalBusinessSchema({ location = "all" }) {
  useEffect(() => {
    // Clear existing enhanced schemas
    const existingSchemas = document.querySelectorAll('script[data-enhanced-local-business]');
    existingSchemas.forEach(script => script.remove());

    const locations = [
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "OPTM Healthcare - Delhi Pain Management Clinic",
        "@id": "https://optmhealthcare.com/locations/delhi#clinic",
        "url": "https://optmhealthcare.com/delhi",
        "description": "Delhi's leading AI-powered pain management clinic at South Extension. Non-surgical treatment for knee pain, slipped disc, sciatica & chronic pain.",
        "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
        "telephone": "+91-11-4059-5555",
        "email": "delhi@optmhealthcare.com",
        "currenciesAccepted": "INR",
        "medicalSpecialty": ["Pain Management Clinic", "Regenerative Medicine", "Physical Medicine & Rehabilitation", "Sports Medicine"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "F-38, Block-F, South Extension-1, Near Defence Colony",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110049",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "28.5711",
          "longitude": "77.2195"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "18:00"
          }
        ],
        "physician": [
          {
            "@type": "Physician",
            "name": "Dr. Apurba Ganguly",
            "medicalSpecialty": "Pain Management",
            "hasCredential": "PhD Biochemistry",
            "availableAt": "https://optmhealthcare.com/delhi"
          },
          {
            "@type": "Physician",
            "name": "Dr. Dipti R. Kamath",
            "medicalSpecialty": "Medical Officer",
            "hasCredential": "MBBS, MROEM"
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Delhi Pain Management Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "AI Biomarker Diagnostic Panel",
                "procedureType": "Diagnostic",
                "description": "Comprehensive 60+ biomarker analysis for chronic pain diagnosis"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalTherapy",
                "name": "Phytomolecular Therapy Protocol",
                "description": "Evidence-based natural treatment for osteoarthritis reversal"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalTherapy",
                "name": "Movement RX Rehabilitation",
                "description": "Biomechanics-based muscle strengthening and joint stabilization"
              }
            }
          ]
        },
        "areaServed": [
          { "@type": "City", "name": "New Delhi" },
          { "@type": "City", "name": "Gurgaon" },
          { "@type": "City", "name": "Noida" },
          { "@type": "City", "name": "Faridabad" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi",
          "parentOrganization": {
            "@type": "MedicalOrganization",
            "@id": "https://optmhealthcare.com/#organization"
          },
          "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI", "Net Banking"]
        },
        {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "OPTM Healthcare - Kolkata Pain Management Clinic",
        "description": "Non-surgical knee pain, back pain and joint pain treatment for the whole of Kolkata. AI biomarker diagnostics and evidence-based phyto-molecular therapy at the Gariahat clinic, serving patients from every Kolkata zone and the adjoining municipalities.",
        "@id": "https://optmhealthcare.com/locations/kolkata#clinic",
        "url": "https://optmhealthcare.com/kolkata",
        "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
        "telephone": "+91-33-4008-5555",
        "email": "kolkata@optmhealthcare.com",
        "currenciesAccepted": "INR",
        "medicalSpecialty": ["Pain Management Clinic", "Regenerative Medicine", "Rheumatology"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "145, Rash Behari Avenue, Gariahat, Near Metro Gate 2",
          "addressLocality": "Kolkata",
          "addressRegion": "West Bengal",
          "postalCode": "700029",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "22.5726",
          "longitude": "88.3639"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "10:00",
            "closes": "20:00"
          }
        ],
        "physician": [
          {
            "@type": "Physician",
            "name": "Dr. Apurba Ganguly",
            "medicalSpecialty": "Pain Management",
            "availableAt": "https://optmhealthcare.com/kolkata"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Kolkata" },
          { "@type": "City", "name": "Howrah" },
          { "@type": "City", "name": "Bidhannagar" },
          { "@type": "City", "name": "New Town" },
          { "@type": "City", "name": "Rajarhat" },
          { "@type": "City", "name": "Dum Dum" },
          { "@type": "City", "name": "Barasat" },
          { "@type": "City", "name": "Barrackpore" },
          { "@type": "City", "name": "Sonarpur" },
          { "@type": "AdministrativeArea", "name": "South Kolkata" },
          { "@type": "AdministrativeArea", "name": "North Kolkata" },
          { "@type": "AdministrativeArea", "name": "Central Kolkata" },
          { "@type": "AdministrativeArea", "name": "East Kolkata" },
          { "@type": "AdministrativeArea", "name": "West Kolkata" },
          { "@type": "Place", "name": "Gariahat" },
          { "@type": "Place", "name": "Ballygunge" },
          { "@type": "Place", "name": "Dhakuria" },
          { "@type": "Place", "name": "Tollygunge" },
          { "@type": "Place", "name": "Jadavpur" },
          { "@type": "Place", "name": "Lake Gardens" },
          { "@type": "Place", "name": "Behala" },
          { "@type": "Place", "name": "Bhowanipore" },
          { "@type": "Place", "name": "Alipore" },
          { "@type": "Place", "name": "Park Street" },
          { "@type": "Place", "name": "Kasba" },
          { "@type": "Place", "name": "Santoshpur" },
          { "@type": "Place", "name": "Garia" },
          { "@type": "Place", "name": "Baghajatin" },
          { "@type": "Place", "name": "Bansdroni" },
          { "@type": "Place", "name": "Salt Lake" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata",
        "parentOrganization": {
          "@type": "MedicalOrganization",
          "@id": "https://optmhealthcare.com/#organization"
        },
        "availableLanguage": ["Bengali", "Hindi", "English"]
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "OPTM Healthcare - Panchkula Pain Management Clinic",
        "description": "Panchkula's advanced AI pain clinic in Sector 11. Non-surgical treatment for chronic pain, knee arthritis, back pain, and sports injuries.",
        "@id": "https://optmhealthcare.com/locations/panchkula#clinic",
        "url": "https://optmhealthcare.com/panchkula",
        "image": "https://optmhealthcare.com/images/brand/7538caff5_dadpic.png",
        "telephone": "+91-99886-23407",
        "email": "panchkula@optmhealthcare.com",
        "currenciesAccepted": "INR",
        "medicalSpecialty": ["Pain Management Clinic", "Sports Medicine", "Orthopedic Rehabilitation"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1003, Sector 11, Near Panchkula Golf Club",
          "addressLocality": "Panchkula",
          "addressRegion": "Haryana",
          "postalCode": "134109",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "30.6942",
          "longitude": "76.8606"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:30",
            "closes": "18:30"
          }
        ],
        "physician": [
          {
            "@type": "Physician",
            "name": "Dr. Apurba Ganguly",
            "availableAt": "https://optmhealthcare.com/panchkula"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Panchkula" },
          { "@type": "City", "name": "Chandigarh" },
          { "@type": "City", "name": "Zirakpur" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11",
        "parentOrganization": {
          "@type": "MedicalOrganization",
          "@id": "https://optmhealthcare.com/#organization"
        },
        "availableLanguage": ["Punjabi", "Hindi", "English"]
      }
    ];

    // Filter by location if specified
    const schemasToInsert = location === "all" 
      ? locations 
      : locations.filter(loc => loc.url.includes(location.toLowerCase()));

    schemasToInsert.forEach(locationSchema => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-enhanced-local-business', 'true');
      script.textContent = JSON.stringify(locationSchema);
      document.head.appendChild(script);
    });

    return () => {
      const schemas = document.querySelectorAll('script[data-enhanced-local-business]');
      schemas.forEach(script => script.remove());
    };
  }, [location]);

  return null;
}