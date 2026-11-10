import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, XCircle, TrendingDown, Pill, Syringe, Hospital } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: Pill,
      title: "Painkillers & NSAIDs",
      description: "You take them, the pain dulls for a few hours, then it's back - often worse. Meanwhile, your gut lining is paying the price. NSAIDs don't fix anything. They're a mute button on a smoke alarm."
    },
    {
      icon: Syringe,
      title: "Cortisone Injections",
      description: "The first shot feels like a miracle. The second, less so. By the third, you're back to square one - except now the cartilage has thinned further because corticosteroids accelerate tissue breakdown over time."
    },
    {
      icon: Hospital,
      title: "Total Knee / Spine Surgery",
      description: "Surgeons won't tell you this: up to 30-40% of knee replacements result in persistent pain or require costly revision surgery within 10 years. And none of them address why the joint failed in the first place."
    }
  ];

  return (
    <section className="pt-20 pb-24 bg-background relative overflow-hidden border-t border-border/50">
      {/* Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "The Problem with Conventional Knee Pain Treatment",
          "description": "Why conventional pain treatments fail 60-70% of chronic pain patients in India",
          "mainContentOfPage": {
            "@type": "WebPageElement",
            "about": {
              "@type": "MedicalCondition",
              "name": "Chronic Knee Pain Treatment Failure",
              "riskFactor": [
                "Only treats symptoms, not root causes",
                "Total Knee Replacement failure rates",
                "Medication dependency"
              ]
            }
          }
        })}
      </script>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-destructive/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-6 py-2 bg-destructive/10 rounded-full text-destructive text-sm font-bold tracking-widest uppercase mb-6 shadow-sm border border-destructive/20">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Here's What Nobody Is Telling You
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight px-4">
            The System Is Designed to Keep You{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-destructive to-destructive/70">
              Coming Back - Not Getting Better.
            </span>
          </h2>

          <div className="max-w-4xl mx-auto px-4">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
              Look, we're not here to bash doctors. Most are brilliant, hardworking people doing their best within a broken system. But here's the brutal truth: conventional medicine treats chronic pain like a plumbing problem - when the pipe leaks, they tape it. They don't ask <em>why</em> it's leaking. Painkillers. Injections. Surgery. Repeat. That's not a treatment plan. That's a subscription model for misery.
            </p>

            <div className="bg-destructive/5 border-l-4 border-destructive p-6 sm:p-8 rounded-[16px] mb-12">
              <div className="flex items-start">
                <XCircle className="w-8 h-8 text-destructive mr-4 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">The Number That Should Shock You</h3>
                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                    <a href="https://pubmed.ncbi.nlm.nih.gov/29762023/" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-foreground">Published research in <em>Pain</em> journal</a> shows that <strong>60-70% of chronic pain patients</strong> receive fragmented, ineffective treatment - not because medicine doesn't have better answers, but because the better answers aren't profitable enough to mainstream. Meanwhile, you're being told the knife is your only option. It isn't.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-border hover:border-destructive/30 transition-all group"
            >
              <div className="w-16 h-16 bg-destructive/10 rounded-[16px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <problem.icon className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[24px] p-8 sm:p-12 text-white text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_46%,rgba(255,255,255,.05)_50%,transparent_54%)] bg-[length:12px_12px] opacity-5 mix-blend-overlay"></div>
          <div className="relative z-10">
            <TrendingDown className="w-16 h-16 mx-auto mb-6 text-primary-fixed" />
            <h3 className="text-3xl md:text-4xl font-extrabold mb-6">
              The Real Villain? It's Not Your Joints.
            </h3>
            <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              After 35+ years of research and 100,000+ patients, Dr. Apurba Ganguly's team discovered something conventional medicine keeps missing: your joints don't fail on their own. It's the muscles surrounding them that degenerate first - a condition called <strong className="text-white">MD-OADs (Muscular Dystrophy during Osteoarthritic Disorders)</strong>. When the muscles lose strength, they stop protecting your joints. The joint takes on abnormal load. Cartilage breaks down. Pain follows. Fix the muscle - and you fix the joint. It really is that logical.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}