import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, X } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';

// Floating Reviews Component - Less Frequent & More Compact
const FloatingReviews = () => {
  const [activeReview, setActiveReview] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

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
    // Show first popup after 8 seconds instead of 3
    const showTimer = setTimeout(() => setIsVisible(true), 8000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Change reviews every 8 seconds instead of 4
      const interval = setInterval(() => {
        setActiveReview((prev) => (prev + 1) % reviews.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [isVisible, reviews.length]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeReview}
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-3 max-w-xs border border-gray-200 relative"
        >
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-1 right-1 text-gray-400 hover:text-gray-600 w-5 h-5 flex items-center justify-center"
            aria-label="Close testimonials notification"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2">
              {reviews[activeReview].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs text-gray-900">{reviews[activeReview].name}</div>
              <div className="text-xs text-gray-500">{reviews[activeReview].location}</div>
            </div>
          </div>
          
          <div className="flex mb-2" aria-label={`Rating: ${reviews[activeReview].rating} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current text-yellow-400" aria-hidden="true" />
            ))}
          </div>
          
          <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">"{reviews[activeReview].text}"</p>
          
          <div className="text-xs text-green-600 font-medium mt-2">✅ Verified Patient</div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default function LeadershipTestimonialsSection() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);
  
  const testimonials = [
    {
      id: 1,
      name: "Mr. Ganguly",
      title: "Former Chairman, Exide Industries",
      text: "I first heard of Dr. Ganguly through Art of Living. His scientific approach borders on miraculous. His treatment not only relieved my chronic knee pain, but also earned the trust of global dignitaries, including followers of Sri Sri Ravi Shankar.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/f6870e8d4_image.png"
    },
    {
      id: 2,
      name: "Late Priyamvada Devi Birla",
      title: "Former Chairperson, MP Birla Group",
      text: "Dr. Ganguly's protocol is the gold standard in pain care. I place my trust in him and he delivered.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/4a3f0ca89_image.png"
    },
    {
      id: 3,
      name: "Mr. N.G. Khaitan",
      title: "Senior Partner, Khaitan & Co",
      text: "I experienced minor knee trouble, and I must commend Dr. Ganguly's OPTM protocol. He is precise, effective, and truly outstanding.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/4c135a25c_image.png"
    },
    {
      id: 4,
      name: "Mr. Avash Saxeria",
      title: "Industrialist",
      text: "I was referred to Dr. Ganguly's protocol by Mr. B.M. Khaitan. It reversed my Rheumatoid Arthritis completely. Ten years since the treatment and I've never had a relapse.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/aee79a473_image.png"
    },
    {
      id: 5,
      name: "Late B.M. Khaitan",
      title: "Patriarch, Williamson Magor Group",
      text: "I witnessed his dedication firsthand. Dr. Ganguly gives his all to every patient, and within our community, his treatment's effectiveness is widely praised.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/b6e593de7_2F95038F-0903-465B-A0F4-CB9987748C4A.png"
    },
    {
      id: 6,
      name: "Shri Sunil Shastri",
      title: "Son of India's 2nd Prime Minister Lal Bahadur Shastri",
      text: "I underwent treatment under Dr. Ganguly's guidance at OPTM for knee pain. Within 15 days, I felt five years younger. His therapy is nothing short of a blessing for those living with chronic pain.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/4c135a25c_image.png"
    }
  ];

  return (
    <>
      <FloatingReviews />
      <section className="py-12 sm:py-16 relative overflow-hidden">
        {/* Schema for Testimonials/Reviews */}
        <script type="application/ld+json">
          {JSON.stringify(testimonials.map(testimonial => ({
            "@context": "https://schema.org",
            "@type": "Review",
            "reviewBody": testimonial.text,
            "itemReviewed": {
              "@type": "MedicalBusiness",
              "name": "OPTM Healthcare"
            },
            "author": {
              "@type": "Person",
              "name": testimonial.name,
              "jobTitle": testimonial.title
            },
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5"
            }
          })))}
        </script>

        {/* Transparent Background with Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Compact Section Header for Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100/80 to-green-100/80 backdrop-blur-sm rounded-full text-purple-800 text-sm font-bold mb-4"
            >
              {t('leadership.trustedByLeadersBadge')}
            </motion.div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-bold text-gray-900 mb-3">
              {t('leadership.chosenByLeadersTitle').split('Most')[0]}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-green-700 to-emerald-600">
                Most {t('leadership.chosenByLeadersTitle').split('Most')[1]}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t('leadership.leadershipSubtitle')}
            </p>
          </motion.div>

          {/* Compact Horizontal Scrolling Carousel */}
          <div
            className="w-full overflow-x-auto scrollbar-hide mb-16 hover:animate-none cursor-grab active:cursor-grabbing"
            style={{
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch'
            }}
            onMouseDown={(e) => {
              const slider = e.currentTarget;
              const startX = e.pageX - slider.offsetLeft;
              const scrollLeft = slider.scrollLeft;
              
              const handleMouseMove = (moveEvent) => {
                moveEvent.preventDefault(); // Prevent text selection
                const x = moveEvent.pageX - slider.offsetLeft;
                const walk = (x - startX) * 2;
                slider.scrollLeft = scrollLeft - walk;
              };
              
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
            }}
            onTouchStart={(e) => {
              const slider = e.currentTarget;
              const startX = e.touches[0].pageX - slider.offsetLeft;
              const scrollLeft = slider.scrollLeft;
              
              const handleTouchMove = (moveEvent) => {
                const x = moveEvent.touches[0].pageX - slider.offsetLeft;
                const walk = (x - startX) * 2;
                slider.scrollLeft = scrollLeft - walk;
              };
              
              const handleTouchEnd = () => {
                document.removeEventListener('touchmove', handleTouchMove);
                document.removeEventListener('touchend', handleTouchEnd);
              };
              
                document.addEventListener('touchmove', handleTouchMove);
                document.addEventListener('touchend', handleTouchEnd);
            }}
          >
            <div className="flex animate-scroll-fast space-x-4 pb-4">
              {/* Duplicate testimonials for seamless infinite scroll */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 6) * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex-shrink-0 w-64 sm:w-72 group optimized-animation"
                >
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100/50 hover:border-purple-200/50 transform hover:-translate-y-1 h-full relative overflow-hidden">
                    {/* Quote Icon */}
                    <div className="absolute top-2 right-2 text-purple-200/50">
                      <Quote className="w-6 h-6" aria-hidden="true" />
                    </div>
                    
                    {/* Background Gradient */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100/30 to-green-100/30 rounded-full transform translate-x-10 -translate-y-10"></div>
                    
                    <div className="relative z-10">
                      {/* Star Rating */}
                      <div className="flex items-center mb-3" aria-label={`Rating: 5 out of 5 stars`}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current text-yellow-400" aria-hidden="true" />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <blockquote className="text-gray-700 text-sm leading-relaxed mb-4 italic min-h-[80px]">
                        "{testimonial.text}"
                      </blockquote>

                      {/* Author Info without Image */}
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 group-hover:scale-110 transition-transform">
                          {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-sm group-hover:text-purple-700 transition-colors">
                            {testimonial.name}
                          </div>
                          <div className="text-gray-600 text-xs">
                            {testimonial.title}
                          </div>
                        </div>
                      </div>

                      {/* Trust Badge */}
                      <div className="mt-3 px-2 py-1 bg-gradient-to-r from-purple-100/80 to-green-100/80 backdrop-blur-sm rounded-full text-purple-800 text-xs font-semibold text-center">
                        ✅ Verified Industry Leader
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Compact Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-purple-700/90 via-green-700/90 to-emerald-700/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              {/* Background Elements */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full transform -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full transform translate-x-12 translate-y-12"></div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  {t('expertise.joinIndiaLeaders')}
                </h3>
                <p className="text-purple-100 mb-6 text-sm sm:text-base max-w-2xl mx-auto">
                  Experience the same revolutionary pain management trusted by industry titans, political leaders, and global dignitaries.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button 
                    onClick={() => setIsBookingModalOpen(true)}
                    className="bg-white text-purple-700 px-6 py-3 rounded-full font-bold text-sm sm:text-base hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    {t('bookingButton.text')}
                  </button>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap justify-center items-center gap-6 mt-6 text-purple-100 text-xs">
                  <span>✅ Trusted by 50+ Industry Leaders</span>
                  <span>✅ 35+ Years of Elite Healthcare</span>
                  <span>✅ 100% Confidential Treatment</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Enhanced CSS for Faster Carousel Animation with Better UX */}
        <style>{`
          @keyframes scroll-fast {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .animate-scroll-fast {
            animation: scroll-fast 15s linear infinite;
          }
          
          /* Pause animation on hover for better manual control */
          .animate-scroll-fast:hover {
            animation-play-state: paused;
          }

          /* Smooth scrolling for manual interaction */
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
            scroll-behavior: smooth;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }

          /* Cursor states for better UX */
          .cursor-grab {
            cursor: grab;
          }
          .cursor-grabbing {
            cursor: grabbing;
          }
          .cursor-grab:active {
            cursor: grabbing;
          }

          /* Smooth transitions for all interactive elements */
          .optimized-animation {
            will-change: transform, opacity;
          }

          /* Mobile touch optimization */
          @media (max-width: 768px) {
            .animate-scroll-fast {
              animation: scroll-fast 12s linear infinite;
            }
          }

          /* Prevent text selection during drag */
          .cursor-grab * {
            user-select: none;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
          }
        `}</style>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </React.Suspense>
    </>
  );
}