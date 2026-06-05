export const generateMedicalBusinessSchema = (location = null) => {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "OPTM Healthcare",
    "image": "https://www.optmhealthcare.com/logo.png",
    "@id": "https://www.optmhealthcare.com",
    "url": "https://www.optmhealthcare.com",
    "telephone": "+91-9876543210", // Placeholder
    "medicalSpecialty": [
      "Rheumatologic",
      "PainManagement",
      "PhysicalTherapy"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    }
  };

  if (location === 'Delhi') {
    baseSchema.address = {
      "@type": "PostalAddress",
      "addressLocality": "Delhi",
      "addressRegion": "DL",
      "addressCountry": "IN"
    };
  } else if (location === 'Kolkata') {
    baseSchema.address = {
      "@type": "PostalAddress",
      "addressLocality": "Kolkata",
      "addressRegion": "WB",
      "addressCountry": "IN"
    };
  }
  // Add more locations as needed

  return baseSchema;
};

export const generateFAQSchema = (faqs) => {
  if (!faqs || faqs.length === 0) return null;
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
};

export const generateArticleSchema = ({ title, description, image, datePublished, author }) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image || "https://www.optmhealthcare.com/logo.png",
    "author": {
      "@type": "Person",
      "name": author || "OPTM Healthcare"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OPTM Healthcare",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.optmhealthcare.com/logo.png"
      }
    },
    "datePublished": datePublished || new Date().toISOString().split('T')[0]
  };
};

export const generateBreadcrumbSchema = (items) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};
