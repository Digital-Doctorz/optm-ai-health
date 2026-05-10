import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, XCircle, TrendingDown, Pill, Syringe, Hospital } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: Pill,
      title: "Painkillers & NSAIDs",
      description: "You take them, the pain dulls for a few hours, then it's back — often worse. Meanwhile, your gut lining is paying the price. NSAIDs don't fix anything. They're a mute button on a smoke alarm."
    },
    {
      icon: Syringe,
      title: "Cortisone Injections",
      description: "The first shot feels like a miracle. The second, less so. By the third, you're back to square one — except now the cartilage has thinned further because corticosteroids accelerate tissue breakdown over time."
    },
    {
      icon: Hospital,
      title: "Total Knee / Spine Surgery",
      description: "Surgeons won't tell you this: up to 30-40% of knee replacements result in persistent pain or require costly revision surgery within 10 years. And none of them address why the joint failed in the first place."
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-red-50 via-white to-orange-50 relative overflow-hidden">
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

      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center px-6 py-3 bg-red-100 rounded-full text-red-800 text-sm font-bold mb-6">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Here's What Nobody Is Telling You
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
            The System Is Designed to Keep You{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
              Coming Back — Not Getting Better.
            </span>
          </h2>

          <div className="max-w-4xl mx-auto px-4">
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
              Look, we're not here to bash doctors. Most are brilliant, hardworking people doing their best within a broken system. But here's the brutal truth: conventional medicine treats chronic pain like a plumbing problem — when the pipe leaks, they tape it. They don't ask <em>why</em> it's leaking. Painkillers. Injections. Surgery. Repeat. That's not a treatment plan. That's a subscription model for misery.
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 sm:p-6 rounded-lg mb-6 sm:mb-8">
              <div className="flex items-start">
                <XCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="text-lg sm:text-xl font-bold text-red-900 mb-2">The Number That Should Shock You</h3>
                  <p className="text-red-800 text-sm sm:text-base lg:text-lg leading-relaxed">
                    <a href="https://pubmed.ncbi.nlm.nih.gov/29762023/" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-red-900">Published research in <em>Pain</em> journal</a> shows that <strong>60-70% of chronic pain patients</strong> receive fragmented, ineffective treatment — not because medicine doesn't have better answers, but because the better answers aren't profitable enough to mainstream. Meanwhile, you're being told the knife is your only option. It isn't.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 px-4">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-2 border-red-100 hover:border-red-300 transition-all"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <problem.icon className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{problem.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 text-white text-center mx-4"
        >
          <TrendingDown className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4" />
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">
            The Real Villain? It's Not Your Joints.
          </h3>
          <p className="text-base sm:text-lg lg:text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            After 35+ years of research and 100,000+ patients, Dr. Apurba Ganguly's team discovered something conventional medicine keeps missing: your joints don't fail on their own. It's the muscles surrounding them that degenerate first — a condition called <strong className="text-white">MD-OADs (Muscular Dystrophy during Osteoarthritic Disorders)</strong>. When the muscles lose strength, they stop protecting your joints. The joint takes on abnormal load. Cartilage breaks down. Pain follows. Fix the muscle — and you fix the joint. It really is that logical.
          </p>
        </motion.div>
      </div>
    </section>
  );
}