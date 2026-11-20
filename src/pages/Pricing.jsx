import React, { useState } from 'react';
import { Shield, CheckCircle, CreditCard, Activity, Phone, FileText } from 'lucide-react';
import SEOOptimizer from '@/components/SEOOptimizer';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import AppointmentModal from '@/components/AppointmentModal';

export default function Pricing() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "FAQPage"],
    "name": "Cost of Knee Pain & Joint Treatment Without Surgery | OPTM Healthcare",
    "description": "Transparent pricing for non-surgical knee, spine, and joint pain treatment at OPTM. ₹1,800 initial consultation & AI biomarker assessment. Cost comparison vs knee replacement surgery in India.",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".voice-answer", ".voice-snippet"]
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does non-surgical knee treatment cost at OPTM Healthcare?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The initial comprehensive doctor consultation and AI biomarker assessment costs ₹1,800. This includes an orthopedic exam, diagnostic imaging review, BioMusculo Index scoring, and a written recovery roadmap. Customized 12-to-16 week restorative protocols are typically 70% to 80% lower in total financial outlay compared to a ₹3.5–5 Lakh knee replacement surgery."
        }
      },
      {
        "@type": "Question",
        "name": "How does the cost of non-surgical knee treatment compare to knee replacement surgery in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Indian private hospitals, Total Knee Replacement (TKR) costs ₹3,50,000 to ₹5,50,000 per knee, including 5–7 days inpatient bed charges, surgeon fees, implants, and 3–6 months post-op physiotherapy. OPTM's non-surgical outpatient protocol preserves the native joint without hospital admission, avoiding surgical implant costs and revision risks."
        }
      },
      {
        "@type": "Question",
        "name": "Are EMI payment options available for treatment protocols?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. OPTM offers 0% interest EMI options through major credit cards and healthcare financing partners to ensure patients can access treatment without financial strain."
        }
      },
      {
        "@type": "Question",
        "name": "Is non-surgical joint treatment covered by health insurance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Outpatient consultations, blood biomarker tests, and physician assessments are eligible for reimbursement under policies with OPD riders. OPTM provides detailed medical prescription records and GST-compliant invoices for insurance and corporate claim submissions."
        }
      }
    ]
  };

  return (
    <>
      <SEOOptimizer page={{ name: 'Pricing', url: '/pricing' }} customSchema={schema} />
      <BreadcrumbSchema breadcrumbs={[
        { name: "Home", url: "/" },
        { name: "Pricing & Treatment Cost", url: "/pricing" }
      ]} />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white pt-24 pb-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <Shield className="w-4 h-4 text-emerald-400" /> Transparent Pricing • No Hidden Hospital Fees
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
              Cost of Knee &amp; Joint Treatment Without Surgery
            </h1>
            <p className="text-base sm:text-xl text-emerald-100/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Clear, upfront pricing for non-surgical pain care. Compare the full economics of cellular joint restoration versus ₹3.5–5 Lakh knee replacement surgery in India.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-colors text-sm sm:text-base"
              >
                Book Assessment for ₹1,800
              </button>
              <a 
                href="tel:+919555955595" 
                className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm sm:text-base"
              >
                <Phone className="w-4 h-4" /> Call +91-9555-9555-95
              </a>
            </div>
          </div>
        </section>

        {/* Initial Assessment Feature Card */}
        <section className="py-16 max-w-4xl mx-auto px-4 -mt-10 relative z-10">
          <div className="bg-white rounded-3xl shadow-xl border-2 border-emerald-500/80 p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-600 text-white text-xs uppercase tracking-wider font-extrabold py-1.5 px-6 rounded-bl-xl shadow-sm">
              Standardized Visit Fee
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Step 01</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Comprehensive Initial Assessment</h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Available at all Delhi, Kolkata &amp; Panchkula clinics</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-3xl sm:text-4xl font-black text-gray-950">₹1,800</div>
                <div className="text-xs text-gray-500 font-medium">All-Inclusive Consultation Fee</div>
              </div>
            </div>

            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">What Is Included In Your Assessment:</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: "Senior Doctor Consultation", desc: "45-minute clinical interview and physical joint evaluation with an OPTM musculoskeletal doctor." },
                { title: "Head-to-Toe Diagnosis", desc: "Evaluation of kinetic chain alignment, spinal balance, gait mechanics, and pelvic tilt." },
                { title: "Diagnostic Imaging Review", desc: "Detailed second opinion on previous MRI, X-ray, and CT scans to evaluate true cartilage preservation." },
                { title: "BioMusculo Index™ Scoring", desc: "Measurement of muscle biological age and joint loading imbalance." },
                { title: "Biomarker Screening Roadmap", desc: "Assessment of systemic inflammatory cytokines (IL-1β, TNF-α) and metabolic drivers." },
                { title: "Written Treatment Plan", desc: "Clear determination: candidate for non-surgical reversal (Grade 1–3) or surgical referral (Grade 4)." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-900">{item.title}</h4>
                    <p className="text-[11px] sm:text-xs text-gray-600 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
              <span className="text-xs text-gray-500 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-600" /> 100% outpatient • No admission required
              </span>
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3 rounded-xl transition-colors text-sm shadow-md"
              >
                Book Appointment Now
              </button>
            </div>
          </div>
        </section>

        {/* Cost Comparison: OPTM Non-Surgical vs Surgery in India */}
        <section className="py-16 bg-gray-50 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full inline-block mb-3">
                Financial Transparency
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
                Non-Surgical Care vs Knee Replacement Surgery in India
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                A knee replacement in an Indian private hospital incurs hospital stay costs, surgeon fees, prosthesis charges, and months of physiotherapy. Here is the realistic cost comparison:
              </p>
            </div>

            <div className="overflow-x-auto shadow-sm rounded-2xl border border-gray-200 bg-white mb-10">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-900 border-b border-gray-200">
                    <th className="p-4 font-bold">Cost Category</th>
                    <th className="p-4 font-bold text-red-600 bg-red-50/40">Total Knee Replacement (Per Knee)</th>
                    <th className="p-4 font-bold text-emerald-700 bg-emerald-50/70">OPTM Non-Surgical Protocol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Consultation &amp; Assessment</td>
                    <td className="p-4 text-gray-700 bg-red-50/10">₹1,500 – ₹3,000 (Surgeon OPD)</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">₹1,800 (Full AI Biomarker Assessment)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Hospital Admission (Bed / ICU)</td>
                    <td className="p-4 text-gray-700 bg-red-50/10">₹40,000 – ₹1,20,000 (5–7 days inpatient)</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">₹0 (100% Outpatient)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Surgeon, OT &amp; Anesthesia</td>
                    <td className="p-4 text-gray-700 bg-red-50/10">₹60,000 – ₹1,00,000</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">₹0 (Non-surgical)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Prosthetic Metal Implant</td>
                    <td className="p-4 text-gray-700 bg-red-50/10">₹1,50,000 – ₹2,50,000 (per implant)</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">₹0 (Native biological joint preserved)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Post-Op Rehabilitation</td>
                    <td className="p-4 text-gray-700 bg-red-50/10">₹25,000 – ₹50,000 (3–6 months PT)</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">Included in personalized protocol</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-900">Revision Surgery Risk</td>
                    <td className="p-4 text-red-600 bg-red-50/10">10–15% at 15 yrs (₹4–6 Lakhs additional)</td>
                    <td className="p-4 font-bold text-emerald-800 bg-emerald-50/30">Zero implant wear; natural biology intact</td>
                  </tr>
                  <tr className="bg-emerald-50/50 border-t-2 border-emerald-500">
                    <td className="p-4 font-black text-gray-950 text-base">Total Estimated Outlay</td>
                    <td className="p-4 font-bold text-red-700 text-base">₹3,50,000 – ₹5,50,000+</td>
                    <td className="p-4 font-black text-emerald-900 text-base">70% to 80% lower total outlay</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Insurance & EMI Blocks */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 flex-shrink-0">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">0% Interest EMI Options</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Flexible 3, 6, 9, and 12-month zero-interest payment plans are available through leading banks to keep your treatment completely stress-free.
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">Insurance &amp; Reimbursement Support</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    OPD policies, CGHS, ECHS, and corporate health reimbursement can cover consultations and laboratory biomarker testing. We provide detailed GST invoices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing FAQs */}
        <section className="py-16 max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Pricing Questions
          </h2>
          <div className="space-y-4">
            {schema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{faq.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      </div>
    </>
  );
}
