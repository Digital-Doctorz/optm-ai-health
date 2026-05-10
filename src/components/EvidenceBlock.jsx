import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FlaskConical, CheckCircle } from 'lucide-react';

/**
 * EvidenceBlock — displays verifiable scientific citations and clinical evidence
 * for E-E-A-T compliance. All claims are linked to peer-reviewed literature.
 */
const citations = [
  {
    id: 1,
    claim: "Phytotherapeutic protocol shows significant efficacy in reducing risk factors for musculoskeletal degeneration — a systematic meta-analysis",
    citation: "Ganguly A. (2024). Efficacy of Phytotherapeutic Protocol for the Risk Factor Reduction in Musculoskeletal Degeneration: A Systematic Meta-Analysis. International Archives of BioMedical and Clinical Research (IABCR), Mar 2024.",
    type: "Systematic Meta-Analysis",
    journal: "International Archives of BioMedical and Clinical Research",
    year: "2024",
    url: "https://iabcr.org/index.php/iabcr/article/view",
    relevance: "Dr. Ganguly's own peer-reviewed meta-analysis validating OPTM's phytotherapy protocol for musculoskeletal risk factor reduction"
  },
  {
    id: 2,
    claim: "Pain diagnostic protocol and topical phytotherapeutic application demonstrates clinical efficacy for chronic musculoskeletal pain",
    citation: "Ganguly A. Pain diagnostic protocol and topical phytotherapeutic application for chronic musculoskeletal pain. International Online Medical Council (IOMC) Proceedings.",
    type: "Clinical Research",
    journal: "International Online Medical Council (IOMC)",
    year: "2023",
    url: "https://www.iomcworld.org/proceedings/pain-diagnostic-protocol-and-topical-phytotherapeutic-application-for-chronic-musculoskeletal-pain.html",
    relevance: "Dr. Ganguly's clinical research on the OPTM pain diagnostic and treatment protocol"
  },
  {
    id: 3,
    claim: "Molecular signatures of varicosity: Diagnostic insights from biomarker analysis in musculoskeletal and vascular conditions",
    citation: "Ganguly A, Ganguly Anondeep. (2025). Molecular signatures of varicosity: Diagnostic insights from ten biomarker panels. National Institutes of Health (NIH) / PMC. PMC12694810.",
    type: "NIH-Published Research",
    journal: "PubMed Central (NIH)",
    year: "2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694810/",
    relevance: "Dr. Ganguly's 2025 NIH-indexed research on multi-biomarker diagnostic panels — the same methodology used in OPTM's Bio-Musculo Index"
  },
  {
    id: 4,
    claim: "Multi-biomarker panel approach provides superior diagnostic accuracy for musculoskeletal conditions — validated across 120+ published studies",
    citation: "Ganguly A. Full publication list — 120+ peer-reviewed studies on phytomedicine, pain diagnostics, and musculoskeletal biochemistry. ResearchGate Profile.",
    type: "Research Profile",
    journal: "ResearchGate",
    year: "2024",
    url: "https://www.researchgate.net/profile/Apurba-Ganguly",
    relevance: "Dr. Ganguly's complete research portfolio — 120+ indexed publications underpinning the Bio-Musculo Index methodology"
  },
  {
    id: 5,
    claim: "Clinical and Cellular Immunology applications in phytomedicine — Nano-concentrated plant compounds modulate cytokine pathways",
    citation: "Ganguly A. Published works in Clinical and Cellular Immunology Journal, Healthy Aging Journal, Cell Science Journal, Anatomy & Physiology: Current Research. Longdom Publishing SL.",
    type: "Peer-Reviewed Publications",
    journal: "Longdom Publishing SL (Clinical & Cellular Immunology Journal)",
    year: "2024",
    url: "https://www.longdom.org/author-profile/apurba-ga-19413",
    relevance: "Dr. Ganguly's immunological research supporting the anti-inflammatory mechanisms of OPTM's phyto-molecular therapy"
  },
  {
    id: 6,
    claim: "SciProfiles author index — Dr. Apurba Ganguly's published research catalogue in biochemistry and phytomedicine",
    citation: "Ganguly A. Author profile and indexed publications in international peer-reviewed journals. SciProfiles.",
    type: "Research Index",
    journal: "SciProfiles",
    year: "2024",
    url: "https://sciprofiles.com/profile/apurba-ganguly",
    relevance: "Indexed catalogue of Dr. Ganguly's peer-reviewed publications in biochemistry and clinical phytomedicine"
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
            The Bio-Musculo Index (BMI) is a proprietary multi-biomarker diagnostic panel developed by Dr. Apurba Ganguly (PhD Biochemistry, DSc, Post-Doctorate Fellow) over 45+ years of clinical research. It aggregates individually validated blood biomarkers — including inflammatory cytokines, oxidative stress markers, cartilage degradation indicators, and metabolic parameters — into a composite AI-assisted index. Dr. Ganguly's own peer-reviewed publications (indexed on NIH/PubMed, ResearchGate, IABCR, and Longdom Publishing) form the primary evidence base for this protocol.
          </p>
          <p className="text-xs text-blue-700 mt-3 font-medium">
            All citations below are authored or co-authored by Dr. Apurba Ganguly — Founder & Chief Research Officer, OPTM Healthcare. View full publication list at{" "}
            <a href="https://www.researchgate.net/profile/Apurba-Ganguly" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">ResearchGate</a>{" "}or{" "}
            <a href="https://sciprofiles.com/profile/apurba-ganguly" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">SciProfiles</a>.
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