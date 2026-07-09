import React from 'react';

export default function BiologicalProblemSection() {
  return (
    <section className="w-full bg-[#1B3B2E] overflow-hidden flex items-center justify-center">
      <img 
        src="/OPTM Health Care-Knee pain doctors.jpeg" 
        alt="OPTM Health Care - Knee pain doctors" 
        className="w-full h-auto max-w-full block"
        style={{ aspectRatio: '2000/1000' }} // Standard aspect ratio fallback to prevent layout shifts
      />
    </section>
  );
}
