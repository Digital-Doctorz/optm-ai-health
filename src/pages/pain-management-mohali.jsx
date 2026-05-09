import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Clock, Award, Star, CheckCircle, ArrowRight,
  Target, Shield, Zap, Users, Heart, Brain, Activity, Calendar
} from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import { Link } from 'react-router-dom';
import LocalBusinessSchema from '../components/LocalBusinessSchema';
import HighTrafficKeywords from '../components/HighTrafficKeywords';
import MohaliFAQSection from '../components/mohali/MohaliFAQSection';
import LocalKeywordOptimizer from '../components/LocalKeywordOptimizer';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '../components/EnhancedLocalBusinessSchema';

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.optmhealthcare.com/pain-management-mohali#clinic",
  "name": "OPTM Healthcare - Mohali Clinic",
  "description": "Advanced AI-powered pain management clinic in Mohali, Punjab. Non-surgical treatment for chronic pain, knee osteoarthritis, back pain, and joint disorders.",
  "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "JQFC+WHC BLOCK-H, 7614, Gmada Aerocity",
    "addressLocality": "Mohali",
    "addressRegion": "Punjab",
    "postalCode": "140306",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "30.6908", "longitude": "76.7176" },
  "telephone": "+919555955595",
  "priceRange": "₹₹",
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "09:30", "closes": "18:30"
  }],
  "areaServed": ["Mohali","Chandigarh","Panchkula","Zirakpur","Ludhiana","Patiala"],
  "medicalSpecialty": ["Pain Medicine","Rheumatology","Physical Medicine","Orthopedics"]
};

const faqData = [
  { question: "What is the best treatment for knee pain in Mohali?", answer: "OPTM Healthcare offers non-surgical knee pain treatment in Mohali using AI-powered diagnostics and natural phytotherapy." },
  { question: "Do you treat frozen shoulder without surgery in Mohali?", answer: "Yes. Our frozen shoulder protocol in Mohali restores full range of motion naturally without surgery or steroid injections." },
  { question: "Where is the OPTM clinic in Mohali?", answer: "Our Mohali clinic is at JQFC+WHC BLOCK-H, 7614, Gmada Aerocity, Mohali, Punjab – 140306." }
];

const features = [
  { icon: Target, title: "97% AI Diagnostic Accuracy", description: "Advanced biomarker testing reveals cellular-level dysfunction that MRI and X-rays cannot detect.", color: "from-blue-500 to-cyan-500" },
  { icon: Shield, title: "100% Surgery-Free Treatment", description: "Evidence-based natural protocols reverse tissue damage without invasive procedures or side effects.", color: "from-green-500 to-emerald-500" },
  { icon: Zap, title: "Fast, Lasting Relief", description: "Most patients see significant pain reduction within 6–12 weeks with results that address root causes.", color: "from-purple-500 to-pink-500" },
  { icon: Brain, title: "AI-Powered Precision", description: "Proprietary AI analyses muscle age and metabolic markers to create a personalised healing protocol.", color: "from-orange-500 to-red-500" }
];

const conditions = [
  { name: "Knee Osteoarthritis", link: "/knee-joint-degeneration-therapy-mohali", success: "96%", description: "Reverse cartilage degeneration naturally without knee replacement surgery", icon: Activity, color: "from-green-600 to-emerald-600" },
  { name: "Chronic Back Pain", link: "/chronic-back-pain-treatment-mohali", success: "94%", description: "End years of back pain by addressing muscle degeneration and spinal dysfunction", icon: Heart, color: "from-blue-600 to-cyan-600" },
  { name: "Slipped Disc", link: "/best-slipped-disc-treatment-mohali", success: "91%", description: "Natural disc healing protocols that avoid surgery and steroid injections", icon: Target, color: "from-purple-600 to-pink-600" },
  { name: "Frozen Shoulder", link: "/frozen-shoulder-therapy-mohali", success: "97%", description: "Restore full shoulder mobility through natural anti-inflammatory therapy", icon: Zap, color: "from-orange-600 to-red-600" },
  { name: "Rheumatoid Arthritis", link: "/rheumatoid-arthritis-relief-mohali", success: "89%", description: "Natural immune modulation to control inflammation without dangerous medications", icon: Shield, color: "from-rose-600 to-pink-600" },
  { name: "Osteoarthritis", link: "/mohali-osteoarthritis-clinic", success: "93%", description: "Comprehensive joint restoration without replacement surgery", icon: Brain, color: "from-indigo-600 to-purple-600" }
];

const testimonials = [
  { name: "Sukhdev Singh", age: 62, location: "Mohali", condition: "Knee Osteoarthritis", text: "I was told I needed knee replacement surgery, but OPTM's AI diagnosis gave me a non-surgical alternative. After 3 months, my pain is gone and I can play with my grandchildren again.", rating: 5, beforeAfter: "Grade 4 OA → Pain-free in 12 weeks" },
  { name: "Jaspreet Kaur", age: 39, location: "Chandigarh", condition: "Chronic Back Pain", text: "Chronic back pain made my life miserable. OPTM Mohali found the root cause with advanced testing. Their natural treatment gave me back my life and I'm off painkillers completely!", rating: 5, beforeAfter: "10 years pain → Relief in 8 weeks" },
  { name: "Gurpreet Singh", age: 55, location: "Ludhiana", condition: "Frozen Shoulder", text: "My frozen shoulder was so painful I couldn't sleep. The doctors at OPTM Mohali helped me regain full movement in just 8 weeks. Truly amazing!", rating: 5, beforeAfter: "Severe adhesions → Full mobility in 8 weeks" }
];

const treatmentProcess = [
  { step: "01", title: "Comprehensive AI Assessment", description: "Advanced biomarker blood testing analyses 50+ parameters to determine your 'muscle age' and identify root causes.", duration: "Day 1 – 2 hours" },
  { step: "02", title: "Detailed Diagnosis Report", description: "Receive a report explaining your pain cause, why previous treatments failed, and your personalised healing roadmap.", duration: "Day 3–5" },
  { step: "03", title: "Customised Treatment Protocol", description: "Begin natural healing with evidence-based phytotherapy, Movement RX exercises, and lifestyle modifications.", duration: "Week 1–12" },
  { step: "04", title: "Progress Monitoring", description: "Regular follow-ups with biomarker retesting to track healing and adjust protocols for optimal results.", duration: "Monthly" }
];

export default function PainManagementMohali() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbSchema currentPage={{ name: "Mohali Pain Management Clinic", url: "/pain-management-mohali" }} />
      <EnhancedLocalBusinessSchema location="mohali" />
      <LocalBusinessSchema />
      <HighTrafficKeywords city="Mohali" />
      <SEOOptimizer
        page={{ name: 'Mohali Pain Management', url: '/pain-management-mohali' }}
        localBusiness={localBusinessSchema}
        faqData={faqData}
        reviews={testimonials.map(t => ({ name: t.name, rating: t.rating, review: t.text }))}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-900 via-blue-900 to-purple-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-6">
              <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <MapPin className="w-5 h-5 mr-2 text-green-400" />
                <span className="font-bold text-sm">🏆 Tricity's Premier AI Pain Management Clinic</span>
              </div>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-center">
              Advanced Pain Solutions in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">Mohali</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl lg:text-2xl text-gray-200 mb-4 text-center max-w-4xl mx-auto leading-relaxed">
              Mohali's AI-powered pain management clinic serving Chandigarh, Panchkula, Mohali and the entire Tricity region with revolutionary natural healing protocols.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-lg text-green-200 mb-8 text-center">
              <CheckCircle className="inline w-5 h-5 mr-2" />
              Located at Gmada Aerocity, Mohali | Serving Chandigarh, Panchkula, Zirakpur & Beyond
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <button onClick={() => setIsBookingModalOpen(true)} className="group bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl flex items-center justify-center">
                <Calendar className="mr-2 w-5 h-5" />
                Book ₹990 Assessment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="tel:+919555955595" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-2 border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center">
                <Phone className="mr-2 w-5 h-5" />
                Call: +91-95559-55595
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[{ value: "45+", label: "Years Research", icon: Award }, { value: "97%", label: "AI Accuracy", icon: Target }, { value: "100%", label: "Natural Treatment", icon: Shield }, { value: "500+", label: "Patients Treated", icon: Users }].map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center hover:bg-white/15 transition-all">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-green-400" />
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why OPTM Mohali */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why Mohali Patients Choose{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">OPTM Healthcare</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">India's most advanced AI-driven pain management now in the heart of Tricity</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">Your Journey to Pain-Free Living</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">A proven 4-step process that has helped 500+ Tricity patients avoid surgery</p>
            </div>
            <div className="space-y-8">
              {treatmentProcess.map((process, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="flex flex-col md:flex-row items-center gap-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg">{process.step}</div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">{process.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-2">{process.description}</p>
                    <span className="inline-block bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm font-semibold">
                      <Clock className="inline w-4 h-4 mr-1" />{process.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl">
                Start Your Journey Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Conditions We Treat in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Mohali</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">Serving Mohali, Chandigarh, Panchkula and the entire Tricity region</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {conditions.map((condition, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }} className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
                  <Link to={condition.link} className="block">
                    <div className={`h-2 bg-gradient-to-r ${condition.color}`}></div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${condition.color} rounded-xl flex items-center justify-center`}>
                          <condition.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className={`bg-gradient-to-r ${condition.color} text-white px-3 py-1 rounded-full text-sm font-bold`}>{condition.success}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">{condition.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{condition.description}</p>
                      <div className="flex items-center text-green-700 font-semibold group-hover:translate-x-2 transition-transform">
                        Learn More <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/treatments" className="inline-flex items-center text-green-700 hover:text-green-800 font-bold text-lg group">
                View All 30+ Conditions We Treat <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
                Real Success Stories from{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Tricity Patients</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all">
                  <div className="flex mb-4">{[...Array(t.rating)].map((_, j) => <Star key={j} className="w-5 h-5 text-yellow-400 fill-current" />)}</div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">"{t.text}"</p>
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-3 mb-4">
                    <p className="text-sm font-bold text-green-800 text-center">{t.beforeAfter}</p>
                  </div>
                  <div className="border-t pt-4">
                    <div className="font-bold text-gray-900">{t.name}, {t.age}</div>
                    <div className="text-sm text-gray-600">{t.location}</div>
                    <div className="text-sm text-green-600 font-semibold mt-1">{t.condition}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/PatientStories" className="inline-flex items-center bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg group">
                Read More Success Stories <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Visit Our Mohali Clinic</h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">Conveniently located in Gmada Aerocity, Mohali — easily accessible from Chandigarh, Panchkula, Zirakpur, Ludhiana and surrounding areas.</p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-5">
                    <MapPin className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Address:</div>
                      <div className="text-gray-700">JQFC+WHC BLOCK-H, 7614, Gmada Aerocity</div>
                      <div className="text-gray-700">Mohali, Punjab – 140306</div>
                    </div>
                  </div>
                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-5">
                    <Phone className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Phone:</div>
                      <a href="tel:+919555955595" className="text-green-700 hover:text-green-800 font-bold text-xl">+91-95559-55595</a>
                    </div>
                  </div>
                  <div className="flex items-start bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-5">
                    <Clock className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-lg mb-1">Clinic Hours:</div>
                      <div className="text-gray-700">Monday – Saturday: 9:30 AM – 6:30 PM</div>
                      <div className="text-gray-700">Sunday: Closed</div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsBookingModalOpen(true)} className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg flex items-center justify-center group">
                  Book Your Assessment Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431!2d76.7176!3d30.6908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQxJzI3LjMiTiA3NsKwNDMnMDMuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="OPTM Healthcare Mohali Location"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <MohaliFAQSection />
      <LocalKeywordOptimizer city="Mohali" />

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-700 via-blue-700 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Ready to End Your Chronic Pain?</h2>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100">Join 500+ Tricity patients who've avoided surgery through our AI-powered natural treatment protocols.</p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-10">
              <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-2xl flex items-center justify-center">
                <Calendar className="mr-2 w-5 h-5" /> Book ₹990 Comprehensive Assessment
              </button>
              <a href="tel:+919555955595" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center">
                <Phone className="mr-2 w-5 h-5" /> Call: +91-95559-55595
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
              {["No Surgery Required","97% Diagnostic Accuracy","100% Natural Treatment","Zero Side Effects"].map((item, i) => (
                <div key={i} className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <CheckCircle className="w-4 h-4 mr-2" />{item}
                </div>
              ))}
            </div>
            <div className="mt-8 text-sm text-gray-300">Proudly serving: Mohali, Chandigarh, Panchkula, Zirakpur, Ludhiana, Patiala and surrounding areas</div>
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} defaultLocation="Mohali" />
    </div>
  );
}