import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, FlaskConical } from 'lucide-react';

const publications = [
  {
    id: 1,
    label: "NIH / PubMed Central (2025)",
    title: "Molecular Signatures of Varicosity: Diagnostic Insights from Ten Biomarker Panels",
    summary: "Dr. Ganguly's landmark 2025 NIH-indexed research demonstrating how a ten-panel biomarker approach provides superior diagnostic accuracy for vascular and musculoskeletal conditions — the same methodology powering OPTM's Bio-Musculo Index.",
    journal: "PubMed Central (NIH) · PMC12694810",
    year: "2025",
    tag: "NIH-Indexed",
    tagColor: "bg-blue-100 text-blue-800",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/"
  },
  {
    id: 2,
    label: "IABCR — Systematic Meta-Analysis (2024)",
    title: "Efficacy of Phytotherapeutic Protocol for Risk Factor Reduction in Musculoskeletal Degeneration",
    summary: "A peer-reviewed systematic meta-analysis confirming that OPTM's phytotherapeutic protocol significantly reduces musculoskeletal degeneration risk factors — published in the International Archives of BioMedical and Clinical Research.",
    journal: "IABCR · Vol. 10, Issue 1, March 2024",
    year: "2024",
    tag: "Meta-Analysis",
    tagColor: "bg-green-100 text-green-800",
    url: "https://iabcr.org/index.php/iabcr/article/view/433"
  },
  {
    id: 3,
    label: "IOMC Proceedings — Clinical Research",
    title: "Pain Diagnostic Protocol and Topical Phytotherapeutic Treatment for Osteoarthritic Disorders and Prevention",
    summary: "Clinical evidence demonstrating how OPTM's proprietary pain diagnostic protocol combined with topical phytotherapy provides measurable relief and prevention outcomes for osteoarthritic disorders.",
    journal: "International Online Medical Council (IOMC)",
    year: "2023",
    tag: "Clinical Research",
    tagColor: "bg-purple-100 text-purple-800",
    url: "https://www.iomcworld.org/proceedings/pain-diagnostic-protocol-and-topical-phytotherapeutic-treatment-for-osteoarthritic-disorders-and-prevention-evidenced-by-6603.html"
  },
  {
    id: 4,
    label: "Journal of Drug Delivery & Therapeutics (JDDT)",
    title: "Phytotherapeutic Formulation for Musculoskeletal Conditions",
    summary: "Peer-reviewed research on the drug delivery mechanisms of OPTM's nano-concentrated plant compounds, demonstrating targeted delivery and efficacy for chronic musculoskeletal pain.",
    journal: "JDDT · Article No. 2214",
    year: "2022",
    tag: "Drug Delivery",
    tagColor: "bg-yellow-100 text-yellow-800",
    url: "https://jddtonline.info/index.php/jddt/article/view/2214"
  },
  {
    id: 5,
    label: "International Journal of Pharmacognosy (IJP)",
    title: "Phytomedicine Clinical Application Study",
    summary: "Pharmacognosy research published in IJP validating the botanical ingredients and formulation science behind OPTM's phytotherapy protocol for musculoskeletal disorders.",
    journal: "International Journal of Pharmacognosy · Article No. 363",
    year: "2022",
    tag: "Pharmacognosy",
    tagColor: "bg-teal-100 text-teal-800",
    url: "https://ijp.arjournals.org/index.php/ijp/article/view/363"
  },
  {
    id: 6,
    label: "European Journal of Pharmaceutical & Medical Research (EJPMR)",
    title: "Phytomedicine Clinical Study — European Peer Review",
    summary: "European peer-reviewed validation of Dr. Ganguly's phytomedicine findings, providing international scientific credibility to OPTM's treatment protocols.",
    journal: "EJPMR · Abstract ID 2029",
    year: "2021",
    tag: "European Peer Review",
    tagColor: "bg-indigo-100 text-indigo-800",
    url: "https://www.ejpmr.com/home/abstract_id/2029"
  },
  {
    id: 7,
    label: "Journal of Orthopaedics Research (Avens Publishing)",
    title: "Phytomolecular Treatment for Orthopaedic Joint Disorders",
    summary: "Orthopaedics-focused peer-reviewed study directly supporting OPTM's non-surgical joint treatment outcomes, published in Avens Publishing's Journal of Orthopaedics Research.",
    journal: "Journal of Orthopaedics Research · JOR-2334-2846-05-0037",
    year: "2020",
    tag: "Orthopaedics",
    tagColor: "bg-orange-100 text-orange-800",
    url: "https://www.avensonline.org/fulltextarticles/JOR-2334-2846-05-0037.html"
  },
  {
    id: 8,
    label: "Longdom Publishing SL — Journal Series",
    title: "Clinical & Cellular Immunology, Healthy Aging & Cell Science Journal Publications",
    summary: "Multiple peer-reviewed papers across Longdom's journal network covering nano-phyto compound immunological effects, cytokine pathway modulation, and healthy aging applications.",
    journal: "Longdom Publishing SL · Multiple Journals",
    year: "2023–2024",
    tag: "Immunology",
    tagColor: "bg-pink-100 text-pink-800",
    url: "https://www.longdom.org/author-profile/apurba-ganguly-271067"
  },
  {
    id: 9,
    label: "Rheumatology Conference Series — International Speaker (2016)",
    title: "Nano-Phyto Pharmacy Approach to Musculoskeletal Conditions",
    summary: "Dr. Ganguly's invited speaker session at an international Rheumatology conference presenting the nano-phyto pharmacy research that laid the groundwork for OPTM's current treatment platform.",
    journal: "Rheumatology Conference Series · 2016",
    year: "2016",
    tag: "Conference Proceedings",
    tagColor: "bg-gray-100 text-gray-700",
    url: "https://rheumatology.conferenceseries.com/speaker/2016/apurba-ganguly-nanophyto-pharmacy-pvt-ltd-india"
  }
];

const profiles = [
  { label: "ResearchGate Profile — 120+ Publications", url: "https://www.researchgate.net/profile/Apurba-Ganguly" },
  { label: "SciProfiles Index", url: "https://sciprofiles.com/profile/664653" },
  { label: "Longdom Author Profile", url: "https://www.longdom.org/author-profile/apurba-ganguly-19413" },
  { label: "Academia.edu Repository", url: "https://independent.academia.edu/ApurbaGanguly1" },
];

export default function PublishedJournalsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-bold mb-4">
            <FlaskConical className="w-4 h-4" />
            Peer-Reviewed Research
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Published Medical Journals & Research
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Dr. Apurba Ganguly's 35+ years of clinical research is documented across 120+ peer-reviewed publications in international medical journals — indexed on NIH/PubMed, ResearchGate, IABCR, and more. Every claim OPTM makes is backed by verifiable science.
          </p>
        </motion.div>

        {/* Publications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {publications.map((pub, index) => (
            <motion.a
              key={pub.id}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${pub.tagColor}`}>
                  {pub.tag}
                </span>
                <span className="text-xs text-gray-400 font-medium shrink-0">{pub.year}</span>
              </div>

              <div className="flex items-start gap-3 mb-3">
                <BookOpen className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <p className="text-xs font-semibold text-blue-700 leading-snug">{pub.label}</p>
              </div>

              <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug group-hover:text-blue-700 transition-colors">
                {pub.title}
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed flex-1 mb-4">
                {pub.summary}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-400 italic leading-tight">{pub.journal}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-500 shrink-0 group-hover:text-blue-700 transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Research Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-blue-900 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-xl font-bold mb-2">View Dr. Ganguly's Full Publication Portfolio</h3>
          <p className="text-blue-200 text-sm mb-6">120+ peer-reviewed publications indexed across international research databases</p>
          <div className="flex flex-wrap justify-center gap-3">
            {profiles.map((profile) => (
              <a
                key={profile.url}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {profile.label}
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}