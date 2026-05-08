// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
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
  LocationFinder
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
        <div className="w-12 h-12 border-4 border-[#006D44] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
        <div className="text-center p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-2xl font-black text-slate-900 mb-4">Post Not Found</h2>
          <p className="mb-8">The medical resource you are looking for may have been moved or updated.</p>
          <Button onClick={() => window.location.href = '/blog'} className="bg-[#006D44] hover:bg-[#004D30]">Return to Blog Directory</Button>
        </div>
      </div>
    );
  }

  // Generate Schemas
  const blogSchema = generateBlogPostSchema(post);
  const faqSchema = post.faqs ? generateFAQSchema(post.faqs) : null;

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#FFEB3B] selection:text-[#006D44]">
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
      />

      {/* 2. TL;DR Section */}
      <div className="max-w-5xl mx-auto -mt-16 px-4 relative z-20">
        <TLDRBox 
          items={post.tldr || [
            "Non-surgical approach to chronic joint pain",
            "AI-driven diagnostic precision",
            "35+ years of clinical research",
            "Proven results in over 100,000 cases"
          ]} 
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 relative">
          
          {/* Sidebar - Sticky TOC (Hidden on small screens) */}
          <aside className="lg:w-[350px] flex-shrink-0 hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <TableOfContents headings={headings} />
              
              {/* Internal Link Directory */}
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center">
                  <div className="w-1 h-4 bg-green-500 mr-2 rounded-full"></div>
                  Expert Directory
                </h4>
                <div className="space-y-4">
                  <a href="/knee-joint-degeneration-therapy-delhi" className="flex items-center text-slate-600 hover:text-[#006D44] font-bold text-sm group transition-all" aria-label="Knee Joint Degeneration">
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    Knee Joint Degeneration
                  </a>
                  <a href="/sciatica" className="flex items-center text-slate-600 hover:text-[#006D44] font-bold text-sm group transition-all" aria-label="Sciatica Solutions">
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    Sciatica Solutions
                  </a>
                  <a href="/spine-pain-treatment" className="flex items-center text-slate-600 hover:text-[#006D44] font-bold text-sm group transition-all" aria-label="Spinal Health Experts">
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    Spinal Health Experts
                  </a>
                </div>
              </div>
            </div>
          </aside>
          
          {/* Main Landing Page Content */}
          <main className="lg:flex-1 min-w-0">
            <React.Suspense fallback={<div className="h-96 animate-pulse bg-slate-50 rounded-[40px]" />}>
              <div id="overview" className="scroll-mt-32">
                <ScientificOverview diagramUrl={post.diagramUrl} isNested={true} />
              </div>
              
              <div id="research" className="scroll-mt-32">
                <NarrativeSection 
                  title={post.narrative?.title || "The Scientific Revolution in Pain Care"} 
                  content={post.narrative?.content || post.content} 
                  isNested={true}
                />
              </div>
              
              <div id="science" className="scroll-mt-32">
                <ScientificDifference doctorImageUrl={post.doctorImageUrl} isNested={true} />
              </div>
              
              <div id="proof" className="scroll-mt-32">
                <ProofSection patientImageUrl={post.patientImageUrl} isNested={true} />
              </div>
              
              <div id="comparison" className="scroll-mt-32">
                <ComparisonTable isNested={true} />
              </div>

              <div id="locations" className="scroll-mt-32">
                <LocationFinder isNested={true} />
              </div>

              <div id="faq" className="scroll-mt-32">
                <BlogFAQ faqs={post.faqs || []} isNested={true} />
              </div>
            </React.Suspense>
          </main>
        </div>
        
        <div className="bg-slate-50 py-24 border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Clinical Resource Directory</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-lg">Explore our comprehensive range of AI-diagnosed treatments for musculoskeletal conditions.</p>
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
    </div>
  );
}
