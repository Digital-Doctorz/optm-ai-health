import React from 'react';
import { ShieldCheck, Calendar, RefreshCw } from 'lucide-react';

const DR_GANGULY_IMAGE = "https://media.base44.com/images/public/6894ab36c7e29d8ce11389cf/32a54df26_image.png";

const isValidDate = (d) => d && !isNaN(new Date(d).getTime());
const formatDate = (d) => {
  if (!isValidDate(d)) return 'Date unavailable';
  return new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
};

/**
 * Medical Author Byline Component - YMYL E-E-A-T Compliance
 * Displays medical credentials, review status, and content freshness
 */
export default function MedicalAuthorByline({ 
  author = "OPTM Healthcare Medical Team",
  reviewedBy = "Dr. Apurba Ganguly, PhD Biochemistry",
  lastUpdated = "2025-01-30",
  nextReviewDue = "2025-04-30",
  readTime = "5 min"
}) {
  const lastUpdateDate = isValidDate(lastUpdated) ? new Date(lastUpdated) : new Date();
  const reviewDueDate = isValidDate(nextReviewDue) ? new Date(nextReviewDue) : new Date();
  const today = new Date();
  
  // Calculate freshness indicator
  const daysSinceUpdate = Math.floor((today - lastUpdateDate) / (1000 * 60 * 60 * 24));
  const freshnessStatus = daysSinceUpdate <= 30 ? 'recent' : daysSinceUpdate <= 90 ? 'current' : 'review-due';
  
  const freshnessColors = {
    'recent': 'bg-green-50 border-green-200 text-green-800',
    'current': 'bg-blue-50 border-blue-200 text-blue-800',
    'review-due': 'bg-yellow-50 border-yellow-200 text-yellow-800'
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 mb-8">
      {/* Medical Authority Header */}
      <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
        <div className="flex-1 min-w-[250px]">
          <div className="flex items-center mb-2">
            <span className="text-sm text-gray-600 font-medium">✍️ Written by:</span>
          </div>
          <p className="text-gray-900 font-semibold ml-7">{author}</p>
        </div>

        <div className={`px-4 py-2 rounded-full text-xs font-bold ${freshnessColors[freshnessStatus]}`}>
          {readTime} read
        </div>
      </div>

      {/* Medical Reviewer Credentials */}
      <div className="bg-white rounded-lg p-4 border border-blue-100 mb-4">
        <div className="flex items-start">
          <img
            src={DR_GANGULY_IMAGE}
            alt="Dr. Apurba Ganguly"
            className="w-12 h-12 rounded-full object-cover object-top mr-3 flex-shrink-0 border-2 border-green-200"
          />
          <div>
            <div className="flex items-center gap-1 mb-0.5">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <p className="text-sm text-gray-600 font-medium">Medically Reviewed by:</p>
            </div>
            <p className="text-gray-900 font-semibold">{reviewedBy}</p>
            <p className="text-xs text-gray-500 mt-1">
              EMA Rose of Paracelsus Award Recipient | 120+ Published Studies | 45+ Years Research
            </p>
          </div>
        </div>
      </div>

      {/* Content Freshness Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center text-sm">
          <Calendar className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-gray-600">Last Updated:</span>
          <span className="font-semibold text-gray-900 ml-2">
            {formatDate(lastUpdated)}
          </span>
        </div>

        <div className="flex items-center text-sm">
          <RefreshCw className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-gray-600">Next Review Due:</span>
          <span className="font-semibold text-gray-900 ml-2">
            {formatDate(nextReviewDue)}
          </span>
        </div>
      </div>

      {/* Medical Content Disclaimer */}
      <div className="mt-4 pt-4 border-t border-blue-100">
        <p className="text-xs text-gray-600 leading-relaxed">
          <strong className="text-gray-700">Medical Disclaimer:</strong> This content is for educational purposes only and does not constitute medical advice. Treatment outcomes vary. Consultation with a qualified healthcare provider required for personal diagnosis and treatment protocols.
        </p>
      </div>

      {/* Regulatory Compliance Badge */}
      <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center text-xs text-gray-600">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Ministry of AYUSH Accredited Alternative Medicine
        </div>
        <div className="text-xs text-gray-500">
          Content follows 90-day evidence review cycle
        </div>
      </div>
    </div>
  );
}