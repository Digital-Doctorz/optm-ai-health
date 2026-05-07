import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '@/entities/BlogPost';
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { generateBlogPostSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/components/blog/BlogPostSEO';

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
          // Calculate read time
          const wordCount = fetchedPost.content ? fetchedPost.content.split(/\s+/).length : 0;
          const minutes = Math.max(1, Math.ceil(wordCount / 200));
          setReadTime(`${minutes} min read`);
          
          // Update page title
          document.title = `${fetchedPost.title} | OPTM Healthcare - Avoid Surgery with Natural Healing`;
          
          // Update meta description
          const metaDescription = document.querySelector('meta[name="description"]');
          if (metaDescription && fetchedPost.excerpt) {
            metaDescription.setAttribute("content", fetchedPost.excerpt);
          }

          // Update OG tags
          const ogTitle = document.querySelector('meta[property="og:title"]');
          if (ogTitle) ogTitle.setAttribute("content", fetchedPost.title);
          
          const ogDesc = document.querySelector('meta[property="og:description"]');
          if (ogDesc && fetchedPost.excerpt) ogDesc.setAttribute("content", fetchedPost.excerpt);
          
          const ogUrl = document.querySelector('meta[property="og:url"]');
          if (ogUrl) ogUrl.setAttribute("content", `https://optmhealthcare.com/blog-post?slug=${slug}`);

          // Canonical URL
          const canonical = document.querySelector('link[rel="canonical"]');
          if (canonical) canonical.setAttribute("href", `https://optmhealthcare.com/blog-post?slug=${slug}`);

          // JSON-LD: BlogPosting schema
          const blogPostSchema = generateBlogPostSchema(fetchedPost);
          updateOrCreateScript('blog-post-schema', blogPostSchema);

          // JSON-LD: FAQ schema
          if (fetchedPost.faqs && fetchedPost.faqs.length > 0) {
            const faqSchema = generateFAQSchema(fetchedPost.faqs);
            updateOrCreateScript('faq-schema', faqSchema);
          }

          // JSON-LD: BreadcrumbList schema
          const breadcrumbSchema = generateBreadcrumbSchema(fetchedPost.title);
          updateOrCreateScript('breadcrumb-schema', breadcrumbSchema);

          // Update SEO snapshot for crawlers
          updateSeoSnapshot(fetchedPost);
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
      script.setAttribute('data-seo-source', 'builder');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  };

  const updateSeoSnapshot = (post) => {
    const snapshot = document.querySelector('#seo-snapshot');
    if (snapshot) {
      snapshot.innerHTML = `
        <h1>${post.title}</h1>
        <p>${post.excerpt || ''}</p>
        <nav aria-label="Pages">
          <h2>Pages</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/blog-post?slug=${post.slug}">${post.title}</a></li>
          </ul>
        </nav>
        <section aria-label="Data">
          <h2>Data types</h2>
          <ul>
            <li>Appointment</li>
            <li>BlogPost</li>
          </ul>
        </section>
      `;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="ml-4 text-gray-600">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h2>
          <Button onClick={() => window.location.href = '/blog'}>Back to Blog</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={() => window.location.href = '/blog'}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </button>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Category Badge */}
          <div className="mb-6">
            <Badge variant="outline" className="text-green-700 border-green-300 font-medium">
              {post.category}
            </Badge>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6 md:mb-8">
              {post.excerpt}
            </p>
          )}

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-500 mb-8 md:mb-10">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2 text-gray-400" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-gray-400" />
              <span>{format(new Date(post.publicationDate), 'MMMM dd, yyyy')}</span>
            </div>
            {readTime && (
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-gray-400" />
                <span>{readTime}</span>
              </div>
            )}
          </div>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="mb-8 md:mb-12 rounded-xl md:rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={post.featuredImage} 
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Author Box */}
          <div className="bg-green-50 rounded-xl md:rounded-2xl p-6 md:p-8 mb-8 md:mb-12 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            {/* Author Photo */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
              {post.authorImage ? (
                <img 
                  src={post.authorImage} 
                  alt={post.authorName || post.author}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-green-100">
                  <User className="w-8 h-8 md:w-10 md:h-10 text-green-600" />
                </div>
              )}
            </div>

            {/* Author Info */}
            <div className="flex-grow">
              <h3 className="font-bold text-gray-900 text-base md:text-lg">
                {post.authorName || 'Dr. Apurba Ganguly, PhD Biochemistry'}
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-2">
                {post.authorTitle || 'Chief Scientist & Founder, OPTM Healthcare'}
              </p>
              <div className="flex flex-wrap gap-3 md:gap-4 text-xs md:text-sm text-gray-500">
                <span className="flex items-center">
                  <span className="mr-1">🎓</span> {post.researchYears || '35+'} years pain research
                </span>
                <span className="flex items-center">
                  <span className="mr-1">📋</span> {post.publishedStudies || '120+'} published studies
                </span>
                <span className="flex items-center">
                  <span className="mr-1">👥</span> {post.patientsTreated || '100,000+'} patients treated
                </span>
              </div>
            </div>

            {/* Review Dates */}
            <div className="text-xs text-gray-400 text-left md:text-right flex-shrink-0">
              <div className="flex items-center mb-1">
                <Calendar className="w-3 h-3 mr-1" />
                Last reviewed: {post.lastReviewed || format(new Date(post.publicationDate), 'yyyy-MM-dd')}
              </div>
              <div className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                Next review: {post.nextReview || format(new Date(new Date().setMonth(new Date().getMonth() + 10)), 'yyyy-MM-dd')}
              </div>
            </div>
          </div>

          {/* TL;DR Section */}
          {post.tldr && (
            <div className="border-2 border-green-300 rounded-xl md:rounded-2xl p-6 md:p-8 mb-8 md:mb-12 bg-green-50">
              <div className="flex items-start">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mr-3 md:mr-4">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg md:text-xl">TL;DR</h3>
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">{post.tldr}</p>
                </div>
              </div>
            </div>
          )}

          {/* Article Content */}
          <div className="prose prose-lg md:prose-xl max-w-none prose-green prose-img:rounded-xl">
            {post.content ? (
              <ReactMarkdown>{post.content}</ReactMarkdown>
            ) : (
              <p className="text-gray-500 italic">Content coming soon...</p>
            )}
          </div>

          {/* FAQ Section */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-12 md:mt-16 p-6 md:p-10 bg-gray-50 rounded-xl md:rounded-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {post.faqs.map((faq, index) => (
                  <details key={index} className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                    <summary className="font-semibold text-lg md:text-xl text-gray-900 cursor-pointer hover:text-green-700 transition-colors">
                      {faq.question}
                    </summary>
                    <p className="mt-3 md:mt-4 text-gray-700 leading-relaxed text-sm md:text-base">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-12 md:mt-16 p-8 md:p-12 bg-green-700 rounded-xl md:rounded-2xl text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Avoid Surgery - Book Your Non-Surgical Assessment Today
            </h3>
            <p className="text-green-100 mb-6 md:mb-8 text-sm md:text-base">
              Join 100,000+ patients who avoided surgery with OPTM Protocol
            </p>
            <Button 
              size="lg" 
              className="bg-white text-green-700 hover:bg-green-50 font-semibold px-8 py-3 text-base"
              onClick={() => window.location.href = '/#book-appointment'}
            >
              Book ₹990 Assessment
            </Button>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
