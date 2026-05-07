import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { SmartLink, keywordUrls } from './InternalLinkingHelper';

export default function RelatedLinksSection({ currentPage, location = "" }) {
  // Get related links based on current page and location
  const getRelatedLinks = () => {
    const allLinks = Object.entries(keywordUrls);
    
    if (location) {
      // Filter links by location
      return allLinks
        .filter(([keyword, url]) => keyword.toLowerCase().includes(location.toLowerCase()))
        .slice(0, 6);
    }
    
    // General related links
    return [
      ["AI-Powered Pain Management", "/ai-powered-pain-management"],
      ["Natural Pain Relief", "/natural-pain-relief"],
      ["Non-Surgical Pain Management", "/non-surgical-pain-management"],
      ["Chronic Pain Treatment", "/chronic-pain-treatment"],
      ["Biomarker Diagnostics", "/biomarker-diagnostics"],
      ["Pain Management Solutions", "/Pain-Management-Solutions"]
    ];
  };

  const relatedLinks = getRelatedLinks();

  return (
    <section className="py-12 bg-gradient-to-r from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Related Pain Management Services
            {location && (
              <span className="text-green-700"> in {location}</span>
            )}
          </h3>
          <p className="text-gray-600">
            Explore our comprehensive range of specialized treatments and services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedLinks.map(([keyword, url], index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SmartLink
                keyword={keyword}
                className="block bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-green-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{keyword}</h4>
                    {location && (
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>Available in {location}</span>
                      </div>
                    )}
                  </div>
                  <ArrowRight className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </SmartLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}