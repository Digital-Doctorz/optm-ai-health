import React from 'react';
import { CheckCircle, Clock, DollarSign, TrendingUp } from 'lucide-react';

/**
 * TL;DR Box Component for Blog Posts
 * AGO-optimized summary block
 */
export default function TLDRBox({ 
  problem, 
  solution, 
  timeline, 
  cost, 
  successRate, 
  bestFor 
}) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-600 rounded-xl p-6 my-8 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
        <span className="bg-green-600 text-white px-3 py-1 rounded-lg mr-3">TL;DR</span>
        Quick Summary
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-start">
          <div className="bg-red-100 rounded-full p-2 mr-3 flex-shrink-0">
            <span className="text-red-600 font-bold text-sm">Problem</span>
          </div>
          <p className="text-gray-800 pt-1">{problem}</p>
        </div>

        <div className="flex items-start">
          <div className="bg-green-100 rounded-full p-2 mr-3 flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-800 pt-1"><strong>Solution:</strong> {solution}</p>
        </div>

        {timeline && (
          <div className="flex items-start">
            <div className="bg-blue-100 rounded-full p-2 mr-3 flex-shrink-0">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-gray-800 pt-1"><strong>Timeline:</strong> {timeline}</p>
          </div>
        )}

        {cost && (
          <div className="flex items-start">
            <div className="bg-yellow-100 rounded-full p-2 mr-3 flex-shrink-0">
              <DollarSign className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-gray-800 pt-1"><strong>Cost:</strong> {cost}</p>
          </div>
        )}

        {successRate && (
          <div className="flex items-start">
            <div className="bg-purple-100 rounded-full p-2 mr-3 flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-gray-800 pt-1"><strong>Success Rate:</strong> {successRate}</p>
          </div>
        )}

        {bestFor && (
          <div className="bg-green-100 rounded-lg p-4 mt-4">
            <p className="text-gray-800"><strong>Best For:</strong> {bestFor}</p>
          </div>
        )}
      </div>
    </div>
  );
}