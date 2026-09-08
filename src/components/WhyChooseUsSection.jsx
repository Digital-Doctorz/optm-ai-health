import React, { useState, useRef, useEffect } from "react";
import { Target, Shield, Zap, Award, XCircle, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';

export default function WhyChooseUsSection() {
  const { t } = useLanguage();
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const problemSolutions = [
    {
      problem: "You've seen 3 doctors. Done physio. Tried every supplement. And you're still waking up at 3am in pain, wondering if this is just your life now.",
      solution: "We run 60+ biomarker tests that most doctors have never heard of. In one visit, we know more about your muscle biology than years of X-rays and MRIs told you. That's where real treatment starts.",
      icon: Target
    },
    {
      problem: "Your MRI said 'mild degeneration.' Your doctor shrugged. But your pain is a 8 out of 10. Something doesn't add up — and nobody's explaining it to you.",
      solution: "Our AI cross-references your biomarkers against a database of 100,000+ cases to pinpoint exactly what's causing your pain — with 97% diagnostic accuracy. No more guessing. No more 'come back in 6 weeks.'",
      icon: Shield
    },
    {
      problem: "You're terrified of surgery. You've heard the stories — 6 months recovery, complications, revision surgeries. But you're also scared the pain will never go away.",
      solution: "89% of our patients who were told surgery was their only option avoided it completely. Our phytomolecular therapy works at the cellular level — rebuilding tissue, reducing inflammation, and restoring strength. Naturally.",
      icon: Zap
    },
    {
      problem: "You've spent a small fortune on treatments that gave you 2 good weeks, then nothing. You're exhausted and you don't know who to trust anymore.",
      solution: "OPTM's protocol is recognised by the Ministry of AYUSH, published in NIH-indexed journals, and has earned the Rose of Paracelsus — Europe's highest medical honour. This isn't alternative medicine. This is evidence-based science.",
      icon: Award
    },
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    const scroll = () => {
      if (!isDragging && !isHovered) {
        scrollContainer.scrollLeft += 0.5;

        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isDragging, isHovered]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    if (scrollRef.current) {
      setStartX(e.pageX - scrollRef.current.offsetLeft);
      setScrollLeft(scrollRef.current.scrollLeft);
      scrollRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse gpu-accelerated"></div>
        <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse gpu-accelerated" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 scroll-fade-in">
          <div className="inline-flex items-center px-6 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold tracking-widest uppercase mb-6 shadow-sm border border-primary/20">
            Real Talk: What Makes Us Different
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight px-2">
            We Don't Treat Pain.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              We Eliminate Its Root Cause.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-2">
            Think of your pain like a fire alarm going off. Most treatments throw water on the alarm — they silence the noise. We find where the fire actually started. That's why our results last. Available at our clinics in{' '}
            <Link to="/pain-management-delhi" className="text-primary hover:underline font-semibold transition-colors">Delhi</Link>,{' '}
            <Link to="/pain-management-kolkata" className="text-primary hover:underline font-semibold transition-colors">Kolkata</Link>, and{' '}
            <Link to="/pain-management-panchkula" className="text-primary hover:underline font-semibold transition-colors">Panchkula</Link>.
          </p>
        </div>

        <div
          className="relative w-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 cursor-grab active:cursor-grabbing gpu-accelerated"
            style={{
              scrollBehavior: 'auto',
              WebkitOverflowScrolling: 'touch'
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {[...problemSolutions, ...problemSolutions].map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 sm:w-[400px] bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all duration-300 border border-border hover:border-primary/30 gpu-accelerated scroll-card-fade"
              >
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                    <h4 className="font-bold text-muted-foreground text-sm uppercase tracking-widest">The Problem</h4>
                  </div>
                  <p className="text-foreground leading-relaxed">{item.problem}</p>
                </div>

                <div className="border-t border-border/60 my-6"></div>

                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                    </div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-widest">The OPTM Solution</h4>
                  </div>
                  <p className="text-foreground font-medium leading-relaxed">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8">
            <div className="text-sm font-medium tracking-wide text-muted-foreground bg-card/80 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-border">
              ← Scroll to explore solutions →
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center scroll-fade-in-delayed">
          <button
            onClick={() => window.location.href = 'tel:+919555955595'}
            className="inline-flex items-center bg-primary text-primary-foreground px-10 py-5 rounded-[16px] font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_10px_30px_rgba(76,29,149,0.2)] transform hover:-translate-y-1"
          >
            Book Your ₹990 Assessment — Stop Guessing, Start Healing
            <ArrowRight className="ml-3 w-5 h-5" />
          </button>
          
          <p className="mt-6 text-sm text-muted-foreground font-medium">
            <CheckCircle className="w-4 h-4 inline text-primary mr-2" />
            Includes AI Biomarker Test + Expert Consultation + Personalised Report — All for ₹990
          </p>
        </div>
      </div>

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .gpu-accelerated {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000;
        }
        .scroll-fade-in {
          opacity: 1;
          animation: fadeIn 0.6s ease-out;
        }
        .scroll-fade-in-delayed {
          opacity: 1;
          animation: fadeIn 0.6s ease-out 0.3s both;
        }
        .scroll-card-fade {
          opacity: 1;
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}