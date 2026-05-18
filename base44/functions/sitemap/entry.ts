import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const baseUrl = 'https://www.optmhealthcare.com';
    const currentDate = new Date().toISOString().split('T')[0];

    // All public, indexable pages — noindex pages are excluded
    const staticPages = [
      // Core
      { url: '/', priority: '1.0', changefreq: 'weekly' },
      { url: '/AboutUs', priority: '0.8', changefreq: 'monthly' },
      { url: '/Services', priority: '0.7', changefreq: 'monthly' },
      { url: '/Expertise', priority: '0.7', changefreq: 'monthly' },
      { url: '/OurProcess', priority: '0.8', changefreq: 'monthly' },
      { url: '/Research', priority: '0.7', changefreq: 'monthly' },
      { url: '/PatientStories', priority: '0.8', changefreq: 'weekly' },
      { url: '/blog', priority: '0.8', changefreq: 'weekly' },
      { url: '/treatments', priority: '0.7', changefreq: 'monthly' },
      { url: '/sitemap', priority: '0.4', changefreq: 'monthly' },

      // Clinic locations
      { url: '/pain-management-delhi', priority: '0.9', changefreq: 'weekly' },
      { url: '/pain-management-kolkata', priority: '0.9', changefreq: 'weekly' },
      { url: '/pain-management-panchkula', priority: '0.9', changefreq: 'weekly' },
      { url: '/pain-management-mohali', priority: '0.9', changefreq: 'weekly' },

      // Conditions (national)
      { url: '/KneeOsteoarthritis', priority: '0.9', changefreq: 'monthly' },
      { url: '/DegenerativeDiscDisease', priority: '0.9', changefreq: 'monthly' },
      { url: '/CervicalSpondylosis', priority: '0.9', changefreq: 'monthly' },
      { url: '/Sciatica', priority: '0.9', changefreq: 'monthly' },
      { url: '/SpinePainTreatment', priority: '0.8', changefreq: 'monthly' },
      { url: '/FibrosisTherapy', priority: '0.8', changefreq: 'monthly' },

      // Science & technology
      { url: '/AIPoweredDiagnosis', priority: '0.8', changefreq: 'monthly' },
      { url: '/AdvancedPhytotherapy', priority: '0.8', changefreq: 'monthly' },
      { url: '/biomarker-diagnostics', priority: '0.7', changefreq: 'monthly' },
      { url: '/plant-based-muscle-healing-study', priority: '0.7', changefreq: 'monthly' },
      { url: '/ai-pain-diagnosis-test', priority: '0.7', changefreq: 'monthly' },
      { url: '/ai-powered-pain-management', priority: '0.7', changefreq: 'monthly' },

      // Non-surgical guides
      { url: '/non-surgical-pain-management', priority: '0.8', changefreq: 'monthly' },
      { url: '/natural-pain-relief', priority: '0.7', changefreq: 'monthly' },
      { url: '/chronic-pain-treatment', priority: '0.8', changefreq: 'monthly' },
      { url: '/avoid-knee-surgery-protocol', priority: '0.8', changefreq: 'monthly' },
      { url: '/fibrosis-massage-safety', priority: '0.6', changefreq: 'monthly' },

      // Slipped disc by city
      { url: '/best-slipped-disc-treatment-delhi', priority: '0.9', changefreq: 'monthly' },
      { url: '/best-slipped-disc-treatment-kolkata', priority: '0.9', changefreq: 'monthly' },
      { url: '/best-slipped-disc-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },
      { url: '/best-slipped-disc-treatment-mohali', priority: '0.8', changefreq: 'monthly' },

      // Chronic back pain by city
      { url: '/chronic-back-pain-treatment-delhi', priority: '0.9', changefreq: 'monthly' },
      { url: '/chronic-back-pain-treatment-kolkata', priority: '0.8', changefreq: 'monthly' },
      { url: '/chronic-back-pain-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },
      { url: '/chronic-back-pain-treatment-mohali', priority: '0.8', changefreq: 'monthly' },

      // Frozen shoulder by city
      { url: '/frozen-shoulder-therapy-delhi', priority: '0.8', changefreq: 'monthly' },
      { url: '/frozen-shoulder-therapy-kolkata', priority: '0.8', changefreq: 'monthly' },
      { url: '/frozen-shoulder-therapy-panchkula', priority: '0.8', changefreq: 'monthly' },
      { url: '/frozen-shoulder-therapy-mohali', priority: '0.8', changefreq: 'monthly' },
      { url: '/adhesive-capsulitis-treatment-mohali', priority: '0.7', changefreq: 'monthly' },

      // Knee by city
      { url: '/knee-joint-degeneration-therapy-delhi', priority: '0.8', changefreq: 'monthly' },
      { url: '/knee-joint-degeneration-therapy-kolkata', priority: '0.8', changefreq: 'monthly' },
      { url: '/knee-joint-degeneration-therapy-panchkula', priority: '0.8', changefreq: 'monthly' },
      { url: '/knee-joint-degeneration-therapy-mohali', priority: '0.8', changefreq: 'monthly' },
      { url: '/delhi-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
      { url: '/kolkata-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
      { url: '/mohali-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },

      // Sciatica by city
      { url: '/sciatica-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },

      // Rheumatoid arthritis by city
      { url: '/rheumatoid-arthritis-relief-kolkata', priority: '0.8', changefreq: 'monthly' },
      { url: '/rheumatoid-arthritis-relief-panchkula', priority: '0.8', changefreq: 'monthly' },
      { url: '/rheumatoid-arthritis-relief-mohali', priority: '0.7', changefreq: 'monthly' },

      // Fibrosis massage by city
      { url: '/fibrosis-massage-delhi', priority: '0.7', changefreq: 'monthly' },
      { url: '/fibrosis-massage-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/fibrosis-massage-mohali', priority: '0.7', changefreq: 'monthly' },

      // Migraine by city
      { url: '/migraine-specialist-delhi', priority: '0.7', changefreq: 'monthly' },
      { url: '/migraine-specialist-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/migraine-specialist-mohali', priority: '0.7', changefreq: 'monthly' },

      // Varicose veins by city
      { url: '/varicose-vein-relief-delhi', priority: '0.7', changefreq: 'monthly' },
      { url: '/varicose-vein-relief-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/varicose-vein-relief-mohali', priority: '0.7', changefreq: 'monthly' },

      // PCOS by city
      { url: '/pcos-natural-treatment-delhi', priority: '0.7', changefreq: 'monthly' },
      { url: '/pcos-natural-treatment-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/pcos-natural-treatment-mohali', priority: '0.7', changefreq: 'monthly' },

      // Urinary incontinence / pelvic floor by city
      { url: '/urinary-incontinence-clinic-delhi', priority: '0.7', changefreq: 'monthly' },
      { url: '/urinary-incontinence-clinic-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/urinary-incontinence-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/pelvic-floor-clinic-mohali', priority: '0.7', changefreq: 'monthly' },

      // Specialty Mohali pages
      { url: '/natural-gout-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/neck-spondylosis-doctor-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/joints-health-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/holistic-spinal-degeneration-care-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/psychosomatic-pain-therapist-mohali', priority: '0.6', changefreq: 'monthly' },
      { url: '/failed-back-surgery-syndrome-expert-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/best-sports-injury-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
      { url: '/clinic-for-ankle-heel-spur-kolkata', priority: '0.7', changefreq: 'monthly' },
      { url: '/clinic-for-ankle-heel-spur-mohali', priority: '0.7', changefreq: 'monthly' },

      // Knee content hub cluster
      { url: '/non-surgical-knee-guide', priority: '0.9', changefreq: 'monthly' },
      { url: '/knee-oa-natural-treatment', priority: '0.9', changefreq: 'monthly' },
      { url: '/cartilage-regeneration-knee', priority: '0.9', changefreq: 'monthly' },
      { url: '/avoid-knee-replacement', priority: '0.9', changefreq: 'monthly' },
      { url: '/knee-pain-treatment-delhi', priority: '0.9', changefreq: 'monthly' },
      { url: '/phytotherapy-knee-pain', priority: '0.8', changefreq: 'monthly' },

      // Knee pain silo
      { url: '/knee-pain', priority: '0.9', changefreq: 'monthly' },
      { url: '/knee-osteoarthritis', priority: '0.9', changefreq: 'monthly' },
      { url: '/knee-bursitis', priority: '0.8', changefreq: 'monthly' },
      { url: '/knee-tendonitis', priority: '0.8', changefreq: 'monthly' },
      { url: '/knee-cartilage-damage', priority: '0.8', changefreq: 'monthly' },
      { url: '/non-surgical-treatments', priority: '0.8', changefreq: 'monthly' },
      { url: '/regenerative-medicine', priority: '0.8', changefreq: 'monthly' },
      { url: '/patient-stories', priority: '0.8', changefreq: 'weekly' },

      // BioMusculoIndex & SymptomChecker
      { url: '/BioMusculoIndex', priority: '0.8', changefreq: 'monthly' },
      { url: '/SymptomChecker', priority: '0.7', changefreq: 'monthly' },
    ];

    // Fetch dynamic blog posts
    let blogPosts = [];
    try {
      blogPosts = await base44.asServiceRole.entities.BlogPost.list('-publicationDate', 100);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
    }

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    staticPages.forEach(page => {
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}${page.url}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += '  </url>\n';
    });

    // Blog posts with clean /blog/[slug] URLs
    blogPosts.forEach(post => {
      if (!post.slug) return;
      const lastmod = (post.updated_date || post.publicationDate || currentDate).split('T')[0];
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}/blog/${post.slug}</loc>\n`;
      xml += `    <lastmod>${lastmod}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += '  </url>\n';
    });

    xml += '</urlset>';

    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Sitemap generation error:', error);
    // Minimal fallback
    const fallback = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.optmhealthcare.com/</loc></url></urlset>`;
    return new Response(fallback, { headers: { 'Content-Type': 'application/xml' } });
  }
});