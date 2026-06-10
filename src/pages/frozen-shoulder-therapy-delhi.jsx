import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from '@/components/AppointmentModal';
import ServiceSchema from '@/components/ServiceSchema';
import { CheckCircle, Shield, Zap, Activity, Award, Star, Phone, Calendar, Heart, AlertTriangle, Wind, ChevronDown
} from 'lucide-react';
import MedicalAuthorByline from '../components/MedicalAuthorByline';
import MedicalSafetyDisclaimer from '../components/MedicalSafetyDisclaimer';

export default function FrozenShoulderTherapyDelhi() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "What is the success rate of frozen shoulder treatment at OPTM Delhi?",
      answer: "We have a 97% success rate in restoring shoulder mobility without surgery. Our combination of AI-biomarker testing to assess inflammation levels, natural phytotherapy to dissolve capsular adhesions, and gentle Movement RX stretching delivers faster, more comfortable recovery than conventional physiotherapy."
    },
    {
      question: "How long does frozen shoulder treatment take to work?",
      answer: "Most patients experience significant pain reduction (especially at night) within 2–4 weeks. By 2–3 months, there is a gradual increase in both passive and active range of motion. Near-full restoration of shoulder function is typically achieved within 4–6 months."
    },
    {
      question: "Is the treatment painful? Do you use injections?",
      answer: "No, our treatment is completely drug-free and injection-free. We use gentle manual therapy, natural phytotherapy to reduce inflammation, and pain-free Movement RX exercises. Unlike conventional approaches that may involve painful manipulation under anesthesia, our protocol is designed to be comfortable at every stage."
    },
    {
      question: "What causes frozen shoulder, and can it come back?",
      answer: "Frozen shoulder (adhesive capsulitis) is caused by inflammation, thickening, and tightening of the shoulder joint capsule. Risk factors include diabetes, thyroid disorders, and prolonged immobility after injury or surgery. Our treatment addresses the root inflammation and restores proper mechanics, significantly reducing the chance of recurrence."
    },
    {
      question: "How is OPTM's approach different from physiotherapy?",
      answer: "Unlike standard physiotherapy, OPTM uses AI-powered biomarker diagnostics to precisely measure inflammation levels, natural phytotherapy that targets capsular adhesions at a cellular level, and a proprietary Movement RX protocol that progressively restores mobility without triggering pain. This integrated approach typically halves recovery time compared to conventional methods."
    },
    {
      question: "Do I need to stop work during treatment?",
      answer: "Most patients continue their daily activities and work during treatment. Our sessions are gentle, non-invasive, and require no downtime. You'll be given home exercises to complement your clinic visits, but these are designed to fit easily into your routine."
    },
    {
      question: "Can you treat frozen shoulder at any stage?",
      answer: "Yes, we can treat frozen shoulder at any stage—Freezing (painful), Frozen (stiff), or Thawing (recovery). While early treatment in the Freezing stage yields the fastest results, our protocol is effective even for chronic, long-standing frozen shoulder cases."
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

  const symptoms = [
    "Severe shoulder pain, often worse at night",
    "Stiffness and significantly limited range of motion",
    "Difficulty with everyday activities like dressing or reaching",
    "Pain that is dull or aching",
    "Inability to lift the arm overhead"
  ];

  const causes = [
    "Inflammation of the shoulder capsule",
    "Thickening and tightening of the shoulder capsule",
    "Immobility due to injury, surgery, or illness",
    "Systemic diseases like diabetes or thyroid disorders",
    "The exact cause is often unknown (idiopathic)"
  ];

  const optmApproach = [
    "AI-biomarker testing to assess inflammation levels",
    "Natural phytotherapy to reduce inflammation and dissolve adhesions",
    "Gentle, targeted stretching exercises (Movement RX)",
    "Advanced manual therapy to improve mobility",
    "Pain-free protocols to restore range of motion",
    "Strengthening exercises once mobility improves"
  ];

  const whyChooseUs = [
    "97% success rate in restoring shoulder mobility without surgery",
    "Avoids painful manipulation under anesthesia",
    "Drug-free and injection-free treatment plan",
    "Addresses the root cause of capsular inflammation",
    "Faster recovery compared to conventional therapy",
    "Personalized care from shoulder specialists"
  ];

  const preventionTips = [
    "Keep the shoulder moving after an injury or surgery",
    "Perform regular range-of-motion exercises",
    "Manage underlying conditions like diabetes",
    "Seek early treatment for shoulder pain or stiffness",
    "Maintain good posture",
    "Avoid activities that cause shoulder strain"
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-indigo-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Frozen Shoulder Therapy Delhi
              </h1>
              <p className="text-xl text-indigo-200 mb-6">
                Targeted Pain Relief & Mobility Restoration
              </p>
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-indigo-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg flex items-center"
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
                <Wind className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">97%</div>
                <div className="text-indigo-200">Mobility Restoration Success</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is Frozen Shoulder?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Frozen shoulder, medically known as adhesive capsulitis, is a condition characterized by progressive stiffness, pain, and loss of range of motion in the shoulder joint. It occurs when the capsule of connective tissue surrounding the shoulder joint thickens, becomes inflamed, and develops tight bands of tissue called adhesions. These adhesions restrict normal shoulder movement, making even simple activities like reaching for a shelf, dressing, or combing hair extremely painful and difficult.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              The condition typically progresses through three stages: the Freezing stage (painful with progressive stiffness), the Frozen stage (stiff but less painful), and the Thawing stage (gradual return of motion). Without intervention, this cycle can take 1–3 years to complete. At OPTM Healthcare Delhi, our targeted therapy can accelerate this process to 4–6 months, with a 97% success rate in restoring full shoulder function without injections or surgery.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              What makes our approach unique is that we don't just stretch the shoulder — we address the underlying inflammation and adhesion formation at the cellular level using AI-guided diagnostics and pharmaceutical-grade natural compounds, then progressively restore mobility with our proprietary Movement RX protocol.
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Frozen Shoulder</h2>
              <p className="text-gray-700 leading-relaxed">
                Frozen shoulder, also known as adhesive capsulitis, is a condition characterized by stiffness and pain in your shoulder joint. Signs and symptoms typically begin gradually, worsen over time, and then resolve, usually within one to three years. However, waiting for it to resolve on its own can be a long and painful process. At OPTM Healthcare Delhi, our targeted therapy accelerates recovery, restores mobility, and relieves pain much faster than conventional methods, without injections or surgery.
              </p>
            </motion.section>

            {/* What is Frozen Shoulder */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What is Frozen Shoulder?</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The bones, ligaments, and tendons that make up your shoulder joint are encased in a capsule of connective tissue. Frozen shoulder occurs when this capsule thickens and tightens around the shoulder joint, restricting its movement. The condition typically develops in three stages: Freezing, Frozen, and Thawing.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our advanced treatment directly targets the inflammation and adhesions within the joint capsule. Using natural anti-inflammatory phytotherapy and gentle Movement RX, we help to break down the restrictive tissue and restore the joint's natural lubrication and flexibility, speeding up the "thawing" process significantly.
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
                  Early Treatment Benefits: Treating frozen shoulder in the early "freezing" stage can prevent severe stiffness and shorten the overall recovery time dramatically. Don't wait for it to get worse.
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
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How Our Non-Surgical Frozen Shoulder Protocol Works</h2>
              <div className="space-y-5">
                <div className="bg-indigo-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 1: AI Biomarker Assessment</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Our AI-powered blood analysis measures 40+ biomarkers including inflammatory markers, muscle age, and metabolic factors. This reveals the exact inflammatory state of your shoulder capsule and guides precise treatment selection.</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 2: Phyto-Molecular Therapy for Adhesion Dissolution</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Pharmaceutical-grade natural compounds including proteolytic enzymes and anti-inflammatory botanicals target the capsular adhesions at the molecular level, breaking down restrictive tissue and reducing inflammation without steroids or NSAIDs.</p>
                </div>
                <div className="bg-green-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Step 3: Movement RX — Progressive Mobility Restoration</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">Our personalised Movement RX protocol uses gentle, pain-free stretching and strengthening exercises that progressively restore range of motion. Unlike aggressive physiotherapy that can worsen inflammation, our approach works with your body's healing rhythm.</p>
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
                  Our Delhi clinic's protocol for frozen shoulder is designed to be gentle yet highly effective, focusing on restoring pain-free movement as quickly and safely as possible.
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
                      <span className="text-sm"><strong>Week 2-4:</strong> Significant pain reduction, especially at night</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 2-3:</strong> Gradual increase in passive and active range of motion</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm"><strong>Month 4-6:</strong> Near-full restoration of shoulder function</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Detailed Protocol & Recovery Timeline */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Treatment Protocol & Recovery Timeline</h2>
              <div className="space-y-4">
                {[
                  { phase: "Week 1–2", title: "Initial Assessment", detail: "AI biomarker testing, physical exam, range-of-motion measurement. Personalised phyto-molecular protocol designed. Inflammation levels measured as baseline." },
                  { phase: "Week 2–4", title: "Pain Reduction Phase", detail: "Phytotherapy begins. Most patients experience significant pain reduction, especially at night. Sleep quality improves. Gentle pendulum exercises introduced." },
                  { phase: "Month 2–3", title: "Mobility Restoration", detail: "Movement RX progresses to active-assisted stretching. Capsular adhesions begin to dissolve. Gradual increase in both passive and active range of motion." },
                  { phase: "Month 4–6", title: "Functional Recovery", detail: "Near-full restoration of shoulder function. Return to all normal activities. Strengthening phase begins to prevent recurrence. Most patients achieve full pain-free movement." },
                ].map(({ phase, title, detail }) => (
                  <div key={phase} className="flex items-start gap-3 bg-indigo-50 rounded-lg p-4">
                    <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap mt-1">{phase}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{title}</h3>
                      <p className="text-gray-600 text-sm">{detail}</p>
                    </div>
                  </div>
                ))}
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
                While not always preventable, these tips can reduce your risk, especially after a shoulder injury.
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

            {/* Cost Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cost of Frozen Shoulder Treatment in Delhi</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 rounded-lg p-5 border border-indigo-200">
                  <h3 className="font-bold text-gray-900 mb-2">Initial Assessment — ₹990</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> AI biomarker blood test</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Shoulder mobility assessment</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Personalised treatment plan</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> No obligation — honest prognosis</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
                  <h3 className="font-bold text-gray-900 mb-2">Treatment Packages</h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Custom-priced by severity</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> All compounds & sessions included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> Follow-up monitoring included</li>
                    <li className="flex items-start"><span className="text-green-600 mr-2">✓</span> EMI options available</li>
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
                className="bg-white rounded-xl shadow-xl p-6 border-t-4 border-indigo-600"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Unfreeze Your Shoulder</h3>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-indigo-600 mb-2">₹990/-</div>
                  <div className="text-gray-600">Complete Shoulder Mobility Assessment</div>
                </div>
                
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-800 text-white font-bold py-4 px-6 rounded-full hover:from-indigo-700 hover:to-blue-900 transition-all shadow-lg text-lg mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2 inline" />
                  Book Your Consultation
                </button>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-2 text-indigo-500" />
                    <span className="font-semibold">+91-11-4059-5555</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Experts in Non-Surgical Shoulder Recovery</span>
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
                  <ChevronDown className={`w-5 h-5 text-indigo-600 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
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
          condition="frozen shoulder"
          emergencySymptoms={[
            "Sudden, severe shoulder pain with fever or redness",
            "Shoulder pain following a fall or traumatic injury",
            "Inability to move the arm at all (possible rotator cuff tear)",
            "Pain accompanied by chest pain or difficulty breathing"
          ]}
          surgeryIndications={[
            "Failed conservative treatment after 6-9 months",
            "Severe adhesive capsulitis unresponsive to therapy",
            "Concurrent rotator cuff tear requiring repair"
          ]}
          contraindications={[
            "Active pregnancy — requires medical clearance",
            "Recent shoulder surgery or fracture",
            "Uncontrolled diabetes (HbA1c > 9%)",
            "Active infection in the shoulder area"
          ]}
        />
        <MedicalAuthorByline lastUpdated="2026-06-01" nextReviewDue="2026-09-01" readTime="6 min" />
      </div>

      <ServiceSchema
        name="Frozen Shoulder Therapy Delhi"
        description="97% mobility restoration without surgery. AI biomarker diagnostics + natural phytotherapy to dissolve adhesions + gentle Movement RX stretching. Drug-free and injection-free."
        url="/frozen-shoulder-therapy-delhi"
        serviceType="MedicalTherapy"
        conditions={["Frozen Shoulder", "Adhesive Capsulitis", "Shoulder Stiffness", "Shoulder Pain"]}
        successRate={97}
        bodyLocation="Shoulder capsule"
        howPerformed="AI biomarker diagnostics + natural phytotherapy to reduce capsular inflammation and dissolve adhesions + Movement RX progressive stretching"
        followup="Progressive protocol with weekly range-of-motion assessment over 8-12 weeks"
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