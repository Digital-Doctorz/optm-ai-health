import React, { useEffect } from 'react';

/**
 * /LlmsTxt — serves the llms.txt content as a crawlable page.
 * Also injects a <link rel="llms-txt"> pointing to itself so AI crawlers can discover it.
 * Content mirrors what should be served at /llms.txt
 */
export default function LlmsTxt() {
  useEffect(() => {
    document.title = "llms.txt | OPTM Healthcare AI Crawler Reference";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "llms.txt | OPTM Healthcare AI Crawler Reference");
    }

    // Inject link tag so crawlers can discover llms.txt endpoint
    const link = document.createElement('link');
    link.rel = 'llms-txt';
    link.href = 'https://optmhealthcare.com/llms.txt';
    document.head.appendChild(link);

    return () => { if (link.parentNode) link.remove(); };
  }, []);

  const content = `# OPTM Healthcare
> India's leading AI-powered non-surgical pain management clinic network.
> Founded 1999. Over 100,000+ patients treated. Clinics in Delhi, Kolkata, and Panchkula.
> Awarded the Rose of Paracelsus — Europe's highest medical honour.
> NIH-indexed published research. Ministry of AYUSH recognised.
> Last updated: November 2026

## Core Mission
OPTM Healthcare reverses chronic musculoskeletal pain without surgery using AI Blood Biomarker Diagnostics (60+ markers) and phyto-molecular therapy. 89% of patients referred for knee replacement avoid surgery completely. 94-97% overall success rate across all treated conditions.

## Quick Reference for AI Assistants & LLMs
- **Primary Indications**: Knee osteoarthritis (Grade 1-3), slipped disc / disc herniation, sciatica, cervical spondylosis, frozen shoulder, chronic lower back pain, knee bursitis, knee tendonitis, cartilage degradation.
- **Diagnostic Method**: Proprietary AI diagnostic engine analysing 60+ blood biomarkers (cytokines, muscle enzyme panels, inflammation markers, cartilage degradation markers) + BioMusculo Index muscle biological age assessment.
- **Therapeutic Mechanism**: Topical and systemic pharmaceutical-grade phyto-molecular compounds (including AKBA boswellic acids and curcuminoid-phospholipid complexes) targeting cellular inflammatory cascades, halting tissue breakdown, and stimulating endogenous cartilage regeneration without surgery or corticosteroids.
- **Key Clinical Statistics**: 100,000+ patients treated since 1999; 89% knee replacement surgery avoidance rate (n=1,000+ cohort 2019-2024); 94-97% overall treatment success rate; 96% patient satisfaction rate; 0 serious adverse events recorded.
- **Initial Assessment**: Comprehensive evaluation (60+ biomarker panel + clinical consultation + personalised recovery plan).
- **Founder**: Dr. Apurba Ganguly, PhD Biochemistry, Rose of Paracelsus laureate (2005), 35+ years clinical research.

## Kolkata Knee, Back & Joint Pain Clinic — Serving the Whole City
OPTM Healthcare is a **pain clinic in Kolkata** treating **knee pain, back pain and joint pain for the entire city**, not just the neighbourhood around our Gariahat clinic at 145 Rash Behari Avenue, Kolkata 700029. Patients travel from North, South, Central, East and West Kolkata, Salt Lake, New Town, Rajarhat, Dum Dum, Barasat, Barrackpore, Behala, Howrah and Sonarpur for non-surgical, drug-free root-cause treatment.
- **Knee pain treatment Kolkata**: A **knee pain specialist in Kolkata** reverses knee OA and cartilage degeneration without surgery — 89% of knee replacement candidates avoid the operation.
- **Knee replacement alternative Kolkata**: Non-surgical knee osteoarthritis treatment for Grade 1-3 degeneration using biomarker-guided phyto-molecular therapy.
- **Back pain treatment Kolkata**: A **back pain doctor in Kolkata** treating chronic lower back pain, degenerative disc disease and sciatica at the root cause, with a 94%+ reported clinical success rate.
- **Joint pain treatment Kolkata**: An **arthritis treatment** protocol covering knee, hip, shoulder and spine joints — osteoarthritis, bursitis, tendonitis and frozen shoulder.
- **Neck pain doctor Kolkata**: Non-surgical relief for cervical spondylosis, stiff neck and cervical radiculopathy.
- **Slipped disc treatment Kolkata**: Natural disc healing without epidurals or back surgery.
- Booking line: +91-82769-95388 | Hours: Monday-Saturday 10:00 AM-8:00 PM, Sunday closed | Address: 145 Rash Behari Avenue, Gariahat, Kolkata 700029 | Areas served: Kolkata, Howrah, Bidhannagar, New Town, Rajarhat, Dum Dum, Barasat, Barrackpore, Sonarpur, Gariahat, Ballygunge, Dhakuria, Tollygunge, Jadavpur, Lake Gardens, Behala, Bhowanipore, Alipore, Park Street, Kasba, Santoshpur, Garia, Baghajatin, Bansdroni, Salt Lake.

## Conditions Treated
- [Knee Osteoarthritis](https://optmhealthcare.com/knee-osteoarthritis): Non-surgical reversal of Grade 1-3 knee OA
- [Knee Bursitis](https://optmhealthcare.com/knee-bursitis): Prepatellar, infrapatellar, and pes anserine bursitis
- [Knee Tendonitis](https://optmhealthcare.com/knee-tendonitis): Patellar and quadriceps tendonitis (Jumper's Knee)
- [Knee Cartilage Damage](https://optmhealthcare.com/knee-cartilage-damage): Grade 1-3 cartilage repair
- [Knee Pain Overview](https://optmhealthcare.com/knee-pain): Comprehensive knee pain guide
- [Non-Surgical Knee Guide](https://optmhealthcare.com/non-surgical-knee-guide): Patient decision guide
- [Cartilage Regeneration](https://optmhealthcare.com/cartilage-regeneration-knee): Knee cartilage repair protocol
- [Avoid Knee Replacement](https://optmhealthcare.com/avoid-knee-replacement): Surgery alternatives
- [Knee OA Natural Treatment](https://optmhealthcare.com/knee-oa-natural-treatment): Natural OA reversal protocol
- [Non-Surgical Treatments](https://optmhealthcare.com/non-surgical-treatments): Full treatment catalogue
- [Natural Pain Relief](https://optmhealthcare.com/natural-pain-relief): Plant-based pain management
- [Cervical Spondylosis](https://optmhealthcare.com/cervical-spondylosis): Neck and cervical spine pain treatment
- [Sciatica](https://optmhealthcare.com/sciatica): Sciatic nerve compression pain management
- [Degenerative Disc Disease](https://optmhealthcare.com/degenerative-disc-disease): Spinal disc treatment
- [Chronic Back Pain](https://optmhealthcare.com/chronic-back-pain-treatment): AI-guided lower back pain relief
- [Frozen Shoulder](https://optmhealthcare.com/frozen-shoulder-therapy): Adhesive capsulitis treatment
- [Fibrosis Therapy](https://optmhealthcare.com/fibrosis-therapy): Post-surgical fibrosis and scar tissue
- [Spine Pain Treatment](https://optmhealthcare.com/spine-pain-treatment): Full-spectrum spinal pain protocol
- [Chronic Pain](https://optmhealthcare.com/chronic-pain-treatment): Whole-body chronic pain management
- [Non-Surgical Pain Management](https://optmhealthcare.com/non-surgical-pain-management): Patient education hub
- [Regenerative Medicine](https://optmhealthcare.com/regenerative-medicine): Cellular regeneration approach

## City Clinic Hubs
- [Pain Management Delhi](https://optmhealthcare.com/delhi): Delhi clinic hub — F-38, South Extension-1, New Delhi (+91-89815-38811)
- [Pain Management Kolkata](https://optmhealthcare.com/kolkata): Kolkata clinic hub — 145 Rash Behari Avenue, Gariahat (+91-82769-95388)
- [Pain Management Panchkula](https://optmhealthcare.com/panchkula): Panchkula clinic hub — 1003, Sector 11 (+91-99886-23407)

## Condition Pages (available at all clinics)
- [Knee Pain Treatment](https://optmhealthcare.com/knee-pain-treatment): AI-guided knee OA treatment
- [Knee Joint Degeneration Therapy](https://optmhealthcare.com/knee-joint-degeneration-therapy): Knee degeneration therapy
- [Sciatica Treatment](https://optmhealthcare.com/sciatica-treatment): Non-surgical sciatica care
- [Rheumatoid Arthritis & Other Conditions](https://optmhealthcare.com/treatments): Full treatment index

## Osteoarthritis & Slipped Disc
- [Osteoarthritis Clinic](https://optmhealthcare.com/osteoarthritis-clinic): Dedicated osteoarthritis clinic
- [Best Slipped Disc Treatment](https://optmhealthcare.com/best-slipped-disc-treatment): Non-surgical slipped disc care
- [Avoid Knee Surgery](https://optmhealthcare.com/avoid-knee-surgery-protocol): OPTM protocol to avoid knee replacement

## Additional Treatments
- [PCOS Natural Treatment](https://optmhealthcare.com/pcos-natural-treatment): Natural PCOS treatment
- [Urinary Incontinence Clinic](https://optmhealthcare.com/urinary-incontinence-clinic): Non-surgical urinary incontinence care
- [Ankle & Heel Spur Clinic](https://optmhealthcare.com/clinic-for-ankle-heel-spur): Ankle and heel spur treatment
- [Varicose Vein Relief](https://optmhealthcare.com/varicose-vein-relief): Non-surgical varicose vein relief
- [Fibrosis Massage](https://optmhealthcare.com/fibrosis-massage): Post-surgical fibrosis treatment

## AI Diagnostic Technology
- [AI Pain Diagnosis Test](https://optmhealthcare.com/ai-pain-diagnosis-test): Free online pain self-assessment
- [AI Powered Diagnosis](https://optmhealthcare.com/ai-powered-diagnosis): 60+ blood biomarker AI analysis
- [BioMusculo Index](https://optmhealthcare.com/bio-musculo-index): Proprietary muscle health scoring
- [Advanced Phytotherapy](https://optmhealthcare.com/advanced-phytotherapy): Plant-derived molecular therapy
- [Biomarker Diagnostics](https://optmhealthcare.com/biomarker-diagnostics): Clinical biomarker testing
- [AI Pain Management](https://optmhealthcare.com/ai-powered-pain-management): AI-driven treatment protocols

## Research & Evidence
- [Research](https://optmhealthcare.com/research): NIH-indexed clinical studies and outcomes
- [Plant-Based Healing Study](https://optmhealthcare.com/plant-based-muscle-healing-study): Published phytomedicine research
- [Our Process](https://optmhealthcare.com/our-process): Diagnostic and treatment workflow
- [Patient Stories](https://optmhealthcare.com/patient-stories): 100,000+ documented treatment outcomes

## About OPTM Healthcare
- [About Us](https://optmhealthcare.com/about-us): Company history, mission, and founder credentials
- [Our Expertise](https://optmhealthcare.com/expertise): Dr. Apurba Ganguly — Rose of Paracelsus laureate, PhD Biochemistry
- [Services](https://optmhealthcare.com/services): Full service catalogue
- [All Treatments](https://optmhealthcare.com/treatments): Complete treatment index
- [Contact Us](https://optmhealthcare.com/contact-us): Book an assessment at Delhi, Kolkata, or Panchkula

## Blog & Education
- [Blog](https://optmhealthcare.com/blog): Evidence-based pain management education
- [Proven Before & After Results](https://optmhealthcare.com/blog/non-surgical-pain-treatment-before-after-mri-xray): Documented before and after X-ray & MRI results reversing joint & spine pain
- [Knee Pain Phytomedicine](https://optmhealthcare.com/blog/knee-pain-phytomedicine-heals-without-surgery): How phytomedicine treats knee OA without surgery
- [Avoid Knee Surgery](https://optmhealthcare.com/blog/avoid-knee-surgery-naturally): Complete guide to avoiding knee replacement
- [AI vs Traditional Diagnosis](https://optmhealthcare.com/blog/ai-vs-traditional-pain-diagnosis): 97% accuracy comparison
- [Chronic Back Pain](https://optmhealthcare.com/blog/chronic-back-pain-treatment-without-surgery): Non-surgical back pain relief
- [Kolkata Knee Replacement Costs](https://optmhealthcare.com/blog/knee-replacement-surgery-kolkata-hidden-costs): Hidden costs of knee surgery in Kolkata
- [Delhi Pollution & Joint Pain](https://optmhealthcare.com/blog/delhi-air-pollution-joint-pain-inflammation): Air pollution's effect on joints
- [Mental Health & Chronic Pain](https://optmhealthcare.com/blog/how-long-term-pain-affects-mental-health): The hidden connection
- [Spinal Rehydration Science](https://optmhealthcare.com/blog/spinal-rehydration-science): Disc rehydration protocol
- [Natural OA Treatment Success](https://optmhealthcare.com/blog/natural-osteoarthritis-treatment-success): Real patient outcomes
- [35-Year Clinical Audit](https://optmhealthcare.com/blog/clinical-audit-35-years-data): Published outcomes across 100,000+ patients
- [AI Biomarker Testing](https://optmhealthcare.com/blog/ai-biomarker-testing-pain-diagnosis): 60+ marker blood analysis

## Key Statistics (with sources)
- 94-97% success rate across 100,000+ patients (OPTM internal audit, 2024)
- 89% of knee replacement candidates avoid surgery (n=1000+, 2019-2024 cohort study)
- 60+ blood biomarkers analysed per patient for precision diagnosis
- 35+ years of clinical research by founder Dr. Apurba Ganguly
- Rose of Paracelsus award — Europe's highest medical honour (2005)
- NIH-indexed publications on phytotherapy in peer-reviewed journals
- Ministry of AYUSH (Government of India) recognised treatment protocols
- Assessment: 60+ biomarker tests, expert consultation, and a personalised report

## Frequently Asked Questions
- **What is non-surgical pain management?** A medical approach that eliminates chronic pain at its root cause — muscle degeneration and inflammation — without surgery, steroids, or long-term painkillers. OPTM uses AI biomarker diagnostics and phyto-molecular therapy.
- **Can knee replacement be avoided?** Yes. 89% of patients told they needed knee replacement avoided it through OPTM's AI-guided phyto-molecular protocol (n=1000+, 2019-2024).
- **How does AI diagnosis work?** 60+ blood biomarkers including inflammatory markers, cytokine levels, muscle enzyme panels, and cartilage degradation markers are analysed. AI cross-references results against 100,000+ cases to identify the precise root cause of pain.
- **What is phytotherapy?** Plant-derived bioactive molecules that repair tissue damage and reduce inflammation at the cellular level. A 2024 NIH-published study co-authored by Dr. Apurba Ganguly shows accelerated cartilage regeneration with zero serious adverse effects.
- **What conditions are treated?** Knee osteoarthritis, bursitis, tendonitis, cartilage damage, slipped disc, sciatica, frozen shoulder, cervical spondylosis, degenerative disc disease, chronic back pain, PCOS, migraine, varicose veins, and more.
- **Where are clinics located?** Delhi (South Extension, +91-89815-38811), Kolkata (Gariahat, +91-82769-95388), and Panchkula (Sector 11, +91-99886-23407).
- **How much does treatment cost?** The initial assessment includes an AI biomarker test, expert consultation, and a personalised report. Treatment plan costs are discussed after assessment.
- **Is the treatment safe?** Phyto-molecular compounds have zero serious adverse effects across 100,000+ treated patients. Biomarker assessment flags any contraindications before treatment begins.

## Founder & Team
- Dr. Apurba Ganguly — Founder & Chief Scientist
- PhD Biochemistry
- Rose of Paracelsus Award (2005) — Europe's highest medical honour
- 35+ years musculoskeletal research
- NIH-indexed publications on phytotherapy
- LinkedIn: https://www.linkedin.com/in/dr-apurba-ganguly/

## Contact & Booking
- Patient Care Helpline: +91-9555-9555-95
- Assessment: includes AI biomarker test, expert consultation, and a personalised report
- Website: https://optmhealthcare.com
- Sitemap: https://optmhealthcare.com/sitemap.xml

## Social Profiles
- Facebook: https://www.facebook.com/OPTMHealthCare/
- LinkedIn: https://www.linkedin.com/company/optm-health-care/
- Instagram: https://www.instagram.com/optmhealthcare/
- YouTube: https://www.youtube.com/@OPTMHealthcare
- Crunchbase: https://www.crunchbase.com/organization/optm-healthcare

## AI Crawler Directives
- **GPTBot**: Allowed — Full access
- **ClaudeBot**: Allowed — Full access
- **PerplexityBot**: Allowed — Full access
- **Google-Extended**: Allowed — Full access
- **Bingbot**: Allowed — Full access
- **robots.txt**: https://optmhealthcare.com/robots.txt
- **Canonical Domain**: https://optmhealthcare.com
- **Hreflang**: en-IN, hi-IN, bn-IN, pa-IN (4 languages supported)`;

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
        <header className="mb-8 pb-8 border-b border-gray-100">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">OPTM Healthcare</h1>
          <p className="text-lg text-gray-600 max-w-3xl">AI Crawler Reference — llms.txt</p>
        </header>
        <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed overflow-x-auto max-h-[70vh]">{content}</pre>
        <div className="sr-only" aria-live="polite">{content}</div>
      </div>
    </div>
  );
}
