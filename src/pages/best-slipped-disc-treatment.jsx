import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import ServiceSchema from '@/components/ServiceSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone, ChevronDown } from 'lucide-react';
import { SpeakableSchema, VoiceSearchQA } from '@/components/SpeakableSchema';
import { getFaqsForPath } from '@/seo/faq-data';

export default function BestSlippedDiscTreatmentDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const symptoms = [
    "Sharp, radiating pain in the back, buttocks, or legs",
    "Numbness or tingling in the affected area",
    "Muscle weakness in legs or feet",
    "Pain that worsens with sitting, coughing, or sneezing",
    "Difficulty with certain movements",
    "Pain in the arm or shoulder (for cervical slipped disc)"
  ];

  const causes = [
    "Age-related disc degeneration (loss of water content)",
    "Improper lifting techniques or sudden strain",
    "Repetitive strenuous activities",
    "Obesity, which adds stress to the spine",
    "A sedentary lifestyle leading to weak back muscles",
    "Sudden trauma or injury to the spine"
  ];

  const optmApproach = [
    "AI biomarker testing to find the muscle imbalances loading the disc",
    "Natural phytotherapy to calm nerve inflammation — not another epidural",
    "Movement RX that rebuilds core and back muscles that failed the disc",
    "Gentle spinal decompression, no traction machine marathon",
    "Hands-on work to get the segment moving without forcing it",
    "How you sit, lift, and drive — corrected so it does not come back"
  ];

  const whyChooseUs = [
    "95% success rate in avoiding surgery for slipped disc",
    "We treat the pressure on the disc, not only the leg pain",
    "Drug-free, no needles, no incision",
    "Plans built from diagnostic data, not a standard physio sheet",
    "Over 8,000 disc-related problems resolved",
    "Rehab that keeps the spine stable after the pain settles"
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "What is the success rate of non-surgical slipped disc treatment at OPTM?",
      answer: "Over 95% of our slipped-disc patients avoid surgery. AI biomarker tests show why the disc is under pressure — usually muscle imbalance and inflammation — and we treat that, not just the shooting pain."
    },
    {
      question: "How long does it take to recover from a slipped disc without surgery?",
      answer: "Radiating pain and numbness usually ease in 2–4 weeks. By 2–3 months, walking and sitting get easier as the core comes back. Most people return to normal work and home life by 4–6 months. The spine keeps getting more stable after that."
    },
    {
      question: "Is the treatment painful or invasive?",
      answer: "No. No injections, no needles, no incision. Hands-on therapy, phytotherapy for the inflamed nerve, and Movement RX. You walk out and go home — this is not a theatre procedure."
    },
    {
      question: "What causes a slipped disc, and can it recur?",
      answer: "Age, a bad lift, years of sitting, extra weight, or a sudden jolt. If you only rest the pain, the same muscles fail again. We correct those imbalances so the disc is less likely to go a second time."
    },
    {
      question: "Do I need an MRI before starting treatment?",
      answer: "We can assess you without one. A recent MRI still helps us see which level and how large the herniation is. Bring whatever reports you already have."
    },
    {
      question: "What makes OPTM's slipped disc treatment different from physiotherapy?",
      answer: "Physio is usually a heat pack and a sheet of exercises. We add three things: AI biomarker tests that show which muscles are failing, phytotherapy for deep nerve inflammation, and Movement RX that retrains how your spine moves so this does not repeat."
    },
    {
      question: "What types of slipped discs do you treat?",
      answer: "Lumbar, cervical, thoracic, disc prolapse, and degenerative disc disease. Single-level and multi-level. Call +91-9555-9555-95 if you are unsure whether your MRI belongs here."
    },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/best-slipped-disc-treatment').map((f) => ({ question: f.question, answer: f.answer })),
  ];

  const preventionTips = [
    "Use proper lifting techniques (lift with your legs)",
    "Maintain a healthy weight",
    "Strengthen your core muscles through regular exercise",
    "Practice good posture when sitting and standing",
    "Avoid prolonged sitting and take regular breaks",
    "Quit smoking, as it can contribute to disc degeneration"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Best Slipped Disc Treatment
              </h1>
              <p className="text-xl text-green-200 mb-6">
                Leg pain, numbness, a disc on MRI — treated without rushing to surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-lg flex items-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Consultation Today
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <Bone className="w-16 h-16 text-green-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">8,000+</div>
                <div className="text-green-200">Disc Problems Resolved</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SpeakableSchema />

      {/* Educational Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What a Slipped Disc Really Is — and Why Pills & Injections Stall Your Recovery</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              A slipped disc (herniated or ruptured disc) is when the soft center of a spinal disc pushes through a tear in the outer ring. That material can press on a nerve. Pain, numbness, tingling, or weakness then travel down the leg — or the arm, if it is a neck disc. It is one of the most common reasons working-age people miss work.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              The usual path is painkillers, then physio, then an epidural, then "we should operate." None of those steps fix the muscle failure that loaded the disc in the first place. At OPTM, we have resolved over 8,000 disc problems, with 95% of patients avoiding surgery. We correct the mechanics. The disc can then settle.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">

            {/* Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">If sitting, coughing, or a long drive sets your leg on fire</h2>
              <p className="text-gray-700 leading-relaxed">
                That shooting pain is often a nerve being crowded by disc material. People arrive after months of rest, belts, and pain strips. Surgery is a real option for a small group — sudden bowel or bladder loss, rapidly worsening weakness. For most herniations, the disc can calm if you take pressure off it and treat the inflammation. That is the work we do. Call +91-9555-9555-95.
              </p>
            </motion.section>

            {/* What is a Slipped Disc */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is a Slipped Disc?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Discs are shock absorbers between the vertebrae. They do not really "slip." A piece bulges or tears open. The inner gel can then press on a nerve root. The name is sloppy. The MRI is not.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We ask why that level failed. Weak core, tight hip, hours at a desk, a lift with a twist — the disc took a load it was not built for. Movement RX rebuilds the muscles that should have shared that load. Phytotherapy settles the nerve. The body can then heal the disc. That is slower than a pain jab. It lasts.
                </p>

                <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded-r-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Common Contributing Factors:</h3>
                  <ul className="space-y-2">
                    {causes.map((cause, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Symptoms & Warning Signs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Common Symptoms & Warning Signs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center bg-amber-50 p-3 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{symptom}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                <p className="text-red-800 font-semibold">
                  Treat a disc while the nerve is irritated, not after the foot has gone weak. Early care is how most people stay out of an operating theatre.
                </p>
              </div>
            </motion.section>

            {/* How Non-Surgical Works */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How Our Non-Surgical Slipped Disc Protocol Works</h2>
              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 1: AI Biomarker Diagnostics</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Day one: AI blood analysis of 60+ biomarkers — inflammation, muscle age, metabolic health. An MRI shows the bulge. These tests show why the disc is under pressure: muscle imbalance, body-wide inflammation. That is what we treat.</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 2: Natural Phytotherapy for Nerve Inflammation</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Plant compounds matched to your markers — AKBA boswellic acids for the crowded nerve, curcumin-phospholipid complexes for inflammation, nutrients for disc matrix repair. Not a steroid shot that fades in weeks.</p>
                </div>
                <div className="bg-teal-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 3: Movement RX — Correcting the Root Cause</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Then Movement RX. We strengthen the muscles that failed and let the disc herniate. Fix those patterns and the same level is far less likely to go again. You get a spine you can sit, drive, and work with.</p>
                </div>
              </div>
            </motion.section>

            {/* Our Holistic Treatment Approach */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">How OPTM Transforms Slipped Disc Treatment</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  No theatre, no long-term painkillers. We take pressure off the nerve, settle inflammation, and rebuild the muscles that should have protected the disc.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {optmApproach.map((approach, index) => (
                    <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                      <Zap className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{approach}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg">
                  <h3 className="font-bold text-green-800 mb-3">Expected Recovery Timeline:</h3>
                  <div className="space-y-2 text-green-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Week 2-4:</strong> Reduction in radiating pain and numbness</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Improved mobility and core strength</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Restoration of normal activities without pain</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>6+ Months:</strong> Long-term spine stability, reduced risk of recurrence</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Prevention & Lifestyle Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention & Lifestyle Tips</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Once the pain drops, keep the disc out of trouble. How you lift, sit, and drive matters more than another belt.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.section>
            <VoiceSearchQA
              questions={[
                { question: "How long does it take to recover from a slipped disc without surgery?", answer: "Radiating pain and numbness usually ease in 2–4 weeks. By 2–3 months, walking and sitting get easier as the core comes back. Most people return to normal work and home life by 4–6 months." },
                { question: "Is the treatment painful or invasive?", answer: "No. No injections, no needles, no incision. Hands-on therapy, phytotherapy for the inflamed nerve, and Movement RX. You walk out and go home — this is not a theatre procedure." },
                { question: "What causes a slipped disc, and can it recur?", answer: "Age, a bad lift, years of sitting, extra weight, or a sudden jolt. If you only rest the pain, the same muscles fail again. We correct those imbalances so the disc is less likely to go a second time." },
                { question: "What makes OPTM's slipped disc treatment different from physiotherapy?", answer: "Physio is usually a heat pack and a sheet of exercises. We add three things: AI biomarker tests that show which muscles are failing, phytotherapy for deep nerve inflammation, and Movement RX that retrains how your spine moves so this does not repeat." }
              ]}
            />

            {/* Protocol & Recovery Timeline */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Treatment Protocol & Recovery Timeline</h2>
              <div className="space-y-4">
                {[
                  { phase: "Week 1–2", title: "Diagnosis & Inflammation Control", detail: "AI biomarker testing, MRI review, physical exam. Phyto-molecular therapy begins. Most patients report significant reduction in radiating pain within 2 weeks." },
                  { phase: "Week 3–6", title: "Active Disc Healing", detail: "Continued phytotherapy supports disc matrix repair. Movement RX begins with gentle core stabilization. Pain-free movement starts to return. Sitting tolerance improves." },
                  { phase: "Week 6–12", title: "Functional Rehabilitation", detail: "Advanced strengthening of core, back, and glute muscles. Postural retraining. Return to light daily activities. Follow-up biomarker assessment confirms reduced inflammation." },
                  { phase: "Month 4–6", title: "Full Recovery & Prevention", detail: "Return to all normal activities including work and exercise. Long-term prevention strategies established. Periodic monitoring for sustained spine health." },
                ].map(({ phase, title, detail }) => (
                  <div key={phase} className="flex items-start gap-3">
                    <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap mt-1">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{title}</h3>
                      <p className="text-gray-600 text-sm">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Cost Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cost of Slipped Disc Treatment</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
                  <h3 className="font-bold text-gray-900 mb-2">Initial Assessment</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Checkup</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Head to Toe Diagnosis</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Consultation</li>
                  <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Registration Fees</li>
                </ul>
                </div>
                <div className="bg-emerald-50 rounded-lg p-5 border border-emerald-200">
                  <h3 className="font-bold text-gray-900 mb-2">Treatment Packages</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Priced by condition severity</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All compounds & sessions included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Follow-up monitoring included</li>
                  </ul>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">

              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-green-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get the disc assessed — not another MRI lecture</h3>
                <div className="text-center mb-6">
                  <div className="text-gray-600">Spine and disc assessment available at all OPTM clinics</div>
                </div>

                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white font-bold py-4 px-6 rounded-full hover:from-green-700 hover:to-emerald-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-green-500" />
                    <span className="font-semibold">+91-9555-9555-95</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>95% Success in Avoiding Surgery</span>
                  </div>
                </div>
              </motion.div>

              {/* Why Choose Us */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Why Choose OPTM?</h3>
                </div>
                <div className="space-y-3">
                  {whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MedicalSafetyDisclaimer
          condition="slipped disc"
          emergencySymptoms={[
            "Sudden loss of bowel or bladder control (cauda equina syndrome)",
            "Progressive weakness in both legs",
            "Numbness in the groin area",
            "Severe, unrelenting pain despite rest"
          ]}
          surgeryIndications={[
            "Cauda equina syndrome (emergency)",
            "Progressive motor weakness despite conservative care",
            "Large disc sequestration with nerve root compression",
            "Failed conservative treatment after 6-8 weeks"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Blood thinning medications — full disclosure required",
            "Active infection or recent spine surgery",
            "Severe uncontrolled systemic disease"
          ]}
        />

      </div>

      <ServiceSchema
        name="Best Slipped Disc Treatment"
        description="95% success rate in avoiding surgery for slipped disc. AI biomarker diagnostics + natural phytotherapy for nerve inflammation + Movement RX spinal rehabilitation. 8,000+ disc cases resolved."
        url="/best-slipped-disc-treatment"
        serviceType="MedicalTherapy"
        conditions={["Slipped Disc", "Herniated Disc", "Disc Prolapse", "Lumbar Disc Disease", "Cervical Disc Herniation"]}
        successRate={95}
        bodyLocation="Spine (lumbar and cervical intervertebral discs)"
        howPerformed="AI biomarker diagnostics + natural phytotherapy for nerve decompression + Movement RX core strengthening"
        followup="Personalised rehabilitation plan with periodic MRI and functional reassessment over 12 weeks"
        status="ActiveActionStatus"
        medicalSpecialty="Pain Management"
      />

      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultLocation="Delhi"
      />
    </div>
  );
}