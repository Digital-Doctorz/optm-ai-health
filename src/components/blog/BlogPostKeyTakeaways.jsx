import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function BlogPostKeyTakeaways({ takeaways }) {
  return (
    <section className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-600 rounded-xl p-6 md:p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
        <CheckCircle2 className="w-8 h-8 mr-3 text-green-600" />
        Key Takeaways
      </h2>
      <ul className="space-y-3">
        {takeaways.map((takeaway, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle2 className="w-5 h-5 mr-3 mt-0.5 text-green-600 flex-shrink-0" />
            <span className="text-gray-700 leading-relaxed">{takeaway}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}