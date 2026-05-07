import React from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * Key Takeaways Component
 * AGO-optimized summary block
 */
export default function KeyTakeaways({ takeaways = [] }) {
  if (!takeaways || takeaways.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-600 rounded-xl p-6 md:p-8 my-8">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center">
        <span className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center mr-3">
          <CheckCircle2 className="w-6 h-6" />
        </span>
        Key Takeaways
      </h2>
      
      <ul className="space-y-4">
        {takeaways.map((takeaway, index) => (
          <li key={index} className="flex items-start">
            <div className="flex-shrink-0 mt-1">
              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
            </div>
            <p className="ml-4 text-gray-800 leading-relaxed text-lg">
              {takeaway}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}