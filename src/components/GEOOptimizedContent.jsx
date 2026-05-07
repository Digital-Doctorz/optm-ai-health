import React from "react";
import { motion } from "framer-motion";
import { Brain, FileText, Search, Target, CheckCircle } from "lucide-react";

export default function GEOOptimizedContent() {
  const geoFeatures = [
    {
      icon: Brain,
      title: "AI-Searchable Knowledge Base",
      description: "Transform content into structured, citation-friendly formats that AI platforms can easily reference and quote",
      benefits: ["Higher AI citation rates", "Improved semantic understanding", "Enhanced topic authority"]
    },
    {
      icon: FileText,
      title: "Schema Markup Integration",
      description: "Automated generation of FAQPage, HowTo, and Article schema for maximum search visibility",
      benefits: ["Rich snippets in search", "Better SERP features", "Enhanced crawlability"]
    },
    {
      icon: Search,
      title: "Dual SEO + GEO Optimization",
      description: "Content optimized for both traditional search engines and generative AI platforms",
      benefits: ["Google ranking boost", "AI platform visibility", "Future-proof content strategy"]
    },
    {
      icon: Target,
      title: "LLMS.txt Integration",
      description: "Special instructions for AI crawlers to prioritize and understand your content hierarchy",
      benefits: ["AI crawler guidance", "Priority content indexing", "Structured data delivery"]
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-green-100 rounded-full text-blue-800 text-sm font-bold mb-6"
          >
            🤖 Next-Generation Content Optimization
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              GEO Framework Implementation
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Transform your pain management content into AI-searchable knowledge bases optimized for both traditional SEO and Generative Engine Optimization (GEO)
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {geoFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Implementation Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-green-600/20"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
              Ready-to-Implement GEO Template
            </h3>
            
            <div className="bg-black/30 rounded-2xl p-6 font-mono text-sm overflow-x-auto">
              <div className="text-green-400 mb-2">// Base44 AI Optimization Prompt Template</div>
              <div className="text-blue-300">
                {`> **Objective:** Transform OPTM Healthcare content into structured, 
AI-searchable knowledge base for maximum SEO + GEO visibility.

**Requirements:**
1. Remove filler, rewrite for clarity and authority
2. Structure with H2/H3 headings, bullet points, numbered lists
3. SEO: Short paragraphs, <20 word sentences, keyword-rich subheadings
4. GEO: Citation-friendly formats, definitions, statistics, data tables
5. Generate Schema markup (FAQPage, HowTo, Article)
6. Create LLMS.txt instructions for AI crawlers
7. Output: HTML/Markdown with embedded schema

**Input:** [Your OPTM Healthcare content here]
**Output:** Fully optimized, indexable knowledge base`}
              </div>
            </div>
            
            <div className="text-center mt-8">
              <p className="text-blue-200 mb-6">
                This template can be applied to any OPTM Healthcare content - from treatment explanations to patient testimonials
              </p>
              
              <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl">
                Implement GEO Framework Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Schema Markup for this page */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "GEO Framework Implementation for Healthcare Content Optimization",
          "description": "Transform healthcare content into AI-searchable knowledge bases optimized for both SEO and Generative Engine Optimization (GEO)",
          "author": {
            "@type": "Organization",
            "name": "OPTM Healthcare"
          },
          "publisher": {
            "@type": "Organization",
            "name": "OPTM Healthcare",
            "logo": {
              "@type": "ImageObject",
              "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.optmhealthcare.com/geo-framework"
          }
        })}
      </script>
    </section>
  );
}