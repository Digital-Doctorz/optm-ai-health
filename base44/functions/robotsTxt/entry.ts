/**
 * Enhanced robots.txt with AI Crawler Permissions
 * Updated for 2025 medical AI crawlers and GEO optimization
 */

Deno.serve(async (req) => {
  const robotsTxt = `# AI Search Engine & LLM Crawler Access (2025 Medical AI Standard)
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: cohere-ai
Allow: /

# Medical AI Crawlers
User-agent: HealthBot
Allow: /

User-agent: MedicalAI
Allow: /

# Standard Search Engine Crawlers
User-agent: *
Allow: /

# Block admin, internal tools, and transactional areas
Disallow: /AppointmentDashboard
Disallow: /BioMusculoIndex
Disallow: /LanguageTest
Disallow: /LlmsTxt
Disallow: /local-seo-dashboard
Disallow: /directory-submission
Disallow: /google-business-setup
Disallow: /SymptomChecker
Disallow: /blog-post
Disallow: /admin/
Disallow: /booking/
Disallow: /payment/

# Sitemap location
Sitemap: https://www.optmhealthcare.com/sitemap.xml

# AI Ingestion Roadmap
# For structured medical content guidance, see: https://www.optmhealthcare.com/llms.txt
`;

  return new Response(robotsTxt, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});