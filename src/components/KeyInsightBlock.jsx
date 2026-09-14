import React from 'react';

/**
 * Reusable KeyInsightBlock for condition and procedure pages.
 * Ensures consistent Answer-First extraction for AI search engines.
 */
export default function KeyInsightBlock({ answer }) {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 my-8 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-2">Key Clinical Insight</h3>
      <p className="text-gray-700 leading-relaxed">
        <strong>Quick Answer:</strong> {answer}
      </p>
    </div>
  );
}
