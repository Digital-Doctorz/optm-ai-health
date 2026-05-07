import React from 'react';

// SEO: Robots.txt content component
export const RobotsTxtContent = () => {
  const robotsContent = `User-agent: *
Allow: /

# SEO: Allow all major search engine bots
User-agent: Googlebot
Allow: /

User-agent: Bingbot  
Allow: /

User-agent: Slurp
Allow: /

# SEO: Disallow admin and private directories
Disallow: /admin/
Disallow: /private/
Disallow: /api/
Disallow: /dashboard/
Disallow: /*.json$
Disallow: /components/
Disallow: /utils/

# SEO: Allow important pages
Allow: /pain-management-delhi
Allow: /pain-management-kolkata  
Allow: /pain-management-mohali
Allow: /treatments
Allow: /services
Allow: /expertise
Allow: /our-process

# SEO: Sitemap location
Sitemap: https://www.optmhealthcare.com/sitemap.xml

# SEO: Crawl delay for better server performance
Crawl-delay: 1`;

  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Robots.txt Content</h2>
      <pre className="text-sm bg-white p-3 rounded border overflow-x-auto">
        {robotsContent}
      </pre>
      <p className="text-sm text-gray-600 mt-2">
        Copy this content and create a robots.txt file in your domain root directory.
      </p>
    </div>
  );
};

// SEO: XML Sitemap content component
export const SitemapXmlContent = () => {
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- SEO: Homepage - Highest priority -->
  <url>
    <loc>https://www.optmhealthcare.com/</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png</image:loc>
      <image:title>Dr. Apurba Ganguly - Leading Pain Management Specialist</image:title>
    </image:image>
  </url>

  <!-- SEO: Main Service Pages - High priority -->
  <url>
    <loc>https://www.optmhealthcare.com/treatments</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>https://www.optmhealthcare.com/Services</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/OurProcess</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/Expertise</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- SEO: Location Pages - High priority for local SEO -->
  <url>
    <loc>https://www.optmhealthcare.com/pain-management-delhi</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/pain-management-kolkata</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/pain-management-mohali</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- SEO: Condition-Specific Pages -->
  <url>
    <loc>https://www.optmhealthcare.com/chronic-pain-treatment</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/ai-powered-pain-management</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/natural-pain-relief</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/Dr-Apurba-Ganguly</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Delhi Condition Pages -->
  <url>
    <loc>https://www.optmhealthcare.com/delhi-osteoarthritis-clinic</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/best-slipped-disc-treatment-delhi</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Kolkata Condition Pages -->
  <url>
    <loc>https://www.optmhealthcare.com/kolkata-osteoarthritis-clinic</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/best-slipped-disc-treatment-kolkata</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Mohali Condition Pages -->
  <url>
    <loc>https://www.optmhealthcare.com/mohali-osteoarthritis-clinic</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://www.optmhealthcare.com/best-sports-injury-treatment-mohali</loc>
    <lastmod>2024-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

</urlset>`;

  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Sitemap.xml Content</h2>
      <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96 overflow-y-auto">
        {sitemapContent}
      </pre>
      <p className="text-sm text-gray-600 mt-2">
        Copy this content and create a sitemap.xml file in your domain root directory.
      </p>
    </div>
  );
};

// SEO: Page optimization helper component
export const SEOPageOptimizer = ({ 
  title, 
  description, 
  keywords, 
  canonicalUrl, 
  schemaData,
  breadcrumbs 
}) => {
  React.useEffect(() => {
    // Set document title
    if (title) {
      document.title = title;
    }

    // Set meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (description) {
      if (metaDesc) {
        metaDesc.content = description;
      } else {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        metaDesc.content = description;
        document.head.appendChild(metaDesc);
      }
    }

    // Set meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (keywords) {
      if (metaKeywords) {
        metaKeywords.content = keywords;
      } else {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        metaKeywords.content = keywords;
        document.head.appendChild(metaKeywords);
      }
    }

    // Set canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonicalUrl) {
      if (canonical) {
        canonical.href = canonicalUrl;
      } else {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = canonicalUrl;
        document.head.appendChild(canonical);
      }
    }

    // Add structured data
    if (schemaData) {
      let schemaScript = document.querySelector('script[data-schema="page"]');
      if (schemaScript) {
        schemaScript.innerHTML = JSON.stringify(schemaData);
      } else {
        schemaScript = document.createElement('script');
        schemaScript.type = 'application/ld+json';
        schemaScript.setAttribute('data-schema', 'page');
        schemaScript.innerHTML = JSON.stringify(schemaData);
        document.head.appendChild(schemaScript);
      }
    }

    // Add breadcrumb schema
    if (breadcrumbs) {
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.url
        }))
      };

      let breadcrumbScript = document.querySelector('script[data-schema="breadcrumb"]');
      if (breadcrumbScript) {
        breadcrumbScript.innerHTML = JSON.stringify(breadcrumbSchema);
      } else {
        breadcrumbScript = document.createElement('script');
        breadcrumbScript.type = 'application/ld+json';
        breadcrumbScript.setAttribute('data-schema', 'breadcrumb');
        breadcrumbScript.innerHTML = JSON.stringify(breadcrumbSchema);
        document.head.appendChild(breadcrumbScript);
      }
    }

  }, [title, description, keywords, canonicalUrl, schemaData, breadcrumbs]);

  return null; // This is a utility component that doesn't render anything
};

export default { RobotsTxtContent, SitemapXmlContent, SEOPageOptimizer };