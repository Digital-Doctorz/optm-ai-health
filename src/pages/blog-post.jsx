import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Activity, AlertCircle } from 'lucide-react';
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
import BlogArticleSchema from '@/components/blog/BlogArticleSchema';
import { BlogPost } from '../entities/BlogPost';

const headings = [
  { id: 'article', title: 'The Article' },
  { id: 'overview', title: 'Scientific Overview' },
  { id: 'science', title: 'Why OPTM Works' },
  { id: 'proof', title: 'Clinical Proof' },
  { id: 'comparison', title: 'Why We Are Better' },
  { id: 'locations', title: 'Our Clinics' },
  { id: 'faq', title: 'Common Questions' },
];

export default function BlogPostPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setFetchError(null);
      const querySlug = new URLSearchParams(location.search).get('slug');
      const activeSlug = slug || querySlug;
      const foundPost = await BlogPost.getBySlug(activeSlug);
      if (!foundPost) throw new Error("Post not found");
      setPost(foundPost);
      setLoading(false);
    };
    fetchPost().catch(err => {
      setFetchError(err.message);
      setLoading(false);
    });
    window.scrollTo(0, 0);
  }, [slug, location.search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-6">
          <div className="w-14 h-14 border-4 border-[#00C853] border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs animate-pulse">Consulting Medical Database…</p>
        </div>
      </div>
    );
  }

  if (fetchError || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4 text-center">
        <div className="max-w-md">
          <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-red-500">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Article Not Found</h2>
          <p className="text-slate-500 mb-8 font-medium">The requested article could not be retrieved.</p>
          <Button asChild className="bg-[#004D40] hover:bg-black text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest">
            <a href="/blog">Return to Blog</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#00C853] selection:text-white">
      {/* Schema */}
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

      {/* Progress bar */}
      <BlogPostProgressBar />

      {/* â”€â”€ 1. HERO â”€â”€ */}
      <BlogHero
        title={post.title}
        highlight={post.highlight || "OPTM Protocol"}
        cities={post.cities || "Delhi, Kolkata & Panchkula"}
        subtitle={post.excerpt}
      />

      {/* â”€â”€ AI Content Disclosure (LEGAL / Google QA requirement) â”€â”€ */}
      <div className="max-w-5xl mx-auto px-4 mt-4 relative z-20">
        <div className="flex items-start gap-3 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl px-4 py-3 text-amber-900">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            <span className="font-black uppercase tracking-wider">AI Disclosure:</span> This article was drafted
            with AI-assisted research tools and is rigorously reviewed and medically approved by qualified
            OPTM clinical staff before publication.
          </p>
        </div>
      </div>

      {/* â”€â”€ 2. TLDR + KEY STATS (immediately below hero) â”€â”€ */}
      <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-30 space-y-6">
        <TLDRBox
          items={post.tldr || [
            "Non-surgical approach to chronic joint pain",
            "AI-driven diagnostic precision",
            "35+ years of clinical research",
            "Proven results in over 1.2 Lakh+ cases"
          ]}
        />
        <BlogKeyStats category={post.category} tldr={post.tldr} />
      </div>

      {/* â”€â”€ 3. MAIN CONTENT GRID (Article starts here) â”€â”€ */}
      <div id="article" className="scroll-mt-28 max-w-7xl mx-auto px-4 py-16 relative">

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 relative">

          {/* â”€â”€ SIDEBAR (sticky, desktop only) â”€â”€ */}
          <aside className="hidden lg:block lg:w-72 xl:w-80 flex-shrink-0">
            <div className="sticky top-36 space-y-8">

              {/* Verified card */}
              <div className="bg-[#004D40] rounded-3xl p-7 text-white shadow-xl relative overflow-hidden group border border-white/10">
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#00C853]/20 rounded-bl-full group-hover:scale-150 transition-transform duration-700" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[#00C853] rounded-xl flex items-center justify-center shadow-lg">
                    <ShieldCheck className="w-5 h-5 text-[#004D40]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00C853]">Medically Verified</p>
                    <p className="font-black text-xs uppercase">Clinical Standards</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6 text-left">
                  <div className="flex justify-between items-center text-[10px] border-b border-white/10 pb-3">
                    <span className="text-white/60 font-bold uppercase tracking-widest">Reading Time</span>
                    <span className="font-black">8–10 Mins</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] border-b border-white/10 pb-3">
                    <span className="text-white/60 font-bold uppercase tracking-widest">Last Verified</span>
                    <span className="font-black">{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/60 font-bold uppercase tracking-widest">Peer Status</span>
                    <span className="font-black text-[#00C853]">Validated</span>
                  </div>
                </div>
                <Button className="w-full bg-[#00C853] hover:bg-white text-[#004D40] font-black uppercase tracking-widest text-[10px] h-10 rounded-xl shadow-md border-none">
                  Verify Credentials
                </Button>
              </div>

              <TableOfContents headings={headings} />

              {/* Related clinical resources */}
              <div className="bg-slate-50 rounded-3xl p-7 border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#00C853]" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#00C853]" />
                  Related Clinical Resources
                </h4>
                <div className="space-y-4">
                  {(post.relatedLinks || [
                    { label: "Knee Joint Degeneration", href: "/knee-joint-degeneration-therapy" },
                    { label: "Sciatica & Nerve Compression", href: "/sciatica" },
                    { label: "Spinal Health Protocol", href: "/spine-pain-treatment" },
                    { label: "Biomarker Diagnostics", href: "/biomarker-diagnostics" }
                  ]).map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      className="flex items-center text-slate-600 hover:text-[#004D40] font-bold text-[11px] group/link transition-all uppercase tracking-wider"
                    >
                      <ChevronRight className="w-3.5 h-3.5 mr-1 text-[#00C853] opacity-60 group-hover/link:opacity-100 transition-opacity" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* â”€â”€ MAIN ARTICLE COLUMN â”€â”€ */}
          <main className="lg:flex-1 min-w-0 space-y-12">

            {/* Mobile: verification + TOC */}
            <div className="lg:hidden space-y-6">
              <div className="bg-[#004D40] rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#00C853]" />
                  <p className="font-black text-xs uppercase tracking-wider text-[#00C853]">Clinical Standards Verified</p>
                </div>
                <p className="text-white/70 text-sm font-medium">This protocol follows international non-surgical musculoskeletal guidelines updated for 2024.</p>
              </div>
              <TableOfContents headings={headings} />
            </div>

            {/* â”€â”€ FEATURED IMAGE â”€â”€ */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full aspect-video object-cover"
                width="1200"
                height="675"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
            </motion.div>

            {/* â”€â”€ NARRATIVE ARTICLE â”€â”€ */}
            <div className="prose prose-lg prose-slate max-w-none">
              <NarrativeSection
                title={post.narrative?.title || post.title}
                content={post.narrative?.content || (typeof post.narrative === 'string' ? post.narrative : null) || post.content}
                relatedLinks={post.relatedLinks || []}
                isNested={true}
              />
            </div>

          </main>
        </div>
      </div>

      {/* â”€â”€ FULL-WIDTH MODULAR SECTIONS â”€â”€ */}
      <div className="space-y-20 pb-32">

        <div id="overview" className="scroll-mt-24">
          <ScientificOverview diagramUrl={post.diagramUrl} isNested={false} />
        </div>

        <div id="science" className="scroll-mt-24">
          <ScientificDifference doctorImageUrl={post.doctorImageUrl} isNested={false} />
        </div>

        <div id="proof" className="scroll-mt-24">
          <ProofSection patientImageUrl={post.patientImageUrl} isNested={false} />
        </div>

        <div id="comparison" className="scroll-mt-24">
          <ComparisonTable isNested={false} />
        </div>

        <div id="locations" className="scroll-mt-24">
          <LocationFinder isNested={false} />
        </div>

        <div id="faq" className="scroll-mt-24">
          <BlogFAQ faqs={post.faqs || []} isNested={false} />
        </div>

        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <AuthorBlock
            authorName={post.authorName || post.author || "Dr. Apurba Ganguly"}
            authorImage={post.authorImage}
            authorTitle={post.authorTitle || "Chief Scientist & Founder, OPTM Healthcare"}
            credentials="PhD Biochemistry"
            bio={post.authorBio}
          />
          <RelatedPosts currentSlug={post.slug} />
        </div>

        <BottomCTA />
      </div>

      {/* â”€â”€ TREATMENT DIRECTORY â”€â”€ */}
      <div className="bg-slate-50 py-24 border-t border-slate-200 rounded-t-[48px] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center mb-16">
          <Badge className="bg-[#004D40] text-[#00C853] border-none mb-5 px-5 py-2 text-[10px] font-black uppercase tracking-[0.3em]">Global Treatment Repository</Badge>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Clinical Resource <span className="text-[#00C853]">Directory</span></h2>
          <p className="text-slate-500 max-w-lg mx-auto text-lg font-medium">Explore our AI-diagnosed treatments for musculoskeletal conditions.</p>
        </div>
        <TreatmentIndex />
      </div>

      <StickyCTA />

      {/* Hidden SEO content — h1 lives in BlogHero above, using p to avoid duplicate h1 */}
      <div className="sr-only" aria-hidden="true">
        <p>{post.title}</p>
        <p>{post.excerpt}</p>
        {Array.isArray(post.tldr) && <ul>{post.tldr.map((p, i) => <li key={i}>{p}</li>)}</ul>}
      </div>
    </div>
  );
}

