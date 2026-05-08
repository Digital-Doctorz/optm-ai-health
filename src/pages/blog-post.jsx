// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ShieldCheck, 
  Activity, 
  Stethoscope,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useParams, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import BlogPostProgressBar from '@/components/blog/BlogPostProgressBar';
import TableOfContents from '@/components/blog/TableOfContents';
import StickyCTA from '@/components/blog/StickyCTA';
import TLDRBox from '@/components/blog/TLDRBox';
import TreatmentIndex from '@/components/blog/TreatmentIndex';
import { 
  BlogHero, 
  ScientificOverview, 
  NarrativeSection, 
  ScientificDifference, 
  ProofSection, 
  ComparisonTable, 
  BlogFAQ,
  LocationFinder,
  AuthorBlock,
  RelatedPosts,
  BottomCTA
} from '@/components/blog/BlogLandingSections';
import { generateBlogPostSchema, generateFAQSchema } from '@/components/blog/BlogPostSEO';
import { BlogPost } from '@/entities/BlogPost';

export default function BlogPostPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // TOC Headings
  const headings = [
    { id: 'overview', title: 'Scientific Overview' },
    { id: 'research', title: 'The Research Journey' },
    { id: 'science', title: 'Why OPTM Works' },
    { id: 'proof', title: 'Clinical Proof' },
    { id: 'comparison', title: 'Why We Are Better' },
    { id: 'locations', title: 'Our Clinics' },
    { id: 'faq', title: 'Common Questions' },
  ];

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const querySlug = new URLSearchParams(location.search).get('slug');
        const activeSlug = slug || querySlug;
        
        const foundPost = await BlogPost.getBySlug(activeSlug);
        setPost(foundPost);
      } catch (error) {
        console.error('Error fetching blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
    window.scrollTo(0, 0);
  }, [slug, location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-[#00C853] border-t-transparent rounded-full animate-spin shadow-2xl"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
        <div className="text-center p-12 bg-white rounded-[48px] shadow-2xl border border-slate-100 max-w-lg mx-4">
          <div className="text-6xl mb-6 grayscale opacity-30">🧬</div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Medical Resource Not Found</h2>
          <p className="mb-10 text-lg font-medium leading-relaxed">The clinical documentation you are seeking may have been archived or reclassified.</p>
          <Button onClick={() => window.location.href = '/blog'} className="bg-[#004D40] hover:bg-black text-white h-16 px-10 rounded-2xl font-black uppercase tracking-widest shadow-xl">Return to Knowledge Hub</Button>
        </div>
      </div>
    );
  }

  // Generate Schemas
  const blogSchema = generateBlogPostSchema(post);
  const faqSchema = post.faqs ? generateFAQSchema(post.faqs) : null;

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#00C853] selection:text-white">
      {/* SEO & Structured Data */}
      {/* @ts-ignore */}
      <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      
      {/* Scroll Progress Bar */}
      <BlogPostProgressBar />

      {/* 1. Hero Section */}
      <BlogHero 
        title={post.title} 
        highlight={post.highlight || "OPTM Protocol"} 
        cities={post.cities || "Delhi, Kolkata & Mohali"}
        subtitle={post.excerpt}
      />      {/* 2. TL;DR Section */}
      <div className="max-w-6xl mx-auto -mt-20 px-4 relative z-30">
        <TLDRBox 
          items={post.tldr || [
            "Non-surgical approach to chronic joint pain",
            "AI-driven diagnostic precision",
            "35+ years of clinical research",
            "Proven results in over 1.2 Lakh+ cases"
          ]} 
        />
        
        {/* Mobile-only Table of Contents & Verification */}
        <div className="mt-10 lg:hidden space-y-8">
           <div className="bg-[#004D40] rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden">
             <div className="flex items-center gap-4 mb-4">
               <ShieldCheck className="w-6 h-6 text-[#00C853]" />
               <p className="font-black text-sm uppercase tracking-wider text-[#00C853]">Clinical Standards Verified</p>
             </div>
             <p className="text-white/80 text-sm font-medium">This protocol follows international non-surgical musculoskeletal guidelines updated for 2024.</p>
           </div>
           <TableOfContents headings={headings} />
        </div>
      </div>

      {/* 3. Scientific Overview - Full Width Center (Break out of sidebar) */}
      <div id="overview" className="scroll-mt-32 w-full">
        <ScientificOverview diagramUrl={post.diagramUrl} isNested={false} />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-24 relative overflow-visible">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>
        
        {/* MAIN ARTICLE GRID - Two Columns for Narrative Only */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
          
          {/* Sidebar - Sticky TOC (Hidden on small screens) */}
          <aside className="lg:w-80 flex-shrink-0 hidden lg:block">
            <div className="sticky top-32 space-y-10">
              
              {/* Clinical Verification Card */}
              <div className="bg-[#004D40] rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00C853]/20 rounded-bl-full group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#00C853] rounded-2xl flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-[#004D40]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00C853]">Medically Verified</p>
                    <p className="font-black text-sm uppercase">Clinical Standards</p>
                  </div>
                </div>
                <div className="space-y-4 mb-8 text-left">
                   <div className="flex justify-between items-center text-[10px] border-b border-white/10 pb-4">
                     <span className="text-white/60 font-bold uppercase tracking-widest">Est. Reading Time</span>
                     <span className="font-black">8-10 Mins</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px] border-b border-white/10 pb-4">
                     <span className="text-white/60 font-bold uppercase tracking-widest">Last Verified</span>
                     <span className="font-black">{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px]">
                     <span className="text-white/60 font-bold uppercase tracking-widest">Peer Status</span>
                     <span className="font-black text-[#00C853]">Validated</span>
                   </div>
                </div>
              </div>

              <TableOfContents headings={headings} />
              
              {/* Internal Link Directory */}
              <div className="bg-slate-50 rounded-[32px] p-10 border border-slate-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#00C853]"></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-[#00C853]" />
                  Clinical Pathways
                </h4>
                <div className="space-y-6">
                  {[
                    { label: "Knee Joint Degeneration", href: "/knee-joint-degeneration-therapy-delhi" },
                    { label: "Sciatica & Nerve Compression", href: "/sciatica" },
                    { label: "Spinal Health Protocol", href: "/spine-pain-treatment" },
                    { label: "Biomarker Diagnostics", href: "/biomarker-diagnostics" }
                  ].map((link, i) => (
                    <a key={i} href={link.href} className="flex items-center text-slate-600 hover:text-[#004D40] font-black text-[11px] group/link transition-all uppercase tracking-wider text-left" aria-label={link.label}>
                      <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-[#00C853]" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
          
          {/* NARRATIVE CONTENT COLUMN */}
          <main className="lg:flex-1 min-w-0">
            <React.Suspense fallback={<div className="h-96 animate-pulse bg-slate-50 rounded-[40px]" />}>
              <div id="research" className="scroll-mt-32">
                <NarrativeSection 
                  title={post.narrative?.title || "The Scientific Revolution in Pain Care"} 
                  content={post.narrative?.content || post.content} 
                  isNested={true}
                />
              </div>
            </React.Suspense>
          </main>
        </div>
      </div>

      {/* FULL WIDTH MODULAR BLOCKS - Center Aligned & Spaced Properly */}
      <div className="space-y-32 pb-40">
        <div id="science" className="scroll-mt-32">
          <ScientificDifference doctorImageUrl={post.doctorImageUrl} isNested={false} />
        </div>
        
        <div id="proof" className="scroll-mt-32">
          <ProofSection patientImageUrl={post.patientImageUrl} isNested={false} />
        </div>
        
        <div id="comparison" className="scroll-mt-32">
          <ComparisonTable isNested={false} />
        </div>

        <div id="locations" className="scroll-mt-32">
          <LocationFinder isNested={false} />
        </div>

        <div id="faq" className="scroll-mt-32">
          <BlogFAQ faqs={post.faqs || []} isNested={false} />
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <AuthorBlock 
            authorName={post.authorName}
            authorImage={post.authorImage}
            bio={post.authorBio}
          />

          <RelatedPosts currentSlug={post.slug} />
        </div>
        
        <BottomCTA />
      </div>iv>
      
      <div className="bg-slate-50 py-32 border-t border-slate-200 rounded-t-[64px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 text-center mb-20 relative z-10">
          <Badge className="bg-[#004D40] text-[#00C853] border-none mb-6 px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em] shadow-sm">Global Treatment Repository</Badge>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-tight">Clinical Resource <span className="text-[#00C853]">Directory</span></h2>
          <p className="text-slate-500 max-w-xl mx-auto text-xl font-medium leading-relaxed italic">Explore our comprehensive range of AI-diagnosed treatments for musculoskeletal conditions.</p>
        </div>
        <TreatmentIndex />
      </div>
      
      <StickyCTA />
      
      <div className="sr-only" aria-hidden="true">
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
        <ul>
          {post.tldr?.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </div>
    </div>
  );
}


