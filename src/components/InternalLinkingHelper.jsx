import React from 'react';
import { Link } from 'react-router-dom';

// SEO-optimized keyword to URL mapping for internal linking
export const keywordUrls = {
  // Main service keywords
  "Pain Management Solutions": "/services",
  "Chronic Pain Treatment": "/chronic-pain-treatment",
  "AI-Powered Pain Management": "/ai-powered-pain-management", 
  "Natural Pain Relief": "/natural-pain-relief",
  "Non-Surgical Pain Management": "/non-surgical-pain-management",
  "Biomarker Diagnostics": "/biomarker-diagnostics",
  "Root Cause of Pain": "/ai-pain-diagnosis-test",
  
  // Expertise keywords
  "Dr. Apurba Ganguly": "/expertise",
  "Pain Management Specialist": "/expertise",
  "Medical Expertise": "/expertise", 
  "Our Treatment Process": "/our-process",
  
  // Location-based keywords
  "Pain Management": "/pain-management",
  "Pain Management Delhi": "/pain-management",
  "Pain Management Kolkata": "/pain-management",
  "Pain Management Panchkula": "/pain-management",
  
  // Condition-specific keywords - All cities
  "Osteoarthritis Treatment": "/delhi-osteoarthritis-clinic",
  "Slipped Disc Treatment": "/best-slipped-disc-treatment",
  "Knee Pain Treatment": "/knee-joint-degeneration-therapy",
  "Back Pain Treatment": "/chronic-back-pain-treatment",
  
  // Blog and content keywords
  "Health Blog": "/blog",
  "Pain Management Blog": "/blog",
  "Medical Research": "/blog",
  
  // Treatment method keywords
  "Plant Based Medicine": "/natural-pain-relief",
  "Herbal Pain Treatment": "/natural-pain-relief", 
  "Alternative Medicine": "/natural-pain-relief",
  "Holistic Pain Management": "/services",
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