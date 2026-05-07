import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, XCircle, TrendingDown, Pill, Syringe, Hospital } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: Pill,
      title: "Painkillers & NSAIDs",
      description: "Temporary symptom masking without addressing root causes"
    },
    {
      icon: Syringe,
      title: "Repeated Injections",
      description: "Short-term relief leading to dependency and side effects"
    },
    {
      icon: Hospital,
      title: "Total Knee Replacement",
      description: "Risky surgery with 30-40% failure rate requiring expensive revision"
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
            The Hidden Problem
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
            Stuck in the Cycle of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
              Short-Term Fixes?
            </span>
          </h2>

          <div className="max-w-4xl mx-auto px-4">
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
              Conventional pain treatment, often recommended by generalized knee pain clinics, relies on injections, painkillers (NSAIDs), or surgery (Total Knee Replacement). This approach frequently fails because it <strong>only treats the symptom, not the root cause</strong>.
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 sm:p-6 rounded-lg mb-6 sm:mb-8">
              <div className="flex items-start">
                <XCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="text-lg sm:text-xl font-bold text-red-900 mb-2">The Alarming Statistics</h3>
                  <p className="text-red-800 text-sm sm:text-base lg:text-lg leading-relaxed">
                    <strong>60-70% of chronic pain patients in India</strong> experience fragmentation and poor outcomes with conventional treatments. You're told surgery is the only option, even though Total Knee Replacement (TKR) carries significant risks of failure and requires expensive revision surgery.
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
            Why Conventional Treatments Fail
          </h3>
          <p className="text-base sm:text-lg lg:text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            These methods only address surface symptoms while ignoring the true root cause: 
            <strong className="text-white"> Muscular Dystrophy during Osteoarthritic Disorders (MD-OADs)</strong> 
            {" "}and abnormal musculo-postural features that drive joint failure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}