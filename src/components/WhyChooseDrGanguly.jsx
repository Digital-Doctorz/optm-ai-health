import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Activity, ArrowRight, CheckCircle2, Stethoscope, Users } from 'lucide-react';

export default function WhyChooseDrGanguly({
  city = "Delhi",
  clinicLocality = "South Extension",
  onBookAssessment,
}) {
  const credentials = [
    {
      icon: Award,
      title: "Rose of Paracelsus Award",
      desc: "Conferred by the European Medical Association (Oxford, UK) for exemplary contributions to non-surgical chronic pain science.",
    },
    {
      icon: BookOpen,
      title: "120+ PubMed & NIH Citations",
      desc: "Peer-reviewed research documenting accelerated cartilage regeneration and anti-inflammatory mechanisms of phyto-molecules.",
    },
    {
      icon: Activity,
      title: "35+ Years Biochemistry Pioneer",
      desc: "PhD in Biochemistry; developed the AI BioMusculoIndex protocol tracking 60+ molecular biomarkers for chronic joint pain.",
    },
    {
      icon: Users,
      title: "100,000+ Treated Patients",
      desc: "89% surgery-avoidance rate across the Grade 1–3 knee osteoarthritis clinical cohort (2019–2024 registry data).",
    },
  ];

  const cityHighlights = {
    Delhi: {
      locationText: "South Extension, New Delhi",
      patientsText: "Thousands of patients across Delhi NCR (including Gurgaon, Noida, and Faridabad)",
      metroText: "Centrally located near AIIMS and INA metro stations in South Delhi.",
    },
    Kolkata: {
      locationText: "Gariahat, South Kolkata",
      patientsText: "Over 25+ years serving patients across Greater Kolkata, Salt Lake, New Town, and Howrah",
      metroText: "Established in 1999 at 145 Rash Behari Avenue, Gariahat, Kolkata.",
    },
    Panchkula: {
      locationText: "Sector 5, MDC, Panchkula",
      patientsText: "Over 5,000+ patients across the Tricity (Chandigarh, Mohali, and Panchkula)",
      metroText: "Conveniently accessible from Chandigarh, Zirakpur, Mohali, and Haryana.",
    },
  };

  const highlight = cityHighlights[city] || cityHighlights.Delhi;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 via-white to-emerald-50/30 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-semibold mb-4">
            <Stethoscope className="w-4 h-4 text-emerald-600" />
            <span>Non-Surgical Knee Care & Clinical Biochemistry • {clinicLocality}, {city}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Why Choose Dr. Apurba Ganguly for Knee Pain in {city}?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            Looking for the <strong className="text-gray-900 font-semibold">best doctor for knee pain in {city}</strong> who prioritises saving your natural joint? Dr. Apurba Ganguly has spent over 35 years pioneering non-surgical cartilage restoration and biochemical diagnostics.
          </p>
        </div>

        {/* Doctor Spotlight Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10">
            {/* Doctor Image & Profile Card */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative group max-w-sm">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                  <img
                    src="/images/brand/7538caff5_dadpic.png"
                    alt={`Dr. Apurba Ganguly - Knee Pain Specialist & Biochemist serving ${city}`}
                    className="w-full h-auto rounded-xl object-cover max-h-[380px]"
                    loading="lazy"
                    width="400"
                    height="450"
                  />
                  <div className="mt-4 pb-2">
                    <h3 className="text-xl font-bold text-gray-900">Dr. Apurba Ganguly</h3>
                    <p className="text-sm text-emerald-700 font-medium">PhD (Biochemistry) • Founder & Chief Researcher</p>
                    <p className="text-xs text-gray-500 mt-1">Recipient, Rose of Paracelsus Award (EMA, Oxford)</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 justify-center text-xs">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full font-medium border border-emerald-200">
                  35+ Yrs Research
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-800 rounded-full font-medium border border-blue-200">
                  120+ Publications
                </span>
                <span className="px-3 py-1 bg-amber-50 text-amber-800 rounded-full font-medium border border-amber-200">
                  89% Avoid Surgery
                </span>
              </div>
            </div>

            {/* Doctor Narrative & Clinical Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Clinical Philosophy</span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 mb-4">
                  "Joint pain is a biochemical and biomechanical disease — not merely a mechanical wear problem."
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                  Standard orthopedic care for knee pain in {city} frequently rushes patients from temporary steroid injections straight to Total Knee Replacement (TKR). Dr. Apurba Ganguly founded OPTM Healthcare to provide a rigorously validated alternative rooted in clinical biochemistry.
                </p>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                  {highlight.patientsText} have sought Dr. Ganguly's consultation after being advised that knee replacement was unavoidable. By targeting cellular inflammation (IL-1β, TNF-α), synovial fluid depletion, and muscle-joint uncoupling, his protocol helps restore cartilage naturally without surgery or hospitalisation.
                </p>

                {/* Key Benefits Checklist */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-gray-700">
                      <strong>AI BioMusculoIndex Assessment:</strong> 60+ biomarkers measured to identify your exact inflammatory and muscular degradation score.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-gray-700">
                      <strong>Phyto-Molecular Cartilage Regeneration:</strong> Standardised botanical compounds that inhibit 5-LOX and stimulate proteoglycan synthesis without NSAID toxicity.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-gray-700">
                      <strong>Verified Knee Preservation:</strong> 89% surgery-avoidance rate documented in our prospective cohort of 1,000+ Grade 1–3 knee OA patients.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {onBookAssessment ? (
                  <button
                    onClick={onBookAssessment}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Consult Dr. Ganguly's Team in {city}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <a
                    href="#book-appointment"
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Consult Dr. Ganguly's Team in {city}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to="/about-us"
                  className="px-5 py-3 border border-emerald-300 hover:border-emerald-500 text-emerald-700 hover:text-emerald-800 font-semibold rounded-xl text-sm transition-colors text-center"
                >
                  Read Research & Publications
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Trust Credential Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-gray-900 mb-2">{cred.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{cred.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
