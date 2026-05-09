import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, ChevronLeft, ChevronRight } from "lucide-react";

export default function TeamSection() {
  const [currentCard, setCurrentCard] = useState(0);
  
  const teamMembers = [
    {
      name: "Dr. Chirag Dilal",
      title: "CHIEF MEDICAL OFFICER",
      subtitle: "MS ORTHO",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_685d94daf00b48a9d02d5661/307820609_GeneratedImageSeptember022025-12_28PM.jpg",
      companyLogo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_685d94daf00b48a9d02d5661/e2e573086_0F4BC23E-9315-441C-AC13-2B9370DC32BA.png",
      company: "IIT Bombay | Terna Medical College",
      linkedinUrl: "https://www.linkedin.com/in/dr-chirag-dilal/"
    },
    {
      name: "Neeraj Garg",
      title: "INDEPENDENT DIRECTOR",
      subtitle: "CHIEF BRAND EVANGELIST",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/1be73792d_image.png",
      companyLogo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/bebbce787_image.png", // Coca Cola logo
      company: "Former TPD Coca-Cola",
      linkedinUrl: "https://www.linkedin.com/in/neerajgarg-ng/"
    }
  ];

  // Auto-flip pages every 4 seconds on mobile
  useEffect(() => {
    // Ensure currentCard doesn't exceed new teamMembers length after removal
    if (currentCard >= teamMembers.length) {
      setCurrentCard(0);
    }

    const timer = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % teamMembers.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [teamMembers.length, currentCard]); // Added currentCard to dependency array to reset timer if it changes

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % teamMembers.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  // Page flip animation variants
  const pageVariants = {
    enter: (direction) => ({
      rotateY: direction > 0 ? 90 : -90,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      rotateY: direction < 0 ? 90 : -90,
      opacity: 0,
      scale: 0.8,
    }),
  };

  const pageTransition = {
    duration: 0.8,
    ease: [0.23, 1, 0.32, 1], // Custom easing for smooth page flip
  };

  return (
    <section className="pt-12 sm:pt-16 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Schema for Team Members */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "itemListElement": teamMembers.map((member, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Person",
              "name": member.name,
              "jobTitle": member.title,
              "image": member.image,
              "worksFor": {
                "@type": "MedicalBusiness",
                "name": "OPTM Healthcare"
              }
            }
          }))
        })}
      </script>

      {/* Transparent Background with Subtle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100/80 to-emerald-100/80 backdrop-blur-sm rounded-full text-green-800 text-sm font-bold mb-6"
          >
            🎯 Meet Our World-Class Advisory Team
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl 2xl:text-5xl font-bold text-gray-900 mb-4">
            Backed by Industry{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
              Giants & Medical Pioneers
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Our revolutionary pain management protocols are guided by distinguished leaders from healthcare, technology, and business sectors who ensure world-class standards in every treatment.
          </p>

          {/* Desktop/Tablet View - Centered Static Cards */}
          <div className="hidden md:block">
            <div className="flex justify-center items-stretch gap-4 lg:gap-6 max-w-6xl mx-auto">
              {teamMembers.map((member, index) => (
                <a
                  key={index}
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 max-w-xs"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 transform hover:-translate-y-2 p-5 text-center group h-full flex flex-col"
                  >
                    {/* Profile Image with LinkedIn Badge */}
                    <div className="relative inline-block mb-4">
                      <div 
                        className="w-20 h-20 rounded-full bg-cover bg-center bg-gray-200 mx-auto border-4 border-white shadow-lg"
                        style={{
                          backgroundImage: `url(${member.image})`
                        }}
                      >
                         <img src={member.image} alt={`Profile of ${member.name}, ${member.title} at OPTM Healthcare`} className="w-full h-full rounded-full object-cover" loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }} />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-blue-600 rounded flex items-center justify-center shadow-lg">
                        <Linkedin className="w-3 h-3 text-white" />
                      </div>
                    </div>

                    {/* Name and Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-green-700 transition-colors">
                      {member.name}
                    </h3>
                    
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                        {member.title}
                      </p>
                      {member.subtitle && (
                        <p className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                          {member.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Company Logo and Info - Pushed to bottom */}
                    <div className="bg-gray-50 rounded-xl p-3 mt-auto">
                      <div 
                        className="h-10 bg-contain bg-center bg-no-repeat mx-auto mb-2"
                        style={{
                          backgroundImage: `url(${member.companyLogo})`
                        }}
                      />
                      <p className="text-xs text-gray-600 font-medium">
                        {member.company}
                      </p>
                    </div>
                  </motion.div>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile View - Page Flip Animation */}
          <div className="block md:hidden">
            <div className="relative h-[500px] flex items-center justify-center perspective-1000">
              {/* Navigation Arrows */}
              <button
                onClick={prevCard}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-green-600 hover:bg-white transition-all"
                aria-label="View previous team member"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={nextCard}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-green-600 hover:bg-white transition-all"
                aria-label="View next team member"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Card Container with Page Flip */}
              <div className="w-full max-w-sm mx-auto relative">
                <AnimatePresence mode="wait" custom={currentCard}>
                  {teamMembers.length > 0 && ( // Conditionally render only if there are members
                    <motion.a
                      key={currentCard}
                      href={teamMembers[currentCard].linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      custom={currentCard}
                      variants={pageVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={pageTransition}
                      className="block w-full"
                      style={{ 
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden"
                      }}
                    >
                      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-8 text-center h-[450px] flex flex-col justify-between transform-gpu">
                        {/* Profile Image with LinkedIn Badge */}
                        <div className="flex flex-col items-center">
                          <div className="relative inline-block mb-6">
                            <div 
                              className="w-32 h-32 rounded-full bg-cover bg-center bg-gray-200 mx-auto border-4 border-white shadow-xl"
                              style={{
                                backgroundImage: `url(${teamMembers[currentCard].image})`
                              }}
                            >
                              <img src={teamMembers[currentCard].image} alt={`Profile of ${teamMembers[currentCard].name}, ${teamMembers[currentCard].title} at OPTM Healthcare`} className="w-full h-full rounded-full object-cover" loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }} />
                            </div>
                            <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                              <Linkedin className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          {/* Name and Title */}
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {teamMembers[currentCard].name}
                          </h3>
                          
                          <div className="mb-6">
                            <p className="text-sm font-semibold text-green-700 uppercase tracking-wide leading-tight">
                              {teamMembers[currentCard].title}
                            </p>
                            {teamMembers[currentCard].subtitle && (
                              <p className="text-sm font-semibold text-green-700 uppercase tracking-wide leading-tight">
                                {teamMembers[currentCard].subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Company Logo and Info */}
                        <div className="bg-gray-50 rounded-xl p-4 mt-auto">
                          <div 
                            className="h-16 bg-contain bg-center bg-no-repeat mx-auto mb-3"
                            style={{
                              backgroundImage: `url(${teamMembers[currentCard].companyLogo})`
                            }}
                          />
                          <p className="text-sm text-gray-600 font-medium leading-tight">
                            {teamMembers[currentCard].company}
                          </p>
                        </div>
                      </div>
                    </motion.a>
                  )}
                </AnimatePresence>
              </div>

              {/* Page Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {teamMembers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentCard(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentCard === index
                        ? 'bg-green-600 w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`View team member ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Swipe Instructions */}
            <div className="text-center mt-4">
              <p className="text-sm text-gray-500">
                ← Swipe or tap arrows to flip pages →
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-gpu {
          transform: translateZ(0);
        }
      `}</style>
    </section>
  );
}