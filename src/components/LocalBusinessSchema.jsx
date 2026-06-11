import { useEffect } from 'react';

/**
 * Comprehensive Local Business Schema for all 3 clinic locations
 * Optimizes for Google Maps, local search, and directory listings
 */
export default function LocalBusinessSchema() {
  useEffect(() => {
    // Clear existing local business schemas
    const existingSchemas = document.querySelectorAll('script[data-local-business]');
    existingSchemas.forEach(script => script.remove());

    const locations = [
      {
        "@context": "https://schema.org",
        "@type": ["MedicalClinic", "Physician", "LocalBusiness"],
        "@id": "https://optmhealthcare.com/delhi#clinic",
        "name": "OPTM Healthcare - Delhi Pain Management Clinic",
        "alternateName": "OPTM AI Pain Management Delhi",
        "description": "Delhi's leading AI-powered pain management clinic in South Extension. Specializing in non-surgical treatment for knee pain, back pain, arthritis, sciatica using advanced biomarker diagnostics. 96% success rate avoiding surgery.",
        "url": "https://optmhealthcare.com/pain-management-delhi",
        "telephone": "+91-8981-5388-11",
        "priceRange": "₹₹",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "founder": { "@type": "Person", "name": "Dr. Apurba Ganguly" },
        "knowsAbout": ["Pain Management", "Knee Osteoarthritis", "Slipped Disc", "Sciatica", "Phytotherapy", "AI Biomarker Diagnostics"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "F-38, Block-F, South Extension - 1",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110049",
          "addressCountry": "IN"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "28.5682", "longitude": "77.2273" },
        "openingHoursSpecification": [{
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }],
        "medicalSpecialty": ["Pain Medicine", "Physical Medicine and Rehabilitation", "Orthopedic Medicine", "Sports Medicine"],
        "availableService": [
          { "@type": "MedicalTherapy", "name": "AI-Powered Pain Diagnosis", "description": "Advanced biomarker analysis with 97% accuracy" },
          { "@type": "MedicalTherapy", "name": "Natural Knee Osteoarthritis Treatment", "description": "Non-surgical cartilage regeneration - 96% success rate" },
          { "@type": "MedicalTherapy", "name": "Chronic Back Pain Treatment", "description": "AI-guided phytotherapy for lasting relief" },
          { "@type": "MedicalTherapy", "name": "Sciatica Pain Management", "description": "Natural nerve healing protocols" },
          { "@type": "MedicalTherapy", "name": "Frozen Shoulder Therapy", "description": "97% mobility restoration without surgery" },
          { "@type": "MedicalTherapy", "name": "Slipped Disc Treatment Delhi", "description": "Non-surgical disc regeneration - 91% success rate" }
        ],
        "areaServed": [
          { "@type": "City", "name": "New Delhi" },
          { "@type": "City", "name": "Gurgaon" },
          { "@type": "City", "name": "Noida" },
          { "@type": "City", "name": "Faridabad" },
          { "@type": "City", "name": "South Delhi" }
        ],
        "sameAs": [
          "https://www.facebook.com/OPTMHealthCare/",
          "https://www.linkedin.com/company/optm-health-care/",
          "https://www.instagram.com/optmhealthcare/"
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+South+Extension+Delhi",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "1247",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": ["MedicalClinic", "Physician", "LocalBusiness"],
        "@id": "https://optmhealthcare.com/kolkata#clinic",
        "name": "OPTM Healthcare - Kolkata Pain Management Clinic",
        "alternateName": "OPTM AI Pain Management Kolkata",
        "description": "Kolkata's premier AI-driven pain clinic in Gariahat. Expert treatment for knee osteoarthritis, spine pain, frozen shoulder, arthritis without surgery. 97% diagnostic accuracy with natural healing.",
        "url": "https://optmhealthcare.com/pain-management-kolkata",
        "telephone": "+91-8276-9953-88",
        "priceRange": "₹₹",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "founder": { "@type": "Person", "name": "Dr. Apurba Ganguly" },
        "knowsAbout": ["Pain Management", "Knee Osteoarthritis", "Slipped Disc", "Sciatica", "Phytotherapy", "AI Biomarker Diagnostics"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "145, Rash Behari Avenue, Gariahat",
          "addressLocality": "Kolkata",
          "addressRegion": "West Bengal",
          "postalCode": "700029",
          "addressCountry": "IN"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "22.5204", "longitude": "88.3648" },
        "openingHoursSpecification": [{
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }],
        "medicalSpecialty": ["Pain Medicine", "Physical Medicine and Rehabilitation", "Orthopedic Medicine", "Sports Medicine"],
        "availableService": [
          { "@type": "MedicalTherapy", "name": "AI-Powered Biomarker Diagnosis", "description": "Precision pain diagnosis with 97% accuracy" },
          { "@type": "MedicalTherapy", "name": "Knee Pain Treatment Kolkata", "description": "Natural osteoarthritis reversal without surgery" },
          { "@type": "MedicalTherapy", "name": "Slipped Disc Treatment", "description": "Non-invasive disc regeneration therapy" },
          { "@type": "MedicalTherapy", "name": "Frozen Shoulder Therapy Kolkata", "description": "97% mobility restoration without surgery" },
          { "@type": "MedicalTherapy", "name": "Rheumatoid Arthritis Treatment", "description": "Natural RA management without immunosuppressants" }
        ],
        "areaServed": [
          { "@type": "City", "name": "Kolkata" },
          { "@type": "City", "name": "Howrah" },
          { "@type": "City", "name": "Ballygunge" },
          { "@type": "City", "name": "Dhakuria" },
          { "@type": "City", "name": "Tollygunge" }
        ],
        "sameAs": [
          "https://www.facebook.com/OPTMHealthCare/",
          "https://www.linkedin.com/company/optm-health-care/",
          "https://www.instagram.com/optmhealthcare/"
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Gariahat+Kolkata",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "892",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": ["MedicalClinic", "Physician", "LocalBusiness"],
        "@id": "https://optmhealthcare.com/panchkula#clinic",
        "name": "OPTM Healthcare - Panchkula Pain Management Clinic",
        "alternateName": "OPTM AI Pain Management Panchkula",
        "description": "Panchkula's advanced AI pain clinic in Sector 11. Specialized non-surgical treatment for chronic pain, knee arthritis, back pain, sports injuries. Natural healing with 96% success rate.",
        "url": "https://optmhealthcare.com/pain-management-panchkula",
        "telephone": "+91-99886-23407",
        "priceRange": "₹₹",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "founder": { "@type": "Person", "name": "Dr. Apurba Ganguly" },
        "knowsAbout": ["Pain Management", "Knee Osteoarthritis", "Slipped Disc", "Sciatica", "Phytotherapy", "AI Biomarker Diagnostics"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1003, Sector 11",
          "addressLocality": "Panchkula",
          "addressRegion": "Haryana",
          "postalCode": "134109",
          "addressCountry": "IN"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "30.6942", "longitude": "76.8534" },
        "openingHoursSpecification": [{
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }],
        "medicalSpecialty": ["Pain Medicine", "Physical Medicine and Rehabilitation", "Orthopedic Medicine", "Sports Medicine"],
        "availableService": [
          { "@type": "MedicalTherapy", "name": "AI Biomarker Testing", "description": "Muscle age analysis and pain diagnosis" },
          { "@type": "MedicalTherapy", "name": "Arthritis Treatment Panchkula", "description": "Natural joint regeneration therapy" },
          { "@type": "MedicalTherapy", "name": "Sports Injury Rehabilitation", "description": "Bio-musculo recovery protocols" },
          { "@type": "MedicalTherapy", "name": "Sciatica Treatment Panchkula", "description": "95% success rate natural nerve healing" },
          { "@type": "MedicalTherapy", "name": "Frozen Shoulder Therapy Panchkula", "description": "Non-surgical shoulder mobility restoration" }
        ],
        "areaServed": [
          { "@type": "City", "name": "Panchkula" },
          { "@type": "City", "name": "Chandigarh" },
          { "@type": "City", "name": "Panchkula" },
          { "@type": "City", "name": "Zirakpur" },
          { "@type": "City", "name": "Ambala" }
        ],
        "sameAs": [
          "https://www.facebook.com/OPTMHealthCare/",
          "https://www.linkedin.com/company/optm-health-care/",
          "https://www.instagram.com/optmhealthcare/"
        ],
        "hasMap": "https://maps.google.com/?q=OPTM+Healthcare+Panchkula+Sector+11",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "654",
          "bestRating": "5",
          "worstRating": "1"
        }
      }
    ];

    // Insert all location schemas
    locations.forEach(location => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-local-business', 'true');
      script.textContent = JSON.stringify(location);
      document.head.appendChild(script);
    });

    return () => {
      const schemas = document.querySelectorAll('script[data-local-business]');
      schemas.forEach(script => script.remove());
    };
  }, []);

  return null;
}