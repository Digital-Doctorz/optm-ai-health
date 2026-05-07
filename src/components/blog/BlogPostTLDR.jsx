import React from 'react';
import { Clock, CheckCircle2, DollarSign, TrendingUp } from 'lucide-react';

export default function BlogPostTLDR({ 
  title, 
  problem, 
  timeline, 
  cost, 
  successRate, 
  bestFor 
}) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-600 rounded-xl p-6 mb-8 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
        <CheckCircle2 className="w-6 h-6 mr-2 text-green-600" />
        TL;DR: {title}
      </h2>
      <div className="space-y-3 text-gray-700">
        <div className="flex items-start">
          <span className="font-semibold mr-2">•</span>
          <div>
            <span className="font-semibold">Problem:</span> {problem}
          </div>
        </div>
        <div className="flex items-start">
          <span className="font-semibold mr-2">•</span>
          <div>
            <span className="font-semibold">Solution:</span> AI-powered diagnosis + natural phytotherapy
          </div>
        </div>
        <div className="flex items-start">
          <Clock className="w-5 h-5 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
          <div>
            <span className="font-semibold">Timeline:</span> {timeline}
          </div>
        </div>
        <div className="flex items-start">
          <DollarSign className="w-5 h-5 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
          <div>
            <span className="font-semibold">Cost:</span> {cost}
          </div>
        </div>
        <div className="flex items-start">
          <TrendingUp className="w-5 h-5 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
          <div>
            <span className="font-semibold">Success Rate:</span> {successRate}
          </div>
        </div>
        <div className="flex items-start">
          <span className="font-semibold mr-2">•</span>
          <div>
            <span className="font-semibold">Best For:</span> {bestFor}
          </div>
        </div>
      </div>
    </div>
  );
}