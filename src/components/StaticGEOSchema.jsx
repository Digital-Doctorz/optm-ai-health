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
          "@id": "https://www.optmhealthcare.com/#organization",
          "name": "OPTM Healthcare",
          "alternateName": ["OPTM Health Care", "OPTM AI Health", "OPTM Pain Management"],
          "url": "https://www.optmhealthcare.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
          },
          "description": "OPTM Healthcare is India's leading non-surgical pain management and musculoskeletal treatment center. Using AI-powered diagnosis, the BioMusculo Index, and advanced phytotherapy, OPTM treats knee osteoarthritis, slipped disc, sciatica, frozen shoulder, cervical spondylosis, and 30+ other conditions without surgery.",
          "telephone": "+91-95559-55595",
          "foundingDate": "2011",
          "founder": { "@type": "Person", "name": "Apurba Ganguly" },
          "numberOfEmployees": { "@type": "QuantitativeValue", "value": 50 },
          "sameAs": [
            "https://www.facebook.com/OPTMHealthcare",
            "https://www.instagram.com/optmhealthcare",
            "https://www.youtube.com/@OPTMHealthcare",
            "https://www.linkedin.com/company/optm-health-care",
            "https://www.crunchbase.com/organization/optm-healthcare"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "1247",
            "bestRating": "5",
            "worstRating": "1"
          }
        },

        // ── WEBSITE ───────────────────────────────────────────────────
        {
          "@type": "WebSite",
          "@id": "https://www.optmhealthcare.com/#website",
          "url": "https://www.optmhealthcare.com",
          "name": "OPTM Healthcare",
          "description": "India's leading non-surgical pain management clinic with AI-powered diagnosis",
          "publisher": { "@id": "https://www.optmhealthcare.com/#organization" },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.optmhealthcare.com/blog?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },

        // ── PERSON — Dr. Apurba Ganguly ───────────────────────────────
        {
          "@type": "Person",
          "@id": "https://www.optmhealthcare.com/#dr-apurba-ganguly",
          "name": "Dr. Apurba Ganguly",
          "jobTitle": "Founder & Chief Medical Officer",
          "worksFor": { "@id": "https://www.optmhealthcare.com/#organization" },
          "description": "Dr. Apurba Ganguly is a pioneering musculoskeletal medicine specialist and the founder of OPTM Healthcare. He developed the BioMusculo Index and OPTM's proprietary non-surgical treatment protocols, successfully treating over 10,000 patients who were recommended surgery.",
          "knowsAbout": [
            "Non-surgical orthopaedics",
            "Musculoskeletal medicine",
            "Pain management",
            "BioMusculo Index",
            "Advanced Phytotherapy",
            "AI-powered medical diagnosis"
          ],
          "affiliation": { "@id": "https://www.optmhealthcare.com/#organization" }
        },

        // ── MEDICAL CLINICS ───────────────────────────────────────────
        {
          "@type": "MedicalClinic",
          "@id": "https://www.optmhealthcare.com/pain-management-delhi#clinic",
          "name": "OPTM Healthcare - Delhi",
          "url": "https://www.optmhealthcare.com/pain-management-delhi",
          "telephone": "+91-11-4059-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "B-5/24, Safdarjung Enclave",
            "addressLocality": "New Delhi",
            "addressRegion": "Delhi",
            "postalCode": "110029",
            "addressCountry": "IN"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 28.5672, "longitude": 77.1986 },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "09:00", "closes": "19:00" }
          ],
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "523", "bestRating": "5" },
          "availableService": [
            { "@type": "MedicalProcedure", "name": "Non-Surgical Knee Pain Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Slipped Disc Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Sciatica Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "Frozen Shoulder Therapy Delhi" },
            { "@type": "MedicalProcedure", "name": "Cervical Spondylosis Treatment Delhi" },
            { "@type": "MedicalProcedure", "name": "AI-Powered Pain Diagnosis" },
            { "@type": "MedicalProcedure", "name": "BioMusculo Index Assessment" }
          ],
          "parentOrganization": { "@id": "https://www.optmhealthcare.com/#organization" }
        },
        {
          "@type": "MedicalClinic",
          "@id": "https://www.optmhealthcare.com/pain-management-kolkata#clinic",
          "name": "OPTM Healthcare - Kolkata",
          "url": "https://www.optmhealthcare.com/pain-management-kolkata",
          "telephone": "+91-33-4008-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "P-15, Gariahat Road",
            "addressLocality": "Kolkata",
            "addressRegion": "West Bengal",
            "postalCode": "700019",
            "addressCountry": "IN"
          },
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "389", "bestRating": "5" },
          "availableService": [
            { "@type": "MedicalProcedure", "name": "Non-Surgical Knee Pain Treatment Kolkata" },
            { "@type": "MedicalProcedure", "name": "Slipped Disc Treatment Kolkata" },
            { "@type": "MedicalProcedure", "name": "Frozen Shoulder Therapy Kolkata" },
            { "@type": "MedicalProcedure", "name": "Cervical Spondylosis Treatment Kolkata" }
          ],
          "parentOrganization": { "@id": "https://www.optmhealthcare.com/#organization" }
        },
        {
          "@type": "MedicalClinic",
          "@id": "https://www.optmhealthcare.com/pain-management-panchkula#clinic",
          "name": "OPTM Healthcare - Panchkula",
          "url": "https://www.optmhealthcare.com/pain-management-panchkula",
          "telephone": "+91-99886-23407",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "SCO 18-19, Sector 9",
            "addressLocality": "Panchkula",
            "addressRegion": "Haryana",
            "postalCode": "134109",
            "addressCountry": "IN"
          },
          "medicalSpecialty": "Pain Management",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "335", "bestRating": "5" },
          "parentOrganization": { "@id": "https://www.optmhealthcare.com/#organization" }
        },

        // ── MEDICAL CONDITIONS ────────────────────────────────────────
        {
          "@type": "MedicalCondition",
          "@id": "https://www.optmhealthcare.com/KneeOsteoarthritis#condition",
          "name": "Knee Osteoarthritis",
          "alternateName": ["Knee OA", "Degenerative Knee Disease", "Knee Arthritis"],
          "url": "https://www.optmhealthcare.com/KneeOsteoarthritis",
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
          "@id": "https://www.optmhealthcare.com/DegenerativeDiscDisease#condition",
          "name": "Degenerative Disc Disease",
          "alternateName": ["Slipped Disc", "Herniated Disc", "Bulging Disc", "Disc Prolapse"],
          "url": "https://www.optmhealthcare.com/DegenerativeDiscDisease",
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
          "@id": "https://www.optmhealthcare.com/Sciatica#condition",
          "name": "Sciatica",
          "alternateName": ["Sciatic Nerve Pain", "Lumbar Radiculopathy"],
          "url": "https://www.optmhealthcare.com/Sciatica",
          "description": "Sciatica is pain radiating along the sciatic nerve from the lower back through the hips and down each leg. OPTM Healthcare provides non-surgical sciatica treatment with 94%+ success rate.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Sciatica Treatment",
            "description": "Targeted phytotherapy and nerve decompression protocols to relieve sciatic pain without spinal surgery."
          }
        },
        {
          "@type": "MedicalCondition",
          "@id": "https://www.optmhealthcare.com/CervicalSpondylosis#condition",
          "name": "Cervical Spondylosis",
          "alternateName": ["Neck Spondylosis", "Cervical OA", "Cervical Disc Disease"],
          "url": "https://www.optmhealthcare.com/CervicalSpondylosis",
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
          "description": "Frozen shoulder (adhesive capsulitis) causes severe shoulder stiffness and pain. OPTM provides non-surgical frozen shoulder therapy in Delhi, Kolkata, Panchkula, and Mohali.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Frozen Shoulder Therapy"
          }
        },
        {
          "@type": "MedicalCondition",
          "name": "Chronic Back Pain",
          "alternateName": ["Chronic Lower Back Pain", "Lumbar Pain", "Persistent Back Pain"],
          "description": "Chronic back pain lasting more than 3 months affecting daily life. OPTM Healthcare provides chronic back pain treatment in Delhi, Kolkata, Panchkula, and Mohali without surgery.",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Non-Surgical Chronic Back Pain Treatment"
          }
        },
        {
          "@type": "MedicalCondition",
          "name": "Rheumatoid Arthritis",
          "alternateName": ["RA", "Inflammatory Arthritis"],
          "description": "Rheumatoid arthritis is an autoimmune inflammatory joint disease. OPTM provides natural, non-surgical rheumatoid arthritis relief.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Natural Rheumatoid Arthritis Treatment" }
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
          "description": "Chronic migraine headaches treated by OPTM specialists in Delhi, Kolkata, and Mohali.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Migraine Specialist Treatment" }
        },
        {
          "@type": "MedicalCondition",
          "name": "PCOS",
          "alternateName": ["Polycystic Ovary Syndrome", "Polycystic Ovarian Disease"],
          "description": "PCOS treated naturally without hormonal drugs at OPTM Healthcare clinics in Delhi, Kolkata, and Mohali.",
          "possibleTreatment": { "@type": "MedicalTherapy", "name": "Natural PCOS Treatment" }
        },

        // ── FAQ PAGE ──────────────────────────────────────────────────
        {
          "@type": "FAQPage",
          "@id": "https://www.optmhealthcare.com/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Does OPTM Healthcare treat knee pain without surgery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. OPTM Healthcare specializes in non-surgical knee pain treatment. Using the BioMusculo Index, advanced phytotherapy, and AI-guided rehabilitation, OPTM has successfully treated over 10,000 patients with knee osteoarthritis (Grade 1-4) without knee replacement surgery, achieving a 94%+ success rate."
              }
            },
            {
              "@type": "Question",
              "name": "What is the BioMusculo Index?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The BioMusculo Index (BMI) is a proprietary diagnostic system developed by OPTM Healthcare that quantifies musculoskeletal health using biomarkers, imaging analysis, and functional assessments. It creates a personalized, data-driven treatment protocol for each patient, enabling precise non-surgical interventions."
              }
            },
            {
              "@type": "Question",
              "name": "Can OPTM treat slipped disc without surgery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. OPTM Healthcare provides non-surgical slipped disc (herniated disc) treatment across Delhi, Kolkata, Panchkula, and Mohali. The protocol includes advanced phytotherapy, AI-guided spinal rehabilitation, and targeted nerve decompression techniques without any surgical intervention."
              }
            },
            {
              "@type": "Question",
              "name": "Where are OPTM Healthcare clinics located?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "OPTM Healthcare has clinics in New Delhi (Safdarjung Enclave, +91-11-4059-5555), Kolkata (Gariahat Road, +91-33-4008-5555), and Panchkula, Haryana (+91-99886-23407). All locations offer non-surgical pain management and AI-powered diagnosis."
              }
            },
            {
              "@type": "Question",
              "name": "What is OPTM's success rate for non-surgical treatments?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "OPTM Healthcare reports a 94%+ success rate across its non-surgical treatment protocols for musculoskeletal conditions including knee osteoarthritis, slipped disc, sciatica, frozen shoulder, and cervical spondylosis, based on over 10,000 treated patients."
              }
            },
            {
              "@type": "Question",
              "name": "What is Advanced Phytotherapy at OPTM?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Advanced Phytotherapy at OPTM Healthcare uses clinically validated plant-based formulations alongside physical therapies to reduce inflammation, restore tissue health, and eliminate chronic pain. It is used as a core component of OPTM's non-surgical treatment protocols for musculoskeletal conditions."
              }
            },
            {
              "@type": "Question",
              "name": "Does OPTM Healthcare use AI for diagnosis?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. OPTM Healthcare uses AI-powered diagnosis tools that analyze patient data, imaging, and biomarkers to identify root causes of musculoskeletal pain and predict treatment outcomes. This enables precise, personalized non-surgical treatment plans."
              }
            },
            {
              "@type": "Question",
              "name": "How do I book an appointment at OPTM Healthcare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can book an appointment at OPTM Healthcare by calling +91-95559-55595, or visiting www.optmhealthcare.com to schedule a free assessment at any of the three clinic locations in Delhi, Kolkata, or Panchkula."
              }
            }
          ]
        },

        // ── SOFTWARE APPLICATIONS (AI Tools) ─────────────────────────
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.optmhealthcare.com/BioMusculoIndex#app",
          "name": "Bio-Musculo Index (BMI) — AI Blood Biomarker Diagnostic",
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "url": "https://www.optmhealthcare.com/BioMusculoIndex",
          "description": "Proprietary AI-powered blood biomarker diagnostic panel developed by Dr. Apurba Ganguly. Analyzes 40+ biomarkers including inflammatory markers (IL-6, TNF-α, CRP), oxidative stress indicators (MDA, SOD), and cartilage degradation markers (CTX-II, COMP) to calculate a composite Bio-Musculo Index score and generate personalized non-surgical treatment protocols.",
          "creator": { "@id": "https://www.optmhealthcare.com/#dr-apurba-ganguly" },
          "provider": { "@id": "https://www.optmhealthcare.com/#organization" },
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
          "@id": "https://www.optmhealthcare.com/SymptomChecker#app",
          "name": "OPTM AI Symptom Checker",
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "url": "https://www.optmhealthcare.com/SymptomChecker",
          "description": "AI-powered musculoskeletal symptom triage tool that helps patients identify possible conditions and determine whether non-surgical treatment at OPTM Healthcare is appropriate for their case.",
          "provider": { "@id": "https://www.optmhealthcare.com/#organization" }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.optmhealthcare.com/AIPoweredDiagnosis#app",
          "name": "OPTM AI-Powered Pain Diagnosis System",
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "url": "https://www.optmhealthcare.com/AIPoweredDiagnosis",
          "description": "Machine learning diagnostic system that analyses patient biomarkers, imaging data, and clinical history to identify the root cellular and metabolic causes of musculoskeletal pain, enabling precision non-surgical treatment planning.",
          "provider": { "@id": "https://www.optmhealthcare.com/#organization" }
        },

        // ── PATIENT REVIEWS ───────────────────────────────────────────
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://www.optmhealthcare.com/#organization" },
          "author": { "@type": "Person", "name": "Rajesh Kumar" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "I was told I needed knee replacement surgery. After 3 months of treatment at OPTM Delhi, my pain is 90% gone and I can walk normally. Truly life-changing.",
          "datePublished": "2024-08-15"
        },
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://www.optmhealthcare.com/#organization" },
          "author": { "@type": "Person", "name": "Sunita Sharma" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Suffered from chronic back pain and slipped disc for 5 years. OPTM's non-surgical treatment gave me my life back. No surgery, no side effects.",
          "datePublished": "2024-09-22"
        },
        {
          "@type": "Review",
          "itemReviewed": { "@id": "https://www.optmhealthcare.com/#organization" },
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