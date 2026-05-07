import React from 'react';
import { ShieldCheck, UserCheck } from 'lucide-react';

export default function MedicallyReviewedBy({ 
  reviewerName = "Dr. Apurba Ganguly", 
  reviewerTitle = "Chief Scientist, PhD in Pain Management",
  reviewDate,
  authorName = "OPTM Editorial Team" 
}) {
  const currentDate = new Date().toISOString().split('T')[0];
  const dateToDisplay = reviewDate || currentDate;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs sm:text-sm text-gray-500 mt-8 pt-6 border-t border-gray-100 bg-gray-50/50 p-4 rounded-lg">
      <div className="flex items-center gap-2">
        <UserCheck className="w-4 h-4 text-gray-400" />
        <span>
          Authored by <span className="font-semibold text-gray-700">{authorName}</span>
        </span>
      </div>
      <div className="hidden sm:block text-gray-300">|</div>
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-green-600" />
        <span>
          Medically Reviewed by <span className="font-semibold text-gray-700">{reviewerName}</span>
          <span className="hidden md:inline text-gray-400 ml-1">({reviewerTitle})</span>
        </span>
      </div>
      <div className="hidden sm:block text-gray-300">|</div>
      <div>
        Updated: <time dateTime={dateToDisplay}>{dateToDisplay}</time>
      </div>
    </div>
  );
}