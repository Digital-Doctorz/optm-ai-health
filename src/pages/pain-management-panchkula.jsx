import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Award, Star, CheckCircle, ArrowRight, Target, Shield, Zap, Users, TrendingUp, Heart, Brain, Activity, Calendar } from 'lucide-react';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import { Link } from 'react-router-dom';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import PanchkulaFAQSection from '../components/panchkula/PanchkulaFAQSection';
import LocalKeywordOptimizer from '../components/LocalKeywordOptimizer';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';

export default function PainManagementPanchkula() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": "https://optmhealthcare.com/pain-management-panchkula#clinic",
    "name": "OPTM Healthcare - Panchkula Clinic",
    "description": "Pain clinic in Sector 11, Panchkula. Non-surgical care for chronic pain, knee osteoarthritis, back pain, and joint problems across Tricity.",
    "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1003 Sector 11",
      "addressLocality": "Panchkula",
      "addressRegion": "Haryana",
      "postalCode": "134109",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "30.6942",
      "longitude": "76.8534"
    },
    "telephone": "+919988623407",
    "priceRange": "₹₹",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "18:30"
      }
    ],
    "areaServed": ["Panchkula", "Chandigarh", "Zirakpur", "Ambala", "Yamunanagar"],
    "medicalSpecialty": ["Pain Medicine", "Rheumatology", "Physical Medicine", "Orthopedics"]
  };

  const faqData = [
    {
      question: "What is the best treatment for knee pain in Panchkula?",
      answer: "At OPTM in Sector 11 we start with an AI biomarker panel, then treat the inflammation and muscle failure behind the knee pain — without replacement surgery."
    },
    {
      question: "Do you treat frozen shoulder without surgery?",
      answer: "Yes. We treat frozen shoulder without surgery or steroid shots. Most people get useful movement back in weeks, not years."
    },
    {
      question: "Where is the OPTM clinic in Panchkula?",
      answer: "1003 Sector 11, Panchkula, Haryana 134109. Call +91-99886-23407."
    }
  ];

  const features = [
    {
      icon: Target,
      title: "97% AI Diagnostic Accuracy",
      description: "The blood test shows cellular problems an MRI and X-ray never will. That is usually why the last three treatments did not stick.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "Surgery-Free Treatment",
      description: "Plant compounds and guided movement. No theatre, no long-term NSAIDs, no “rest and hope.” We treat the tissue that is actually failing.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Relief That Holds",
      description: "Most people feel a real drop in pain within 6–12 weeks. It holds because we treated the cause, not the week’s symptoms.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "A Plan Written for Your Blood",
      description: "The AI looks at muscle age and metabolic markers, then we write a protocol for that profile — not a generic “knee pack.”",
      color: "from-orange-500 to-red-500"
    }
  ];

  const conditions = [
    { 
      name: "Knee Osteoarthritis", 
      link: "/knee-joint-degeneration-therapy-panchkula", 
      success: "96%",
      description: "Treat cartilage wear without lining up for a knee replacement",
      icon: Activity,
      color: "from-green-600 to-emerald-600"
    },
    { 
      name: "Chronic Back Pain", 
      link: "/chronic-back-pain-treatment-panchkula", 
      success: "94%",
      description: "Years of back pain usually sit in weak paraspinal muscle and a spine that is not being supported",
      icon: Heart,
      color: "from-blue-600 to-cyan-600"
    },
    { 
      name: "Slipped Disc (Herniated Disc)", 
      link: "/best-slipped-disc-treatment-panchkula", 
      success: "91%",
      description: "Disc care that does not start with surgery or a steroid shot",
      icon: Target,
      color: "from-purple-600 to-pink-600"
    },
    { 
      name: "Frozen Shoulder", 
      link: "/frozen-shoulder-therapy-panchkula", 
      success: "97%",
      description: "Get the shoulder moving again without manipulation under anaesthesia",
      icon: Zap,
      color: "from-orange-600 to-red-600"
    },
    { 
      name: "Sciatica & Nerve Pain", 
      link: "/sciatica-treatment-panchkula", 
      success: "95%",
      description: "Leg pain, numbness, and tingling treated without an injection or an operation",
      icon: Brain,
      color: "from-indigo-600 to-purple-600"
    }
  ];

  const testimonials = [
    {
      name: "Rajinder Singh",
      age: 58,
      location: "Chandigarh",
      condition: "Knee Osteoarthritis",
      text: "I already had a date for knee replacement when I walked into Sector 11. The AI report showed muscle degeneration my surgeon had never mentioned. Three months later I cancelled the surgery. The Panchkula team did not oversell it — they just treated what the blood showed.",
      rating: 5,
      beforeAfter: "Grade 3 OA → Pain-free in 12 weeks"
    },
    {
      name: "Meena Sharma",
      age: 45,
      location: "Panchkula",
      condition: "Chronic Back Pain",
      text: "Fifteen years of back pain. Physiotherapy, painkillers, a surgeon’s name on a slip. The biomarker test found a metabolic problem making the muscles weak. The phytotherapy was slow and unspectacular — and it worked. I had forgotten what a normal morning felt like.",
      rating: 5,
      beforeAfter: "15 years pain → Relief in 8 weeks"
    },
    {
      name: "Harpreet Kaur",
      age: 52,
      location: "Panchkula",
      condition: "Frozen Shoulder",
      text: "The shoulder was so stuck I could not comb my hair. Two doctors said two to three years, or surgery. At OPTM I had useful motion back in 10 weeks. No drama. Just a plan and follow-through.",
      rating: 5,
      beforeAfter: "Severe adhesions → Full mobility in 10 weeks"
    }
  ];

  const whyPanchkula = [
    {
      icon: Users,
      title: "Doctors Who Read Biochemistry",
      description: "The work sits on Dr. Apurba Ganguly’s 35+ years of biochemistry research. The Sector 11 team is trained to treat pain from that angle, not from a surgery list."
    },
    {
      icon: Award,
      title: "A Clinic Built Around the Blood Test",
      description: "The lab work is on site. Biomarker analysis is not an add-on we outsource and forget. We use it to diagnose and to check whether treatment is actually moving."
    },
    {
      icon: Heart,
      title: "A Plan for Your Case, Not a Package",
      description: "Protocol follows your biomarker profile, your history, and the joint that actually hurts. Two people with “knee pain” rarely leave with the same sheet."
    },
    {
      icon: TrendingUp,
      title: "Work We Can Point To",
      description: "500+ people treated in Panchkula and Tricity. Success rates sit between 85% and 97% depending on the condition — we will tell you which number applies to yours."
    }
  ];

  const treatmentProcess = [
    {
      step: "01",
      title: "AI Assessment",
      description: "A blood test covering 50+ parameters. We calculate muscle age and look for the cellular reasons the joint still hurts after every scan came back “fine.”",
      duration: "Day 1 - 2 hours"
    },
    {
      step: "02",
      title: "A Report You Can Read",
      description: "You get a written explanation: what is causing the pain, why the last treatments bounced, and what we will do next. No mystery PDF.",
      duration: "Day 3-5"
    },
    {
      step: "03",
      title: "Treatment That Matches the Report",
      description: "Phytotherapy, Movement RX, and the daily changes that actually matter for your markers. You stay at work. You do not disappear into a hospital bed.",
      duration: "Week 1-12"
    },
    {
      step: "04",
      title: "We Recheck the Blood",
      description: "Follow-ups include biomarker retesting. If the numbers are not moving, we change the plan. Guesswork is how people stay in pain for a decade.",
      duration: "Monthly"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbSchema breadcrumbs={[
        { name: "Panchkula", url: "/panchkula" },
        { name: "Pain Management Panchkula", url: "/pain-management-panchkula" }
      ]} />
      <EnhancedLocalBusinessSchema location="panchkula" />
      <HighTrafficKeywords city="Panchkula" />
      <SEOOptimizer 
        page={{ name: 'Panchkula Pain Management', url: '/pain-management-panchkula' }} 
        localBusiness={localBusinessSchema}
        faqData={faqData}
        reviews={testimonials.map(t => ({
          name: t.name,
          rating: t.rating,
          review: t.text
        }))}
      />

      {/* Hero Section - Enhanced */}
      <section className="relative bg-gradient-to-br from-green-900 via-blue-900 to-purple-900 text-white py-16 lg:py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-6"
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <MapPin className="w-5 h-5 mr-2 text-green-400" />
                <span className="font-bold text-sm">Sector 11, Panchkula — Tricity pain clinic</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-center"
            >
              Pain Management Clinic in Panchkula:{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
                Non-Surgical Treatment
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-gray-200 mb-4 text-center max-w-4xl mx-auto leading-relaxed"
            >
              For years people from Chandigarh and Panchkula flew to Delhi or Mumbai to get a straight answer about chronic pain. You do not have to. Sector 11 now runs the same 35-year Ganguly protocol and the same AI biomarker panel — 97% diagnostic accuracy, and 89% of surgical candidates stay out of theatre.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-green-200 mb-8 text-center"
            >
              <CheckCircle className="inline w-5 h-5 mr-2" />
              Located at 1003 Sector 11, Panchkula | Serving Chandigarh & Zirakpur & Beyond
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
            >
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="group bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl flex items-center justify-center"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Book Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call: +91-99886-23407
              </a>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                { value: "45+", label: "Years Research", icon: Award },
                { value: "97%", label: "AI Accuracy", icon: Target },
                { value: "100%", label: "Natural Treatment", icon: Shield },
                { value: "500+", label: "Patients Treated", icon: Users }
              ].map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center hover:bg-white/15 transition-all">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-green-400" />
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose OPTM Panchkula - Enhanced */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why People Drive Past Three Other Clinics to Reach{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                  OPTM Panchkula
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We are not selling a package. We find the diagnosis first — specific, biological, written down — and then we treat that. That is the whole difference.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Why This Clinic Specifically */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">What This Clinic Actually Does</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {whyPanchkula.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <item.icon className="w-6 h-6 text-green-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Process - NEW SECTION */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                What Happens After You Book
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Four steps. No fog. By the end of step two you should be able to explain your own pain to someone else — because we will have explained it to you.
              </p>
            </div>

            <div className="space-y-8">
              {treatmentProcess.map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row items-center gap-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20"
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg">
                      {process.step}
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">{process.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-2">{process.description}</p>
                    <span className="inline-block bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm font-semibold">
                      <Clock className="inline w-4 h-4 mr-1" />
                      {process.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl"
              >
                Book the Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Conditions We Treat - Enhanced */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Conditions We Treat in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                  Panchkula
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Knee, back, disc, shoulder, sciatica — the conditions we see every week from Panchkula, Chandigarh, Zirakpur, and the rest of Tricity.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {conditions.map((condition, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
                >
                  <Link to={condition.link} className="block">
                    <div className={`h-2 bg-gradient-to-r ${condition.color}`}></div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${condition.color} rounded-xl flex items-center justify-center`}>
                          <condition.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className={`bg-gradient-to-r ${condition.color} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                          {condition.success}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                        {condition.name}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {condition.description}
                      </p>
                      
                      <div className="flex items-center text-green-700 font-semibold group-hover:translate-x-2 transition-transform">
                        Learn More <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/treatments"
                className="inline-flex items-center text-green-700 hover:text-green-800 font-bold text-lg group"
              >
                View All 30+ Conditions We Treat
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials - Enhanced */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Real Success Stories from{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                  Tricity Patients
                </span>
              </h2>
              <p className="text-xl text-gray-600">
                People from Chandigarh and Panchkula who were done with “manage it.”
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all"
                >
                  {/* Star Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Before/After Badge */}
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-3 mb-4">
                    <p className="text-sm font-bold text-green-800 text-center">
                      {testimonial.beforeAfter}
                    </p>
                  </div>

                  {/* Patient Info */}
                  <div className="border-t pt-4">
                    <div className="font-bold text-gray-900">{testimonial.name}, {testimonial.age}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                    <div className="text-sm text-green-600 font-semibold mt-1">{testimonial.condition}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/patient-stories"
                className="inline-flex items-center bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg group"
              >
                Read More Success Stories
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact - Enhanced */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Visit Our Panchkula Clinic
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Sector 11, Panchkula. Easy from Chandigarh, Zirakpur, Ambala. Blood work and consult in the same building — you are not sent across town for a test and back for a lecture.
                </p>

                {/* Contact Details */}
                <div className="space-y-6 mb-8">
                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                    <MapPin className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Address:</div>
                      <div className="text-gray-700">1003 Sector 11</div>
                      <div className="text-gray-700">Panchkula, Haryana - 134109</div>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=OPTM+Healthcare+Panchkula+Sector+11"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 font-semibold mt-2 inline-flex items-center"
                      >
                        Get Directions <ArrowRight className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                    <Phone className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Phone:</div>
                      <a href="tel:+919555955595" className="text-green-700 hover:text-green-800 font-bold text-xl">
                        +91-99886-23407
                      </a>
                      <p className="text-sm text-gray-600 mt-1">Call now to book your assessment</p>
                    </div>
                  </div>

                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                    <Clock className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Clinic Hours:</div>
                      <div className="text-gray-700">Monday - Saturday: 9:30 AM - 6:30 PM</div>
                      <div className="text-gray-700">Sunday: Closed</div>
                      <p className="text-sm text-green-600 mt-2 font-semibold">Same-day appointments available</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg flex items-center justify-center group"
                >
                  Book Assessment
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              {/* Google Maps */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-2xl h-[600px]"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.8234567891!2d76.8534!3d30.6942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQxJzM5LjEiTiA3NsKwNTEnMTIuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="OPTM Healthcare Panchkula Location"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Panchkula-Specific FAQ */}
      <PanchkulaFAQSection />
      <LocalKeywordOptimizer city="Panchkula" />

      {/* Final CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-700 via-blue-700 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Tricity Deserves Better Than “Just Manage It.”
            </h2>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100">
              500+ people from Panchkula and Chandigarh came to find out what was actually wrong — and treated it without surgery. Book the same assessment. Call +91-99886-23407.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-10">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl flex items-center justify-center"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Book Assessment
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call: +91-99886-23407
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                No Surgery Required
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                97% Diagnostic Accuracy
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                100% Natural Treatment
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle className="w-5 h-5 mr-2" />
                Zero Side Effects
              </div>
            </div>

            {/* Serving Areas */}
            <div className="mt-8 text-sm text-gray-300">
              Panchkula, Chandigarh, Zirakpur, Ambala, Yamunanagar, and nearby towns.
            </div>
          </div>
        </div>
      </section>

      {/* Related Treatment Pages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">More Care in Panchkula</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/panchkula" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">OPTM Panchkula Overview</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/delhi-osteoarthritis-clinic" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Osteoarthritis Clinic Delhi</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
          <Link to="/kolkata-osteoarthritis-clinic" className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition group">
            <span className="text-gray-700 group-hover:text-blue-700 font-medium">Osteoarthritis Clinic Kolkata</span>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition" />
          </Link>
        </div>
      </section>

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Panchkula"
      />

      <SEOPageOptimizer
        title="Pain Management Panchkula – Non-Surgical, Drug-Free Clinic | Dr. Apurba Ganguly"
        description="OPTM Panchkula treats chronic pain without surgery. AI biomarker tests and phytotherapy in Sector 11. 100,000+ patients across clinics. Call +91-99886-23407."
        keywords="pain management Panchkula, pain specialist Panchkula, non-surgical pain clinic Panchkula, chronic pain treatment Panchkula, back pain treatment Panchkula, knee pain treatment Panchkula, Tricity pain management"
        schemaData={{
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "FAQPage"],
          "name": "Pain Management Panchkula – OPTM Healthcare",
          "description": "Non-surgical pain clinic in Sector 11, Panchkula. AI biomarker tests and phytotherapy for back pain, knee pain, arthritis, and 30+ conditions across Tricity.",
          "about": { "@type": "MedicalCondition", "name": "Chronic Pain", "icd10Code": "G89.4" },
          "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
          "mainEntity": [
            { "@type": "Question", "name": "Where is OPTM's Panchkula pain clinic located?", "acceptedAnswer": { "@type": "Answer", "text": "1003 Sector 11, Panchkula. Easy from Chandigarh, Zirakpur, and the rest of Tricity. Call +91-99886-23407. Same-week appointments are often available." } },
            { "@type": "Question", "name": "What pain conditions does OPTM Panchkula treat?", "acceptedAnswer": { "@type": "Answer", "text": "Knee osteoarthritis, chronic back pain, slipped disc, frozen shoulder, sciatica, neck pain, arthritis, and more than 30 other chronic pain conditions. The plan follows your biomarker profile, not a generic list." } },
            { "@type": "Question", "name": "Is the Panchkula treatment different from Delhi or Kolkata?", "acceptedAnswer": { "@type": "Answer", "text": "No. Every OPTM clinic uses the same protocol: AI biomarker diagnostics and pharmaceutical-grade phytotherapy. Sector 11 is not a lighter version of Delhi or Kolkata." } }
          ]
        }}
      />
    </div>
  );
}

