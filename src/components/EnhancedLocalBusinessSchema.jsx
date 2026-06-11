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
        "url": "https://optmhealthcare.com/pain-management-delhi",
        "description": "Delhi's leading AI-powered pain management clinic at South Extension. Non-surgical treatment for knee pain, slipped disc, sciatica & chronic pain.",
        "image": [
          "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
          "https://optmhealthcare.com/images/delhi-clinic-exterior.jpg"
        ],
        "telephone": "+91-11-4059-5555",
        "email": "delhi@optmhealthcare.com",
        "priceRange": "₹₹",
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
            "availableAt": "https://optmhealthcare.com/pain-management-delhi"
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
                "description": "Comprehensive 40+ biomarker analysis for chronic pain diagnosis"
              },
              "price": "990",
              "priceCurrency": "INR"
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
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "2000",
          "bestRating": "5"
        },
        "parentOrganization": {
          "@type": "MedicalOrganization",
          "@id": "https://optmhealthcare.com/#organization"
        },
        "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI", "Net Banking"],
        "currenciesAccepted": "INR"
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "OPTM Healthcare - Kolkata Pain Management Clinic",
        "description": "Kolkata's premier AI-driven pain clinic at Gariahat. Expert non-surgical treatment for knee pain, back pain, frozen shoulder, and arthritis.",
        "@id": "https://optmhealthcare.com/locations/kolkata#clinic",
        "url": "https://optmhealthcare.com/pain-management-kolkata",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
        "telephone": "+91-33-4008-5555",
        "email": "kolkata@optmhealthcare.com",
        "priceRange": "₹₹",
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
            "availableAt": "https://optmhealthcare.com/pain-management-kolkata"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Kolkata" },
          { "@type": "City", "name": "Howrah" },
          { "@type": "City", "name": "Ballygunge" },
          { "@type": "City", "name": "Dhakuria" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "2000",
          "bestRating": "5"
        },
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
        "url": "https://optmhealthcare.com/pain-management-panchkula",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
        "telephone": "+91-99886-23407",
        "email": "panchkula@optmhealthcare.com",
        "priceRange": "₹₹",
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
            "availableAt": "https://optmhealthcare.com/pain-management-panchkula"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Panchkula" },
          { "@type": "City", "name": "Chandigarh" },
          { "@type": "City", "name": "Zirakpur" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "2000",
          "bestRating": "5"
        },
        "parentOrganization": {
          "@type": "MedicalOrganization",
          "@id": "https://optmhealthcare.com/#organization"
        },
        "availableLanguage": ["Punjabi", "Hindi", "English"]
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "OPTM Healthcare - Mohali Pain Management Clinic",
        "@id": "https://optmhealthcare.com/locations/mohali#clinic",
        "url": "https://optmhealthcare.com/pain-management-mohali",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
        "telephone": "+91-9555-9555-95",
        "email": "mohali@optmhealthcare.com",
        "priceRange": "₹₹",
        "medicalSpecialty": ["Pain Management Clinic", "Sports Medicine", "Orthopedic Rehabilitation"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "SCF 43, Phase 11, Sector 71, Near Mohali Market",
          "addressLocality": "Mohali",
          "addressRegion": "Punjab",
          "postalCode": "160071",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "30.7046",
          "longitude": "76.7179"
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
            "medicalSpecialty": "Pain Management",
            "availableAt": "https://optmhealthcare.com/pain-management-mohali"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Mohali" },
          { "@type": "City", "name": "Chandigarh" },
          { "@type": "City", "name": "Kharar" },
          { "@type": "City", "name": "Panchkula" }
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Mohali+Sector+71",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "2000",
          "bestRating": "5"
        },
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