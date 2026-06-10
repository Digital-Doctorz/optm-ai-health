import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import ServiceSchema from '@/components/ServiceSchema';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Bone, ChevronDown
} from 'lucide-react';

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
    "Advanced AI-biomarker testing to identify muscle imbalances",
    "Natural phytotherapy to reduce nerve inflammation",
    "Targeted Movement RX to strengthen core and back muscles",
    "Gentle, non-invasive spinal decompression techniques",
    "Pain-free manual therapy to restore alignment",
    "Postural education to prevent recurrence"
  ];

  const whyChooseUs = [
    "95% success rate in avoiding surgery for slipped disc",
    "Focus on treating the root cause of disc pressure",
    "Drug-free and non-invasive treatment methods",
    "Personalized plans based on precise diagnostic data",
    "Over 8,000 disc-related problems successfully resolved",
    "Comprehensive rehabilitation for long-term spine health"
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "What is the success rate of non-surgical slipped disc treatment at OPTM Delhi?",
      answer: "We achieve over a 95% success rate in helping patients avoid surgery for slipped disc. Our advanced AI-biomarker diagnostics identify the root cause of disc pressure, allowing us to create personalized treatment plans that effectively address the underlying muscle imbalances and inflammation."
    },
    {
      question: "How long does it take to recover from a slipped disc without surgery?",
      answer: "Most patients experience a significant reduction in radiating pain and numbness within 2–4 weeks. By 2–3 months, mobility and core strength improve substantially, and by 4–6 months, patients typically return to normal activities pain-free. Long-term spine stability continues to improve beyond 6 months."
    },
    {
      question: "Is the treatment painful or invasive?",
      answer: "No, our treatment is completely non-invasive and drug-free. We use gentle manual therapy, natural phytotherapy for nerve inflammation, and targeted Movement RX exercises. There are no injections, no needles, and no incisions involved—making it a comfortable and safe alternative to surgery."
    },
    {
      question: "What causes a slipped disc, and can it recur?",
      answer: "Slipped discs are most often caused by age-related disc degeneration, improper lifting techniques, repetitive strain, obesity, or sudden trauma. Our treatment focuses on correcting the underlying muscle imbalances and postural issues that contributed to the herniation, significantly reducing the risk of recurrence."
    },
    {
      question: "Do I need an MRI before starting treatment?",
      answer: "While we can perform an initial physical and functional assessment at our clinic, having a recent MRI report helps us precisely understand the location and severity of the disc herniation. We recommend bringing any existing reports to your first consultation."
    },
    {
      question: "What makes OPTM's slipped disc treatment different from physiotherapy?",
      answer: "Unlike standard physiotherapy, OPTM combines three proprietary elements: (1) AI-powered biomarker testing that pinpoints the exact muscle imbalances causing nerve pressure, (2) natural phytotherapy to reduce deep nerve inflammation, and (3) personalised Movement RX that retrains your spine's movement patterns to prevent recurrence."
    },
    {
      question: "What types of slipped discs do you treat?",
      answer: "We treat all types of slipped discs including lumbar disc herniation, cervical disc herniation, thoracic disc herniation, disc prolapse, and degenerative disc disease. Our non-surgical approach is effective for single-level and multi-level disc involvement."
    }
  ];

  useEffect(() => {
    if (faqData.length > 0) {
      const existing = document.querySelectorAll('script[data-faq-schema]');
      existing.forEach(s => s.remove());
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-faq-schema', 'true');
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      });
      document.head.appendChild(script);
    }
    return () => {
      document.querySelectorAll('script[data-faq-schema]').forEach(s => s.remove());
    };
  }, []);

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
      <section className="bg-gradient-to-br from-red-600 to-orange-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Best Slipped Disc Treatment in Delhi
              </h1>
              <p className="text-xl text-red-200 mb-6">
                Safe, Non-Surgical Spine Recovery Without Surgery
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all shadow-lg flex items-center"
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
                <Bone className="w-16 h-16 text-red-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">8,000+</div>
                <div className="text-red-200">Disc Problems Resolved</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is a Slipped Disc — and Why Non-Surgical Treatment Works</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              A slipped disc (medically termed herniated or ruptured disc) occurs when the soft, gel-like nucleus pulposus pushes through a tear in the tough outer layer of a spinal disc. This herniated material can press on nearby spinal nerves, causing pain, numbness, tingling, or weakness that radiates along the nerve pathway. It's one of the most common causes of back and leg pain in India, affecting millions of working-age adults.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At OPTM Healthcare Delhi, we've successfully resolved over 8,000 disc-related problems with a 95% success rate in avoiding surgery. Our approach is fundamentally different from conventional treatment, which typically progresses from painkillers to physiotherapy to epidural injections and ultimately surgery. Instead of managing symptoms, we identify and correct the underlying muscle imbalances and spinal mechanics that caused the disc to herniate.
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding a Slipped Disc</h2>
              <p className="text-gray-700 leading-relaxed">
                A "slipped" or herniated disc occurs when the soft, gel-like center of a spinal disc pushes out through a tear in its tougher exterior. This can irritate nearby nerves, resulting in pain, numbness, or weakness in an arm or leg. The condition can be debilitating, affecting your work, daily activities, and overall quality of life. At OPTM Healthcare Delhi, we offer an advanced, non-surgical treatment that addresses the root cause of disc herniation, providing lasting relief and helping you avoid risky surgery.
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
                  The spinal discs act as shock absorbers between your vertebrae. When a disc herniates, its inner material can press on the spinal cord or nerve roots. The term "slipped disc" is slightly misleading, as the disc doesn't actually slip out of place. Rather, a part of it bulges or breaks open.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our approach at OPTM Healthcare Delhi focuses on why the disc herniated in the first place—often due to muscle imbalances and poor spinal mechanics. By correcting these underlying issues with personalized Movement RX and reducing inflammation with natural phytotherapy, we can help the body heal the disc naturally and prevent future occurrences.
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
                  Early Treatment Benefits: Addressing a slipped disc early with our non-invasive methods can prevent the need for surgery and lead to a faster, more complete recovery.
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
                <div className="bg-red-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 1: AI Biomarker Diagnostics</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">We begin with a comprehensive AI-powered blood analysis measuring 60+ biomarkers — including inflammatory markers, muscle age index, and metabolic health indicators. This reveals the root causes of disc pressure that MRI scans alone cannot show, such as muscle imbalances and systemic inflammation.</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 2: Natural Phytotherapy for Nerve Inflammation</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Once we identify your specific inflammatory and degenerative markers, we deploy pharmaceutical-grade plant compounds precisely matched to your biomarker profile. These include AKBA boswellic acids for nerve decompression, curcumin-phospholipid complexes for inflammation, and targeted nutrients for disc matrix repair.</p>
                </div>
                <div className="bg-green-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 3: Movement RX — Correcting the Root Cause</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">The final and most crucial step is a personalised Movement RX protocol that strengthens the specific muscles that failed, causing the disc to herniate. By correcting these underlying biomechanical dysfunctions, we prevent recurrence and restore full spinal function.</p>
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
                <h2 className="text-2xl font-bold text-gray-900">Our Holistic Treatment Approach</h2>
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Our Delhi clinic offers a pioneering treatment for slipped discs that avoids surgery and medication. We empower your body's natural healing capabilities.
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
                Protecting your spine is crucial for preventing future disc problems. We teach our patients how to maintain a healthy back for life.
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
                    <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap mt-1">{phase}</div>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cost of Slipped Disc Treatment in Delhi</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-5 border border-red-200">
                  <h3 className="font-bold text-gray-900 mb-2">Initial Assessment — ₹990</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> AI biomarker blood test</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> MRI review & physical exam</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Personalised treatment plan</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-red-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get Relief Without Surgery</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-red-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Spine & Disc Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-700 text-white font-bold py-4 px-6 rounded-full hover:from-red-700 hover:to-orange-800 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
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
                  <h3 className="text-xl font-bold text-gray-900">Why Choose Us?</h3>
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
        <MedicalAuthorByline lastUpdated="2026-06-01" nextReviewDue="2026-09-01" readTime="7 min" />
      </div>

      <ServiceSchema
        name="Best Slipped Disc Treatment Delhi"
        description="95% success rate in avoiding surgery for slipped disc. AI biomarker diagnostics + natural phytotherapy for nerve inflammation + Movement RX spinal rehabilitation. 8,000+ disc cases resolved."
        url="/best-slipped-disc-treatment-delhi"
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