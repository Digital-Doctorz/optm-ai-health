import React from 'react';
import { Award, BookOpen, Users, Calendar } from 'lucide-react';

export default function BlogPostAuthorBlock({ 
  lastReviewed = new Date().toISOString().split('T')[0],
  nextReview 
}) {
  const nextReviewDate = nextReview || new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0];

  return (
    <div className="bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-green-600 p-6 rounded-lg mb-8">
      <div className="flex items-start gap-4">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
          alt="Dr. Apurba Ganguly — Chief Scientist & Founder, OPTM Healthcare"
          width="80"
          height="80"
          className="w-20 h-20 rounded-full object-cover border-2 border-green-600"
          loading="lazy"
          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">Dr. Apurba Ganguly, PhD Biochemistry</h3>
          <p className="text-sm text-gray-600 mb-3">Chief Scientist & Founder, OPTM Healthcare</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <div className="flex items-center text-gray-700">
              <Award className="w-4 h-4 mr-2 text-green-600" />
              <span>35+ years pain research</span>
            </div>
            <div className="flex items-center text-gray-700">
              <BookOpen className="w-4 h-4 mr-2 text-green-600" />
              <span>120+ published studies</span>
            </div>
            <div className="flex items-center text-gray-700">
              <Users className="w-4 h-4 mr-2 text-green-600" />
              <span>100,000+ patients treated</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1 text-gray-500" />
                <span>Last medically reviewed: {lastReviewed}</span>
              </div>
              <div className="flex items-center">
                <span>Next review: {nextReviewDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}