import React from 'react';
import { Calendar, Award, Users } from 'lucide-react';

const isValidDate = (d) => d && !isNaN(new Date(d).getTime());

const formatDate = (d) => {
  if (!isValidDate(d)) return null;
  return new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};

/**
 * Medical Authority Block for Blog Posts
 * E-E-A-T compliance
 */
export default function AuthorBlock({ 
  authorName = "Dr. Apurba Ganguly",
  credentials = "PhD Biochemistry",
  title = "Chief Scientist & Founder, OPTM Healthcare",
  experience = "35+ years pain research",
  studies = "120+ published studies",
  patientsHelpedCount = "100,000+ patients treated",
  datePublished,
  lastReviewed,
  nextReview
}) {
  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-600 rounded-lg p-6 my-8">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">{authorName.charAt(0)}</span>
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">Written by: {authorName}</h3>
          <p className="text-gray-700 font-medium mb-2">{credentials}</p>
          <p className="text-gray-600 mb-3">{title}</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <Award className="w-4 h-4 mr-1 text-green-600" />
              <span>{experience}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 text-green-600" />
              <span>{studies}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1 text-green-600" />
              <span>{patientsHelpedCount}</span>
            </div>
          </div>

          {(isValidDate(datePublished) || isValidDate(lastReviewed)) && (
            <div className="text-xs text-gray-500 border-t pt-3">
              {formatDate(datePublished) && <p>Published: {formatDate(datePublished)}</p>}
              {formatDate(lastReviewed) && <p>Last medically reviewed: {formatDate(lastReviewed)}</p>}
              {formatDate(nextReview) && <p>Next review: {formatDate(nextReview)}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}