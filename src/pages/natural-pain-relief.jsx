import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Shield, Heart, Award, CheckCircle, ArrowRight, Star, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';

export default function NaturalPainReliefPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const naturalBenefits = [
    {
      icon: Leaf,
      title: "100% Plant-Based Medicines",
      description: "Our phyto-molecular therapies are derived entirely from medicinal plants, ensuring pure and gentle healing."
    },
    {
      icon: Shield,
      title: "Zero Side Effects",
      description: "Unlike synthetic drugs, our natural protocols work with your body's healing mechanisms without harmful side effects."
    },
    {
      icon: Heart,
      title: "Addresses Root Cause",
      description: "Natural therapies target the underlying inflammation and dysfunction, not just pain symptoms."
    },
    {
      icon: Award,
      title: "Scientifically Validated",
      description: "Our natural protocols are backed by clinical research and endorsed by international medical bodies."
    }
  ];

  const conditionsTreated = [
    "Chronic Back Pain & Sciatica",
    "Arthritis & Joint Pain", 
    "Fibromyalgia & Muscle Pain",
    "Migraines & Tension Headaches",
    "Neck Pain & Cervical Spondylosis",
    "Knee Pain & Osteoarthritis",
    "Rheumatoid Arthritis",
    "Sports Injuries & Recovery",
    "Post-Surgical Pain",
    "Neuropathic Pain Conditions"
  ];

  const patientResults = [
    {
      name: "Rajesh Kumar",
      age: "52, Delhi",
      condition: "Chronic Back Pain",
      result: "90% pain reduction in 6 weeks with turmeric-based therapy",
      duration: "Pain-free for 2 years"
    },
    {
      name: "Priya Sharma", 
      age: "45, Kolkata",
      condition: "Knee Arthritis",
      result: "Avoided knee replacement surgery using natural protocols",
      duration: "Walking normally after 8 weeks"
    },
    {
      name: "Vikram Singh",
      age: "38, Panchkula", 
      condition: "Migraine",
      result: "95% reduction in migraine frequency with herbal treatment",
      duration: "Migraine-free for 18 months"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link to="/" className="hover:text-green-600">Home</Link>
              <span className="mx-2">→</span>
              <span className="text-green-700 font-medium">Natural Pain Relief</span>
            </div>

            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-8">
              🌿 100% Natural • Zero Side Effects • Scientifically Proven
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Natural Pain Relief That 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600 block">
                Actually Works
              </span>
            </h1>

            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
              Experience the power of nature's pharmacy. Our scientifically-formulated plant-based medicines provide lasting pain relief without the risks of synthetic drugs. Join 100,000+ patients who chose natural healing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button onClick={() => setIsBookingModalOpen(true)} className="bg-gradient-to-r from-green-700 to-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center">
                Start Natural Treatment - ₹990
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <div className="flex items-center text-gray-600">
                <Star className="w-5 h-5 text-yellow-400 mr-1" />
                <span className="font-semibold">4.9/5 from 15,000+ patients</span>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-green-600 mr-2" />
                <span>Ministry of AYUSH Approved</span>
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 text-green-600 mr-2" />
                <span>EMA Recognized</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                <span>92% Success Rate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Natural Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Natural Pain Relief?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlike synthetic painkillers that mask symptoms and cause side effects, natural therapies heal your body from within.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {naturalBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions Treated Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Conditions We Treat <span className="text-green-700">Naturally</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our plant-based protocols have successfully treated thousands of patients across these pain conditions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conditionsTreated.map((condition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-green-100"
              >
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  <span className="text-gray-900 font-medium">{condition}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Real Patients, Real <span className="text-green-700">Natural Results</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our natural therapies transformed lives across India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {patientResults.map((patient, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{patient.name}</h3>
                <p className="text-green-700 font-medium mb-2">{patient.age} • {patient.condition}</p>
                <p className="text-gray-700 mb-4 italic">"{patient.result}"</p>
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium inline-block">
                  ✅ {patient.duration}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-emerald-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Experience Natural Healing?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Join thousands who chose natural pain relief. Book your comprehensive assessment and take the first step toward drug-free healing.
            </p>

            <div className="bg-white rounded-2xl p-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-700 mb-2">₹990/-</div>
                <div className="text-gray-600 mb-4">Complete Natural Pain Assessment</div>
                <ul className="text-left text-gray-700 mb-6 max-w-md mx-auto">
                  <li className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    AI-powered biomarker analysis
                  </li>
                  <li className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    Personalized natural protocol
                  </li>
                  <li className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    Expert consultation included
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    Zero side effects guarantee
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="tel:+919555955595" className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" />
                Call +91-95559-55595
              </a>
              <a href="tel:+919555955595" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-green-700 transition-all duration-300">
                Call Now +91-9555-9555-95
              </a>
            </div>

            {/* Clinic Locations */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-green-100">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <Link to="/pain-management-delhi" className="hover:text-white">Delhi Clinic</Link>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <Link to="/pain-management-kolkata" className="hover:text-white">Kolkata Clinic</Link>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <Link to="/pain-management-panchkula" className="hover:text-white">Panchkula Clinic</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Breadcrumb Schema */}
      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Natural Pain Relief", url: "/natural-pain-relief" }
      ]} />

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <MedicalAuthorByline
          lastUpdated="2026-05-01"
          nextReviewDue="2026-08-01"
          readTime="4 min"
        />
      </div>

      <SEOPageOptimizer
        title="Natural Pain Relief India – Plant-Based, Drug-Free | OPTM Healthcare"
        description="Discover OPTM's evidence-based natural pain relief. AI-guided plant-based phyto-molecular therapy for back pain, arthritis, migraines & more. No drugs, no side effects. Book ₹990 assessment."
        keywords="natural pain relief India, plant-based pain treatment, natural pain management, drug-free pain relief, phytotherapy India, alternative pain treatment, herbal pain relief"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Natural Pain Relief – OPTM Healthcare",
          "description": "Evidence-based natural pain relief using AI-guided phyto-molecular therapy. Treats back pain, arthritis, migraines, and 30+ conditions without drugs or surgery.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Pain" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Is natural pain relief as effective as medication?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, when based on clinical evidence. OPTM's pharmaceutical-grade phyto-molecular compounds target specific inflammatory pathways with precision. Our patients report 94%+ success rates across 30+ conditions, without the side effects of NSAIDs or opioids." } },
            { "@type": "Question", "name": "How quickly does natural pain relief work at OPTM?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience 40-60% pain reduction within 2-3 weeks of starting phyto-molecular therapy. Full results typically develop over 12-16 weeks as tissue repair and regeneration occur at the cellular level." } },
            { "@type": "Question", "name": "What conditions can OPTM treat naturally?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM treats 30+ chronic pain conditions including knee osteoarthritis, chronic back pain, slipped disc, frozen shoulder, sciatica, rheumatoid arthritis, migraines, fibromyalgia, tendonitis, bursitis, and more. Book a ₹990 assessment to find out if your condition is treatable." } }
          ]
        }}
      />

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}