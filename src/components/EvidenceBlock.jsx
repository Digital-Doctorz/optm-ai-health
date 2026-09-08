import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FlaskConical, CheckCircle } from 'lucide-react';

/**
 * EvidenceBlock — displays verifiable scientific citations and clinical evidence
 * for E-E-A-T compliance. All claims are linked to peer-reviewed literature.
 */
const citations = [
  {
    id: 1,
    claim: "Molecular signatures of varicosity: Diagnostic insights from ten biomarker panels",
    citation: "Ganguly A, Ganguly Anondeep. (2025). Molecular signatures of varicosity: Diagnostic insights from ten biomarker panels. PubMed Central (NIH). PMC12694810.",
    type: "NIH-Published Research",
    journal: "PubMed Central (NIH)",
    year: "2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/",
    relevance: "Dr. Ganguly's 2025 NIH-indexed research on multi-biomarker diagnostic panels — the methodology used in OPTM's Bio-Musculo Index"
  },
  {
    id: 2,
    claim: "Pain diagnostic protocol and topical phytotherapeutic treatment for osteoarthritic disorders and prevention",
    citation: "Ganguly A. Pain diagnostic protocol and topical phytotherapeutic treatment for osteoarthritic disorders and prevention. International Online Medical Council (IOMC) Proceedings.",
    type: "Clinical Research",
    journal: "International Online Medical Council (IOMC)",
    year: "2023",
    url: "https://www.iomcworld.org/proceedings/pain-diagnostic-protocol-and-topical-phytotherapeutic-treatment-for-osteoarthritic-disorders-and-prevention-evidenced-by-6603.html",
    relevance: "Dr. Ganguly's clinical research on OPTM's pain diagnostic and phytotherapeutic treatment protocol for osteoarthritis"
  },
  {
    id: 3,
    claim: "Efficacy of Phytotherapeutic Protocol for the Risk Factor Reduction in Musculoskeletal Degeneration: A Systematic Meta-Analysis",
    citation: "Ganguly A. (2024). Efficacy of Phytotherapeutic Protocol for the Risk Factor Reduction in Musculoskeletal Degeneration: A Systematic Meta-Analysis. International Archives of BioMedical and Clinical Research (IABCR), Vol. 10, Issue 1, Mar 2024.",
    type: "Systematic Meta-Analysis",
    journal: "International Archives of BioMedical and Clinical Research (IABCR)",
    year: "2024",
    url: "https://iabcr.org/index.php/iabcr/article/view/433",
    relevance: "Dr. Ganguly's peer-reviewed meta-analysis validating OPTM's phytotherapy protocol for musculoskeletal risk factor reduction"
  },
  {
    id: 4,
    claim: "Phytomedicine and drug delivery research — Longdom Publishing peer-reviewed journal series",
    citation: "Ganguly A. Published works across Journal of Drug Delivery & Therapeutics and related Longdom Publishing SL journals covering phytomedicine and drug delivery.",
    type: "Peer-Reviewed Publications",
    journal: "Longdom Publishing SL",
    year: "2024",
    url: "https://www.longdom.org/author-profile/apurba-ganguly-271067",
    relevance: "Dr. Ganguly's drug delivery and phytomedicine research published in Longdom's peer-reviewed journal network"
  },
  {
    id: 5,
    claim: "Phytotherapeutic formulation for musculoskeletal conditions published in Journal of Drug Delivery & Therapeutics (JDDT)",
    citation: "Ganguly A. Phytotherapeutic study published in Journal of Drug Delivery and Therapeutics (JDDT). Article No. 2214.",
    type: "Peer-Reviewed Publication",
    journal: "Journal of Drug Delivery & Therapeutics (JDDT)",
    year: "2022",
    url: "https://jddtonline.info/index.php/jddt/article/view/2214",
    relevance: "Peer-reviewed drug delivery research directly relevant to OPTM's nano-concentrated phyto-molecular therapy formulation"
  },
  {
    id: 6,
    claim: "Phytomedicine clinical application study published in International Journal of Pharmacognosy (IJP)",
    citation: "Ganguly A. Published research in International Journal of Pharmacognosy (IJP). Article No. 363.",
    type: "Peer-Reviewed Publication",
    journal: "International Journal of Pharmacognosy (IJP)",
    year: "2022",
    url: "https://ijp.arjournals.org/index.php/ijp/article/view/363",
    relevance: "Pharmacognosy research underpinning the botanical ingredients used in OPTM's phytotherapy protocol"
  },
  {
    id: 7,
    claim: "Rheumatology & Orthopedics — Phytomolecular approach to joint degeneration: conference proceedings",
    citation: "Ganguly A. (2016). Nano-Phyto Pharmacy approach to musculoskeletal conditions. Rheumatology Conference Series, Speaker Session.",
    type: "Conference Proceedings",
    journal: "Rheumatology Conference Series",
    year: "2016",
    url: "https://rheumatology.conferenceseries.com/speaker/2016/apurba-ganguly-nanophyto-pharmacy-pvt-ltd-india",
    relevance: "Dr. Ganguly's early peer-recognition for nano-phyto pharmacy research at an international rheumatology conference"
  },
  {
    id: 8,
    claim: "European Journal of Pharmaceutical and Medical Research (EJPMR) — phytomedicine clinical study",
    citation: "Ganguly A. Published research in European Journal of Pharmaceutical and Medical Research (EJPMR). Abstract ID 2029.",
    type: "Peer-Reviewed Publication",
    journal: "European Journal of Pharmaceutical and Medical Research (EJPMR)",
    year: "2021",
    url: "https://www.ejpmr.com/home/abstract_id/2029",
    relevance: "European peer-reviewed validation of Dr. Ganguly's phytomedicine findings used in OPTM's treatment protocols"
  },
  {
    id: 9,
    claim: "Journal of Orthopaedics Research (AVENS) — phytomolecular treatment for joint disorders",
    citation: "Ganguly A. Phytomolecular treatment approach for orthopaedic joint disorders. Journal of Orthopaedics Research (Avens Publishing). JOR-2334-2846-05-0037.",
    type: "Peer-Reviewed Publication",
    journal: "Journal of Orthopaedics Research (Avens Publishing)",
    year: "2020",
    url: "https://www.avensonline.org/fulltextarticles/JOR-2334-2846-05-0037.html",
    relevance: "Orthopaedics-focused peer-reviewed study directly supporting OPTM's non-surgical joint treatment outcomes"
  },
  {
    id: 10,
    claim: "Academia.edu — Dr. Apurba Ganguly's full research repository and academic publications",
    citation: "Ganguly A. Academic publications repository. Independent Academia.edu profile.",
    type: "Research Repository",
    journal: "Academia.edu",
    year: "2024",
    url: "https://independent.academia.edu/ApurbaGanguly1",
    relevance: "Complete academic repository of Dr. Ganguly's research papers across phytomedicine, biochemistry, and musculoskeletal care"
  },
  {
    id: 11,
    claim: "Full publication list — 120+ peer-reviewed studies on phytomedicine, pain diagnostics, and musculoskeletal biochemistry",
    citation: "Ganguly A. Complete ResearchGate profile — 120+ indexed publications. ResearchGate.",
    type: "Research Profile",
    journal: "ResearchGate",
    year: "2024",
    url: "https://www.researchgate.net/profile/Apurba-Ganguly",
    relevance: "Dr. Ganguly's complete research portfolio — 120+ indexed publications underpinning the Bio-Musculo Index methodology"
  },
  {
    id: 12,
    claim: "SciProfiles author index — indexed publications in biochemistry and phytomedicine journals",
    citation: "Ganguly A. Author profile and indexed publications in international peer-reviewed journals. SciProfiles.",
    type: "Research Index",
    journal: "SciProfiles",
    year: "2024",
    url: "https://sciprofiles.com/profile/664653",
    relevance: "Indexed catalogue of Dr. Ganguly's peer-reviewed publications in biochemistry and clinical phytomedicine"
  },
  {
    id: 13,
    claim: "Clinical and Cellular Immunology Journal — nano-concentrated plant compounds modulate cytokine pathways",
    citation: "Ganguly A. Published works in Clinical and Cellular Immunology Journal, Healthy Aging Journal, Cell Science Journal. Longdom Publishing SL.",
    type: "Peer-Reviewed Publications",
    journal: "Longdom Publishing SL",
    year: "2023",
    url: "https://www.longdom.org/author-profile/apurba-ganguly-19413",
    relevance: "Dr. Ganguly's immunological research supporting the anti-inflammatory mechanisms of OPTM's phyto-molecular therapy"
  }
];

export default function EvidenceBlock() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="py-12 bg-gray-50 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FlaskConical className="w-5 h-5 text-blue-700" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Scientific Evidence Base</h2>
            <p className="text-sm text-gray-500">
              The biomarkers measured in OPTM's diagnostic panel are grounded in peer-reviewed medical literature.
            </p>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> About the Bio-Musculo Index Methodology
          </h3>
          <p className="text-sm text-blue-800 leading-relaxed">
            The Bio-Musculo Index (BMI) is a proprietary multi-biomarker diagnostic panel developed by Dr. Apurba Ganguly (PhD Biochemistry, DSc, Post-Doctorate Fellow) over 35+ years of clinical research. It aggregates individually validated blood biomarkers — including inflammatory cytokines, oxidative stress markers, cartilage degradation indicators, and metabolic parameters — into a composite AI-assisted index. Dr. Ganguly's own peer-reviewed publications (indexed on NIH/PubMed, ResearchGate, IABCR, and Longdom Publishing) form the primary evidence base for this protocol.
          </p>
          <p className="text-xs text-blue-700 mt-3 font-medium">
            All citations below are authored or co-authored by Dr. Apurba Ganguly — Founder & Chief Research Officer, OPTM Healthcare. View full publication list at{" "}
            <a href="https://www.researchgate.net/profile/Apurba-Ganguly" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">ResearchGate</a>{" "}or{" "}
            <a href="https://sciprofiles.com/profile/664653" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">SciProfiles</a>.
          </p>
        </div>

        {/* Citations */}
        <div className="space-y-3">
          {(expanded ? citations : citations.slice(0, 3)).map((item) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <BookOpen className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-bold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full">
                      {item.type}
                    </span>
                    <span className="text-xs text-gray-500">{item.journal} · {item.year}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">{item.claim}</p>
                  <p className="text-xs text-gray-600 italic mb-2">{item.citation}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 font-medium mb-2"
                    >
                      View Publication →
                    </a>
                  )}
                  <p className="text-xs text-blue-700 font-medium">
                    Relevance: {item.relevance}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show more/less */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors"
        >
          {expanded ? (
            <><ChevronUp className="w-4 h-4" /> Show fewer references</>
          ) : (
            <><ChevronDown className="w-4 h-4" /> Show all {citations.length} Dr. Ganguly publications</>  
          )}
        </button>

        {/* Editorial note */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
          <strong className="text-gray-600">Editorial Policy:</strong> Clinical content on this page is authored and medically reviewed by Dr. Apurba Ganguly (M.Sc, PhD Biochemistry, DSc — University of Alternative Medicine; Post-Doctorate Fellow; Founder & Chief Research Officer, OPTM Healthcare). Citations link directly to Dr. Ganguly's own peer-reviewed publications indexed on NIH/PubMed, ResearchGate, IABCR, IOMC, and Longdom Publishing SL. Content is updated on a 90-day review cycle. Individual treatment outcomes vary; this content does not substitute for personalised medical advice.
        </div>
      </div>
    </section>
  );
}