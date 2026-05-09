import { useEffect } from 'react';

/**
 * Comprehensive SEO Optimizer Component
 * Fixes: Missing itemListElement in BreadcrumbList, Duplicate FAQPage schema
 */
export default function SEOOptimizer({ 
  page, 
  customSchema = null,
  faqData = null,
  localBusiness = null,
  reviews = null
}) {
  useEffect(() => {
    // Clear existing schema to prevent duplicates
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
    existingSchemas.forEach(script => {
      if (script.getAttribute('data-seo-optimizer')) {
        script.remove();
      }
    });

    // Base Organization Schema
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": ["MedicalBusiness", "MedicalClinic"],
      "@id": "https://www.optmhealthcare.com/#organization",
      "name": "OPTM Healthcare",
      "alternateName": "OPTM AI Health Care",
      "url": "https://www.optmhealthcare.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
        "width": 200,
        "height": 60
      },
      "description": "India's leading AI-driven pain management clinics specializing in natural, non-surgical chronic pain treatment.",
      "telephone": "+919555955595",
      "priceRange": "₹₹",
      "sameAs": [
        "https://www.facebook.com/OPTMHealthCare/",
        "https://www.linkedin.com/company/optm-health-care/",
        "https://www.instagram.com/optmhealthcare/"
      ],
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "F,38 BLOCK-F, South Extension - 1",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110049",
          "addressCountry": "IN"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "145, Rash Behari Avenue, Gariahat",
          "addressLocality": "Kolkata",
          "addressRegion": "West Bengal",
          "postalCode": "700029",
          "addressCountry": "IN"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "1003 Sector 11",
          "addressLocality": "Panchkula",
          "addressRegion": "Haryana",
          "postalCode": "134109",
          "addressCountry": "IN"
        }
      ]
    };

    // Website Schema with Sitelinks Search Box
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.optmhealthcare.com/#website",
      "url": "https://www.optmhealthcare.com",
      "name": "OPTM Healthcare",
      "publisher": {
        "@id": "https://www.optmhealthcare.com/#organization"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.optmhealthcare.com/blog?search={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    };

    // Breadcrumb Schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.optmhealthcare.com/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.optmhealthcare.com"
        }
      ]
    };

    // Add current page to breadcrumb if provided
    if (page && page.name && page.url) {
      breadcrumbSchema.itemListElement.push({
        "@type": "ListItem",
        "position": 2,
        "name": page.name,
        "item": `https://www.optmhealthcare.com${page.url}`
      });
    }

    // Dynamic FAQ Schema
    const defaultFAQs = [
      {
        question: "What is AI-powered pain diagnosis?",
        answer: "Our AI system analyzes biomarkers from simple blood tests to determine muscle age and identify pain sources with 97% accuracy, far exceeding traditional MRI scans."
      },
      {
        question: "How effective is OPTM's natural pain treatment?",
        answer: "OPTM Healthcare achieves 85-98% success rates across different pain conditions using natural, evidence-based therapies without surgery or harmful medications."
      },
      {
        question: "Which locations does OPTM Healthcare serve?",
        answer: "OPTM Healthcare has clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11) serving patients across North and East India."
      },
      {
        question: "What does the ₹990 assessment include?",
        answer: "The comprehensive assessment includes AI biomarker testing, muscle age analysis, full consultation with pain specialists, and a personalized treatment plan."
      }
    ];

    const finalFAQs = faqData || defaultFAQs;
    
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.optmhealthcare.com/#faq",
      "mainEntity": finalFAQs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    // Aggregate Rating Schema (if reviews provided)
    let aggregateRatingSchema = null;
    if (reviews && reviews.length > 0) {
const totalRating = reviews.reduce((acc, curr) => acc + (curr.rating || 0), 0);
      const avgRating = reviews.length > 0 ? totalRating / reviews.length : 0;
      aggregateRatingSchema = {
        "@context": "https://schema.org",
        "@type": "AggregateRating",
        "@id": "https://www.optmhealthcare.com/#reviews",
        "name": "OPTM Healthcare Patient Reviews",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": avgRating.toFixed(1),
          "reviewCount": reviews.length,
          "bestRating": "5",
          "worstRating": "1"
        },
        "review": reviews.map(r => ({
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": r.rating,
            "bestRating": "5"
          },
          "author": {
            "@type": "Person",
            "name": r.name
          },
          "reviewBody": r.review
        }))
      };
    }

    // Medical Services Schema (Default)
    const servicesSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "OPTM Healthcare Services",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Pain Management Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "AI-Powered Pain Diagnosis",
              "description": "Advanced biomarker analysis for precise pain diagnosis"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTherapy",
              "name": "Natural Phytotherapy Treatment",
              "description": "Non-surgical, plant-based pain management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Bio-Musculo Index Assessment",
              "description": "Comprehensive muscle health evaluation"
            }
          }
        ]
      }
    };

    // Speakable Schema for Google AI Overviews (AIO)
    const speakablePageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `https://www.optmhealthcare.com${page?.url || '/'}#webpage`,
      "url": `https://www.optmhealthcare.com${page?.url || '/'}`,
      "name": page?.name ? `${page.name} | OPTM Healthcare` : 'OPTM Healthcare',
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "h2", ".speakable", "[data-speakable]", ".hero-headline", "[itemProp='description']"],
        "xpath": [
          "/html/head/title",
          "/html/head/meta[@name='description']/@content"
        ]
      },
      "isPartOf": { "@id": "https://www.optmhealthcare.com/#website" },
      "about": { "@id": "https://www.optmhealthcare.com/#organization" },
      "inLanguage": "en-IN",
      "author": {
        "@type": "Person",
        "name": "Dr. Apurba Ganguly",
        "url": "https://www.optmhealthcare.com/AboutUs"
      },
      "publisher": { "@id": "https://www.optmhealthcare.com/#organization" },
      "dateModified": new Date().toISOString().split('T')[0]
    };

    // Medical Condition / How-To Schema for featured snippets
    const practiceSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalOrganization",
      "@id": "https://www.optmhealthcare.com/#medorg",
      "name": "OPTM Healthcare",
      "url": "https://www.optmhealthcare.com",
      "medicalSpecialty": [
        "https://schema.org/PainMedicine",
        "https://schema.org/Physiatry",
        "https://schema.org/Rheumatology"
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "name": "ISO Certified Medical Clinic",
        "credentialCategory": "certification"
      }
    };

    // Combine all schemas
    const schemas = [
      organizationSchema,
      websiteSchema,
      breadcrumbSchema,
      faqSchema,
      servicesSchema,
      speakablePageSchema,
      practiceSchema
    ];

    // Insert schemas into document
    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-optimizer', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    // Add Canonical Tag
    let canonicalLink = document.querySelector("link[rel='canonical']");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    
    // Construct canonical URL
    const baseUrl = "https://www.optmhealthcare.com";
    const cleanPath = page?.url ? page.url.split('?')[0] : window.location.pathname;
    // Ensure no trailing slash unless it's root, or consistently handle them. 
    // Here we'll just join base + path
    canonicalLink.setAttribute("href", `${baseUrl}${cleanPath === '/' ? '' : cleanPath}`);

  }, [page, customSchema]);

  return null;
}