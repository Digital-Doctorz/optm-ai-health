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
    <section className="pt-24 bg-background relative overflow-hidden">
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
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234c1d95' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-6 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold tracking-widest uppercase mb-6 shadow-sm border border-primary/20"
          >
            🎯 Meet Our World-Class Advisory Team
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl 2xl:text-6xl font-extrabold text-foreground mb-6">
            Backed by Industry{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Giants & Medical Pioneers
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            Our revolutionary pain management protocols are guided by distinguished leaders from healthcare, technology, and business sectors who ensure world-class standards in every treatment.
          </p>

          {/* Desktop/Tablet View - Centered Static Cards */}
          <div className="hidden md:block">
            <div className="flex justify-center items-stretch gap-6 lg:gap-8 max-w-5xl mx-auto">
              {teamMembers.map((member, index) => (
                <a
                  key={index}
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 max-w-[340px]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-card/90 backdrop-blur-md rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all duration-300 border border-border hover:border-primary/30 transform hover:-translate-y-2 p-8 text-center group h-full flex flex-col"
                  >
                    {/* Profile Image with LinkedIn Badge */}
                    <div className="relative inline-block mb-6">
                      <div 
                        className="w-24 h-24 rounded-full bg-cover bg-center bg-muted mx-auto border-[4px] border-card shadow-lg"
                        style={{
                          backgroundImage: `url(${member.image})`
                        }}
                      >
                         <img src={member.image} alt={`Profile of ${member.name}, ${member.title} at OPTM Healthcare`} width="96" height="96" className="w-full h-full rounded-full object-cover opacity-0" loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }} />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#0077b5] rounded-[8px] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <Linkedin className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Name and Title */}
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-primary uppercase tracking-widest">
                        {member.title}
                      </p>
                      {member.subtitle && (
                        <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest mt-1">
                          {member.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Company Logo and Info - Pushed to bottom */}
                    <div className="bg-primary/5 rounded-[16px] p-4 mt-auto border border-primary/10">
                      <div 
                        className="h-10 bg-contain bg-center bg-no-repeat mx-auto mb-3 opacity-80 group-hover:opacity-100 transition-opacity"
                        style={{
                          backgroundImage: `url(${member.companyLogo})`
                        }}
                      />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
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
            <div className="relative h-[550px] flex items-center justify-center perspective-1000">
              {/* Navigation Arrows */}
              <button
                onClick={prevCard}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-card/90 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-card transition-all border border-border"
                aria-label="View previous team member"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextCard}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-card/90 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-card transition-all border border-border"
                aria-label="View next team member"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Card Container with Page Flip */}
              <div className="w-full max-w-sm mx-auto relative px-4">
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
                      <div className="bg-card/95 backdrop-blur-md rounded-[32px] shadow-2xl border border-border p-8 text-center h-[480px] flex flex-col justify-between transform-gpu group hover:border-primary/30 transition-colors">
                        {/* Profile Image with LinkedIn Badge */}
                        <div className="flex flex-col items-center">
                          <div className="relative inline-block mb-6">
                            <div 
                              className="w-32 h-32 rounded-full bg-cover bg-center bg-muted mx-auto border-[6px] border-card shadow-xl"
                              style={{
                                backgroundImage: `url(${teamMembers[currentCard].image})`
                              }}
                            >
                              <img src={teamMembers[currentCard].image} alt={`Profile of ${teamMembers[currentCard].name}, ${teamMembers[currentCard].title} at OPTM Healthcare`} width="128" height="128" className="w-full h-full rounded-full object-cover opacity-0" loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }} />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#0077b5] rounded-[10px] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                              <Linkedin className="w-5 h-5 text-white" />
                            </div>
                          </div>

                          {/* Name and Title */}
                          <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                            {teamMembers[currentCard].name}
                          </h3>
                          
                          <div className="mb-6">
                            <p className="text-sm font-semibold text-primary uppercase tracking-widest leading-tight">
                              {teamMembers[currentCard].title}
                            </p>
                            {teamMembers[currentCard].subtitle && (
                              <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest leading-tight mt-1">
                                {teamMembers[currentCard].subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Company Logo and Info */}
                        <div className="bg-primary/5 rounded-[20px] p-5 mt-auto border border-primary/10">
                          <div 
                            className="h-14 bg-contain bg-center bg-no-repeat mx-auto mb-3 opacity-80 group-hover:opacity-100 transition-opacity"
                            style={{
                              backgroundImage: `url(${teamMembers[currentCard].companyLogo})`
                            }}
                          />
                          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider leading-tight">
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
                        ? 'bg-primary w-8'
                        : 'bg-primary/20 hover:bg-primary/40'
                    }`}
                    aria-label={`View team member ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Swipe Instructions */}
            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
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