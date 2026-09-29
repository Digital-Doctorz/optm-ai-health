import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X } from "lucide-react";

export default function FloatingReviews() {
  const [activeReview, setActiveReview] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const reviews = [
    { name: "Rajesh Kumar", location: "Delhi", text: "OPTM Healthcare changed my life! Dr. Ganguly's treatment eliminated my chronic back pain completely.", rating: 5 },
    { name: "Priya Sharma", location: "Mumbai", text: "Amazing results with natural treatment. No surgery needed thanks to Dr. Ganguly's expertise!", rating: 5 },
    { name: "Anil Gupta", location: "Kolkata", text: "Best pain management clinic in India. The AI diagnosis was spot-on and treatment worked perfectly.", rating: 5 },
    { name: "Sunita Devi", location: "Bangalore", text: "Dr. Ganguly is a miracle worker. 10 years of knee pain gone in just 2 months of natural treatment!", rating: 5 },
    { name: "Vikram Singh", location: "Chandigarh", text: "OPTM's biomarker testing revealed what 5 doctors missed. Forever grateful to Dr. Ganguly!", rating: 5 },
    { name: "Meera Patel", location: "Ahmedabad", text: "Outstanding treatment at OPTM. Dr. Ganguly's approach is truly revolutionary and effective.", rating: 5 },
    { name: "Rahul Joshi", location: "Pune", text: "Avoided spinal surgery thanks to OPTM Healthcare. Dr. Ganguly's natural methods are incredible!", rating: 5 },
    { name: "Kavita Reddy", location: "Hyderabad", text: "Best decision was choosing OPTM for my joint pain. Dr. Ganguly exceeded all expectations!", rating: 5 },
    { name: "Amit Saxena", location: "Lucknow", text: "OPTM Healthcare is world-class. Dr. Ganguly's treatment gave me my life back pain-free!", rating: 5 },
    { name: "Deepa Malhotra", location: "Gurgaon", text: "Exceptional care at OPTM. Dr. Ganguly's expertise in natural pain management is unmatched!", rating: 5 }
  ];

  useEffect(() => {
    // Show first popup after 3 seconds
    const showTimer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (isVisible && !isDismissed) {
      // Change reviews every 8 seconds
      const interval = setInterval(() => {
        setActiveReview((prev) => (prev + 1) % reviews.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [isVisible, isDismissed, reviews.length]);

  if (!isVisible || isDismissed) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[999]">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeReview}
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl p-3 max-w-xs border border-gray-200 relative overflow-hidden"
        >
          <button
            onClick={() => setIsDismissed(true)}
            className="absolute top-1.5 right-1.5 text-gray-400 hover:text-gray-600 w-5 h-5 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors z-10"
            aria-label="Close testimonials notification"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2 shadow-sm">
              {reviews[activeReview].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 pr-5">
              <div className="font-bold text-xs text-gray-900 leading-tight">{reviews[activeReview].name}</div>
              <div className="text-[10px] text-gray-500 font-medium">{reviews[activeReview].location}</div>
            </div>
          </div>
          
          <div className="flex mb-1.5" role="img" aria-label={`Rating: ${reviews[activeReview].rating} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current text-yellow-400" aria-hidden="true" />
            ))}
          </div>
          
          <p className="text-xs text-gray-700 leading-snug line-clamp-3 font-medium">"{reviews[activeReview].text}"</p>
          
          <div className="text-[10px] text-green-600 font-bold mt-2 flex items-center gap-1">
            <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Verified Patient
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
