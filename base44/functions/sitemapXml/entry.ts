import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const origin = 'https://www.optmhealthcare.com';
        const now = new Date().toISOString().split('T')[0];

        const staticPages = [
            // ── CORE ──────────────────────────────────────────────────────────
            { url: '/', priority: '1.0', changefreq: 'daily' },
            { url: '/AboutUs', priority: '0.8', changefreq: 'monthly' },
            { url: '/Services', priority: '0.7', changefreq: 'monthly' },
            { url: '/Expertise', priority: '0.7', changefreq: 'monthly' },
            { url: '/OurProcess', priority: '0.9', changefreq: 'weekly' },
            { url: '/PatientStories', priority: '0.9', changefreq: 'weekly' },
            { url: '/Research', priority: '0.7', changefreq: 'monthly' },
            { url: '/blog', priority: '0.8', changefreq: 'daily' },
            { url: '/treatments', priority: '0.8', changefreq: 'weekly' },
            { url: '/sitemap', priority: '0.3', changefreq: 'monthly' },

            // ── CLINIC LOCATIONS ──────────────────────────────────────────────
            { url: '/pain-management-delhi', priority: '0.95', changefreq: 'weekly' },
            { url: '/pain-management-kolkata', priority: '0.95', changefreq: 'weekly' },
            { url: '/pain-management-panchkula', priority: '0.95', changefreq: 'weekly' },
            { url: '/pain-management-mohali', priority: '0.95', changefreq: 'weekly' },

            // ── KNEE PAIN HUB (pillar + clusters) ────────────────────────────
            { url: '/knee-pain', priority: '1.0', changefreq: 'weekly' },
            { url: '/non-surgical-knee-guide', priority: '0.95', changefreq: 'weekly' },
            { url: '/knee-osteoarthritis', priority: '0.9', changefreq: 'weekly' },
            { url: '/KneeOsteoarthritis', priority: '0.9', changefreq: 'weekly' },
            { url: '/knee-oa-natural-treatment', priority: '0.9', changefreq: 'weekly' },
            { url: '/knee-oa-reversal', priority: '0.9', changefreq: 'weekly' },
            { url: '/cartilage-regeneration-knee', priority: '0.9', changefreq: 'weekly' },
            { url: '/knee-cartilage-repair', priority: '0.9', changefreq: 'weekly' },
            { url: '/avoid-knee-replacement', priority: '0.9', changefreq: 'weekly' },
            { url: '/avoid-knee-surgery-protocol', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-pain-treatment-delhi', priority: '0.95', changefreq: 'weekly' },
            { url: '/phytotherapy-knee-pain', priority: '0.9', changefreq: 'weekly' },
            { url: '/knee-bursitis', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-tendonitis', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-cartilage-damage', priority: '0.8', changefreq: 'monthly' },

            // ── CONDITIONS (national) ─────────────────────────────────────────
            { url: '/DegenerativeDiscDisease', priority: '0.9', changefreq: 'weekly' },
            { url: '/CervicalSpondylosis', priority: '0.9', changefreq: 'weekly' },
            { url: '/Sciatica', priority: '0.9', changefreq: 'weekly' },
            { url: '/SpinePainTreatment', priority: '0.9', changefreq: 'weekly' },
            { url: '/FibrosisTherapy', priority: '0.9', changefreq: 'weekly' },
            { url: '/chronic-pain-treatment', priority: '0.8', changefreq: 'monthly' },
            { url: '/natural-pain-relief', priority: '0.8', changefreq: 'monthly' },
            { url: '/regenerative-medicine', priority: '0.8', changefreq: 'monthly' },
            { url: '/non-surgical-pain-management', priority: '0.8', changefreq: 'monthly' },
            { url: '/non-surgical-treatments', priority: '0.8', changefreq: 'monthly' },

            // ── SCIENCE & TECHNOLOGY ──────────────────────────────────────────
            { url: '/AIPoweredDiagnosis', priority: '0.9', changefreq: 'weekly' },
            { url: '/AdvancedPhytotherapy', priority: '0.9', changefreq: 'weekly' },
            { url: '/BioMusculoIndex', priority: '0.8', changefreq: 'monthly' },
            { url: '/biomarker-diagnostics', priority: '0.8', changefreq: 'monthly' },
            { url: '/ai-pain-diagnosis-test', priority: '0.9', changefreq: 'weekly' },
            { url: '/ai-powered-pain-management', priority: '0.8', changefreq: 'monthly' },
            { url: '/plant-based-muscle-healing-study', priority: '0.7', changefreq: 'monthly' },
            { url: '/SymptomChecker', priority: '0.8', changefreq: 'monthly' },

            // ── SLIPPED DISC BY CITY ──────────────────────────────────────────
            { url: '/best-slipped-disc-treatment-delhi', priority: '0.9', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-kolkata', priority: '0.9', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },
            { url: '/best-slipped-disc-treatment-mohali', priority: '0.8', changefreq: 'monthly' },

            // ── CHRONIC BACK PAIN BY CITY ─────────────────────────────────────
            { url: '/chronic-back-pain-treatment-delhi', priority: '0.9', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },
            { url: '/chronic-back-pain-treatment-mohali', priority: '0.8', changefreq: 'monthly' },

            // ── FROZEN SHOULDER BY CITY ───────────────────────────────────────
            { url: '/frozen-shoulder-therapy-delhi', priority: '0.8', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-panchkula', priority: '0.8', changefreq: 'monthly' },
            { url: '/frozen-shoulder-therapy-mohali', priority: '0.8', changefreq: 'monthly' },

            // ── KNEE BY CITY ──────────────────────────────────────────────────
            { url: '/knee-joint-degeneration-therapy-delhi', priority: '0.9', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-kolkata', priority: '0.9', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-panchkula', priority: '0.8', changefreq: 'monthly' },
            { url: '/knee-joint-degeneration-therapy-mohali', priority: '0.8', changefreq: 'monthly' },
            { url: '/delhi-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
            { url: '/kolkata-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },
            { url: '/mohali-osteoarthritis-clinic', priority: '0.8', changefreq: 'monthly' },

            // ── SCIATICA BY CITY ──────────────────────────────────────────────
            { url: '/sciatica-treatment-panchkula', priority: '0.8', changefreq: 'monthly' },

            // ── RHEUMATOID ARTHRITIS BY CITY ──────────────────────────────────
            { url: '/rheumatoid-arthritis-relief-kolkata', priority: '0.8', changefreq: 'monthly' },
            { url: '/rheumatoid-arthritis-relief-panchkula', priority: '0.8', changefreq: 'monthly' },
            { url: '/rheumatoid-arthritis-relief-mohali', priority: '0.8', changefreq: 'monthly' },

            // ── FIBROSIS / MASSAGE BY CITY ────────────────────────────────────
            { url: '/fibrosis-massage-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/fibrosis-massage-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/fibrosis-massage-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/fibrosis-massage-safety', priority: '0.6', changefreq: 'monthly' },

            // ── MIGRAINE BY CITY ──────────────────────────────────────────────
            { url: '/migraine-specialist-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/migraine-specialist-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/migraine-specialist-mohali', priority: '0.7', changefreq: 'monthly' },

            // ── VARICOSE VEINS BY CITY ────────────────────────────────────────
            { url: '/varicose-vein-relief-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/varicose-vein-relief-mohali', priority: '0.7', changefreq: 'monthly' },

            // ── PCOS BY CITY ──────────────────────────────────────────────────
            { url: '/pcos-natural-treatment-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/pcos-natural-treatment-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/pcos-natural-treatment-mohali', priority: '0.7', changefreq: 'monthly' },

            // ── URINARY / PELVIC FLOOR BY CITY ───────────────────────────────
            { url: '/urinary-incontinence-clinic-delhi', priority: '0.7', changefreq: 'monthly' },
            { url: '/urinary-incontinence-clinic-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/urinary-incontinence-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/clinic-for-ankle-heel-spur-kolkata', priority: '0.7', changefreq: 'monthly' },
            { url: '/clinic-for-ankle-heel-spur-mohali', priority: '0.7', changefreq: 'monthly' },

            // ── SPECIALIST MOHALI PAGES ───────────────────────────────────────
            { url: '/adhesive-capsulitis-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/best-sports-injury-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/failed-back-surgery-syndrome-expert-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/holistic-spinal-degeneration-care-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/joints-health-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/natural-gout-treatment-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/neck-spondylosis-doctor-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/pelvic-floor-clinic-mohali', priority: '0.7', changefreq: 'monthly' },
            { url: '/psychosomatic-pain-therapist-mohali', priority: '0.7', changefreq: 'monthly' },

            // ── OTHER SPECIALIST PAGES ────────────────────────────────────────
            { url: '/patient-stories', priority: '0.8', changefreq: 'weekly' },
        ];

        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

        staticPages.forEach(page => {
            xml += `  <url>\n    <loc>${origin}${page.url}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>\n`;
        });

        // Dynamic blog posts
        try {
            const blogPosts = await base44.asServiceRole.entities.BlogPost.list('-publicationDate', 200);
            if (blogPosts && blogPosts.length > 0) {
                blogPosts.forEach(post => {
                    if (!post.slug) return;
                    const lastmod = (post.updated_date || post.publicationDate || now).split('T')[0];
                    xml += `  <url>\n    <loc>${origin}/blog/${post.slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
                });
            }
        } catch (blogError) {
            console.error('Blog posts fetch error:', blogError);
        }

        xml += `</urlset>`;

        return new Response(xml, {
            status: 200,
            headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=3600',
                'Access-Control-Allow-Origin': '*',
                'X-Robots-Tag': 'noindex'
            }
        });

    } catch (error) {
        console.error('Sitemap error:', error);
        return new Response(
            `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.optmhealthcare.com/</loc></url></urlset>`,
            { status: 200, headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
        );
    }
});