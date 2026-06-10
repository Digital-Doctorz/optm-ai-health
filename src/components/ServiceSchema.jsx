import { useEffect } from 'react';

/**
 * Service / MedicalTherapy schema for individual treatment pages.
 * Outputs a Service schema with pricing, provider, and area details.
 *
 * Usage:
 *   <ServiceSchema
 *     name="Knee Osteoarthritis Treatment"
 *     description="Non-surgical reversal of Grade 1–3 knee OA using AI biomarker diagnostics and phyto-molecular therapy."
 *     url="/KneeOsteoarthritis"
 *     serviceType="MedicalTherapy"
 *     conditions={["Knee Osteoarthritis", "Knee Pain", "Cartilage Damage"]}
 *     locations={["delhi","kolkata","panchkula","mohali"]}
 *     bodyLocation="Knee"
 *     howPerformed="AI biomarker diagnostics + phyto-molecular therapy + Movement RX rehabilitation"
 *     followup="8-week monitored recovery with periodic biomarker reassessment"
 *     status="ActiveActionStatus"
 *     medicalSpecialty="Pain Management"
 *   />
 */

const BASE_URL = 'https://optmhealthcare.com';
const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png';

const LOCATION_META = {
  delhi:     { name: "New Delhi",   city: "New Delhi",  region: "Delhi",       phone: "+91-11-4059-5555" },
  kolkata:   { name: "Kolkata",     city: "Kolkata",    region: "West Bengal", phone: "+91-33-4008-5555" },
  panchkula: { name: "Panchkula",   city: "Panchkula",  region: "Haryana",     phone: "+91-99886-23407"  },
  mohali:    { name: "Mohali",      city: "Mohali",     region: "Punjab",     phone: "+91-9555-9555-95" },
};

export default function ServiceSchema({
  name,
  description,
  url,
  serviceType = "MedicalTherapy",
  conditions = [],
  locations = ["delhi", "kolkata", "panchkula", "mohali"],
  successRate = null,
  priceRange = "₹990 onwards",
  bodyLocation = null,
  howPerformed = null,
  followup = null,
  status = null,
  medicalSpecialty = null,
}) {
  useEffect(() => {
    if (!name || !url) return;

    const existing = document.querySelectorAll('script[data-service-schema]');
    existing.forEach(s => s.remove());

    // 1. Main Service / MedicalTherapy schema
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": serviceType,
      "@id": `${BASE_URL}${url}#service`,
      "name": name,
      "description": description,
      "url": `${BASE_URL}${url}`,
      "provider": {
        "@type": "MedicalOrganization",
        "@id": `${BASE_URL}/#organization`,
        "name": "OPTM Healthcare",
        "url": BASE_URL,
        "logo": LOGO_URL,
        "telephone": "+91-9555-9555-95",
      },
      "areaServed": locations.map(loc => ({
        "@type": "City",
        "name": LOCATION_META[loc]?.city || loc,
      })),
      ...(conditions.length > 0 ? {
        "relevantSpecialty": "https://schema.org/PainMedicine",
        "healthCondition": conditions.map(c => ({
          "@type": "MedicalCondition",
          "name": c,
        })),
      } : {}),
      ...(successRate ? { "serviceOutput": `${successRate}% of patients achieve significant pain reduction` } : {}),
      "offers": {
        "@type": "Offer",
        "name": "Initial Assessment",
        "price": "990",
        "priceCurrency": "INR",
        "description": "Comprehensive AI biomarker assessment + expert consultation + personalised treatment plan",
        "availability": "https://schema.org/InStock",
        "validFrom": "2024-01-01",
      },
      ...(bodyLocation ? { "bodyLocation": bodyLocation } : {}),
      ...(howPerformed ? { "howPerformed": howPerformed } : {}),
      ...(followup ? { "followup": followup } : {}),
      ...(status ? { "status": `https://schema.org/${status}` } : {}),
      ...(medicalSpecialty ? {
        "medicalSpecialty": {
          "@type": "MedicalSpecialty",
          "name": medicalSpecialty
        }
      } : {}),
    };

    // 2. Per-location MedicalProcedure availability nodes
    const locationSchemas = locations.map(loc => {
      const meta = LOCATION_META[loc];
      if (!meta) return null;
      return {
        "@context": "https://schema.org",
        "@type": "MedicalProcedure",
        "name": `${name} – ${meta.name}`,
        "description": `${description} Available at OPTM Healthcare ${meta.name} clinic.`,
        "procedureType": "https://schema.org/TherapeuticProcedure",
        "followup": followup || "Ongoing monitoring and personalised plan adjustments",
        "howPerformed": howPerformed || "Non-surgical, using AI biomarker diagnostics and phyto-molecular therapy protocols",
        "status": status ? `https://schema.org/${status}` : "https://schema.org/ActiveActionStatus",
        "location": {
          "@type": "MedicalClinic",
          "name": `OPTM Healthcare – ${meta.name}`,
          "telephone": meta.phone,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": meta.city,
            "addressRegion": meta.region,
            "addressCountry": "IN",
          },
        },
      };
    }).filter(Boolean);

    const allSchemas = [serviceSchema, ...locationSchemas];

    allSchemas.forEach((schema, i) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-service-schema', `s-${i}`);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-service-schema]').forEach(s => s.remove());
    };
  }, [name, description, url, serviceType, conditions, locations, successRate, priceRange, bodyLocation, howPerformed, followup, status, medicalSpecialty]);

  return null;
}