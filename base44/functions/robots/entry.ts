Deno.serve(async (req) => {
  const robotsTxt = `# robots.txt for OPTM Healthcare
# Generated dynamically

User-agent: *
Allow: /

# Internal tool pages — noindex, nofollow
Disallow: /AppointmentDashboard
Disallow: /BioMusculoIndex
Disallow: /LanguageTest
Disallow: /LlmsTxt
Disallow: /SymptomChecker
Disallow: /local-seo-dashboard
Disallow: /directory-submission
Disallow: /google-business-setup
Disallow: /blog-post

# System paths
Disallow: /admin
Disallow: /api

# Allow all major search engines
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Slurp
Allow: /

# Allow AI crawlers
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: PerplexityBot
Allow: /

# Sitemap
Sitemap: https://www.optmhealthcare.com/sitemap.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});