import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Award, Shield, Activity, Clock } from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';
import PageFAQ from '../components/PageFAQ';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';

const WhyChooseUsSection = React.lazy(() => import("../components/WhyChooseUsSection"));
const ProcessSection = React.lazy(() => import("../components/ProcessSection"));

// The clinic sits in Gariahat, but the practice treats patients from every
// Kolkata zone. Keep this grouped list in sync with CLINICS.kolkata.areaServed
// in src/seo/constants.js so the visible copy and the schema agree.
const KOLKATA_ZONES = [
  {
    zone: "South Kolkata",
    areas: "Gariahat, Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Kasba, Santoshpur, Garia, Baghajatin, Bansdroni, Behala",
  },
  {
    zone: "North Kolkata",
    areas: "Shyambazar, Dum Dum, Belghoria, Barrackpore, Barasat, Sodepur",
  },
  {
    zone: "Central Kolkata",
    areas: "Park Street, Bhowanipore, Alipore, Entally, Sealdah, Esplanade",
  },
  {
    zone: "East Kolkata",
    areas: "Salt Lake, New Town, Rajarhat, Science City, Chingrighata",
  },
  {
    zone: "West Kolkata",
    areas: "Howrah, Bally, Liluah, Salkia",
  },
];

const KOLKATA_CONDITIONS = [
  { name: "Knee Pain", url: "/knee-pain" },
  { name: "Knee Osteoarthritis", url: "/kolkata-osteoarthritis-clinic" },
  { name: "Back Pain", url: "/chronic-back-pain-treatment" },
  { name: "Joint Pain", url: "/kolkata-osteoarthritis-clinic" },
  { name: "Slipped Disc", url: "/best-slipped-disc-treatment" },
  { name: "Sciatica", url: "/sciatica-treatment" },
  { name: "Neck Pain & Cervical Spondylosis", url: "/cervical-spondylosis" },
  { name: "Frozen Shoulder", url: "/frozen-shoulder-therapy" },
  { name: "Knee Pain Treatment in Kolkata", url: "/knee-pain-treatment" },
];

export default function Kolkata() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Knee, Back & Joint Pain Treatment in Kolkata | Non-Surgical | OPTM Healthcare",
    "description": "Non-surgical knee pain, back pain and joint pain treatment for the whole of Kolkata. AI biomarker diagnostics and phytotherapy at the Gariahat clinic, serving patients from every Kolkata zone. 89% knee surgery avoidance rate.",
    "inLanguage": "en-IN",
    "keywords": "knee pain treatment Kolkata, back pain treatment Kolkata, joint pain treatment Kolkata, knee pain specialist Kolkata, back pain specialist Kolkata, joint pain specialist Kolkata, pain clinic Kolkata, knee osteoarthritis treatment Kolkata, arthritis treatment Kolkata, sciatica treatment Kolkata, slipped disc treatment Kolkata, neck pain doctor Kolkata, knee replacement alternative Kolkata, pain clinic Gariahat, knee pain treatment South Kolkata, back pain treatment North Kolkata, joint pain treatment Salt Lake, knee pain doctor New Town, back pain doctor Howrah, 89 percent surgery avoidance",
    "about": [
      { "@type": "MedicalCondition", "name": "Knee Pain" },
      { "@type": "MedicalCondition", "name": "Back Pain" },
      { "@type": "MedicalCondition", "name": "Joint Pain" },
    ],
    "areaServed": { "@type": "City", "name": "Kolkata" },
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Kolkata', url: '/kolkata' }} customSchema={schema} />

      {/* Static, keyword-complete summary for crawlers that do not run JS. */}
      <div className="sr-only">
        <p>Knee, back and joint pain treatment in Kolkata — non-surgical care at OPTM Healthcare.</p>
        <p>OPTM Healthcare is a pain clinic in Kolkata treating knee pain, back pain and joint pain without surgery for patients from North, South, Central, East and West Kolkata, Salt Lake, New Town, Howrah, Behala, Dum Dum and Barasat. Clinic: 145 Rash Behari Avenue, Gariahat, Kolkata 700029. Call +91-9555-9555-95.</p>
      </div>

      <div className="min-h-screen">
        <ErrorBoundary>
          <HeroSection
            seoH1Prefix="Knee Pain, Back Pain & Joint Pain Treatment in Kolkata — "
            headline="Kolkata's Non-Surgical Pain Clinic"
            highlight={"For Every Zone.\nFor Every Joint."}
            subheadline="Knee, back and joint pain treated at the root cause — AI biomarker diagnostics and phyto-molecular therapy. One Gariahat clinic serving patients from every part of Kolkata."
          />
        </ErrorBoundary>

        {/* E-E-A-T Components for AI Search & Trust Signals */}
        <SpeakableSchema />

        {/* AI-search / voice-answer summary */}
        <section className="py-8 bg-gray-50" aria-labelledby="quick-answers-heading">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 id="quick-answers-heading" className="sr-only">Quick Answers About Pain Treatment in Kolkata</h2>
              <VoiceSearchQA
                questions={[
                  { question: "Which Kolkata clinic treats knee pain, back pain and joint pain across the city?", answer: "OPTM Healthcare at 145 Rash Behari Avenue, Gariahat, treats knee pain, back pain and joint pain without surgery for patients from every Kolkata zone — North, South, Central, East and West Kolkata, Salt Lake, New Town, Howrah, Behala, Dum Dum and Barasat." },
                  { question: "Is there a non-surgical knee pain specialist in Kolkata?", answer: "Yes. OPTM's knee pain specialists in Kolkata treat knee osteoarthritis, cartilage damage and joint degeneration with AI biomarker diagnostics and phyto-molecular therapy. In our 2019–2024 cohort of 1,000+ patients advised knee replacement, 89% avoided surgery (OPTM internal audit)." },
                  { question: "Can back pain be treated in Kolkata without surgery?", answer: "Yes. OPTM provides non-surgical back pain treatment in Kolkata for chronic lower back pain, slipped disc and sciatica using AI muscle-age diagnostics and phytotherapy, with a reported 94%+ clinical success rate." },
                  { question: "Where is the OPTM Kolkata clinic located?", answer: "145 Rash Behari Avenue, Gariahat, Kolkata 700029. It is reachable from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Behala, Salt Lake, New Town and Howrah." },
                  { question: "How do I book an appointment at OPTM Kolkata?", answer: "Call the booking line +91-9555-9555-95. The Gariahat clinic is open Monday to Saturday, 10:00 AM to 8:00 PM, and same-week appointments are usually available." },
                ]}
              />
            </div>
          </div>
        </section>

        <div className="container mx-auto py-12 px-4">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Knee, Back & Joint Pain Care for the Whole of Kolkata</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Most people who find us have already seen two or three doctors. Painkillers. A week of physiotherapy. Sometimes a surgery date they do not want. OPTM Healthcare is a <strong>pain clinic in Kolkata</strong> that treats the cause, not the symptom — non-surgical <strong>knee pain treatment in Kolkata</strong>, <strong>back pain treatment in Kolkata</strong> and <strong>joint pain treatment in Kolkata</strong> built on AI biomarker diagnostics and phyto-molecular therapy. The clinic is in Gariahat, and patients come from every corner of the city.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              If you have been told you need a knee replacement, this is a genuine <strong>knee replacement alternative in Kolkata</strong>. Our <strong>knee osteoarthritis treatment</strong> targets cartilage degeneration and joint inflammation directly, and our <strong>arthritis treatment</strong> protocol covers the whole joint — not just the knee. Patients looking for a <strong>knee pain doctor in Kolkata</strong> or a <strong>back pain doctor in Kolkata</strong> who will investigate why the pain started, rather than only where it hurts, usually end up here after a referral or a search for a non-surgical option.
            </p>
          </div>

          {/* City-wide coverage */}
          <section aria-labelledby="kolkata-areas-heading" className="mb-14">
            <div className="max-w-4xl mx-auto text-center mb-8">
              <h2 id="kolkata-areas-heading" className="text-3xl md:text-4xl font-bold mb-4">Care Across Every Kolkata Zone</h2>
              <p className="text-gray-600 leading-relaxed">
                Knee, back and joint pain do not respect pin codes. Whether you live north of the city or on the Howrah side, the same protocol is available. These are the areas our Kolkata patients travel from most often.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
              {KOLKATA_ZONES.map((item) => (
                <div key={item.zone} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-2">{item.zone}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.areas}</p>
                </div>
              ))}
              <div className="bg-purple-50 p-5 rounded-xl border border-purple-200 shadow-sm">
                <h3 className="font-bold text-purple-900 mb-2">Greater Kolkata</h3>
                <p className="text-sm text-purple-800 leading-relaxed">
                  Patients also travel from Chandannagar, Hooghly, Kalyani, Baruipur, Diamond Harbour and across West Bengal.
                </p>
              </div>
            </div>
          </section>

<<<<<<< HEAD
          {/* Clinic Location Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h2 className="font-bold text-2xl text-gray-900 mb-4">OPTM Healthcare – Gariahat Clinic</h2>
                <div className="space-y-4 text-gray-600">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                    <span>145, Rash Behari Avenue, Gariahat, Kolkata 700029</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    <a href="tel:+919555955595" className="hover:text-purple-700 hover:underline">+91-9555-9555-95</a>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                    <span>Monday – Saturday: 10:00 AM – 8:00 PM (Sunday Closed)</span>
                  </p>
                </div>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  The clinic is on Rash Behari Avenue in Gariahat, reachable from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens and the rest of Kolkata. Parking and public transport options are available around Gariahat Crossing.
                </p>
              </div>
              <div className="mt-8">
                <button onClick={() => setIsBookingModalOpen(true)} className="w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
                  Book a Kolkata Assessment
                </button>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-80 bg-gray-50 flex items-center justify-center">
              <iframe
                title="OPTM Kolkata pain clinic map — knee, back and joint pain treatment at Gariahat"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2443026367375!2d88.3653155!3d22.5137592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a16eb88383%3A0xc48deee3839217e1!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Why Choose OPTM Section */}
          <div className="below-fold-section">
            <React.Suspense fallback={null}>
              <ErrorBoundary><WhyChooseUsSection /></ErrorBoundary>
            </React.Suspense>
          </div>

          {/* Process Section */}
          <div className="below-fold-section">
            <React.Suspense fallback={null}>
              <ErrorBoundary><ProcessSection /></ErrorBoundary>
            </React.Suspense>
          </div>

          {/* Why patients from across Kolkata choose OPTM */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Why Kolkata Patients Choose OPTM Healthcare</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Award className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Non-Surgical Excellence</h3>
                <p className="text-gray-600">89% of our Kolkata patients avoid the surgeries they were told they needed (2019–2024 cohort, n=1,000+). We use AI biomarker diagnostics and phyto-molecular therapy — not another round of painkillers.</p>
                <a href="/research" className="text-sm text-purple-600 hover:underline mt-2 inline-block">View clinical outcomes →</a>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Activity className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI Diagnostics From Your Blood</h3>
                <p className="text-gray-600">India's only clinic with 60+ biomarker diagnostic panels powered by AI. We look for the metabolic causes of knee, back and joint pain that a standard X-ray in Kolkata often misses.</p>
                <a href="/ai-powered-diagnosis" className="text-sm text-purple-600 hover:underline mt-2 inline-block">Learn about AI diagnostics →</a>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"><Shield className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">35+ Years of Expertise</h3>
                <p className="text-gray-600">Led by Dr. Apurba Ganguly (PhD), Rose of Paracelsus Award recipient, with over 35 years of clinical research in phyto-molecular medicine. The work is measured. It is not guesswork.</p>
                <a href="/about-us" className="text-sm text-purple-600 hover:underline mt-2 inline-block">Read Dr. Ganguly's profile →</a>
              </div>
            </div>
          </section>

          {/* Conditions treated */}
          <section className="bg-white py-12" aria-labelledby="kolkata-conditions-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 id="kolkata-conditions-heading" className="text-3xl md:text-4xl font-bold text-center mb-4">Knee, Back & Joint Pain Conditions We Treat in Kolkata</h2>
              <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
                Non-surgical treatment for the conditions that most often lead to a surgery referral — assessed with a 60+ biomarker panel and treated with plant-based compounds and guided movement therapy.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {KOLKATA_CONDITIONS.map((condition) => (
                  <Link key={condition.name} to={condition.url} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition group">
                    <span className="text-gray-700 group-hover:text-purple-700 font-medium">{condition.name}</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition flex-shrink-0" />
                  </Link>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link to="/treatments" className="inline-flex items-center gap-2 text-purple-700 font-semibold hover:underline">
                  See all 30+ conditions treated at OPTM
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Clinic Location Section — Map & Address right above FAQ */}
          <section className="py-12" aria-labelledby="kolkata-clinic-heading">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
<<<<<<< HEAD
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Book a Kolkata Pain Assessment</h2>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-center gap-2"><MapPin className="w-5 h-5 text-purple-600 flex-shrink-0" /> 145, Rash Behari Avenue, Gariahat, Kolkata 700029</p>
                    <p className="flex items-center gap-2"><Phone className="w-5 h-5 text-purple-600 flex-shrink-0" /> <a href="tel:+919555955595" className="hover:text-purple-700 hover:underline">+91-9555-9555-95</a></p>
                    <p className="flex items-center gap-2"><Clock className="w-5 h-5 text-purple-600 flex-shrink-0" /> Monday – Saturday, 10:00 AM – 8:00 PM</p>
=======
                  <h2 id="kolkata-clinic-heading" className="font-bold text-2xl md:text-3xl text-gray-900 mb-4">OPTM Healthcare – Gariahat Clinic</h2>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>145, Rash Behari Avenue, Gariahat, Kolkata 700029</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <a href="tel:+913340085555" className="hover:text-purple-700 hover:underline">+91-33-4008-5555</a>
                    </p>
                    <p className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>Monday – Saturday: 10:00 AM – 8:00 PM (Sunday Closed)</span>
                    </p>
>>>>>>> 5072bbb (fix: resolve duplicate titles and shell title leak by removing city-suffixed treatment pages)
                  </div>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    The clinic is on Rash Behari Avenue in Gariahat, reachable from Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens and the rest of Kolkata. Parking and public transport options are available around Gariahat Crossing.
                  </p>
                </div>
                <div className="mt-8">
                  <button onClick={() => setIsBookingModalOpen(true)} className="w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
                    Book a Kolkata Assessment
                  </button>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-80 lg:h-auto min-h-[320px] bg-gray-50 flex items-center justify-center">
                <iframe
                  title="OPTM Kolkata pain clinic map — knee, back and joint pain treatment at Gariahat"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2443026367375!2d88.3653155!3d22.5137592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a16eb88383%3A0xc48deee3839217e1!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </section>
        </div>

        <PageFAQ
          path="/kolkata"
          title="Kolkata Knee, Back & Joint Pain FAQs"
          intro="Common questions from patients across Kolkata about non-surgical knee, back and joint pain treatment at our Gariahat clinic."
          className="py-16 bg-gray-50"
        />

        <BreadcrumbSchema breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Kolkata Clinic", url: "/kolkata" }
        ]} />
      </div>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}
