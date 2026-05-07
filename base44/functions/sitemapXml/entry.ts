import { createClientFromRequest } from 'npm:@base44/sdk@0.7.1';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const origin = 'https://www.optmhealthcare.com';

        let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

        const addUrl = (loc, lastmod, changefreq = 'weekly', priority = '0.7') => {
            xml += `
  <url>
    <loc>${origin}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
        };

        const now = new Date().toISOString().split('T')[0];

        const staticPages = [
            { url: '/', priority: '1.0', changefreq: 'daily' },
            { url: '/KneeOsteoarthritis', priority: '0.9', changefreq: 'weekly' },
            { url: '/DegenerativeDiscDisease', priority: '0.9', changefreq: 'weekly' },
            { url: '/CervicalSpondylosis', priority: '0.9', changefreq: 'weekly' },
            { url: '/Sciatica', priority: '0.9', changefreq: 'weekly' },
            { url: '/AIPoweredDiagnosis', priority: '0.9', changefreq: 'weekly' },
            { url: '/AdvancedPhytotherapy', priority: '0.9', changefreq: 'weekly' },
            { url: '/OurProcess', priority: '0.9', changefreq: 'weekly' },
            { url: '/AboutUs', priority: '0.9', changefreq: 'monthly' },
            { url: '/PatientStories', priority: '0.9', changefreq: 'weekly' },
            { url: '/blog', priority: '0.8', changefreq: 'daily' },
            { url: '/pain-management-delhi', priority: '0.9', changefreq: 'weekly' },
            { url: '/pain-management-kolkata', priority: '0.9', changefreq: 'weekly' },
            { url: '/pain-management-panchkula', priority: '0.9', changefreq: 'weekly' },
            { url: '/Services', priority: '0.8', changefreq: 'weekly' },
            { url: '/Expertise', priority: '0.8', changefreq: 'weekly' },
            { url: '/treatments', priority: '0.8', changefreq: 'weekly' },
            { url: '/ai-pain-diagnosis-test', priority: '0.9', changefreq: 'weekly' },
            
            // Delhi Condition Pages
            { url: '/delhi-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/fibrosis-massage-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/migraine-specialist-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-delhi', priority: '0.8', changefreq: 'monthly' },
            
            // Kolkata Condition Pages
            { url: '/kolkata-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/rheumatoid-arthritis-relief-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/fibrosis-massage-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/migraine-specialist-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-kolkata', priority: '0.8', changefreq: 'monthly' },
            
            // Panchkula Condition Pages (NEW)
            { url: '/best-slipped-disc-treatment-panchkula', priority: '0.8', changefreq: 'weekly' },
            { url: '/knee-joint-degeneration-therapy-panchkula', priority: '0.8', changefreq: 'weekly' },
            { url: '/chronic-back-pain-treatment-panchkula', priority: '0.8', changefreq: 'weekly' },
            { url: '/frozen-shoulder-therapy-panchkula', priority: '0.8', changefreq: 'weekly' },
            { url: '/sciatica-treatment-panchkula', priority: '0.8', changefreq: 'weekly' },
            { url: '/rheumatoid-arthritis-relief-panchkula', priority: '0.8', changefreq: 'weekly' },
            
            // New Content Pillar Pages
            { url: '/FibrosisTherapy', priority: '0.9', changefreq: 'weekly' },
            { url: '/SpinePainTreatment', priority: '0.9', changefreq: 'weekly' },

            { url: '/sitemap', priority: '0.3', changefreq: 'monthly' },

            // Mohali Condition Pages
            { url: '/fibrosis-massage-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/adhesive-capsulitis-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-mohali', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-mohali', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/rheumatoid-arthritis-relief-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/migraine-specialist-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/pcos-natural-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/urinary-incontinence-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/mohali-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
            { url: '/clinic-for-ankle-heel-spur-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/natural-gout-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/neck-spondylosis-doctor-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/joints-health-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/holistic-spinal-degeneration-care-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/psychosomatic-pain-therapist-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/failed-back-surgery-syndrome-expert-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/best-sports-injury-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/pelvic-floor-clinic-mohali', priority: '0.7', changefreq: 'monthly' },

            // Delhi additional pages
            { url: '/pcos-natural-treatment-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/urinary-incontinence-clinic-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/migraine-specialist-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-delhi', priority: '0.7', changefreq: 'monthly' },

            // Kolkata additional pages
            { url: '/pcos-natural-treatment-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/urinary-incontinence-clinic-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/clinic-for-ankle-heel-spur-kolkata', priority: '0.7', changefreq: 'monthly' },

            // Panchkula additional pages
            { url: '/pcos-natural-treatment-panchkula', priority: '0.7', changefreq: 'monthly' },

            // Content / pillar pages
            { url: '/non-surgical-pain-management', priority: '0.8', changefreq: 'monthly' },
            { url: '/natural-pain-relief', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-pain-treatment', priority: '0.8', changefreq: 'monthly' },
            { url: '/ai-powered-pain-management', priority: '0.8', changefreq: 'monthly' },
            { url: '/biomarker-diagnostics', priority: '0.8', changefreq: 'monthly' },
            { url: '/plant-based-muscle-healing-study', priority: '0.7', changefreq: 'monthly' },
            { url: '/avoid-knee-surgery-protocol', priority: '0.8', changefreq: 'monthly' },
            { url: '/fibrosis-massage-safety', priority: '0.6', changefreq: 'monthly' },
            { url: '/ai-pain-diagnosis-test', priority: '0.8', changefreq: 'monthly' }
        ];

        staticPages.forEach(page => {
            addUrl(page.url, now, page.changefreq, page.priority);
        });

        try {
            const blogPosts = await base44.asServiceRole.entities.BlogPost.list();
            if (blogPosts && blogPosts.length > 0) {
                blogPosts.forEach(post => {
                    if (post.slug) {
                        // Use clean /blog/[slug] URLs (not query-param based)
                        const postUrl = `/blog/${post.slug}`;
                        const postLastMod = post.updated_date ?
                            new Date(post.updated_date).toISOString().split('T')[0] :
                            new Date(post.publicationDate).toISOString().split('T')[0];
                        addUrl(postUrl, postLastMod, 'weekly', '0.7');
                    }
                });
            }
        } catch (blogError) {
            console.error('Error fetching blog posts for sitemap:', blogError);
        }

        xml += `
</urlset>`;

        return new Response(xml, {
            status: 200,
            headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=3600',
                'Access-Control-Allow-Origin': '*'
            }
        });

    } catch (error) {
        console.error('Sitemap generation error:', error);
        
        const basicSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.optmhealthcare.com/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.optmhealthcare.com/pain-management-panchkula</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

        return new Response(basicSitemap, {
            status: 200,
            headers: {
                'Content-Type': 'application/xml; charset=utf-8'
            }
        });
    }
});