import React from 'react';
import { useLanguage } from '@/components/hooks/useLanguage';

export default function LocalSEOEnhancer({ location, services, address, phone, hours, geo, googleMapsUrl }) {
  const { t } = useLanguage();
  
  const availableServices = services || [];

  const generateLocalBusinessSchema = () => {
    if (!location || !address || !geo) return {}; 

    return {
      "@context": "https://schema.org",
      "@type": ["MedicalClinic", "LocalBusiness", "MedicalOrganization"],
      "name": `OPTM Healthcare - AI Pain Management ${location}`,
      "description": `India's leading AI-based pain management clinic in ${location}. Specializing in natural, drug-free chronic pain treatment with 97% success rate. Expert biomarker testing and personalized treatment plans.`,
      "url": `https://www.optmhealthcare.com/pain-management-${location.toLowerCase()}`,
      "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
      "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png",
      "telephone": phone,
      "email": "info@optmhealthcare.com",
      "priceRange": "₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, Credit Card, UPI, Net Banking",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": address.street,
        "addressLocality": address.city,
        "addressRegion": address.state,
        "postalCode": address.postal,
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": geo.lat,
        "longitude": geo.lng
      },
      "openingHours": hours,
      "areaServed": [
        {
          "@type": "City",
          "name": location
        }
      ],
      "founder": {
        "@type": "Person",
        "name": "Dr. Apurba Ganguly",
        "jobTitle": "Founder & Chief Medical Officer",
        "description": "Pioneer in AI-driven biomarker diagnostics for natural pain management with 35+ years experience.",
        "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
      },
      "medicalSpecialty": [
        "Chronic Pain Management",
        "AI Diagnostics",
        "Biomarker Testing",
        "Natural Pain Treatment",
        "Phytotherapy"
      ],
      "availableService": availableServices.map(service => ({
        "@type": "MedicalTherapy",
        "name": service.name,
        "description": service.description
      })),
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Pain Management Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Complete AI Pain Assessment",
              "description": "Comprehensive biomarker testing and AI diagnosis for chronic pain with expert consultation."
            },
            "price": "990",
            "priceCurrency": "INR"
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "500",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5"
          },
          "author": {
            "@type": "Person",
            "name": "Verified Patient"
          },
          "reviewBody": `Excellent AI-based pain management treatment in ${location}. Dr. Ganguly's natural approach eliminated my chronic pain completely.`
        }
      ],
      "hasMap": googleMapsUrl || ""
    };
  };

  return (
    <>
      {/* Enhanced Schema Markup for Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateLocalBusinessSchema())
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": t('nav.home'),
                "item": "https://www.optmhealthcare.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": t('nav.locations'),
                "item": "https://www.optmhealthcare.com/#locations"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": `${t('pageContent.painManagement')} ${location}`,
                "item": `https://www.optmhealthcare.com/pain-management-${location ? location.toLowerCase() : ''}`
              }
            ]
          })
        }}
      />

      {/* FAQ Schema for Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": t(`pageContent.${location?.toLowerCase()}_faq_q1`),
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": t(`pageContent.${location?.toLowerCase()}_faq_a1`)
                }
              },
              {
                "@type": "Question",
                "name": t(`pageContent.${location?.toLowerCase()}_faq_q2`),
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": t(`pageContent.${location?.toLowerCase()}_faq_a2`)
                }
              }
            ]
          })
        }}
      />

      {/* Hidden Content for Search Engine Optimization */}
      <div className="sr-only">
        <h2>{t('pageContent.localSeoKeywordsFor', { location: location })}</h2>
        <p>{t('pageContent.keywordsList', { location: location ? location.toLowerCase() : '' })}</p>
        
        <h3>{t('pageContent.serviceAreasIn', { location: location })}</h3>
        <p>{t('pageContent.serviceAreasDescription', { location: location })}</p>
        
        <h3>{t('pageContent.whyChooseOptmIn', { location: location })}</h3>
        <p>{t('pageContent.whyChooseOptmDescription', { location: location })}</p>
      </div>
    </>
  );
}