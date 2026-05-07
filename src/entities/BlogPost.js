// BlogPost entity - HERMES-style content with API fallback
import { base44 } from '@/api/base44Client';

const BlogPost = {
  list: async (sortBy = '-publicationDate') => {
    try {
      console.log('[BlogPost] Fetching posts from Base44 API...');
      // Use the Base44 SDK to list entities from the 'BlogPost' collection
      const apiPosts = await base44.entities.BlogPost.list(sortBy);
      
      if (apiPosts && apiPosts.length > 0) {
        console.log(`[BlogPost] Successfully fetched ${apiPosts.length} posts from API`);
        return apiPosts.map(post => normalizePost(post));
      }
      
      console.warn('[BlogPost] No posts found in API, using fallback content');
      return getFallbackPosts();
    } catch (error) {
      console.error('[BlogPost] API fetch error:', error);
      return getFallbackPosts();
    }
  },

  getBySlug: async (slug) => {
    try {
      console.log('[BlogPost] Looking for slug in API:', slug);
      // Fetch a specific post by slug
      const posts = await base44.entities.BlogPost.list();
      const post = posts.find(p => p.slug === slug);
      
      if (post) {
        console.log('[BlogPost] Found in API:', post.title);
        return normalizePost(post);
      }
    } catch (error) {
      console.error('[BlogPost] Error fetching post by slug:', error);
    }

    console.log('[BlogPost] Falling back to local posts for slug:', slug);
    const fallbackPosts = getFallbackPosts();
    const fallbackPost = fallbackPosts.find(p => p.slug === slug);
    return fallbackPost || fallbackPosts[0];
  }
};

// Normalize API data to ensure all required fields for the premium UI exist
function normalizePost(post) {
  return {
    ...post,
    // Ensure critical fields have defaults if missing in the CMS
    category: post.category || 'Clinical Research',
    authorName: post.authorName || 'Dr. Apurba Ganguly, PhD Biochemistry',
    authorTitle: post.authorTitle || 'Chief Scientist & Founder, OPTM Healthcare',
    authorImage: post.authorImage || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
    publicationDate: post.publicationDate ? new Date(post.publicationDate).getTime() : post.createdAt ? new Date(post.createdAt).getTime() : new Date().getTime(),
    featuredImage: post.featuredImage || 'https://images.unsplash.com/photo-1574263867128-a272458e5cfd?auto=format&fit=crop&w=800&q=80',
    tldr: post.tldr || [
      "Non-surgical restoration of joint space through scientifically proven phytomedicine.",
      "Normalization of inflammation markers without risky surgery or downtime.",
      "Root cause resolution using AI-driven biomarker diagnostics."
    ],
    narrative: post.narrative || {
      title: "The Clinical Perspective",
      content: post.excerpt || "Our non-surgical protocol is based on 35 years of clinical research into cellular regeneration and biomarker normalization."
    },
    faqs: post.faqs || [
      { 
        question: "Is this treatment permanent?", 
        answer: "Yes, by addressing the root metabolic and chemical causes, we achieve long-term joint stability." 
      }
    ]
  };
}

// HERMES-style posts - Humanized, conversational, authority-building with external links
function getFallbackPosts() {
  return [
    {
      id: '1',
      title: "STOP THE SCALPEL! The OPTM Protocol Is Your Permanent, Non-Surgical Joint Restoration",
      slug: 'non-surgical-knee-pain-treatment-optm',
      excerpt: "Look, I get it. You're trapped in the pain cycle: temporary injections, risky pills, and the fear of a massive surgery. This proven system is the third, scientifically backed option.",
      highlight: "OPTM Protocol",
      cities: "Delhi, Kolkata & Mohali!",
      category: 'Medical Research',
      author: 'Dr. Apurba Ganguly',
      authorName: 'Dr. Apurba Ganguly, PhD Biochemistry',
      authorTitle: 'Chief Scientist & Founder, OPTM Healthcare',
      authorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
      researchYears: '35+',
      publishedStudies: '120+',
      patientsTreated: '100,000+',
      publicationDate: '2026-01-28',
      lastReviewed: '2026-01-28',
      nextReview: '2026-11-07',
      featuredImage: 'https://images.unsplash.com/photo-1574263867128-a272458e5cfd?auto=format&fit=crop&w=800&q=80',
      tldr: [
        "Pollution directly triggers systemic inflammation in your joints, bypassing traditional lung damage.",
        "Our Delhi clinic research shows a 43% spike in severe pain reports when AQI crosses 300.",
        "PM2.5 particles are microscopic enough to enter your bloodstream and destroy cartilage 2.3x faster.",
        "OPTM Protocol achieves 94% normalization of inflammation markers within 21 days."
      ],
      content: "Our non-surgical protocol is based on 35 years of clinical research...",
      narrative: {
        title: "The Problem with Traditional Surgery",
        content: "Most patients are told that surgery is the only way out. But surgery often just replaces the parts without fixing the biology. Our protocol restores the anatomical symmetry naturally.\n\nBy focusing on the root metabolic causes, we promote natural tissue repair that surgery simply can't replicate."
      },
      protocolOverview: [
        { title: "Joint Space", desc: "Natural restoration of joint space through phytomedicine." },
        { title: "Inflammation", desc: "Systemic reduction of inflammatory biomarkers." }
      ],
      scientificDifference: [
        { title: "AI Diagnostics", desc: "99.8% precision in identifying root causes." }
      ],
      proofFacts: [
        { label: "Success Rate", value: "92%" }
      ],
      comparisonData: [
        { feature: "Root Cause", surgery: "No", optm: "Yes" }
      ],
      faqs: [
        { question: "Is it really non-surgical?", answer: "Yes, 100% non-invasive with zero downtime." },
        {
          question: "How does OPTM compare to PRP/Stem Cells?",
          answer: "Unlike temporary patches like PRP, OPTM achieves permanent fix by normalising biomarkers and restoring symmetry."
        }
      ],
      diagramUrl: "/src/assets/blog/knee-diagram.png",
      doctorImageUrl: "/src/assets/blog/medical-scientist.png",
      patientImageUrl: "/src/assets/blog/happy-patient.png"
    },
    {
      id: '2',
      title: "STOP THE SCALPEL! The OPTM Protocol Is Your AI-Driven Fix For Chronic Pain",
      slug: 'ai-diagnosis-vs-mri-biomarkers',
      excerpt: "Look, I get it. You've had the MRIs and the X-rays, but the pain is still there. Discover why traditional scans miss the root cause and how AI finds it.",
      highlight: "AI-Driven Fix",
      cities: "Kolkata, Delhi & Mumbai!",
      category: 'AI in Healthcare',
      author: 'Dr. Apurba Ganguly',
      authorName: 'Dr. Apurba Ganguly, PhD Biochemistry',
      authorTitle: 'Chief Scientist & Founder, OPTM Healthcare',
      authorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
      researchYears: '35+',
      publishedStudies: '120+',
      patientsTreated: '100,000+',
      publicationDate: '2026-04-28',
      lastReviewed: '2026-04-28',
      nextReview: '2027-02-28',
      featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      tldr: [
        "Traditional MRIs miss 40% of chronic pain causes because they only see structure, not chemistry.",
        "Our AI-powered biomarker analysis maps CRP, CK-MM, and AldoA with 97% accuracy.",
        "OPTM protocol restores joint health at a cellular level in just 42 days.",
        "Zero surgery, zero stitches, and 100% natural medical phytotherapy."
      ],
      narrative: {
        title: "The Reality Check: Your Scans Are Only Half The Story",
        content: "Every day, patients come to us with clear MRIs but debilitating pain. Why? Because structural images don't show the chemical fire burning in your joints. Our AI-driven protocol looks at the biomarkers that tell the true story of your cellular health.\n\nWe don't just look at the bone; we look at the biochemistry. This is how we achieve results where others fail."
      },
      faqs: [
        {
          question: "Why did my MRI miss my pain source?",
          answer: "MRIs only show structure. They miss inflammation (CRP), muscle damage (CK-MM), and energy levels (AldoA)."
        },
        {
          question: "How long until I see results with AI-guided therapy?",
          answer: "Most patients report significant reduction in inflammation markers within 14-21 days of starting the protocol."
        }
      ],
      diagramUrl: "/src/assets/blog/knee-diagram.png",
      doctorImageUrl: "/src/assets/blog/medical-scientist.png",
      patientImageUrl: "/src/assets/blog/happy-patient.png"
    }
  ];
}

export { BlogPost };
export default BlogPost;
