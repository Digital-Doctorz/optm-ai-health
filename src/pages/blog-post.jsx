import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  ShieldCheck, 
  Activity, 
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
import BlogKeyStats from '@/components/blog/BlogKeyStats';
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
import BlogArticleSchema from '@/components/blog/BlogArticleSchema';
import { BlogPost } from '../entities/BlogPost';

export default function BlogPostPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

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
      setFetchError(null);
      try {
        const querySlug = new URLSearchParams(location.search).get('slug');
        const activeSlug = slug || querySlug;
        console.log('Fetching post with slug:', activeSlug);
        
        const foundPost = await BlogPost.getBySlug(activeSlug);
        if (!foundPost) {
          throw new Error("Post not found");
        }
        setPost(foundPost);
      } catch (error) {
        console.error('Error fetching blog post:', error);
        setFetchError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
    window.scrollTo(0, 0);
  }, [slug, location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-[#00C853] border-t-transparent rounded-full animate-spin shadow-xl"></div>
          <p className="mt-8 text-slate-400 font-black uppercase tracking-[0.3em] text-sm animate-pulse">Consulting Medical Database...</p>
        </div>
      </div>
    );
  }

  if (fetchError || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4 text-center">
        <div className="max-w-2xl">
          <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-red-500">
            <AlertCircle className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-6">Medical Resource Not Found</h2>
          <p className="text-xl text-slate-500 mb-12 font-medium">The requested scientific briefing could not be retrieved. Our database may be undergoing synchronization.</p>
          <Button asChild className="bg-[#004D40] hover:bg-black text-white px-12 py-8 rounded-2xl font-black uppercase tracking-widest text-base shadow-2xl transition-all">
            <a href="/blog">Return to Knowledge Hub</a>
          </Button>
        </div>
      </div>
    );
  }

  // Generate Schemas
  const blogSchema = generateBlogPostSchema(post);
  const faqSchema = post.faqs ? generateFAQSchema(post.faqs) : null;

  // Safety first for schema
  let blogSchemaStr = "";
  let faqSchemaStr = "";
  try {
    if (blogSchema) blogSchemaStr = JSON.stringify(blogSchema);
    if (faqSchema) faqSchemaStr = JSON.stringify(faqSchema);
  } catch (e) {
    console.error("Schema serialization failed", e);
  }

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#00C853] selection:text-white">
      {/* Advanced Article + FAQ + Breadcrumb schema */}
      <BlogArticleSchema
        title={post.title}
        description={post.excerpt}
        slug={post.slug}
        datePublished={post.publicationDate}
        dateModified={post.updated_date || post.publicationDate}
        authorName={post.author || "Dr. Apurba Ganguly"}
        imageUrl={post.featuredImage}
        condition={post.category}
        category={post.category}
        faqs={post.faqs || []}
      />
      
      {/* Scroll Progress Bar */}
      <BlogPostProgressBar />

      {/* 1. Hero Section */}
      <BlogHero 
        title={post.title} 
        highlight={post.highlight || "OPTM Protocol"} 
        cities={post.cities || "Delhi, Kolkata & Mohali"}
        subtitle={post.excerpt}
      />      
      
      {/* 2. TL;DR Section */}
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

      {/* Key Stats Band */}
      <div className="max-w-6xl mx-auto px-4 mt-6 mb-2">
        <BlogKeyStats category={post.category} tldr={post.tldr} />
      </div>

      {/* 3. Featured Image & Scientific Overview */}
      <div id="overview" className="scroll-mt-32 w-full space-y-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="absolute -inset-4 bg-[#00C853]/5 rounded-[56px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img 
              src={post.featuredImage} 
              alt={post.title} 
              className="w-full aspect-[21/9] md:aspect-[2.4/1] object-cover rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.2)] border-8 border-white relative z-10 group-hover:scale-[1.01] transition-transform duration-700" 
              onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'; }}
            />
          </motion.div>
        </div>
        
        <ScientificOverview diagramUrl={post.diagramUrl} isNested={false} />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-24 relative overflow-visible">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>
        
        {/* MAIN ARTICLE GRID - Two Columns for Narrative Only */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
          
          {/* Sidebar - Sticky TOC (Hidden on small screens) */}
          <aside className="lg:w-80 xl:w-96 flex-shrink-0 hidden lg:block">
            <div className="sticky top-40 space-y-10">
              
              {/* Clinical Verification Card */}
              <div className="bg-[#004D40] rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden group border border-white/10">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00C853]/20 rounded-bl-full group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#00C853] rounded-2xl flex items-center justify-center shadow-[0_10px_20px_rgba(0,200,83,0.3)]">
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
                      <span className="font-black">{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px]">
                     <span className="text-white/60 font-bold uppercase tracking-widest">Peer Status</span>
                     <span className="font-black text-[#00C853]">Validated</span>
                   </div>
                </div>

                <Button className="w-full bg-[#00C853] hover:bg-white text-[#004D40] font-black uppercase tracking-widest text-[10px] h-12 rounded-xl transition-all shadow-lg border-none">
                  Verify Credentials
                </Button>
              </div>

              <TableOfContents headings={headings} />
              
              {/* Internal Link Directory */}
              <div className="bg-slate-50 rounded-[32px] p-10 border border-slate-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#00C853]"></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-[#00C853]" />
                  Related Clinical Resources
                </h4>
                <div className="space-y-6">
                  {(post.relatedLinks || [
                    { label: "Knee Joint Degeneration", href: "/knee-joint-degeneration-therapy-delhi" },
                    { label: "Sciatica & Nerve Compression", href: "/Sciatica" },
                    { label: "Spinal Health Protocol", href: "/SpinePainTreatment" },
                    { label: "Biomarker Diagnostics", href: "/biomarker-diagnostics" }
                  ]).map((link, i) => (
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
                  relatedLinks={post.relatedLinks || []}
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
      </div>
      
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