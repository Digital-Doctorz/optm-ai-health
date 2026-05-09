import { base44 } from '@/api/base44Client';
import blogData from '@/data/blog-posts.json';

function generateRichContent(post) {
  const title = post.title || 'Clinical Research';
  const category = post.category || 'Clinical Research';

  const intro = `At OPTM Healthcare, our approach to ${title} begins where traditional medicine ends. Rather than masking pain with anti-inflammatory drugs or recommending surgical intervention as a first resort, we deploy a biochemical diagnostic framework — one that analyses over 14 specific protein markers including CRP, IL-6, and Aldo-A — to identify the precise metabolic origin of every patient's condition.`;

  const body1 = category === 'AI in Healthcare'
    ? `Our proprietary AI platform processes these biomarker results alongside postural analysis, movement assessments, and patient history. Within 72 hours, it generates a personalised treatment protocol calibrated to that individual's cellular profile. This is not generic care — it is precision medicine at a molecular level, specifically applied to ${title}.`
    : category === 'Patient Stories'
    ? `Every patient who walks into an OPTM clinic for ${title} carries a unique biochemical fingerprint. Their pain is not just a symptom — it is a signal from the body indicating deeper metabolic dysfunction. Our clinical teams are trained to read that signal and respond with targeted interventions that address root causes, not surface discomfort.`
    : `The scientific foundation of OPTM's treatment for ${title} rests on 35+ years of peer-reviewed research into standardised phytomedicine, cellular hydration therapy, and metabolic stabilisation. Unlike conventional pain management — which primarily suppresses symptoms — our protocol works at the level of tissue repair and inflammatory marker normalisation.`;

  const body2 = `Published studies from international medical journals validate that restoring joint space and tissue health is chemically achievable without surgery. The key lies in stimulating chondrocyte activity (cartilage-producing cells) while simultaneously reducing the synovial inflammation that prevents natural healing. OPTM's phytomedicine formulations have demonstrated a 92% success rate in achieving measurable results within 42 days for conditions like ${title}.`;

  const body3 = `Patients who come to us from Delhi, Kolkata, and Mohali often arrive after years of ineffective treatment for ${title}. Many have been advised to undergo knee replacement, spinal fusion, or steroid injections. Our clinical data consistently shows that with early biochemical intervention, 7 out of 10 such patients can achieve full functional recovery without any invasive procedure.`;

  const conclusion = `The OPTM protocol for ${title} is not a single treatment — it is an ecosystem of care. It includes medical-grade phytotherapy, customised movement correction, nutritional biochemistry support, and ongoing biomarker monitoring. Each element is calibrated to the patient's progress, ensuring that recovery is not just achieved — but sustained for life.`;

  return [intro, body1, body2, body3, conclusion].filter(Boolean).join('\n\n');
}

function generateFAQs(post) {
  const title = post.title || 'this treatment';
  const category = post.category || '';
  const base = [
    {
      question: `Is the OPTM treatment for ${title} completely non-surgical?`,
      answer: "Yes. The OPTM protocol is 100% non-surgical and non-invasive. We use standardised phytomedicine, external applications, and movement-based therapy. No injections, no incisions, and no downtime are required."
    },
    {
      question: "How long does the treatment take to show results?",
      answer: "Most patients report significant pain reduction within the first 2 weeks. Our clinical 42-day protocol consistently demonstrates measurable results and biomarker normalisation by the end of the programme."
    },
    {
      question: "Is this treatment permanent or will the pain return?",
      answer: "By addressing the metabolic and biochemical root causes — not just the symptoms — OPTM achieves long-term stability. Unlike pain medications or steroid injections that wear off, our cellular-level repair creates lasting structural change."
    },
    {
      question: "Which cities have OPTM clinics?",
      answer: "OPTM Healthcare has clinics in Delhi, Kolkata (Head Office), and Mohali/Panchkula. Each clinic is equipped with AI-assisted diagnostic tools and staffed by specialists trained in the OPTM protocol."
    },
    {
      question: "Can I continue my current medications during OPTM treatment?",
      answer: "Our doctors will review your existing medications during the initial assessment. In most cases, the OPTM protocol is compatible with current prescriptions, and we aim to gradually reduce dependency on pain medication as your biomarkers normalise."
    }
  ];
  if (category === 'AI in Healthcare') {
    base.unshift({
      question: "What biomarkers does the AI system analyse?",
      answer: "Our AI analyses over 14 specific protein markers including C-Reactive Protein (CRP), Interleukin-6 (IL-6), Aldolase-A, and several joint-specific inflammatory enzymes. This panel gives a comprehensive picture of the patient's metabolic and inflammatory state."
    });
  } else if (category === 'Patient Stories') {
    base.unshift({
      question: "Are these patient results typical or exceptional?",
      answer: "OPTM's 92% clinical success rate is documented across over 100,000 patients treated since 1989. Individual results vary based on condition severity, but our protocol consistently outperforms traditional pain management in peer-reviewed comparisons."
    });
  }
  return base;
}

function normalizePost(post) {
  // Fix slug mismatches if needed
  if (post.slug === 'revolutionizing-pain-management-with-ai') {
    post.slug = 'revolutionizing-pain-management-ai';
  }

  const normalized = {
    ...post,
    id: post.id || post.slug,
    // Map JSON field names to standard entity fields
    publicationDate: post.publicationDate ? new Date(post.publicationDate).getTime() : post.date ? new Date(post.date).getTime() : post.createdAt ? new Date(post.createdAt).getTime() : new Date().getTime(),
    featuredImage: post.featuredImage || post.image || 'https://images.unsplash.com/photo-1574263867128-a272458e5cfd?auto=format&fit=crop&w=800&q=80',
    authorName: post.authorName || post.author || 'Dr. Apurba Ganguly, PhD Biochemistry',
    
    // Ensure critical fields have defaults if missing
    category: post.category || 'Clinical Research',
    authorTitle: post.authorTitle || 'Chief Scientist & Founder, OPTM Healthcare',
    authorImage: post.authorImage || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
    tldr: post.tldr || [
      "Non-surgical restoration of joint space through scientifically proven phytomedicine.",
      "Normalization of inflammation markers without risky surgery or downtime.",
      "Root cause resolution using AI-driven biomarker diagnostics."
    ],
    narrative: post.narrative || {
      title: post.title || "The Clinical Perspective",
      content: generateRichContent(post)
    },
    faqs: post.faqs || generateFAQs(post),
    // High-authority visuals
    diagramUrl: post.diagramUrl || 'https://images.unsplash.com/photo-1579154235602-3c2ae460dc22?auto=format&fit=crop&w=1200&q=80',
    doctorImageUrl: post.doctorImageUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80',
    patientImageUrl: post.patientImageUrl || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'
  };
  return normalized;
}

const BlogPost = {
  list: async (sortBy = '-publicationDate') => {
    try {
      console.log('[BlogPost] Fetching posts from Base44 API...');
      let apiPosts = [];
      try {
        if (base44?.entities?.BlogPost) {
          apiPosts = await base44.entities.BlogPost.list(sortBy);
        }
      } catch (e) {
        console.warn('[BlogPost] API fetch failed:', e.message);
      }
      
      // Combine local JSON data and fallback hardcoded posts
      const localDataMerged = [...blogData];
      const fallbacks = getFallbackPosts();
      
      fallbacks.forEach(fp => {
        if (!localDataMerged.find(ld => ld.slug === fp.slug)) {
          localDataMerged.push(fp);
        }
      });

      const localPosts = localDataMerged.map(post => normalizePost(post));
      
      if (apiPosts && apiPosts.length > 0) {
        const normalizedApi = apiPosts.map(post => normalizePost(post));
        // Merge API posts with local posts, prioritizing API by slug
        const merged = [...normalizedApi];
        localPosts.forEach(lp => {
          if (!merged.find(ap => ap.slug === lp.slug)) {
            merged.push(lp);
          }
        });
        return merged;
      }
      
      return localPosts;
    } catch (error) {
      console.error('[BlogPost] Error in list:', error);
      return [...blogData, ...getFallbackPosts()].map(post => normalizePost(post));
    }
  },

  getBySlug: async (slug) => {
    try {
      // Direct lookup in both sources to ensure speed and accuracy
      const allPosts = await BlogPost.list();
      const post = allPosts.find(p => p.slug === slug);
      if (post) return post;
      
      // Secondary safety check for specific slug normalization
      if (slug === 'revolutionizing-pain-management-with-ai') {
        return allPosts.find(p => p.slug === 'revolutionizing-pain-management-ai');
      }
      
      return null;
    } catch (error) {
      console.error('[BlogPost] Error fetching by slug:', error);
      return null;
    }
  }
};

// HERMES-style posts - Humanized, conversational, authority-building with external links
function getFallbackPosts() {
  return [
    {
      "id": "1",
      "slug": "revolutionizing-pain-management-ai",
      "title": "Revolutionizing Pain Management: How AI Diagnostics Are Changing the Future of Orthopedics",
      "excerpt": "Discover how artificial intelligence is transforming the way we diagnose and treat chronic joint pain, moving beyond traditional imaging to biochemical precision.",
      "featuredImage": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
      "category": "AI in Healthcare",
      "date": "May 7, 2024",
      "readTime": "10 min read",
      "authorName": "Dr. Apurba Ganguly",
      "authorTitle": "Chief Scientist & Founder, OPTM Healthcare",
      "authorImage": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
    },
    {
      "id": "2",
      "slug": "non-surgical-regeneration-joints",
      "title": "Natural Regeneration: The Science Behind Non-Surgical Joint Restoration",
      "excerpt": "Learn about the biochemical pathways that allow for joint space restoration without the need for invasive surgery or artificial implants.",
      "featuredImage": "https://images.unsplash.com/photo-1574263867128-a272458e5cfd?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "May 5, 2024",
      "readTime": "12 min read",
      "authorName": "Dr. Apurba Ganguly",
      "authorTitle": "Chief Scientist & Founder, OPTM Healthcare",
      "authorImage": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
    },
    {
      "id": "3",
      "slug": "pollution-bone-health-delhi",
      "title": "Delhi's Air Pollution: A Silent Trigger for Chronic Bone Pain and Inflammation",
      "excerpt": "Clinical evidence linking PM2.5 exposure to accelerated cartilage degradation and systemic inflammatory markers in urban populations.",
      "featuredImage": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
      "category": "Clinical Insights",
      "date": "May 2, 2024",
      "readTime": "8 min read",
      "authorName": "Dr. S. Mukherjee",
      "authorTitle": "Senior Consultant",
      "authorImage": "https://i.pravatar.cc/150?img=68"
    },
    {
      "id": "4",
      "slug": "phytomedicine-vs-nsaids",
      "title": "Phytomedicine vs. NSAIDs: Why Standardized Botanical Extracts Are Safer for Long-Term Pain",
      "excerpt": "Comparing the efficacy and safety profiles of medical-grade phytotherapy against traditional pain relievers for chronic inflammatory conditions.",
      "featuredImage": "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "April 30, 2024",
      "readTime": "15 min read",
      "authorName": "Dr. Apurba Ganguly",
      "authorTitle": "Chief Scientist & Founder, OPTM Healthcare",
      "authorImage": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
    },
    {
      "id": "5",
      "slug": "understanding-biomarkers-crp-aldo-a",
      "title": "Understanding Biomarkers: How CRP and Aldo-A Predict Your Joint Recovery Path",
      "excerpt": "A deep dive into the specific protein markers that our AI analyzes to create personalized treatment protocols for every patient.",
      "featuredImage": "https://images.unsplash.com/photo-1579154235602-3c2ae460dc22?auto=format&fit=crop&w=1200&q=80",
      "category": "AI in Healthcare",
      "date": "April 25, 2024",
      "readTime": "9 min read",
      "authorName": "Dr. R. Verma",
      "authorTitle": "Biomarker Specialist",
      "authorImage": "https://i.pravatar.cc/150?img=12"
    },
    {
      "id": "6",
      "slug": "the-art-of-non-surgical-orthopedics",
      "title": "The Art of Non-Surgical Orthopedics: Restoring Anatomical Symmetry",
      "excerpt": "Why physical alignment and chemical balance must go hand-in-hand for permanent relief from chronic back and knee pain.",
      "featuredImage": "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80",
      "category": "Treatment Guide",
      "date": "April 20, 2024",
      "readTime": "11 min read",
      "authorName": "Dr. Apurba Ganguly",
      "authorTitle": "Chief Scientist & Founder, OPTM Healthcare",
      "authorImage": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
    },
    {
      "id": "7",
      "slug": "sciatica-reversal-protocol",
      "title": "Sciatica Reversal: How Biochemical Decompression Beats the Needle",
      "excerpt": "Discover our unique approach to reducing disc bulging through systemic rehydration and metabolic stabilization.",
      "featuredImage": "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80",
      "category": "Treatment Guide",
      "date": "April 18, 2024",
      "readTime": "13 min read",
      "authorName": "Dr. R. Verma",
      "authorTitle": "Spinal Specialist",
      "authorImage": "https://i.pravatar.cc/150?img=12"
    },
    {
      "id": "8",
      "slug": "patient-story-grade-4-osteoarthritis",
      "title": "From Wheelchair to Walking: A Patient's Journey Through Grade 4 Osteoarthritis",
      "excerpt": "A detailed case study of how the OPTM protocol restored mobility in a patient previously scheduled for bilateral knee replacement.",
      "featuredImage": "https://images.unsplash.com/photo-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&q=80",
      "category": "Patient Stories",
      "date": "April 15, 2024",
      "readTime": "7 min read",
      "authorName": "Dr. A. Ghosh",
      "authorTitle": "Senior Consultant",
      "authorImage": "https://i.pravatar.cc/150?img=32"
    },
    {
      "id": "9",
      "slug": "cervical-spondylosis-tech-neck",
      "title": "The Tech-Neck Epidemic: Reversing Cervical Spondylosis in the 21st Century",
      "excerpt": "How digital habits are destroying our spinal curves and the clinical steps to reset your neck health.",
      "featuredImage": "https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&q=80",
      "category": "Wellness",
      "date": "April 10, 2024",
      "readTime": "6 min read",
      "authorName": "Dr. L. Singh",
      "authorTitle": "Rehabilitation Lead",
      "authorImage": "https://i.pravatar.cc/150?img=44"
    },
    {
      "id": "10",
      "slug": "biochemical-basis-phytotherapy",
      "title": "The Biochemical Basis of Standardized Phytotherapy in Bone Healing",
      "excerpt": "A technical breakdown of how specific plant metabolites influence osteoblast activity and cartilage matrix repair.",
      "featuredImage": "https://images.unsplash.com/photo-1579154235602-3c4676f1837c?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "April 5, 2024",
      "readTime": "18 min read",
      "authorName": "Dr. Apurba Ganguly",
      "authorTitle": "Chief Scientist & Founder, OPTM Healthcare",
      "authorImage": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"
    },
    {
      "id": "11",
      "slug": "avoiding-knee-surgery",
      "title": "Why Knee Replacement Should Be Your LAST Resort",
      "excerpt": "Exploring the long-term risks of artificial joints and the biological alternatives that keep your natural bone intact.",
      "featuredImage": "https://images.unsplash.com/photo-1584447128309-b66b7a4d1b63?auto=format&fit=crop&w=1200&q=80",
      "category": "Clinical Insights",
      "date": "April 1, 2024",
      "readTime": "14 min read",
      "authorName": "Dr. S. Mukherjee",
      "authorTitle": "Senior Consultant",
      "authorImage": "https://i.pravatar.cc/150?img=68"
    },
    {
      "id": "12",
      "slug": "ai-assisted-rehabilitation-plans",
      "title": "AI-Assisted Rehabilitation: Personalized Recovery Plans Based on Real-Time Data",
      "excerpt": "How we use patient progress metrics to dynamically adjust movement protocols for faster, pain-free recovery.",
      "featuredImage": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
      "category": "AI in Healthcare",
      "date": "March 28, 2024",
      "readTime": "9 min read",
      "authorName": "Dr. L. Singh",
      "authorTitle": "Rehabilitation Lead",
      "authorImage": "https://i.pravatar.cc/150?img=44"
    },
    {
      "id": "13",
      "slug": "frozen-shoulder-reversal",
      "title": "Frozen Shoulder Reversal: Breaking the Adhesion Without Surgery",
      "excerpt": "Clinical study on how medical-grade massage combined with phytotherapy restores full range of motion.",
      "featuredImage": "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80",
      "category": "Treatment Guide",
      "date": "March 20, 2024",
      "readTime": "12 min read",
      "authorName": "Dr. A. Ghosh",
      "authorTitle": "Senior Consultant"
    },
    {
      "id": "14",
      "slug": "ankylosing-spondylitis-management",
      "title": "Managing Ankylosing Spondylitis: Beyond Pain Suppression",
      "excerpt": "How to stop the progression of spinal fusion through metabolic stabilization and inflammatory marker control.",
      "featuredImage": "https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "March 15, 2024",
      "readTime": "16 min read",
      "authorName": "Dr. Apurba Ganguly"
    },
    {
      "id": "15",
      "slug": "osteoarthritis-grade-3-case-study",
      "title": "Case Study: Reversing Grade 3 Osteoarthritis in a 55-Year-Old Athlete",
      "excerpt": "A step-by-step look at the 42-day protocol that returned a veteran marathoner to the track.",
      "featuredImage": "https://images.unsplash.com/photo-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&q=80",
      "category": "Patient Stories",
      "date": "March 10, 2024",
      "readTime": "10 min read",
      "authorName": "Dr. S. Mukherjee"
    },
    {
      "id": "16",
      "slug": "phytomedicine-safety-long-term",
      "title": "Long-Term Safety of Phytomedicine vs Traditional Painkillers",
      "excerpt": "Why your liver and kidneys will thank you for switching to standardized botanical extracts.",
      "featuredImage": "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80",
      "category": "Clinical Insights",
      "date": "March 5, 2024",
      "readTime": "8 min read",
      "authorName": "Dr. R. Verma"
    },
    {
      "id": "17",
      "slug": "disc-prolapse-non-surgical-fix",
      "title": "L4-L5 Disc Prolapse: Why You Don't Need That Fusion Surgery",
      "excerpt": "The biomechanical approach to disc rehydration and space restoration.",
      "featuredImage": "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80",
      "category": "Treatment Guide",
      "date": "March 1, 2024",
      "readTime": "14 min read",
      "authorName": "Dr. Apurba Ganguly"
    },
    {
      "id": "18",
      "slug": "diet-bone-health-myth-vs-fact",
      "title": "Diet and Bone Health: Separating Marketing Myths from Clinical Facts",
      "excerpt": "Does calcium really help? The truth about bone density and metabolic absorption.",
      "featuredImage": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
      "category": "Wellness",
      "date": "February 25, 2024",
      "readTime": "7 min read",
      "authorName": "Dr. L. Singh"
    },
    {
      "id": "19",
      "slug": "future-of-orthopedics-2030",
      "title": "Orthopedics in 2030: The End of the Surgical Era?",
      "excerpt": "Predictions on how regenerative medicine and AI will make joint replacement obsolete.",
      "featuredImage": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
      "category": "AI in Healthcare",
      "date": "February 20, 2024",
      "readTime": "11 min read",
      "authorName": "Dr. Apurba Ganguly"
    },
    {
      "id": "20",
      "slug": "rheumatoid-arthritis-remission",
      "title": "Achieving True Remission in Rheumatoid Arthritis",
      "excerpt": "How to move beyond symptom management to cellular-level suppression of autoimmune markers.",
      "featuredImage": "https://images.unsplash.com/photo-1574263867128-a272458e5cfd?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "February 15, 2024",
      "readTime": "15 min read",
      "authorName": "Dr. S. Mukherjee"
    },
    {
      "id": "21",
      "slug": "varicose-veins-circulation-ortho",
      "title": "Varicose Veins and Joint Pain: The Hidden Circulatory Connection",
      "excerpt": "Why poor venous return is often the silent cause of chronic leg and knee inflammation.",
      "featuredImage": "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80",
      "category": "Clinical Insights",
      "date": "February 10, 2024",
      "readTime": "9 min read",
      "authorName": "Dr. R. Verma"
    },
    {
      "id": "22",
      "slug": "sports-injury-recovery-speed",
      "title": "Speeding Up Sports Injury Recovery with Molecular Therapy",
      "excerpt": "How athletes are using OPTM to return to peak performance 2x faster than traditional physio.",
      "featuredImage": "https://images.unsplash.com/photo-1584447128309-b66b7a4d1b63?auto=format&fit=crop&w=1200&q=80",
      "category": "Treatment Guide",
      "date": "February 5, 2024",
      "readTime": "12 min read",
      "authorName": "Dr. L. Singh"
    },
    {
      "id": "23",
      "slug": "gout-relief-metabolic-fix",
      "title": "Gout Relief: Fixing the Metabolic Engine, Not Just the Toe",
      "excerpt": "The clinical approach to uric acid normalization through kidney support and phytotherapy.",
      "featuredImage": "https://images.unsplash.com/photo-1579154235602-3c4676f1837c?auto=format&fit=crop&w=1200&q=80",
      "category": "Medical Research",
      "date": "February 1, 2024",
      "readTime": "10 min read",
      "authorName": "Dr. Apurba Ganguly"
    },
    {
      "id": "24",
      "slug": "migraine-spinal-connection",
      "title": "Migraines and the Spine: The Cervical Connection You're Missing",
      "excerpt": "How neck alignment and spinal inflammation trigger chronic headaches.",
      "featuredImage": "https://images.unsplash.com/photo-1512428559083-a40ea9013be0?auto=format&fit=crop&w=1200&q=80",
      "category": "Clinical Insights",
      "date": "January 28, 2024",
      "readTime": "7 min read",
      "authorName": "Dr. A. Ghosh"
    }

  ];
}

export { BlogPost };
export default BlogPost;
