import React from 'react';

export default function BiologicalProblemSection() {
  return (
    <section className="w-full bg-[#1B3B2E] overflow-hidden flex items-center justify-center">
<img 
        src="/optm-health-care-knee-pain-doctors.jpeg" 
        alt="OPTM Health Care - Knee pain doctors" 
        width="2000"
        height="1000"
        className="w-full h-auto max-w-full block"
        loading="eager"
        style={{ aspectRatio: '2000/1000' }} // Standard aspect ratio fallback to prevent layout shifts
      />
    </section>
  );
}
