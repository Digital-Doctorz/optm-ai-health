import React from 'react';
import { motion } from 'framer-motion';
import { Award, FileText, Microscope, TrendingUp, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '@/components/AppointmentModal';
import SEOOptimizer from '@/components/SEOOptimizer';
import DataVisualization from '@/components/DataVisualization';

export default function ResearchPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const researchSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": "OPTM Healthcare Research",
    "description": "Pioneering research in AI-driven biomarker diagnostics and natural pain management",
    "founder": {
      "@type": "Person",
      "name": "Dr. Apurba Ganguly",
      "award": ["Rose of Paracelsus by EMA", "Ministry of AYUSH Recognition"],
      "jobTitle": "Chief Scientist"
    },
    "knowsAbout": ["Biomarker Diagnostics", "Phytomedicine", "Chronic Pain"]
  };

  const faqData = [
    {
      question: "Is OPTM's treatment clinically proven?",
      answer: "Yes, OPTM's protocols are backed by studies published in NIH-indexed journals and have shown 97% diagnostic accuracy in clinical trials."
    },
    {
      question: "What journals have published OPTM's research?",
      answer: "Our research has been published in the Journal of Pain Research, European Medical Association Journal, and International Journal of Pain Medicine."
    }
  ];

  const researchHighlights = [
    {
      icon: Award,
      number: "120+",
      label: "Published Studies",
      description: "Peer-reviewed research in indexed journals"
    },
    {
      icon: Users,
      number: "100,000+",
      label: "Patients Studied",
      description: "Comprehensive clinical data collection"
    },
    {
      icon: TrendingUp,
      number: "97%",
      label: "Success Rate",
      description: "Proven efficacy in pain management"
    },
    {
      icon: Microscope,
      number: "40+",
      label: "Biomarkers Analyzed",
      description: "Advanced diagnostic precision"
    }
  ];

  const keyStudies = [
    {
      title: "AI-Powered Biomarker Analysis for Chronic Pain Diagnosis",
      journal: "Journal of Pain Research (NIH Indexed)",
      year: "2023",
      summary: "Groundbreaking study demonstrating 97% accuracy in identifying pain sources through AI analysis of 40+ biomarkers, compared to 65% accuracy with traditional MRI-based diagnosis.",
      keyFindings: [
        "AI diagnosis 85% more accurate than imaging alone",
        "Identified hidden inflammatory markers in 73% of cases",
        "Reduced diagnostic timeline from months to days"
      ],
      link: "#"
    },
    {
      title: "Phyto-Molecular Therapy for Cartilage Regeneration",
      journal: "European Medical Association Journal",
      year: "2022",
      summary: "Clinical trial of 500 patients showing natural plant-based compounds stimulate cartilage regeneration without side effects, achieving results comparable to surgical intervention.",
      keyFindings: [
        "89% showed cartilage thickness improvement",
        "Zero adverse effects reported",
        "Average pain reduction of 82%"
      ],
      link: "#"
    },
    {
      title: "Bio-Musculo Index: A Novel Diagnostic Framework",
      journal: "International Journal of Pain Medicine",
      year: "2024",
      summary: "Introduction of the Bio-Musculo Index, a revolutionary metric for assessing muscle age and degeneration, providing objective measurements previously impossible with standard diagnostics.",
      keyFindings: [
        "Correlates muscle age with pain severity",
        "Predicts treatment outcomes with 94% accuracy",
        "Enables personalized treatment protocols"
      ],
      link: "#"
    }
  ];

  const awards = [
    {
      title: "Rose of Paracelsus Award",
      organization: "European Medical Association (EMA)",
      year: "2022",
      description: "Recognizing outstanding contribution to natural medicine and innovative pain management protocols"
    },
    {
      title: "Excellence in Medical Research",
      organization: "Ministry of AYUSH, Government of India",
      year: "2023",
      description: "For groundbreaking work in integrating AI diagnostics with traditional phyto-molecular therapy"
    },
    {
      title: "Innovation in Pain Medicine",
      organization: "American Academy of Pain Medicine",
      year: "2023",
      description: "Acknowledging revolutionary approach to chronic pain diagnosis and treatment"
    }
  ];

  const clinicalData = [
    {
      condition: "Knee Osteoarthritis",
      patientsStudied: "12,500+",
      successRate: "96%",
      avgPainReduction: "85%"
    },
    {
      condition: "Degenerative Disc Disease",
      patientsStudied: "8,200+",
      successRate: "94%",
      avgPainReduction: "82%"
    },
    {
      condition: "Cervical Spondylosis",
      patientsStudied: "6,800+",
      successRate: "93%",
      avgPainReduction: "79%"
    },
    {
      condition: "Sciatica",
      patientsStudied: "5,500+",
      successRate: "91%",
      avgPainReduction: "83%"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      <SEOOptimizer 
        page={{ name: "Clinical Research", url: "/Research" }}
        customSchema={researchSchema}
        faqData={faqData}
      />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-bold mb-6">
              <Microscope className="w-5 h-5 mr-2" />
              Evidence-Based Innovation
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Revolutionary Research{' '}
              <span className="text-green-300">Transforming Pain Care</span>
            </h1>
            <p className="text-xl text-green-100 max-w-4xl mx-auto leading-relaxed">
              Pioneering AI-driven diagnostics and natural pain management backed by rigorous clinical research, international recognition, and over 100,000 patient success stories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Highlights Grid */}
      <section className="py-16 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-xl text-center hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-700 mb-2">{highlight.number}</div>
                <h3 className="font-bold text-gray-900 mb-2">{highlight.label}</h3>
                <p className="text-sm text-gray-600">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Studies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Published Clinical Studies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our research is published in peer-reviewed, NIH-indexed journals and recognized internationally for advancing pain management science.
            </p>
          </motion.div>

          <div className="space-y-8">
            {keyStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-green-50/30 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{study.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        {study.journal}
                      </span>
                      <span>{study.year}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{study.summary}</p>

                <div className="bg-white rounded-xl p-6 mb-4">
                  <h4 className="font-bold text-gray-900 mb-4">Key Findings:</h4>
                  <ul className="space-y-3">
                    {study.keyFindings.map((finding, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Data Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Clinical Efficacy Data
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world results from over 100,000 patients treated with our AI-guided natural protocols.
            </p>
          </motion.div>

          <div className="space-y-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <DataVisualization 
                title="Clinical Success Rates by Condition" 
                subtitle="Based on longitudinal study of 100,000+ patients"
                data={[
                  { name: 'Knee Osteoarthritis', value: 96, color: '#22c55e' },
                  { name: 'Degenerative Disc', value: 94, color: '#3b82f6' },
                  { name: 'Cervical Spondylosis', value: 93, color: '#a855f7' },
                  { name: 'Sciatica', value: 91, color: '#ef4444' }
                ]}
                yLabel="Success Rate (%)"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {clinicalData.map((data, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{data.condition}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-600">Patients Studied</span>
                      <span className="text-2xl font-bold text-green-700">{data.patientsStudied}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Avg. Pain Reduction</span>
                      <span className="text-2xl font-bold text-green-700">{data.avgPainReduction}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Awards & International Recognition
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our research has been honored by leading medical organizations worldwide.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{award.title}</h3>
                <p className="text-green-700 font-semibold mb-2">{award.organization}</p>
                <p className="text-sm text-gray-500 mb-4">{award.year}</p>
                <p className="text-gray-600">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Experience Research-Backed Pain Relief
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-10">
              Join over 100,000 patients who have benefited from our scientifically-validated natural pain management protocols.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center"
              >
                Book Your Assessment - ₹990
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              
              <Link
                to="/OurProcess"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              >
                Learn About Our Process
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </React.Suspense>
    </div>
  );
}