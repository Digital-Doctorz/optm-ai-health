import { useEffect } from 'react';

const BASE_URL = 'https://optmhealthcare.com';
const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png';

export default function BlogArticleSchema({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  authorName = "Dr. Apurba Ganguly",
  imageUrl,
  condition,
  category,
  faqs = [],
  howToSteps = [],
}) {
  useEffect(() => {
    if (!title || !slug) return;

    const existing = document.querySelectorAll('script[data-blog-schema]');
    existing.forEach(s => s.remove());

    const canonicalUrl = `${BASE_URL}/blog/${slug}`;
    const graph = [];

    // 1. BlogPosting schema with full medical author context
    graph.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#blogposting`,
      "headline": title,
      "description": description,
      "url": canonicalUrl,
      "image": {
        "@type": "ImageObject",
        "url": imageUrl || LOGO_URL,
        "width": 1200,
        "height": 630,
      },
      "author": {
        "@type": "Person",
        "name": authorName,
        "jobTitle": "Chief Scientist & Founder",
        "description": "PhD Biochemistry — 35+ years in pain research, 120+ published studies, Rose of Paracelsus laureate",
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "University of Calcutta"
        },
        "url": `${BASE_URL}/about-us`,
        "sameAs": [
          `${BASE_URL}/about-us`,
          "https://scholar.google.com/citations?user=OPTM-Ganguly",
          "https://www.linkedin.com/in/dr-apurba-ganguly/"
        ],
      },
      "publisher": {
        "@type": "MedicalOrganization",
        "name": "OPTM Healthcare",
        "url": BASE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": LOGO_URL,
          "width": 200,
          "height": 60,
        },
      },
      "datePublished": datePublished,
      "dateModified": dateModified || datePublished,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      "isPartOf": {
        "@type": "Blog",
        "name": "OPTM Healthcare Blog",
        "url": `${BASE_URL}/blog`,
      },
      "inLanguage": "en-IN",
      "keywords": [
        condition || "pain management",
        category || "healthcare",
        "OPTM Healthcare",
        "non-surgical treatment",
        "Dr. Apurba Ganguly",
      ].filter(Boolean).join(", "),
      "about": {
        "@type": "MedicalCondition",
        "name": condition || "Chronic Pain Management",
        "possibleTreatment": {
          "@type": "MedicalTherapy",
          "name": "Phyto-molecular therapy"
        }
      },
      "medicalAudience": {
        "@type": "MedicalAudience",
        "audienceType": "Patient",
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [".blog-hero-title", ".blog-definition-block"]
      },
      "citation": [
        {
          "@type": "MedicalScholarlyArticle",
          "name": "OPTM Clinical Audit — 100,000+ Patient Outcomes",
          "url": `${BASE_URL}/research`
        }
      ],
    });

    // 2. FAQ schema
    if (faqs && faqs.length > 0) {
      graph.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        })),
      });
    }

    // 3. Breadcrumb schema
    graph.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/blog` },
        { "@type": "ListItem", "position": 3, "name": title, "item": canonicalUrl },
      ],
    });

    // 4. HowTo schema (optional)
    if (howToSteps && howToSteps.length > 0) {
      graph.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": title,
        "description": description,
        "step": howToSteps.map((step, i) => ({
          "@type": "HowToStep",
          "position": i + 1,
          "name": step.name,
          "text": step.text,
          "url": `${canonicalUrl}#step${i + 1}`,
        })),
      });
    }

    // Inject as single @graph block
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-blog-schema', 'graph');
    script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(script);

    return () => {
      document.querySelectorAll('script[data-blog-schema]').forEach(s => s.remove());
    };
  }, [title, description, slug, datePublished, dateModified, authorName, imageUrl, condition, category, faqs, howToSteps]);

  return null;
}
