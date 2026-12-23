import React from "react";
import { Target, Shield, Zap, Award, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function WhyChooseUsSection() {

  const problemSolutions = [
    {
      problem: "You've seen 3 doctors. Done physio. Tried every supplement. And you're still waking up at 3am in pain, wondering if this is just your life now.",
      solution: "We run 60+ blood biomarker tests alongside clinical evaluation to understand inflammatory drivers and muscle biology — moving beyond X-rays and symptom-only guesswork.",
      icon: Target
    },
    {
      problem: "Your MRI said 'mild degeneration.' Your doctor shrugged. But your pain is an 8 out of 10. Something doesn't add up — and nobody's explaining it to you.",
      solution: "Our AI-assisted system cross-references your biomarkers against our clinical database of 100,000+ cases to help identify muscular and inflammatory contributors to your pain.",
      icon: Shield
    },
    {
      problem: "You're worried about knee or spine surgery — recovery time, complications, or revision risks — yet conservative care hasn't given you lasting relief.",
      solution: "In our 2019–2024 internal cohort (n=1,000+ patients advised replacement surgery), 89% avoided surgery through targeted phyto-molecular therapy and movement rehabilitation. Suitability depends on stage and medical review.",
      icon: Zap
    },
    {
      problem: "You've spent time and money on short-term pain relief that fades after two weeks, and you want transparent, evidence-grounded options.",
      solution: "OPTM's protocol is recognised by the Ministry of AYUSH, listed in NIH-indexed journals, and awarded the Rose of Paracelsus by the European Medical Association — backed by clear assessment milestones.",
      icon: Award
    },
  ];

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
            <Link to="/delhi" className="text-primary hover:underline font-semibold transition-colors">Delhi</Link>,{' '}
            <Link to="/kolkata" className="text-primary hover:underline font-semibold transition-colors">Kolkata</Link>, and{' '}
            <Link to="/panchkula" className="text-primary hover:underline font-semibold transition-colors">Panchkula</Link>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problemSolutions.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all duration-300 border border-border hover:border-primary/30 scroll-card-fade"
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
      </div>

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
