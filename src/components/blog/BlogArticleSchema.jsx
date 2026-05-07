import { useEffect } from 'react';

/**
 * Article Schema Component for Blog Posts
 * Includes Article, FAQ, Breadcrumb, and HowTo schemas
 */
export default function BlogArticleSchema({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  authorName = "Dr. Apurba Ganguly",
  imageUrl,
  condition,
  faqs = [],
  howToSteps = []
}) {
  useEffect(() => {
    // Clear existing schemas
    const existingSchemas = document.querySelectorAll('script[data-blog-schema]');
    existingSchemas.forEach(schema => schema.remove());

    const schemas = [];

    // 1. Article Schema
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "headline": title,
      "description": description,
      "author": {
        "@type": "Person",
        "name": authorName,
        "jobTitle": "Chief Scientist & Founder",
        "alumniOf": "PhD Biochemistry",
        "url": "https://www.optmhealthcare.com/AboutUs"
      },
      "publisher": {
        "@type": "MedicalOrganization",
        "name": "OPTM Healthcare",
        "logo": {
          "@type": "ImageObject",
          "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
        }
      },
      "datePublished": datePublished,
      "dateModified": dateModified || datePublished,
      "medicalAudience": {
        "@type": "MedicalAudience",
        "audienceType": "Patient"
      },
      "image": imageUrl || "https://www.optmhealthcare.com/default-blog-image.jpg",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.optmhealthcare.com/blog-post?slug=${slug}`
      }
    };

    if (condition) {
      articleSchema.about = {
        "@type": "MedicalCondition",
        "name": condition
      };
    }

    schemas.push(articleSchema);

    // 2. FAQ Schema (if FAQs provided)
    if (faqs && faqs.length > 0) {
      const faqSchema = {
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
      schemas.push(faqSchema);
    }

    // 3. Breadcrumb Schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.optmhealthcare.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://www.optmhealthcare.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": title,
          "item": `https://www.optmhealthcare.com/blog-post?slug=${slug}`
        }
      ]
    };
    schemas.push(breadcrumbSchema);

    // 4. HowTo Schema (if steps provided)
    if (howToSteps && howToSteps.length > 0) {
      const howToSchema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": `How to ${title}`,
        "step": howToSteps.map((step, index) => ({
          "@type": "HowToStep",
          "name": step.name,
          "text": step.text,
          "url": `https://www.optmhealthcare.com/blog-post?slug=${slug}#step${index + 1}`
        }))
      };
      schemas.push(howToSchema);
    }

    // Inject all schemas
    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-blog-schema', `schema-${index}`);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      const schemas = document.querySelectorAll('script[data-blog-schema]');
      schemas.forEach(schema => schema.remove());
    };
  }, [title, description, slug, datePublished, dateModified, authorName, imageUrl, condition, faqs, howToSteps]);

  return null;
}