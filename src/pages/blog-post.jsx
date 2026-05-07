import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '@/entities/BlogPost';
import { Calendar, User, ArrowLeft, Clock, CheckCircle2, Download, Phone, CalendarDays, BookOpen, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { generateBlogPostSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/components/blog/BlogPostSEO';

// Table of Contents Component
const TableOfContents = ({ content }) => {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    if (!content) return;
    // Simple regex to extract ## and ### headings
    const lines = content.split('\n');
    const extractedHeadings = lines
      .filter(line => line.startsWith('## '))
      .map(line => ({
        id: line.replace('## ', '').toLowerCase().replace(/\s+/g, '-'),
        text: line.replace('## ', ''),
        level: 2
      }));
    setHeadings(extractedHeadings);
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <nav className="bg-green-50/50 rounded-xl p-6 border border-green-100 shadow-sm">
      <h4 className="text-sm font-bold text-green-800 uppercase tracking-wider mb-4 flex items-center">
        <BookOpen className="w-4 h-4 mr-2" /> Table of Contents
      </h4>
      <ul className="space-y-3">
        {headings.map((heading, index) => (
          <li key={index}>
            <a 
              href={`#${heading.id}`}
              className="text-gray-600 hover:text-green-700 text-sm transition-colors flex items-start group"
            >
              <span className="text-green-300 mr-2 group-hover:text-green-500 font-mono">{index + 1}.</span>
              <span className="leading-tight">{heading.text}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-4 border-t border-green-100">
        <a 
          href="/blog" 
          className="text-xs font-semibold text-green-700 hover:text-green-900 flex items-center"
        >
          <ArrowLeft className="w-3 h-3 mr-1" /> BACK TO BLOG
        </a>
      </div>
    </nav>
  );
};

// Download Guide Form Component
const DownloadGuideForm = () => {
  return (
    <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      <div className="relative z-10 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
          <Download className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold mb-3">Download Complete Guide (FREE)</h3>
        <p className="text-green-100 mb-8 max-w-lg mx-auto">
          Get the exact 42-day protocol we use to help patients avoid surgery. We'll send it directly to your email.
        </p>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Input placeholder="Full Name" className="bg-white/10 border-white/20 text-white placeholder:text-green-200 focus:bg-white/20" />
          <Input placeholder="Email Address" className="bg-white/10 border-white/20 text-white placeholder:text-green-200 focus:bg-white/20" />
          <Input placeholder="Phone Number" className="bg-white/10 border-white/20 text-white placeholder:text-green-200 focus:bg-white/20" />
          <Input placeholder="City/Pin Code" className="bg-white/10 border-white/20 text-white placeholder:text-green-200 focus:bg-white/20" />
          <Button className="md:col-span-2 bg-white text-green-700 hover:bg-green-50 font-bold py-6 text-lg">
            Download Complete Guide (FREE)
          </Button>
        </form>
        <p className="text-xs text-green-200/60 mt-4 italic">
          We respect your privacy. No spam, just medical insights.
        </p>
      </div>
    </div>
  );
};

// Next Steps CTA Component
const NextStepsCTA = () => {
  return (
    <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[100px]"></div>
      <div className="text-center mb-10">
        <h3 className="text-2xl md:text-4xl font-extrabold mb-4">Your Next Step (If You're Serious)</h3>
        <p className="text-slate-400 text-lg">Stop waiting for the pain to get worse. Start your recovery journey today.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Call Action */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-green-500/50 transition-all group">
          <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Phone className="w-6 h-6 text-green-500" />
          </div>
          <h4 className="text-xl font-bold mb-2">Call Action</h4>
          <p className="text-slate-400 text-sm mb-6">Speak with our medical counselors to find the right clinic for you.</p>
          <Button className="w-full bg-green-600 hover:bg-green-700 font-bold uppercase tracking-wide py-5">
            +91 9876543210
          </Button>
        </div>

        {/* Book Assessment */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <CalendarDays className="w-6 h-6 text-blue-500" />
          </div>
          <h4 className="text-xl font-bold mb-2">Book Assessment</h4>
          <p className="text-slate-400 text-sm mb-6">Schedule your ₹990 AI-powered diagnostic assessment today.</p>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold uppercase tracking-wide py-5">
            Book Assessment
          </Button>
        </div>

        {/* Get Free Guide */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-purple-500/50 transition-all group">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Download className="w-6 h-6 text-purple-500" />
          </div>
          <h4 className="text-xl font-bold mb-2">Get Free Guide</h4>
          <p className="text-slate-400 text-sm mb-6">Download our comprehensive guide to non-surgical recovery.</p>
          <Button className="w-full bg-purple-600 hover:bg-purple-700 font-bold uppercase tracking-wide py-5">
            Download PDF
          </Button>
        </div>
      </div>

      <div className="mt-12 text-center pt-8 border-t border-slate-800">
        <p className="text-slate-500 text-sm italic">
          Join 100,000+ patients who took their life back from chronic pain.
        </p>
      </div>
    </div>
  );
};

export default function BlogPostPage() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [readTime, setReadTime] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const slug = params.get('slug');
    
    if (!slug) {
      setLoading(false);
      return;
    }

    const fetchPost = async () => {
      try {
        const fetchedPost = await BlogPost.getBySlug(slug);
        setPost(fetchedPost);
        
        if (fetchedPost) {
          const wordCount = fetchedPost.content ? fetchedPost.content.split(/\s+/).length : 0;
          const minutes = Math.max(1, Math.ceil(wordCount / 200));
          setReadTime(`${minutes} min read`);
          
          document.title = `${fetchedPost.title} | OPTM Healthcare`;
          
          const blogPostSchema = generateBlogPostSchema(fetchedPost);
          updateOrCreateScript('blog-post-schema', blogPostSchema);

          if (fetchedPost.faqs && fetchedPost.faqs.length > 0) {
            const faqSchema = generateFAQSchema(fetchedPost.faqs);
            updateOrCreateScript('faq-schema', faqSchema);
          }
        }
      } catch (error) {
        console.error("[BlogPostPage] Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [location.search]);

  const updateOrCreateScript = (id, data) => {
    let script = document.querySelector(`#${id}`);
    if (!script) {
      script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><h2 className="text-2xl font-bold mb-4">Post Not Found</h2><Button onClick={() => window.location.href = '/blog'}>Back to Blog</Button></div></div>;

  return (
    <div className="min-h-screen bg-slate-50/30">
      {/* Article Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Sidebar (Sticky) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 space-y-8">
              <TableOfContents content={post.content} />
              
              {/* Sidebar Mini CTA */}
              <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <h5 className="font-bold text-gray-900 mb-3">Need Help?</h5>
                <p className="text-gray-500 text-sm mb-4">Get a free consultation with our medical team.</p>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-5">
                  Chat Now
                </Button>
              </div>
            </div>
          </aside>

          {/* Right Column: Content */}
          <main className="lg:col-span-9 max-w-4xl mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Featured Image - Hero Style */}
              {post.featuredImage && (
                <div className="mb-10 rounded-3xl overflow-hidden shadow-2xl shadow-green-900/10 ring-1 ring-slate-200">
                  <img 
                    src={post.featuredImage} 
                    alt={post.title}
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              )}

              {/* Category & Breadcrumbs */}
              <div className="flex items-center gap-3 mb-6">
                <Badge className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {post.category || 'Pain Management'}
                </Badge>
                <div className="h-4 w-[1px] bg-slate-200"></div>
                <span className="text-gray-400 text-xs font-medium uppercase tracking-widest">{readTime}</span>
              </div>

              {/* Title Header */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-[1.1]">
                {post.title}
              </h1>

              {/* Excerpt / Subtitle */}
              <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed mb-10 border-l-4 border-green-500 pl-6">
                {post.excerpt}
              </p>

              {/* Author Card (Premium) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 mb-12 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
                
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full ring-4 ring-green-100 p-1 flex-shrink-0">
                  <img 
                    src={post.authorImage || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80'} 
                    alt={post.author}
                    className="w-full h-full rounded-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 w-8 h-8 bg-green-600 rounded-full border-4 border-white flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="relative flex-grow text-center md:text-left">
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{post.authorName || post.author}</h3>
                  <p className="text-green-700 font-bold text-sm mb-4 uppercase tracking-wide">{post.authorTitle || 'Chief Medical Officer'}</p>
                  
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Badge variant="secondary" className="bg-slate-100">🎓 {post.researchYears || '35+'} yrs research</Badge></span>
                    <span className="flex items-center gap-1"><Badge variant="secondary" className="bg-slate-100">📋 {post.publishedStudies || '120+'} studies</Badge></span>
                    <span className="flex items-center gap-1"><Badge variant="secondary" className="bg-slate-100">✅ verified expert</Badge></span>
                  </div>
                </div>

                <div className="relative pt-6 md:pt-0 md:pl-8 md:border-l border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-tighter w-full md:w-auto">
                  <div className="mb-2">Last reviewed: <span className="text-slate-900">{post.lastReviewed || 'Jan 2026'}</span></div>
                  <div>Next review: <span className="text-slate-900">{post.nextReview || 'Nov 2026'}</span></div>
                </div>
              </div>

              {/* TL;DR Box */}
              {post.tldr && (
                <div className="bg-green-50/50 rounded-3xl p-8 mb-16 border-2 border-green-200/50 relative">
                  <div className="absolute -top-5 left-8 bg-green-600 text-white px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-lg shadow-green-600/30">
                    TL;DR Summary
                  </div>
                  <div className="space-y-4 mt-2">
                    {Array.isArray(post.tldr) ? post.tldr.map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-slate-700 font-medium text-lg">{item}</p>
                      </div>
                    )) : (
                      <p className="text-slate-700 font-medium text-lg">{post.tldr}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Main Article Content */}
              <div className="prose prose-slate prose-lg md:prose-xl max-w-none 
                prose-headings:text-slate-900 prose-headings:font-black
                prose-h2:text-3xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-4 prose-h2:mt-16
                prose-p:text-slate-600 prose-p:leading-relaxed
                prose-strong:text-slate-900 prose-strong:font-bold
                prose-a:text-green-600 prose-a:font-bold prose-a:no-underline hover:prose-a:underline
                prose-li:text-slate-600
                prose-img:rounded-3xl prose-img:shadow-xl
              ">
                <ReactMarkdown
                  components={{
                    h2: ({node, ...props}) => <h2 id={props.children.toString().toLowerCase().replace(/\s+/g, '-')} {...props} />
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>

              {/* Key Takeaways Box (From Screenshot) */}
              {post.keyTakeaways && (
                <div className="bg-slate-900 rounded-3xl p-8 md:p-12 my-16 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[100px]"></div>
                  <h3 className="text-2xl font-black mb-8 flex items-center">
                    <CheckCircle2 className="w-8 h-8 text-green-500 mr-4" /> Key Takeaways
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    {post.keyTakeaways.map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        </div>
                        <p className="text-slate-300 font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Download Guide Form Section */}
              <div className="my-20">
                <DownloadGuideForm />
              </div>

              {/* FAQ Section */}
              {post.faqs && post.faqs.length > 0 && (
                <div className="my-20 p-10 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
                  <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center">
                    <span className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                      <BookOpen className="w-6 h-6 text-green-600" />
                    </span>
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {post.faqs.map((faq, index) => (
                      <details key={index} className="group bg-slate-50/50 rounded-2xl border border-transparent hover:border-green-200 transition-all">
                        <summary className="p-6 font-bold text-xl text-slate-800 cursor-pointer flex items-center justify-between list-none">
                          {faq.question}
                          <ChevronRight className="w-5 h-5 text-slate-400 group-open:rotate-90 transition-transform" />
                        </summary>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed text-lg animate-in fade-in slide-in-from-top-2 duration-300">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom CTA: Your Next Step */}
              <div className="mt-20">
                <NextStepsCTA />
              </div>

            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
