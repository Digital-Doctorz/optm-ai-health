import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, Award, CheckCircle, ArrowRight, Activity, Shield, Zap } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import EvidenceBlock from '../components/EvidenceBlock';

export default function BioMusculoIndexPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Bio-Musculo Index | AI-Powered Muscle Age Testing | OPTM Healthcare";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover your muscle age with OPTM's revolutionary Bio-Musculo Index (BMI). AI-powered biomarker testing reveals the true cause of chronic pain. Available in Delhi, Kolkata & Mohali.");
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "Bio-Musculo Index - OPTM Healthcare",
      "description": "Revolutionary biomarker testing system that determines muscle age and identifies root causes of chronic pain",
      "mainEntity": {
        "@type": "MedicalTest",
        "name": "Bio-Musculo Index (BMI)",
        "description": "AI-powered blood biomarker analysis that determines muscle age and metabolic health",
        "usedToDiagnose": {
          "@type": "MedicalCondition",
          "name": "Muscle Degeneration and Chronic Pain"
        }
      },
      "specialty": {
        "@type": "MedicalSpecialty",
        "name": "Pain Medicine"
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Author Byline — E-E-A-T signal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <MedicalAuthorByline
          author="Dr. Apurba Ganguly, PhD Biochemistry — OPTM Research Institute"
          reviewedBy="Dr. Apurba Ganguly, PhD Biochemistry | 35+ Years Research | 120+ Publications"
          lastUpdated="2026-01-15"
          nextReviewDue="2026-04-15"
          readTime="8 min"
        />
      </div>

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-blue-100 rounded-full text-blue-800 text-sm font-bold mb-6">
              <Brain className="w-5 h-5 mr-2" />
              India's Pioneer in AI-Driven Biomarker Pain Diagnostics
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Muscles May Be 20 Years Older Than You Are. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">The Bio-Musculo Index Proves It.</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              A 48-year-old with the muscle biology of a 68-year-old will have the pain of a 68-year-old. But your doctor looked at your X-ray, not your muscles. The Bio-Musculo Index — Dr. Ganguly's 35-year proprietary diagnostic — analyses 40+ blood biomarkers to calculate your actual muscle biological age and identify every metabolic dysfunction that's silently destroying your joints. This is why we find answers other specialists miss. Every. Single. Time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-800 hover:to-indigo-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                Get Your BMI Assessment - ₹990
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, label: "Diagnostic Accuracy", value: "97%", description: "vs 60% for MRI scans" },
                { icon: Activity, label: "Biomarkers Analyzed", value: "40+", description: "Comprehensive profile" },
                { icon: Award, label: "Patients Tested", value: "100,000+", description: "Across India" },
                { icon: TrendingUp, label: "Success Rate", value: "96%", description: "Treatment efficacy" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is BMI Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What is the <span className="text-blue-700">Bio-Musculo Index</span>?
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                The Bio-Musculo Index (BMI) is the diagnostic breakthrough that took Dr. Apurba Ganguly 35 years to develop and refine across 100,000+ patient cases. It's a proprietary AI analysis of 40+ specific blood biomarkers — not the generic panels your GP orders, but muscle-specific markers: creatine kinase isoforms, cytokine cascades, oxidative stress indicators, mitochondrial function markers, and cartilage degradation proteins. Together, they paint a picture of your musculoskeletal biology that no imaging scan can replicate.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Beyond Traditional Diagnostics",
                    description: "While X-rays and MRIs show structural damage, BMI reveals WHY that damage occurred—the metabolic and cellular dysfunctions in your muscles."
                  },
                  {
                    title: "AI-Powered Precision",
                    description: "Our proprietary AI algorithm analyzes 40+ biomarkers including inflammatory markers, oxidative stress indicators, and metabolic parameters to calculate your precise muscle age."
                  },
                  {
                    title: "Personalized Treatment Blueprint",
                    description: "Your BMI score creates a unique healing roadmap, showing exactly which cellular pathways need intervention for optimal recovery."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-blue-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80"
                alt="AI-powered biomarker analysis and muscle age testing at OPTM Healthcare"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              How <span className="text-blue-700">BMI Testing</span> Works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Simple Blood Draw",
                description: "A standard blood sample is collected during your initial consultation. No fasting or special preparation required.",
                icon: Activity,
                color: "from-blue-500 to-indigo-500"
              },
              {
                step: "2",
                title: "AI Analysis",
                description: "Our proprietary AI algorithm analyzes 40+ biomarkers including inflammatory markers, oxidative stress indicators, mitochondrial function, and metabolic parameters.",
                icon: Brain,
                color: "from-indigo-500 to-purple-500"
              },
              {
                step: "3",
                title: "Personalized Report",
                description: "Within 48 hours, receive your detailed BMI report showing your muscle age, specific dysfunctions, and customized treatment protocol.",
                icon: Target,
                color: "from-purple-500 to-pink-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg relative"
              >
                <div className={`absolute -top-4 left-8 w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {item.step}
                </div>
                
                <div className="flex items-center justify-center mb-6 mt-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-blue-700" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-center">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What BMI Reveals Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              What Your <span className="text-blue-700">BMI Report</span> Reveals
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your comprehensive BMI analysis provides unprecedented insights into your musculoskeletal health
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Muscle Age vs Chronological Age",
                description: "Discover if your muscles are aging faster than your actual age. A 50-year-old might have a muscle age of 65, explaining why they feel older and experience more pain.",
                icon: TrendingUp,
                color: "bg-blue-100 text-blue-700"
              },
              {
                title: "Inflammatory Cascade Analysis",
                description: "Identify specific inflammatory markers (IL-6, TNF-alpha, CRP) driving tissue damage and pain. This explains why some treatments work and others don't.",
                icon: Activity,
                color: "bg-red-100 text-red-700"
              },
              {
                title: "Oxidative Stress Profile",
                description: "Measure cellular damage from free radicals (MDA, SOD, GPx). High oxidative stress accelerates muscle degeneration and cartilage breakdown.",
                icon: Zap,
                color: "bg-orange-100 text-orange-700"
              },
              {
                title: "Mitochondrial Function",
                description: "Assess your cells' energy production capacity. Poor mitochondrial function means muscles can't repair themselves, leading to chronic degeneration.",
                icon: Shield,
                color: "bg-green-100 text-green-700"
              },
              {
                title: "Metabolic Dysfunction Markers",
                description: "Identify insulin resistance, glucose metabolism issues, and hormonal imbalances affecting muscle health and pain levels.",
                icon: Target,
                color: "bg-purple-100 text-purple-700"
              },
              {
                title: "Cartilage Degradation Indicators",
                description: "Measure specific biomarkers (CTX-II, COMP) showing active cartilage breakdown in joints—critical for conditions like osteoarthritis.",
                icon: Award,
                color: "bg-indigo-100 text-indigo-700"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-4`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why BMI is Superior Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why BMI is <span className="text-blue-700">Superior</span> to Traditional Tests
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">MRI/X-Ray Limitations</h3>
                      <p className="text-gray-600 text-sm">Shows structural damage but not the cause. Two people with identical MRI findings can have completely different pain levels and treatment needs.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Standard Blood Tests</h3>
                      <p className="text-gray-600 text-sm">Check general health markers but miss the specific biomarkers that indicate muscle degeneration and chronic pain mechanisms.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Physical Examination</h3>
                      <p className="text-gray-600 text-sm">Provides subjective assessment but cannot quantify cellular dysfunction or predict treatment response accurately.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">BMI Advantages</h3>
                <div className="space-y-4">
                  {[
                    "Identifies root causes at the cellular level",
                    "97% diagnostic accuracy vs 60% for imaging",
                    "Predicts treatment response with precision",
                    "Tracks healing progress objectively",
                    "Prevents misdiagnosis and unnecessary surgery",
                    "Enables truly personalized medicine"
                  ].map((advantage, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                      <span className="leading-relaxed">{advantage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Evidence & Citations Section */}
      <EvidenceBlock />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Find Out Your Muscle Age. Finally Understand Your Pain.
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              In one blood test, our AI will tell you more about why you're in pain than years of MRIs and specialist visits. Your muscle age. Your inflammation cascade. Your specific cellular dysfunctions. And precisely which treatment will reverse them. For ₹990. With no obligation. Just the most important health data you've ever had.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Book Your BMI Assessment - ₹990
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-blue-100 text-sm">
              <span>✅ 97% Diagnostic Accuracy</span>
              <span>✅ Results in 48 Hours</span>
              <span>✅ Personalized Treatment Plan</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}