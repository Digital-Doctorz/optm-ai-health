import React from 'react';
import { Link } from 'react-router-dom';

// SEO-optimized keyword to URL mapping for internal linking
export const keywordUrls = {
  // Main service keywords
  "Pain Management Solutions": "/Services",
  "Chronic Pain Treatment": "/chronic-pain-treatment",
  "AI-Powered Pain Management": "/ai-powered-pain-management", 
  "Natural Pain Relief": "/natural-pain-relief",
  "Non-Surgical Pain Management": "/non-surgical-pain-management",
  "Biomarker Diagnostics": "/biomarker-diagnostics",
  "Root Cause of Pain": "/Root-Cause-of-Pain",
  
  // Expertise keywords
  "Dr. Apurba Ganguly": "/Dr-Apurba-Ganguly",
  "Pain Management Specialist": "/Expertise",
  "Medical Expertise": "/Expertise", 
  "Our Treatment Process": "/OurProcess",
  
  // Location-based keywords
  "Pain Management Delhi": "/pain-management-delhi",
  "Pain Management Kolkata": "/pain-management-kolkata", 
  "Pain Management Mohali": "/pain-management-mohali",
  
  // Condition-specific keywords - Delhi
  "Osteoarthritis Treatment Delhi": "/delhi-osteoarthritis-clinic",
  "Slipped Disc Treatment Delhi": "/best-slipped-disc-treatment-delhi",
  "Knee Pain Treatment Delhi": "/knee-joint-degeneration-therapy-delhi",
  "Migraine Treatment Delhi": "/migraine-specialist-delhi",
  "Back Pain Treatment Delhi": "/chronic-back-pain-treatment-delhi",
  
  // Condition-specific keywords - Kolkata  
  "Osteoarthritis Treatment Kolkata": "/kolkata-osteoarthritis-clinic",
  "Slipped Disc Treatment Kolkata": "/best-slipped-disc-treatment-kolkata", 
  "Knee Pain Treatment Kolkata": "/knee-joint-degeneration-therapy-kolkata",
  "Migraine Treatment Kolkata": "/migraine-specialist-kolkata",
  "Back Pain Treatment Kolkata": "/chronic-back-pain-treatment-kolkata",
  
  // Condition-specific keywords - Mohali
  "Osteoarthritis Treatment Mohali": "/mohali-osteoarthritis-clinic",
  "Slipped Disc Treatment Mohali": "/best-slipped-disc-treatment-mohali",
  "Sports Injury Treatment Mohali": "/best-sports-injury-treatment-mohali", 
  "Knee Pain Treatment Mohali": "/knee-joint-degeneration-therapy-mohali",
  "Migraine Treatment Mohali": "/migraine-specialist-mohali",
  "Back Pain Treatment Mohali": "/chronic-back-pain-treatment-mohali",
  "Psychosomatic Pain Therapy Mohali": "/psychosomatic-pain-therapist-mohali",
  
  // Blog and content keywords
  "Health Blog": "/blog",
  "Pain Management Blog": "/blog",
  "Medical Research": "/blog",
  
  // Treatment method keywords
  "Plant Based Medicine": "/natural-pain-relief",
  "Herbal Pain Treatment": "/natural-pain-relief", 
  "Alternative Medicine": "/natural-pain-relief",
  "Holistic Pain Management": "/Services",
  "Non Invasive Treatment": "/non-surgical-pain-management"
};

// Smart Link Component for SEO-friendly internal linking
export const SmartLink = ({ keyword, children, className = "", onClick }) => {
  const url = keywordUrls[keyword];
  
  if (!url) {
    console.warn(`SmartLink: No URL mapped for keyword "${keyword}"`);
    return <span className={className} onClick={onClick}>{children}</span>;
  }

  return (
    <Link 
      to={url} 
      className={className}
      onClick={onClick}
      title={keyword} // Add title for accessibility and SEO
    >
      {children}
    </Link>
  );
};

// Generate sitemap-friendly URL list
export const getAllMappedUrls = () => {
  return Object.values(keywordUrls);
};

// Get related keywords for a page 
export const getRelatedKeywords = (currentUrl) => {
  return Object.entries(keywordUrls)
    .filter(([keyword, url]) => url !== currentUrl)
    .slice(0, 10); // Limit to 10 related links
};

export default SmartLink;