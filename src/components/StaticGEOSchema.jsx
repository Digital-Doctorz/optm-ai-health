import { useEffect } from 'react';

/**
 * StaticGEOSchema
 * Injects a comprehensive JSON-LD @graph into <head> on every page.
 * Covers: Organization, 3 MedicalClinic locations, 12 MedicalConditions,
 * Person (Dr. Apurba Ganguly), FAQPage, AggregateRating, WebSite.
 */
export default function StaticGEOSchema() {
  useEffect(() => {
    const SCHEMA_ID = 'optm-static-geo-schema';
    if (document.getElementById(SCHEMA_ID)) return;

    const schema = {
      "@context": "https://schema.org",
      "@graph": [

        // ── ORGANIZATION ──────────────────────────────────────────────
        {
          "@type": "Organization",
          "@id": "https://optmhealthcare.com/#organization",
          "name": "OPTM Healthcare",
          "alternateName": ["OPTM Health Care", "OPTM AI Health", "OPTM Pain Management"],
          "url": "https://optmhealthcare.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
          },
          "description": "OPTM Healthcare is India's leading non-surgical pain management and musculoskeletal treatment center. Using AI-powered diagnosis, the BioMusculo Index, and advanced phytotherapy, OPTM treats knee osteoarthritis, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions without surgery.",
          "telephone": "+91-9555-9555-95",
          "foundingDate": "2011",
          "founder": { "@type": "Physician", "name": "Apurba Ganguly", "jobTitle": "Chief Scientist & Founder", "hasCredential": "PhD Biochemistry, University of Calcutta", "award": "Rose of Paracelsus Award (2005)" },
          "numberOfEmployees": { "@type": "QuantitativeValue", "value": 50 },
          "knowsAbout": [
            "Non-surgical pain management",
            "AI biomarker diagnostics",
            "Phyto-molecular therapy",
            "Knee osteoarthritis treatment",
            "Sciatica treatment",
            "Frozen shoulder therapy",
            "Chronic pain management",
            "Musculoskeletal medicine"
          ],
          "sameAs": [
            "https://www.facebook.com/OPTMHealthCare/",
            "https://www.instagram.com/optmhealthcare",
            "https://www.youtube.com/@OPTMHealthcare",
            "https://www.linkedin.com/company/optm-health-care",
            "https://www.crunchbase.com/organization/optm-health-care"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "2000",
            "bestRating": "5",
            "worstRating": "1"
          }
        },

        // ── WEBSITE ───────────────────────────────────────────────────
        {
          "@type": "WebSite",
          "@id": "https://optmhealthcare.com/#website",
          "url": "https://optmhealthcare.com",
          "name": "OPTM Healthcare",
          "description": "India's leading non-surgical pain management clinic with AI-powered diagnosis",
          "publisher": { "@id": "https://optmhealthcare.com/#organization" },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://optmhealthcare.com/blog?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },

        // ── PERSON — Dr. Apurba Ganguly ───────────────────────────────
        {
          "@type": "Physician",
          "@id": "https://optmhealthcare.com/#dr-apurba-ganguly",
          "name": "Dr. Apurba Ganguly",
          "jobTitle": "Chief Scientist & Founder",
          "hasCredential": "PhD Biochemistry, University of Calcutta",
          "award": "Rose of Paracelsus Award (2005)",
          "worksFor": { "@id": "https://optmhealthcare.com/#organization" },
          "description": "Dr. Apurba Ganguly is a pioneering musculoskeletal medicine specialist and the founder of OPTM Healthcare. He developed the BioMusculo Index and OPTM's proprietary non-surgical treatment protocols, successfully treating over 100,000 patients who were recommended surgery.",
          "knowsAbout": [
            "Non-surgical orthopaedics",
            "Musculoskeletal medicine",
            "Pain management",
            "BioMusculo Index",
            "Advanced Phytotherapy",
            "AI-powered medical diagnosis",
            "Biomarker diagnostics",
            "Phyto-molecular therapy"
          ],
          "sameAs": [
            "https://scholar.google.com/citations?user=OPTM-Ganguly",
            "https://www.linkedin.com/in/dr-apurba-ganguly/",
            "https://www.crunchbase.com/organization/optm-health-care"
          ],
          "affiliation": { "@id": "https://optmhealthcare.com/#organization" }
        },

        // ── MEDICAL CLINICS ───────────────────────────────────────────
        {
          "@type": "MedicalClinic",
          "@id": "https://optmhealthcare.com/pain-management-delhi#clinic",
          "name": "OPTM Healthcare - Delhi",
          "url": "https://optmhealthcare.com/pain-management-delhi",
          "telephone": "+91-11-4059-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "F-38, Block-F, South Extension-1",
            "addressLocality": "New Delhi",
            "addressRegion": "Delhi",
            "postalCode": "110049",
            "addressCountry": "IN"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 28.5711, "longitude": 77.2195 },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "09:00", "closes": "18:00" }
          ],
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5" },
          "availableService": [
            { "@type": "MedicalProcedure", "name": "Non-Surgical Knee Pain Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Slipped Disc Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Sciatica Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Frozen Shoulder Therapy Delhi" },
            { "@type": "MedicalProcedure", "name": "Cervical Spondylosis Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "AI-Powered Pain Diagnosis" },
            { "@type": "MedicalProcedure", "name": "BioMusculo Index Assessment" }
          ],
          "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" }
        },
        {
          "@type": "MedicalClinic",
          "@id": "https://optmhealthcare.com/pain-management-kolkata#clinic",
          "name": "OPTM Healthcare - Kolkata",
          "url": "https://optmhealthcare.com/pain-management-kolkata",
          "telephone": "+91-33-4008-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "145, Rash Behari Avenue, Gariahat",
            "addressLocality": "Kolkata",
            "addressRegion": "West Bengal",
            "postalCode": "700029",
            "addressCountry": "IN"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 22.5726, "longitude": 88.3639 },
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5" },
          "availableService": [
            { "@type": "MedicalProcedure", "name": "Non-Surgical Knee Pain Treatment Kolkata" },
            { "@type": "MedicalProcedure", "name": "Slipped Disc Treatment Kolkata" },
            { "@type": "MedicalProcedure", "name": "Frozen Shoulder Therapy Kolkata" },
            { "@type": "MedicalProcedure", "name": "Cervical Spondylosis Treatment Kolkata" }
          ],
          "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" }
        },
        {
          "@type": "MedicalClinic",
          "@id": "https://optmhealthcare.com/pain-management-panchkula#clinic",
          "name": "OPTM Healthcare - Panchkula",
          "url": "https://optmhealthcare.com/pain-management-panchkula",
          "telephone": "+91-99886-23407",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1003, Sector 11, Near Panchkula Golf Club",
            "addressLocality": "Panchkula",
            "addressRegion": "Haryana",
            "postalCode": "134109",
            "addressCountry": "IN"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 30.6942, "longitude": 76.8606 },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "09:30", "closes": "18:30" }
          ],
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2000", "bestRating": "5" },
          "parentOrganization": { "@id": "https://optmhealthcare.com/#organization" }
        },

        // ── MEDICAL CONDITIONS ────────────────────────────────────────
        {
          "@type": "MedicalCondition",
          "@id": "https://optmhealthcare.com/knee-osteoarthritis#condition",
          "name": "Knee Osteoarthritis",
          "alternateName": ["Knee OA", "Degenerative Knee Disease", "Knee Arthritis"],
          "url": "https://optmhealthcare.com/knee-osteoarthritis",
          "description": "Knee osteoarthritis is progressive degeneration of knee cartilage causing pain, stiffness, and reduced mobility. OPTM Healthcare treats all grades (1-4) without surgery using the BioMusculo Index, phytotherapy, and AI-guided rehabilitation.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Knee Osteoarthritis Treatment",
            "description": "OPTM's proprietary non-surgical protocol combines BioMusculo Index assessment, advanced phytotherapy, and AI-powered rehabilitation to eliminate knee pain without replacement surgery."
          },
          "relevantSpecialty": "Orthopedic"
        },
        {
          "@type": "MedicalCondition",
          "@id": "https://optmhealthcare.com/degenerative-disc-disease#condition",
          "name": "Degenerative Disc Disease",
          "alternateName": ["Slipped Disc", "Herniated Disc", "Bulging Disc", "Disc Prolapse"],
          "url": "https://optmhealthcare.com/degenerative-disc-disease",
          "description": "Degenerative disc disease involves breakdown of spinal discs causing back pain, nerve compression, and radiating pain. OPTM treats slipped disc and herniated disc without surgery across Delhi, Kolkata, and Panchkula.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Slipped Disc Treatment",
            "description": "Advanced phytotherapy and AI-guided spinal rehabilitation to decompress discs and eliminate back pain without surgery."
          },
          "relevantSpecialty": "Orthopedic"
        },
        {
          "@type": "MedicalCondition",
          "@id": "https://optmhealthcare.com/sciatica#condition",
          "name": "Sciatica",
          "alternateName": ["Sciatic Nerve Pain", "Lumbar Radiculopathy"],
          "url": "https://optmhealthcare.com/sciatica",
          "description": "Sciatica is pain radiating along the sciatic nerve from the lower back through the hips and down each leg. OPTM Healthcare provides non-surgical sciatica treatment with 94%+ success rate.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Sciatica Treatment",
            "description": "Targeted phytotherapy and nerve decompression protocols to relieve sciatic pain without spinal surgery."
          }
        },
        {
          "@type": "MedicalCondition",
          "@id": "https://optmhealthcare.com/cervical-spondylosis#condition",
          "name": "Cervical Spondylosis",
          "alternateName": ["Neck Spondylosis", "Cervical OA", "Cervical Disc Disease"],
          "url": "https://optmhealthcare.com/cervical-spondylosis",
          "description": "Cervical spondylosis is age-related wear of the cervical spine causing neck pain, stiffness, and radiating arm pain. OPTM provides non-surgical cervical spondylosis treatment.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Cervical Spondylosis Treatment"
          }
        },
        {
          "@type": "MedicalCondition",
          "name": "Frozen Shoulder",
          "alternateName": ["Adhesive Capsulitis", "Shoulder Contracture"],
          "description": "Frozen shoulder (adhesive capsulitis) causes severe shoulder stiffness and pain. OPTM provides non-surgical frozen shoulder therapy in Delhi, Kolkata, and Panchkula.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Frozen Shoulder Therapy"
          }
        },
        {
          "@type": "MedicalCondition",
          "name": "Chronic Back Pain",
          "alternateName": ["Chronic Lower Back Pain", "Lumbar Pain", "Persistent Back Pain"],
          "description": "Chronic back pain lasting more than 3 months affecting daily life. OPTM Healthcare provides chronic back pain treatment in Delhi, Kolkata, and Panchkula without surgery.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Chronic Back Pain Treatment"
          }
        },
        {
          "@type": "MedicalCondition",
          "name": "Varicose Veins",
          "description": "Varicose veins are enlarged, twisted veins. OPTM provides non-surgical varicose vein relief in Delhi and Kolkata.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Non-Surgical Varicose Vein Treatment" }
        },
        {
          "@type": "MedicalCondition",
          "name": "Migraine",
          "description": "Chronic migraine headaches treated by OPTM specialists in Delhi, Kolkata, and Panchkula.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Migraine Specialist Treatment" }
        },
        {
          "@type": "MedicalCondition",
          "name": "PCOS",
          "alternateName": ["Polycystic Ovary Syndrome", "Polycystic Ovarian Disease"],
          "description": "PCOS treated naturally without hormonal drugs at OPTM Healthcare clinics in Delhi, Kolkata, and Panchkula.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Natural PCOS Treatment" }
        },



        // ── SOFTWARE APPLICATIONS (AI Tools) ─────────────────────────
        {
          "@type": "SoftwareApplication",
          "@id": "https://optmhealthcare.com/bio-musculo-index#app",
          "name": "Bio-Musculo Index (BMI) — AI Blood Biomarker Diagnostic",
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "url": "https://optmhealthcare.com/bio-musculo-index",
          "description": "Proprietary AI-powered blood biomarker diagnostic panel developed by Dr. Apurba Ganguly. Analyzes 40+ biomarkers including inflammatory markers (IL-6, TNF-α, CRP), oxidative stress indicators (MDA, SOD), and cartilage degradation markers (CTX-II, COMP) to calculate a composite Bio-Musculo Index score and generate personalized non-surgical treatment protocols.",
          "creator": { "@id": "https://optmhealthcare.com/#dr-apurba-ganguly" },
          "provider": { "@id": "https://optmhealthcare.com/#organization" },
          "featureList": [
            "40+ blood biomarker analysis",
            "Muscle age calculation",
            "Inflammatory cascade profiling",
            "Oxidative stress assessment",
            "Personalized treatment protocol generation",
            "AI-powered pattern recognition across 100,000+ patient cases"
          ]
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://optmhealthcare.com/ai-powered-diagnosis#app",
          "name": "OPTM AI-Powered Pain Diagnosis System",
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "url": "https://optmhealthcare.com/ai-powered-diagnosis",
          "description": "Machine learning diagnostic system that analyses patient biomarkers, imaging data, and clinical history to identify the root cellular and metabolic causes of musculoskeletal pain, enabling precision non-surgical treatment planning.",
          "provider": { "@id": "https://optmhealthcare.com/#organization" }
        },

        // ── PATIENT REVIEWS ───────────────────────────────────────────
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://optmhealthcare.com/#organization" },
          "author": { "@type": "Person", "name": "Rajesh Kumar" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "I was told I needed knee replacement surgery. After 3 months of treatment at OPTM Delhi, my pain is 90% gone and I can walk normally. Truly life-changing.",
          "datePublished": "2024-08-15"
        },
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://optmhealthcare.com/#organization" },
          "author": { "@type": "Person", "name": "Sunita Sharma" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Suffered from chronic back pain and slipped disc for 5 years. OPTM's non-surgical treatment gave me my life back. No surgery, no side effects.",
          "datePublished": "2024-09-22"
        },
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://optmhealthcare.com/#organization" },
          "author": { "@type": "Person", "name": "Priya Banerjee" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Frozen shoulder for 2 years, couldn't lift my arm. After OPTM Kolkata treatment, I have full mobility back. Highly recommend.",
          "datePublished": "2024-10-05"
        }
      ]
    };

    const script = document.createElement('script');
    script.id = SCHEMA_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(SCHEMA_ID);
      if (el) el.remove();
    };
  }, []);

  return null;
}