// BlogPostSEO.js - Generates structured data matching Base44 template exactly

export function generateBlogPostSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt || "",
    "image": post.featuredImage || "",
    "datePublished": post.publicationDate,
    "dateModified": post.lastReviewed || post.publicationDate,
    "author": {
      "@type": "Person",
      "name": post.authorName || "Dr. Apurba Ganguly, PhD Biochemistry",
      "jobTitle": post.authorTitle || "Chief Scientist & Founder, OPTM Healthcare",
      "knowsAbout": ["Pain Management", "Biomarker Diagnostics", "Phytotherapy", "Non-Surgical Orthopedics"]
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.optmhealthcare.com/#organization",
      "name": "OPTM Healthcare",
      "logo": {
        "@type": "ImageObject",
        "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://optmhealthcare.com/blog-post?slug=${post.slug}`
    },
    "articleSection": post.category,
    "keywords": "OPTM Healthcare, avoid knee surgery, non-surgical pain relief, AI diagnosis, biomarkers, phytotherapy, Delhi, Kolkata"
  };
}

export function generateFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(postTitle) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://optmhealthcare.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://optmhealthcare.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": postTitle,
        "item": `https://optmhealthcare.com/blog-post?slug=${window.location.search.replace('?', '')}`
      }
    ]
  };
}

// Base structured data - MedicalBusiness + Organization (included on all pages)
export function generateBaseSchemas() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalBusiness", "LocalBusiness"],
        "@id": "https://www.optmhealthcare.com/#medicalbusiness",
        "name": "OPTM Healthcare",
        "alternateName": "OPTM AI Health Care",
        "description": "India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy. Treating knee pain, slipped disc, frozen shoulder and more.",
        "url": "https://www.optmhealthcare.com",
        "telephone": "+919555955595",
        "email": "info@optmhealthcare.com",
        "priceRange": "₹₹",
        "currenciesAccepted": "INR",
        "medicalSpecialty": {
          "@type": "MedicalSpecialty",
          "name": "Pain Management"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "145 Rash Behari Avenue, Gariahat",
          "addressLocality": "Kolkata",
          "addressRegion": "West Bengal",
          "postalCode": "700029",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "22.5126",
          "longitude": "88.3631"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        "founder": {
          "@type": "Physician",
          "@id": "https://www.optmhealthcare.com/#physician",
          "name": "Dr. Apurba Ganguly",
          "jobTitle": "Scientist & Founder",
          "medicalSpecialty": "Pain Management"
        },
        "sameAs": [
          "https://www.facebook.com/OPTMHealthCare/",
          "https://www.linkedin.com/company/optm-health-care/",
          "https://www.instagram.com/optmhealthcare/",
          "https://www.youtube.com/@OPTMHealthcare"
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "320",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://www.optmhealthcare.com/#organization",
        "name": "OPTM Healthcare",
        "url": "https://www.optmhealthcare.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
        },
        "sameAs": [
          "https://www.facebook.com/OPTMHealthCare/",
          "https://www.linkedin.com/company/optm-health-care/",
          "https://www.instagram.com/optmhealthcare/",
          "https://www.youtube.com/@OPTMHealthcare"
        ]
      }
    ]
  };
}
