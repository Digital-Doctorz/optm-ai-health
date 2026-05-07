/**
 * ConditionPageSEOContent
 * Renders citation-ready, crawlable text blocks for condition pages:
 * - Definition block (60-word clinical description)
 * - Statistics block (prevalence + OPTM outcome data)
 * - Clinical FAQ (5-7 questions, 40-60 word answers)
 * - "When to seek treatment" criteria block
 *
 * All text is rendered as standard semantic HTML so crawlers can index it.
 */
export default function ConditionPageSEOContent({ condition }) {
  const data = conditionData[condition];
  if (!data) return null;

  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        {/* 1. Definition Block */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What is {data.name}?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">{data.definition}</p>
        </div>

        {/* 2. Statistics Block */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Prevalence & Treatment Outcomes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-green-700 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Clinical FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Clinical Questions</h2>
          <div className="space-y-6">
            {data.faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. When to Seek Treatment */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">When to Seek Treatment</h2>
          <p className="text-gray-700 mb-4">Consult a specialist immediately if you experience any of the following:</p>
          <ul className="space-y-2">
            {data.whenToSeek.map((criterion, i) => (
              <li key={i} className="flex items-start text-gray-700">
                <span className="text-red-500 font-bold mr-3 flex-shrink-0">•</span>
                <span>{criterion}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-600 italic">
            Early intervention significantly improves outcomes. OPTM Healthcare offers a comprehensive ₹990 AI-powered assessment to identify the root cause of your symptoms.
          </p>
        </div>

      </div>
    </section>
  );
}

const conditionData = {
  kneeOA: {
    name: "Knee Osteoarthritis",
    definition: "Knee osteoarthritis (OA) is a degenerative joint disease in which articular cartilage progressively breaks down, causing pain, stiffness, and reduced mobility. Unlike the conventional view that cartilage loss is the primary driver, OPTM's research demonstrates that underlying skeletal muscle degeneration — measurable via CK-MM and AldoA biomarkers — is the root cause, making reversal possible without surgery in Grades 1–3 and selected Grade 4 cases.",
    stats: [
      { value: "~15%", label: "of Indians over age 40 are affected by knee OA, totalling over 45 million patients nationwide" },
      { value: "96%", label: "of OPTM patients avoid knee replacement surgery through the BioMusculo Protocol" },
      { value: "12 weeks", label: "average time to significant pain reduction and measurable anatomical correction" },
      { value: "3 biomarkers", label: "CRP, CK-MM & AldoA tracked to confirm tissue-level healing, not just symptom relief" },
      { value: "42 days", label: "to achieve symmetrical knee alignment confirmed by X-ray in protocol patients" },
      { value: "₹990", label: "comprehensive AI biomarker assessment vs ₹2–5 lakh for knee replacement surgery" },
    ],
    faqs: [
      {
        q: "Can knee osteoarthritis be reversed without surgery?",
        a: "Yes, in Grades 1–3 and many Grade 4 cases. OPTM's BioMusculo Protocol corrects the underlying muscular dystrophy (MD-OADs) using topical phytotherapy, achieving measurable anatomical symmetry confirmed by X-ray. 96% of treated patients avoid surgery, with outcomes published in peer-reviewed journals including the International Journal of Phytomedicine."
      },
      {
        q: "What causes knee osteoarthritis to worsen over time?",
        a: "The primary driver is skeletal muscle degeneration around the knee and lumbar spine — not cartilage loss itself. Weakened muscles transfer uneven mechanical stress onto the joint, accelerating cartilage breakdown. Elevated CK-MM (creatine kinase-muscle) and Aldolase A (AldoA) blood markers confirm active muscle degeneration before visible joint damage appears on imaging."
      },
      {
        q: "How does OPTM diagnose knee OA differently from standard methods?",
        a: "Standard diagnosis relies on X-rays and pain scales, which reveal structural damage but miss the active disease process. OPTM's AI-powered BioMusculo Index combines imaging analysis with biochemical markers (CRP, CK-MM, AldoA) to diagnose the root cause with 97% accuracy. This identifies whether a patient is a candidate for non-surgical reversal."
      },
      {
        q: "What is the OPTM treatment protocol for knee osteoarthritis?",
        a: "The protocol has three phases: (1) AI biomarker diagnosis to grade muscle degeneration, (2) 42-day topical phytotherapy using six evidence-based plant extracts applied via specialised pulse-therapy technique, and (3) spinal-knee rehabilitation. Treatment addresses both the affected knee and lumbar spine simultaneously, as published research confirms these degenerate together."
      },
      {
        q: "Is OPTM's phytotherapy the same as an ayurvedic oil massage?",
        a: "No. While plant-derived, OPTM's formulations use standardised phytoextracts (including Curcuma longa, Boswellia serrata, Withania somnifera, and Cissus quadrangularis) applied with specialised devices that ensure deep tissue penetration. Clinical outcomes, including X-ray-confirmed anatomical correction and normalised biomarkers, distinguish it from conventional massage therapies."
      },
      {
        q: "How much does knee osteoarthritis treatment cost at OPTM?",
        a: "A comprehensive AI biomarker assessment costs ₹990. Full treatment costs vary by severity but are substantially less than knee replacement surgery (₹2–5 lakh) plus 6–12 months of rehabilitation. OPTM clinics are located in Delhi (Safdarjung Enclave), Kolkata (Gariahat), and Panchkula."
      },
      {
        q: "Can OPTM treat patients who have already had a failed knee replacement?",
        a: "Yes. OPTM's topical phytotherapy protocol has been cited in published literature as a 'Nobel Approach for Revision of Total Knee Replacement' (case study). The treatment reduces peri-implant inflammation, reactivates supporting muscles, and increases joint space, avoiding the need for high-risk revision surgery."
      },
    ],
    whenToSeek: [
      "Knee pain that persists for more than 4 weeks despite rest and over-the-counter medications",
      "Difficulty climbing stairs, squatting, or walking more than 500 metres without pain",
      "Visible swelling, warmth, or redness around the knee joint",
      "A grinding or clicking sensation in the knee during movement",
      "Leg weakness or instability causing falls or near-falls",
      "Pain that disturbs sleep or wakes you at night",
      "An orthopaedic surgeon has recommended knee replacement surgery",
    ],
  },

  sciatica: {
    name: "Sciatica (Lumbar Radiculopathy)",
    definition: "Sciatica is pain radiating along the sciatic nerve pathway — from the lower back through the buttock and down one or both legs — caused by compression or irritation of nerve roots in the lumbar spine. In OPTM's clinical model, the root cause is simultaneous muscular degeneration in the lumbar region and knee joints (MD-OADs), meaning isolated spinal treatment fails unless the full kinetic chain is addressed.",
    stats: [
      { value: "~2.2%", label: "annual incidence of sciatica in India; lifetime prevalence estimated at 10–40% of adults" },
      { value: "95%", label: "of OPTM sciatica patients achieve significant pain relief without surgery or epidural injections" },
      { value: "30–60 days", label: "average treatment duration for complete nerve decompression using OPTM's natural protocol" },
      { value: "85%", label: "AI diagnostic accuracy identifying exact level of nerve compression using biomarker analysis" },
      { value: "0", label: "oral medications, steroids, or injections used in OPTM's sciatica protocol" },
      { value: "3 cities", label: "Delhi, Kolkata & Panchkula — OPTM clinic locations offering this treatment" },
    ],
    faqs: [
      {
        q: "What is the difference between sciatica and general back pain?",
        a: "General back pain is localised to the lumbar region. Sciatica involves compression of one or more nerve roots (L4–S1) producing pain, numbness, or tingling that travels from the lower back through the buttock and into the leg, sometimes reaching the foot. Muscle weakness in the affected leg is a distinguishing feature that confirms nerve involvement rather than soft-tissue back pain alone."
      },
      {
        q: "Can sciatica be permanently resolved without surgery or epidural injections?",
        a: "Yes. OPTM Healthcare achieves a 95% success rate treating sciatica without surgery, epidurals, or oral NSAIDs. The protocol addresses the underlying muscular degeneration in both the lumbar spine and the kinetically linked knee joints, removing the mechanical cause of nerve compression. Peer-reviewed research confirms this simultaneous lumbar-knee relationship."
      },
      {
        q: "Why do standard sciatica treatments often fail long-term?",
        a: "Standard care targets the site of nerve compression (e.g., physiotherapy, epidurals, or surgery at one spinal level) but ignores the systemic muscular degeneration causing the compression. Published OPTM research shows degenerative changes in the lumbar region occur simultaneously with bilateral knee degeneration — treating one without the other leaves the root cause intact, leading to recurrence."
      },
      {
        q: "How does OPTM diagnose the root cause of sciatica?",
        a: "OPTM uses AI-powered biomarker analysis — measuring CK-MM (creatine kinase-muscle) and Aldolase A (AldoA) blood levels alongside imaging — to identify muscular dystrophy during osteoarthritic disorders (MD-OADs). This explains why nerve compression exists and directs treatment to the actual cause rather than the symptomatic disc level alone."
      },
      {
        q: "What is the treatment process and how long does it take?",
        a: "The OPTM sciatica protocol involves: (1) AI biomarker assessment to grade muscle degeneration, (2) topical phytotherapy applied to the lumbar spine and bilateral knees simultaneously, and (3) kinetic chain rehabilitation. Most patients report significant pain reduction within 1–2 weeks; complete nerve decompression and functional recovery typically occurs within 30–60 days."
      },
      {
        q: "When is surgery actually required for sciatica?",
        a: "Surgery is appropriate in cases of cauda equina syndrome (loss of bladder or bowel control), rapidly progressing motor weakness, or complete nerve root compression unresponsive to conservative care over 6–12 weeks. These situations represent a minority of sciatica presentations. The majority of patients — including those with Grade 3–4 disc herniation — are candidates for non-surgical resolution."
      },
    ],
    whenToSeek: [
      "Sharp, burning pain radiating from the lower back into one or both legs lasting more than 2 weeks",
      "Numbness, tingling, or weakness in a leg, foot, or toes",
      "Pain that worsens when sitting, coughing, or sneezing",
      "Loss of bladder or bowel control — seek emergency care immediately",
      "Foot drop or inability to raise the front of the foot while walking",
      "Sciatica that has recurred after a previous surgery or epidural injection",
      "Pain that prevents normal sleep or daily activities for more than 7 consecutive days",
    ],
  },

  cervicalSpondylosis: {
    name: "Cervical Spondylosis",
    definition: "Cervical spondylosis is degenerative disc and vertebral joint disease in the cervical spine (neck), leading to neck pain, stiffness, headaches, and — when nerve roots are compressed — numbness, tingling, or weakness in the arms and hands. OPTM's research identifies the root cause as progressive muscular degeneration measurable via CK-MM and AldoA biomarkers, enabling a non-surgical reversal pathway that achieves a 93% success rate.",
    stats: [
      { value: "~20%", label: "of adults in India over 40 are affected; prevalence increases to over 60% after age 60" },
      { value: "93%", label: "of OPTM cervical spondylosis patients achieve significant relief without surgery" },
      { value: "60–120 days", label: "typical treatment duration for complete muscle degeneration reversal at OPTM" },
      { value: "97%", label: "AI diagnostic accuracy identifying the root cause of cervical pain via biomarker analysis" },
      { value: "6 plants", label: "evidence-based medicinal plant extracts used in OPTM's topical phytotherapy protocol" },
      { value: "0 drugs", label: "oral medications or steroids required during OPTM's treatment protocol" },
    ],
    faqs: [
      {
        q: "What causes cervical spondylosis to develop and worsen?",
        a: "Cervical spondylosis develops from age-related degeneration of cervical discs and vertebral joints, accelerated by poor posture, prolonged screen use, and repetitive neck movements. OPTM research identifies underlying skeletal muscle degeneration — measurable via elevated CK-MM and AldoA blood markers — as the primary driver, explaining why pain persists even after disc changes are seen on MRI."
      },
      {
        q: "Can cervical spondylosis be treated without surgery or cervical fusion?",
        a: "Yes. OPTM Healthcare achieves a 93% success rate treating cervical spondylosis without surgery, injections, or oral NSAIDs. The BioMusculo Protocol uses AI biomarker diagnosis to identify the degree of muscular degeneration, followed by topical phytotherapy applied to the cervical and lumbar regions simultaneously, addressing the kinetic chain connection between neck and spinal health."
      },
      {
        q: "How is cervical spondylosis different from a cervical disc herniation or radiculopathy?",
        a: "Cervical spondylosis is generalised degenerative wear of the cervical spine, while disc herniation involves a specific disc bulging and compressing a nerve root (radiculopathy). Both can occur together. Radiculopathy produces arm pain, numbness, or weakness corresponding to the compressed nerve level. OPTM's AI biomarker assessment distinguishes these and directs treatment appropriately in both cases."
      },
      {
        q: "What are the specific treatment steps at OPTM for cervical spondylosis?",
        a: "The OPTM protocol follows three steps: (1) comprehensive AI biomarker assessment (CRP, CK-MM, AldoA) to quantify muscle degeneration, (2) targeted topical phytotherapy using six standardised plant extracts applied via pulse-therapy technique to cervical and lumbar regions, and (3) kinetic chain rehabilitation exercises. Treatment duration is typically 60–120 days depending on grade of degeneration."
      },
      {
        q: "Are headaches caused by cervical spondylosis treatable with OPTM's protocol?",
        a: "Yes. Cervicogenic headaches — originating from tension and nerve irritation in the upper cervical spine — are a common symptom of cervical spondylosis. OPTM's treatment reduces cervical muscle degeneration and inflammation, which typically resolves associated headaches. Patients with persistent headaches alongside neck pain and restricted movement are strong candidates for the protocol."
      },
      {
        q: "What symptoms indicate that cervical spondylosis has progressed to cervical myelopathy?",
        a: "Cervical myelopathy occurs when the spinal cord itself — not just nerve roots — is compressed. Warning signs include difficulty with fine motor tasks (e.g., buttoning a shirt), unsteady gait, loss of balance, and bilateral arm or hand weakness. Myelopathy requires urgent specialist evaluation as it can progress to permanent neurological deficit without intervention."
      },
    ],
    whenToSeek: [
      "Neck pain and stiffness lasting more than 3 weeks, unresponsive to rest or over-the-counter pain relief",
      "Numbness, tingling, or pain radiating into the shoulder, arm, or fingers",
      "Headaches originating from the base of the skull, especially upon waking",
      "Difficulty gripping objects or weakness in the hands or arms",
      "Unsteady gait, poor balance, or clumsiness in the hands — seek evaluation urgently",
      "Loss of bladder or bowel control — emergency presentation required",
      "Symptoms that have worsened despite a previous course of physiotherapy or injections",
    ],
  },

  ddd: {
    name: "Degenerative Disc Disease (DDD)",
    definition: "Degenerative disc disease (DDD) is the progressive breakdown of intervertebral discs — the shock-absorbing cushions between spinal vertebrae — leading to loss of disc height, instability, and pain in the lower back or neck. While widely believed to be irreversible, OPTM's clinical research shows that targeted correction of the underlying muscular degeneration (MD-OADs) using AI-guided phytotherapy achieves a 91%+ success rate without spinal fusion surgery.",
    stats: [
      { value: "~30%", label: "of adults over 35 in India show disc degeneration on imaging; majority are symptomatic" },
      { value: "91%+", label: "of OPTM DDD patients achieve significant relief and functional recovery without surgery" },
      { value: "12–16 weeks", label: "typical full treatment duration; meaningful pain reduction within 2–4 weeks" },
      { value: "3 biomarkers", label: "CRP, CK-MM & AldoA measured to confirm tissue healing, not just symptom relief" },
      { value: "₹990", label: "AI biomarker assessment cost vs ₹3–8 lakh for spinal fusion surgery" },
      { value: "6 plants", label: "standardised medicinal plant extracts in OPTM's phytotherapy protocol for disc regeneration" },
    ],
    faqs: [
      {
        q: "Is degenerative disc disease actually reversible?",
        a: "Conventional medicine considers disc degeneration largely irreversible. However, OPTM's research demonstrates that by correcting the underlying muscular degeneration (measurable via CK-MM and AldoA biomarkers), the mechanical stress on discs is normalised, halting progression and enabling partial regeneration. Over 91% of OPTM patients with DDD achieve significant functional recovery without surgery."
      },
      {
        q: "What is the difference between degenerative disc disease, a slipped disc, and a herniated disc?",
        a: "Degenerative disc disease refers to chronic disc breakdown over time. A slipped or herniated disc is a more acute event where the disc's inner gel (nucleus pulposus) protrudes through its outer ring. Both can cause similar symptoms and frequently coexist. OPTM's AI biomarker assessment evaluates the full picture — disc integrity, nerve compression, and muscular degeneration — to design the appropriate treatment."
      },
      {
        q: "When is spinal fusion surgery necessary for degenerative disc disease?",
        a: "Spinal fusion is typically considered when: nerve compression causes progressive motor weakness or loss of bladder/bowel control; conservative care fails after 6–12 months; or significant spinal instability is confirmed. The majority of DDD patients do not meet these criteria and are suitable for OPTM's non-surgical protocol. Surgery should be a last resort given its high complication and revision rates."
      },
      {
        q: "What does OPTM's AI biomarker assessment reveal that an MRI doesn't?",
        a: "An MRI shows the structural result of disc degeneration — reduced disc height, bulges, end-plate changes. OPTM's AI biomarker assessment measures the active disease process: elevated CK-MM confirms ongoing muscle breakdown, elevated AldoA confirms cellular-level muscle dystrophy, and elevated CRP indicates systemic inflammation. This differentiates patients likely to respond to non-surgical treatment from those requiring surgery."
      },
      {
        q: "How does OPTM's phytotherapy protocol work on spinal discs?",
        a: "The protocol applies standardised phytoextracts (from six Indian medicinal plants including Boswellia serrata and Withania somnifera) topically via a pulse-therapy technique that promotes deep tissue penetration. This reduces inflammation at the peri-discal level, reactivates supporting paraspinal muscles, and normalises the mechanical load on affected discs. Clinical outcomes are confirmed by post-treatment biomarker normalisation and patient-reported functional scores."
      },
      {
        q: "Can OPTM treat failed back surgery syndrome (FBSS)?",
        a: "Yes. OPTM has published research treating failed spine surgery cases where conventional medicine offered only revision surgery. The non-surgical protocol targets the muscle degeneration and inflammatory processes that surgery left unresolved. Patients with persistent pain after spinal fusion or discectomy are evaluated for suitability, and a significant proportion achieve meaningful functional improvement."
      },
    ],
    whenToSeek: [
      "Lower back or neck pain lasting more than 4 weeks, interfering with work or daily activities",
      "Pain that radiates into the legs (sciatica) or arms (cervical radiculopathy)",
      "Numbness, tingling, or weakness in the extremities corresponding to a spinal level",
      "Pain that worsens with prolonged sitting, bending forward, or lifting",
      "Loss of bladder or bowel control — seek emergency care immediately",
      "Persistent pain despite a course of physiotherapy, injections, or oral medications",
      "A spine surgeon has recommended spinal fusion or discectomy surgery",
    ],
  },
};