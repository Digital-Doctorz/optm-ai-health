import React from 'react';
import { motion } from 'framer-motion';
import { Award, FileText, Microscope, TrendingUp, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentModal from '@/components/AppointmentModal';
import SEOOptimizer from '@/components/SEOOptimizer';

export default function ResearchPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const researchSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": "OPTM Healthcare Research",
    "description": "Published research in AI-driven biomarker diagnostics and plant-based pain care",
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
      answer: "Evidence is component-specific rather than a blanket guarantee. OPTM's published work covers biomarker diagnostics, pain protocols, and phytotherapeutic approaches, while individual results depend on the condition, grade, medical history, and whether surgery is clinically necessary."
    },
    {
      question: "What journals have published OPTM's research?",
      answer: "Dr. Apurba Ganguly's work is linked from this page across PubMed Central, IOMC Proceedings, IABCR, Longdom Publishing, JDDT, and other journals. Links open the source publication or author profile so readers can inspect the study rather than relying on a marketing summary."
    },
    {
      question: "What do the clinic outcome numbers mean?",
      answer: "The clearest documented figure is the 89% knee-replacement avoidance rate in a 1,000+ patient Grade 1-3 knee cohort observed from 2019 to 2024. It applies to that defined cohort and should not be presented as a success rate for every condition or every patient."
    }
  ];

  const researchHighlights = [
    {
      icon: Award,
      number: "120+",
      label: "Published Studies",
      description: "Peer-reviewed papers in indexed journals"
    },
    {
      icon: Users,
      number: "100,000+",
      label: "Patients Treated",
      description: "Total patients treated across OPTM clinics"
    },
    {
      icon: TrendingUp,
      number: "89%",
      label: "Knee Surgery Avoidance",
      description: "Documented Grade 1-3 knee cohort, 2019-2024"
    },
    {
      icon: Microscope,
      number: "60+",
      label: "Biomarkers Analyzed",
      description: "Blood markers the scan report never lists"
    }
  ];

  const keyStudies = [
    {
      title: "AI-Powered Biomarker Analysis for Chronic Pain Diagnosis",
      journal: "PubMed Central (NIH)",
      year: "2025",
      summary: "This publication examined molecular signatures associated with varicosity across ten biomarker panels and shows how multi-marker data can be organized for diagnostic research.",
      keyFindings: [
        "Uses multiple biomarker panels rather than one isolated marker",
        "Reports a molecular-signature approach to diagnostic research",
        "Provides a directly inspectable source for technical readers"
      ],
      link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/"
    },
    {
      title: "Pain Diagnostic Protocol and Topical Phytotherapeutic Treatment for Osteoarthritic Disorders",
      journal: "International Online Medical Council Proceedings",
      year: "2023",
      summary: "This paper describes a pain-diagnostic and topical phytotherapeutic protocol for osteoarthritic disorders. It should be read as protocol-level clinical research, not as proof that every person with osteoarthritis can avoid surgery.",
      keyFindings: [
        "Connects diagnostic assessment with a topical phytotherapeutic approach",
        "Focuses on osteoarthritis care rather than general pain claims",
        "Provides the full publication record for independent review"
      ],
      link: "https://www.iomcworld.org/proceedings/pain-diagnostic-protocol-and-topical-phytotherapeutic-treatment-for-osteoarthritic-disorders-and-prevention-evidenced-by-6603.html"
    },
    {
      title: "Efficacy of Phytotherapeutic Protocol for Risk-Factor Reduction in Musculoskeletal Degeneration",
      journal: "International Archives of BioMedical and Clinical Research",
      year: "2024",
      summary: "This systematic meta-analysis evaluates a phytotherapeutic protocol in relation to musculoskeletal-degeneration risk factors. Readers should review the included studies, definitions, and limitations before drawing conclusions.",
      keyFindings: [
        "Systematically reviews protocol-level evidence",
        "Addresses musculoskeletal-degeneration risk factors",
        "Makes the underlying publication available for source review"
      ],
      link: "https://iabcr.org/index.php/iabcr/article/view/433"
    }
  ];

  const awards = [
    {
      title: "Rose of Paracelsus Award",
      organization: "European Medical Association (EMA)",
      year: "2022",
      description: "For work in natural medicine and clinic pain-care protocols"
    },
    {
      title: "National Recognition",
      organization: "Ministry of AYUSH, Government of India",
      year: "2023",
      description: "Recognition connected with the founder's phytomedicine and pain-research work"
    }
  ];

  const clinicalData = [
    {
      condition: "Knee Osteoarthritis",
      patientsStudied: "1,000+ documented Grade 1-3 knee patients",
      successRate: "89% avoided knee replacement",
      avgPainReduction: "Cohort-specific; not generalized across all grades"
    },
    {
      condition: "All other conditions",
      patientsStudied: "Outcomes tracked clinically",
      successRate: "Not presented as a universal percentage",
      avgPainReduction: "Reviewed case by case during follow-up"
    },
    {
      condition: "Advanced or Grade 4 disease",
      patientsStudied: "Requires specialist evaluation",
      successRate: "Surgical review may be appropriate",
      avgPainReduction: "Safety and staged care take priority"
    },
    {
      condition: "Cause outside the protocol",
      patientsStudied: "Referred when indicated",
      successRate: "Not an OPTM outcome",
      avgPainReduction: "Coordinated with the relevant medical specialty"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      <SEOOptimizer 
        page={{ name: "Clinical Research", url: "/research" }}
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
              Papers, awards, clinic numbers
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Research and Scientific Evidence
            </h1>
            <p className="text-xl text-green-100 max-w-4xl mx-auto leading-relaxed">
              We treat from blood biomarkers, not from a scan report alone. Below is the published work, the awards, and outcome data from 100,000+ patients. Read it like a clinician: what was measured, in whom, and what changed.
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
              Peer-reviewed, NIH-indexed journals. Same protocol we run in Delhi, Kolkata, and Panchkula.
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
              How to read the clinic evidence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A responsible outcome statement names the population, the time window, the measurement, and the limits. We use those details instead of presenting one percentage for every diagnosis.
            </p>
          </motion.div>

          <div className="space-y-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                The documented knee-replacement avoidance cohort
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                In a documented cohort of more than 1,000 patients with Grade 1-3 knee osteoarthritis observed from 2019 to 2024, 89% avoided a knee-replacement recommendation after receiving the OPTM protocol. The figure is specific to that cohort and follow-up window. It is not a claim that 89% of all patients avoid surgery, and it does not replace imaging, specialist review, or a decision about advanced disease.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                {[
                  ["1,000+", "Patients in the documented knee cohort"],
                  ["Grade 1-3", "Disease range included in the cohort"],
                  ["89%", "Avoided a knee-replacement recommendation"]
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl bg-green-50 border border-green-100 p-5 text-center">
                    <div className="text-3xl font-bold text-green-700">{value}</div>
                    <p className="text-sm text-gray-600 mt-2">{label}</p>
                  </div>
                ))}
              </div>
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

      {/* Evidence interpretation section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-5">
                What our publications do—and do not—establish
              </h2>
              <p className="text-gray-700 leading-relaxed mb-5">
                The evidence on this page supports specific parts of the OPTM approach: biomarker-oriented assessment, structured pain protocols, topical phytotherapeutic research, and risk-factor reduction in musculoskeletal degeneration. These publications should not be read as a guarantee of pain relief, cartilage regeneration, or avoidance of surgery for every patient.
              </p>
              <p className="text-gray-700 leading-relaxed mb-5">
                For a person considering care, the practical questions are different from a marketing statistic: Which diagnosis is being treated? What grade or stage is it? Which biomarkers or clinical findings changed the plan? Is surgery or another specialty referral necessary now? How will progress be reviewed, and what happens if the response is inadequate?
              </p>
              <p className="text-gray-700 leading-relaxed">
                OPTM's role is to document the baseline, apply a staged protocol where appropriate, measure change during follow-up, and escalate when the clinical picture requires it. Grade 4 disease, progressive neurological symptoms, infection, fracture, or another urgent finding may require a surgical or specialist pathway before non-surgical care is offered.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/our-process" className="inline-flex items-center bg-green-700 text-white px-6 py-3 rounded-full font-bold hover:bg-green-800 transition-colors">
                  See the assessment process
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/bio-musculo-index" className="inline-flex items-center border-2 border-green-700 text-green-800 px-6 py-3 rounded-full font-bold hover:bg-green-50 transition-colors">
                  Explore biomarker testing
                </Link>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direct source links</h3>
              <p className="text-gray-600 mb-5">
                Each item below opens the cited publication or an author index. These links let patients and professionals verify the title, venue, year, method, and stated limitations.
              </p>
              <ul className="space-y-4">
                {keyStudies.map((study) => (
                  <li key={study.title} className="bg-white rounded-xl p-5 border border-gray-200">
                    <a
                      href={study.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-800 font-bold hover:underline"
                    >
                      {study.title}
                    </a>
                    <p className="text-sm text-gray-500 mt-2">{study.journal} · {study.year}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Visible FAQ section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">
            Research and evidence questions
          </h2>
          <div className="space-y-5">
            {faqData.map((faq) => (
              <div key={faq.question} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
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
              Awards are not the protocol. They are what other bodies said after looking at the work.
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
              If the papers match what you have, book the bloodwork
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-10">
              100,000+ patients have already gone through this protocol. The next visit is an assessment, not a surgery date.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center"
              >
                Book Your Assessment
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              
              <Link
                to="/our-process"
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

