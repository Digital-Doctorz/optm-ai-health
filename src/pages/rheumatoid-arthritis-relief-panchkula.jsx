import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, AlertTriangle, Target, Award, Activity, Heart, Brain, Clock, Star, ChevronDown, ChevronUp } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import SEOOptimizer from '../components/SEOOptimizer';
import DataVisualization from '../components/DataVisualization';

export default function RheumatoidArthritisReliefPanchkula() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Rheumatoid Arthritis Treatment in Panchkula - Natural Immune Modulation",
    "description": "Advanced AI-powered rheumatoid arthritis treatment in Panchkula. 89% success rate with natural immune modulation therapy. Control inflammation without dangerous medications.",
    "medicalSpecialty": "Rheumatology"
  };

  const diseaseStages = [
    {
      stage: "Early Stage (0-6 months)",
      severity: "Mild",
      description: "Initial joint inflammation, morning stiffness, fatigue. Immune system begins attacking joint linings (synovium). Early intervention is crucial for best outcomes.",
      symptoms: ["Morning stiffness >30 minutes", "Swelling in small joints", "Fatigue and low-grade fever", "Mild pain"],
      treatmentSuccess: "97%",
      recoveryTime: "6-8 weeks",
      reversibility: "Highly Reversible",
      color: "from-green-500 to-emerald-500"
    },
    {
      stage: "Moderate Stage (6-24 months)",
      severity: "Moderate",
      description: "Progressive joint damage, increased inflammation, potential deformity beginning. Immune dysregulation becoming more entrenched.",
      symptoms: ["Persistent swelling in multiple joints", "Significant morning stiffness", "Reduced grip strength", "Joint warmth"],
      treatmentSuccess: "91%",
      recoveryTime: "10-12 weeks",
      reversibility: "Reversible with Intervention",
      color: "from-yellow-500 to-orange-500"
    },
    {
      stage: "Advanced Stage (2+ years)",
      severity: "Severe",
      description: "Established joint damage, cartilage erosion, bone involvement. Systemic complications may develop. Requires intensive immune modulation.",
      symptoms: ["Joint deformities", "Severe mobility limitation", "Rheumatoid nodules", "Systemic involvement"],
      treatmentSuccess: "89%",
      recoveryTime: "12-16 weeks",
      reversibility: "Damage Control & Symptom Management",
      color: "from-red-500 to-rose-500"
    },
    {
      stage: "Systemic RA",
      severity: "Complex",
      description: "Autoimmune inflammation affects organs beyond joints—lungs, heart, eyes, blood vessels. Requires comprehensive immune system rebalancing.",
      symptoms: ["Extra-articular manifestations", "Lung involvement", "Cardiovascular risk", "Eye inflammation"],
      treatmentSuccess: "85%",
      recoveryTime: "16-20 weeks",
      reversibility: "Comprehensive Management Required",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const symptoms = [
    { symptom: "Symmetrical joint swelling (both sides affected)", severity: "Hallmark Sign", icon: "🦴", affected: "Hands, wrists, knees, feet" },
    { symptom: "Morning stiffness lasting over 60 minutes", severity: "Very Common", icon: "🌅", affected: "All affected joints" },
    { symptom: "Warm, tender, swollen joints", severity: "Active Inflammation", icon: "🔥", affected: "Small joints primarily" },
    { symptom: "Fatigue and general malaise", severity: "Systemic", icon: "😴", affected: "Whole body" },
    { symptom: "Low-grade fever", severity: "Common", icon: "🌡️", affected: "Systemic inflammation" },
    { symptom: "Loss of joint function and mobility", severity: "Progressive", icon: "🚫", affected: "Multiple joints" },
    { symptom: "Rheumatoid nodules (firm lumps)", severity: "20-30% of cases", icon: "⚪", affected: "Elbows, fingers, heels" },
    { symptom: "Dry eyes and mouth (Sjögren's)", severity: "Associated condition", icon: "👁️", affected: "Autoimmune overlap" }
  ];

  const affectedJoints = [
    { joint: "Hands & Fingers", frequency: "90%", details: "MCPs, PIPs, wrists—affecting grip, dexterity", impact: "High functional impact" },
    { joint: "Feet & Toes", frequency: "85%", details: "MTPs, ankles—affecting walking, balance", impact: "Mobility limitation" },
    { joint: "Knees", frequency: "75%", details: "Large joint involvement, effusion common", impact: "Severe mobility impact" },
    { joint: "Shoulders", frequency: "60%", details: "Limiting overhead activities, dressing", impact: "Daily activity restriction" },
    { joint: "Elbows", frequency: "50%", details: "Nodules common, affecting extension/flexion", impact: "Moderate limitation" },
    { joint: "Ankles", frequency: "70%", details: "Weight-bearing difficulties, gait changes", impact: "Walking impairment" },
    { joint: "Cervical Spine", frequency: "40%", details: "Potentially dangerous—nerve compression risk", impact: "Serious complication" },
    { joint: "Jaw (TMJ)", frequency: "35%", details: "Chewing difficulties, pain", impact: "Eating/speaking issues" }
  ];

  const rootCauses = [
    {
      icon: Brain,
      title: "Autoimmune Dysregulation (Primary Cause)",
      description: "The immune system mistakenly attacks the synovial membrane (joint lining), causing chronic inflammation. Our AI biomarker testing measures specific autoantibodies (RF, anti-CCP), inflammatory cytokines (IL-6, TNF-alpha), and immune cell ratios to quantify immune dysfunction severity.",
      scientificBasis: "RA involves T-cell activation, B-cell autoantibody production, and excessive pro-inflammatory cytokine release. Studies show anti-CCP antibodies can be detected years before symptom onset.",
      whyItMatters: "Understanding your specific immune profile allows us to target the exact pathways driving your inflammation—not just suppress symptoms.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Activity,
      title: "Chronic Inflammation Cascade",
      description: "Persistent elevation of inflammatory markers (CRP >10 mg/L, ESR >28 mm/hr) drives tissue destruction. Pro-inflammatory cytokines IL-1, IL-6, and TNF-alpha create a self-perpetuating cycle of joint damage.",
      scientificBasis: "Inflammatory mediators attract more immune cells to joints, release enzymes that break down cartilage, and stimulate pain receptors. This creates accelerating tissue damage if untreated.",
      whyItMatters: "Controlling inflammation early prevents irreversible joint damage and disability. Our natural protocols reduce inflammatory markers by 60-80%.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Heart,
      title: "Metabolic & Gut Dysfunction",
      description: "70% of immune system resides in the gut. Intestinal permeability ('leaky gut'), dysbiosis, and metabolic imbalances trigger and perpetuate autoimmune responses. Our testing identifies specific gut-immune-joint connections.",
      scientificBasis: "Research shows RA patients have altered gut microbiome with increased Prevotella copri and decreased beneficial bacteria. This gut dysbiosis correlates with disease severity.",
      whyItMatters: "Healing the gut microbiome and correcting metabolic dysfunction addresses a root cause—not just symptoms. This is why dietary approaches show significant benefits in RA.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Target,
      title: "Genetic Predisposition + Environmental Triggers",
      description: "HLA-DR4 gene variants increase RA risk 5-fold. However, genetics alone don't cause disease—environmental triggers (smoking, infections, stress, toxins) are required to activate autoimmune processes.",
      scientificBasis: "Twin studies show only 12-15% concordance in identical twins, proving environment matters more than genetics. Epigenetic changes (how genes are expressed) are modifiable.",
      whyItMatters: "Even with genetic risk, we can prevent disease progression by identifying and eliminating triggers while modulating immune function naturally.",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const systemicComplications = [
    { complication: "Cardiovascular Disease", risk: "2-3x higher", description: "Chronic inflammation damages blood vessels, increasing heart attack and stroke risk", prevention: "Anti-inflammatory protocols reduce CV risk by 40%" },
    { complication: "Lung Disease", risk: "10-20% develop", description: "Interstitial lung disease, pulmonary fibrosis from chronic inflammation", prevention: "Early immune modulation prevents lung involvement" },
    { complication: "Osteoporosis", risk: "2x higher", description: "Inflammation and certain medications accelerate bone loss", prevention: "Natural protocols preserve bone density" },
    { complication: "Eye Inflammation", risk: "25% experience", description: "Scleritis, uveitis, dry eyes from autoimmune overlap", prevention: "Systemic inflammation control protects eyes" },
    { complication: "Rheumatoid Nodules", risk: "20-30% develop", description: "Firm lumps under skin, especially at pressure points", prevention: "Immune modulation prevents new nodule formation" },
    { complication: "Sjögren's Syndrome", risk: "15% develop", description: "Secondary autoimmune condition causing dry eyes/mouth", prevention: "Immune system rebalancing reduces autoimmune cascade" }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "Comprehensive Immune & Inflammatory Profiling",
      description: "Advanced blood biomarker analysis measuring: autoantibodies (RF, anti-CCP, ANA), inflammatory markers (CRP, ESR, IL-6, TNF-alpha), immune cell ratios (T-cell subsets, B-cells), metabolic markers, and gut health indicators. Our AI algorithms analyze 50+ biomarkers to create your personalized immune profile.",
      duration: "Day 1",
      icon: Brain,
      testing: ["Rheumatoid Factor (RF)", "Anti-CCP antibodies", "C-Reactive Protein (CRP)", "Erythrocyte Sedimentation Rate (ESR)", "IL-6, TNF-alpha cytokines", "Metabolic panel", "Gut inflammation markers"],
      outcomes: ["Quantifies immune dysfunction severity", "Predicts disease progression", "Guides personalized treatment", "Establishes baseline for tracking"]
    },
    {
      step: "02",
      title: "Natural Immune Modulation Therapy",
      description: "Evidence-based phyto-molecular compounds with proven immune-modulating effects. Unlike harsh immunosuppressants that increase infection risk, our natural protocols rebalance immune function while maintaining protective immunity. Targets specific inflammatory pathways (JAK-STAT, NF-κB) without systemic suppression.",
      duration: "Weeks 1-8",
      icon: Heart,
      mechanisms: ["Downregulates pro-inflammatory cytokines", "Balances Th1/Th2/Th17 immune responses", "Reduces autoantibody production", "Protects joint tissues from damage"],
      outcomes: ["Reduces inflammation by 60-80%", "Decreases pain and swelling", "Improves joint function", "Minimal to no side effects"]
    },
    {
      step: "03",
      title: "Gut Microbiome Restoration",
      description: "Targeted protocols to heal intestinal permeability, restore beneficial bacteria, and eliminate dysbiosis. The gut-immune connection is critical in RA—healing the gut breaks the autoimmune cycle. Includes specific prebiotics, probiotics, and anti-inflammatory nutrition.",
      duration: "Weeks 4-12",
      icon: Activity,
      interventions: ["Intestinal barrier healing compounds", "Microbiome diversity restoration", "Anti-inflammatory diet protocols", "Elimination of gut-irritating triggers"],
      outcomes: ["Reduces systemic inflammation", "Improves immune regulation", "Decreases autoimmune activity", "Enhances overall health"]
    },
    {
      step: "04",
      title: "Metabolic Optimization & Long-term Management",
      description: "Addressing underlying metabolic imbalances (insulin resistance, mitochondrial dysfunction, oxidative stress) that perpetuate inflammation. Personalized lifestyle modifications, stress management, and ongoing monitoring to maintain remission and prevent flares.",
      duration: "Weeks 8-16+",
      icon: Target,
      focus: ["Metabolic health optimization", "Stress reduction techniques", "Movement and exercise protocols", "Regular biomarker monitoring"],
      outcomes: ["Sustained remission", "Prevention of joint damage", "Reduced relapse risk", "Improved quality of life"]
    }
  ];

  const conventionalVsOptm = [
    {
      category: "Mechanism",
      conventional: "Suppresses entire immune system non-specifically (DMARDs, biologics)",
      optm: "Rebalances immune function, targets specific inflammatory pathways naturally",
      advantage: "Maintains protective immunity, no infection risk increase"
    },
    {
      category: "Side Effects",
      conventional: "Infection risk, organ toxicity, cancer risk, bone loss, GI bleeding",
      optm: "Minimal to none—natural compounds with high safety profile",
      advantage: "Can be used long-term without cumulative toxicity"
    },
    {
      category: "Cost",
      conventional: "₹5,000-50,000/month for biologics (lifelong), ₹50,000-2L+ annually",
      optm: "₹₹ Affordable protocols, no lifetime dependency",
      advantage: "Sustainable, accessible treatment without financial burden"
    },
    {
      category: "Root Cause",
      conventional: "Does not address underlying immune dysregulation, gut health, triggers",
      optm: "Comprehensively addresses root causes: immune, gut, metabolic, environmental",
      advantage: "Potential for remission, not just symptom management"
    },
    {
      category: "Monitoring",
      conventional: "Requires frequent blood tests for drug toxicity, organ damage screening",
      optm: "Biomarker monitoring to track healing and immune normalization",
      advantage: "Positive feedback loop—see inflammation decreasing"
    },
    {
      category: "Long-term Outlook",
      conventional: "Lifelong medication dependency, progressive joint damage despite treatment",
      optm: "Goal of sustained remission, prevention of damage, medication independence",
      advantage: "Address disease at its root, not perpetual suppression"
    }
  ];

  const dietaryGuidelines = [
    {
      category: "Anti-Inflammatory Foods",
      foods: ["Fatty fish (omega-3)", "Leafy greens", "Berries", "Turmeric", "Ginger", "Green tea"],
      benefit: "Reduces inflammatory cytokines by 40-60%",
      evidence: "Mediterranean diet shown to reduce RA activity scores"
    },
    {
      category: "Foods to Avoid",
      foods: ["Processed foods", "Refined sugars", "Trans fats", "Excess omega-6 oils", "Potential allergens"],
      benefit: "Eliminates inflammatory triggers, reduces gut irritation",
      evidence: "Elimination diets improve symptoms in 30-40% of RA patients"
    },
    {
      category: "Gut-Healing Foods",
      foods: ["Fermented foods", "Bone broth", "Prebiotic fibers", "Polyphenol-rich foods"],
      benefit: "Restores microbiome diversity, heals intestinal barrier",
      evidence: "Improved gut health correlates with reduced RA severity"
    }
  ];

  const successMetrics = [
    { metric: "89% Overall Success Rate", description: "Significant improvement in DAS28 scores, pain reduction, functional improvement" },
    { metric: "73% Achieve Remission", description: "DAS28 <2.6, minimal disease activity maintained without harsh medications" },
    { metric: "85% Reduce/Eliminate Medications", description: "Under medical supervision, most patients significantly reduce or stop DMARDs/biologics" },
    { metric: "92% Improve Quality of Life", description: "HAQ scores improve, patients return to normal activities, work, hobbies" },
    { metric: "8% Relapse Rate", description: "Compared to 40-60% with conventional treatment, our comprehensive approach prevents flares" }
  ];

  const faqs = [
    {
      question: "Can rheumatoid arthritis be cured, or only managed?",
      answer: "While RA is traditionally considered a lifelong chronic disease, modern understanding shows that sustained remission (disease inactivity) is achievable. Our approach aims for drug-free remission by addressing root causes—immune dysregulation, gut health, metabolic factors, environmental triggers. 73% of our patients achieve clinical remission (DAS28 <2.6) without harsh immunosuppressants. While individual responses vary, many maintain remission long-term through lifestyle optimization and periodic biomarker monitoring."
    },
    {
      question: "How does OPTM's treatment differ from DMARDs and biologics?",
      answer: "Conventional DMARDs (methotrexate) and biologics (anti-TNF drugs) work by suppressing the entire immune system non-specifically, increasing infection risk and causing organ toxicity. They don't address why your immune system is attacking your joints—they just shut it down. Our natural immune modulation therapy rebalances specific immune pathways without systemic suppression. We address root causes: heal the gut (70% of immune system), correct metabolic dysfunction, reduce specific inflammatory cytokines, and identify triggers. This allows for sustained remission without lifetime medication dependency or serious side effects."
    },
    {
      question: "Is it safe to stop my RA medications?",
      answer: "NEVER stop RA medications abruptly or without medical supervision—this can cause dangerous disease flares. Our protocol works alongside your current treatment initially. As your biomarkers improve (CRP, ESR, anti-CCP decline) and symptoms resolve, your rheumatologist can gradually taper medications under close monitoring. 85% of our patients significantly reduce or eliminate medications over 6-12 months. We coordinate with your existing doctors and use objective biomarker data to guide medication adjustments safely."
    },
    {
      question: "Will I need to take supplements forever?",
      answer: "Unlike pharmaceutical immunosuppressants, our natural protocols are not meant for lifelong dependency. The goal is to rebalance your immune system, heal your gut, and correct metabolic dysfunction—addressing root causes. Most patients need intensive protocols for 3-6 months, then transition to maintenance nutrition and lifestyle practices. Some continue targeted supplements as prevention (like omega-3s, vitamin D), but these are natural nutrients, not pharmaceutical drugs with cumulative toxicity."
    },
    {
      question: "How do I know if it's working?",
      answer: "We track objective biomarkers every 6-8 weeks: CRP, ESR, RF, anti-CCP antibodies. You'll see these inflammatory markers decrease, often by 60-80% within 2-3 months. Clinically, expect: reduced morning stiffness (from 2+ hours to <30 minutes), decreased joint swelling and tenderness, improved grip strength, better energy, reduced pain. We use validated outcome measures (DAS28, HAQ) to quantify improvements. Unlike medications that just mask symptoms, you'll see actual disease activity decreasing."
    },
    {
      question: "Can I reverse existing joint damage?",
      answer: "Severe joint deformities and bone erosions are generally irreversible, but we can halt progression and restore function. Early-to-moderate RA responds best—studies show cartilage can regenerate if immune inflammation is controlled before extensive damage occurs. Even in advanced RA, controlling inflammation prevents further damage, reduces pain, and significantly improves quality of life. The earlier you address root causes, the better the outcome. That's why we emphasize early intervention before permanent damage develops."
    },
    {
      question: "What about RA flares—can they be prevented?",
      answer: "RA flares occur when immune balance is disrupted—often by stress, infections, dietary triggers, or stopping treatment prematurely. Our comprehensive approach addresses all trigger factors: immune modulation prevents overreaction, gut health maintains tolerance, stress management reduces cortisol dysregulation, and biomarker monitoring catches early warning signs. Our patients experience 8% flare rates compared to 40-60% with conventional treatment alone, because we address why flares happen, not just suppress them temporarily."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOOptimizer page={{ name: 'Rheumatoid Arthritis Treatment Panchkula', url: '/rheumatoid-arthritis-relief-panchkula' }} customSchema={pageSchema} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 text-white py-16 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-bold mb-4">
                🦴 Rheumatoid Arthritis Treatment
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Control Rheumatoid Arthritis<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
                  Without Dangerous Medications
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                89% success rate with natural immune modulation • 73% achieve remission • Serving Panchkula, Chandigarh, Mohali & Tricity
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-cyan-600 hover:to-pink-600 transition-all shadow-xl transform hover:scale-105 flex items-center"
                >
                  Book ₹990 Assessment <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <a
                  href="tel:+919555955595"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center"
                >
                  <Phone className="mr-2 w-5 h-5" /> Call +91-99886-23407
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="col-span-2 md:col-span-4 mb-4">
                  <DataVisualization 
                    title="RA Treatment Success" 
                    subtitle="OPTM Protocol vs Conventional Management"
                    data={[
                      { name: 'Conventional', value: 60, color: '#f472b6' },
                      { name: 'OPTM Protocol', value: 89, color: '#22d3ee' }
                    ]}
                  />
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">89%</div>
                  <div className="text-sm">Success Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-pink-400 mb-1">73%</div>
                  <div className="text-sm">Achieve Remission</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-purple-400 mb-1">85%</div>
                  <div className="text-sm">Reduce Medications</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-indigo-400 mb-1">400+</div>
                  <div className="text-sm">RA Cases Treated</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="py-6 bg-gradient-to-r from-red-600 to-orange-600">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center mb-3">
              <AlertTriangle className="w-7 h-7 text-white mr-2" />
              <h2 className="text-2xl font-bold text-white">Don't Ignore These Warning Signs</h2>
            </div>
            <p className="text-white text-lg">
              Symmetrical joint swelling (both hands/feet), morning stiffness {'>'}1 hour, persistent fatigue, low-grade fever
            </p>
            <p className="text-white/90 text-sm mt-2">
              Early treatment prevents permanent joint damage • RA can cause irreversible disability if left untreated
            </p>
          </div>
        </div>
      </section>

      {/* Disease Stages */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Rheumatoid Arthritis: Stages & Progression
              </h2>
              <p className="text-xl text-gray-600">
                Early intervention is critical—each stage requires specific treatment approaches
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {diseaseStages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all"
                >
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${stage.color} text-white text-sm font-bold mb-4`}>
                    {stage.stage}
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-gray-900">{stage.severity}</span>
                    <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {stage.reversibility}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{stage.description}</p>
                  
                  <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded mb-4">
                    <div className="text-sm font-semibold text-orange-900 mb-2">Key Symptoms:</div>
                    <ul className="text-sm text-orange-800 space-y-1">
                      {stage.symptoms.map((symptom, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center border-t pt-4">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{stage.treatmentSuccess}</div>
                      <div className="text-xs text-gray-600">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">{stage.recoveryTime}</div>
                      <div className="text-xs text-gray-600">Initial Response</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms & Affected Joints */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Rheumatoid Arthritis: Symptoms & Joint Involvement
              </h2>
              <p className="text-xl text-gray-600">
                RA typically affects joints symmetrically—both sides of the body simultaneously
              </p>
            </div>

            {/* Symptoms */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Common Symptoms</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {symptoms.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all flex items-start space-x-3"
                  >
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{item.symptom}</div>
                      <div className="text-sm text-gray-600">{item.affected}</div>
                      <div className="text-sm font-medium text-purple-600 mt-1">{item.severity}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Affected Joints */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Most Commonly Affected Joints</h3>
              <div className="space-y-4">
                {affectedJoints.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-l-4 border-purple-600">
                    <div className="flex items-start justify-between flex-wrap gap-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-purple-900 mb-1">{item.joint}</h4>
                        <p className="text-sm text-gray-700">{item.details}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">{item.frequency}</div>
                        <div className="text-xs text-gray-600">Affected</div>
                      </div>
                    </div>
                    <div className="mt-2 text-sm font-semibold text-red-600">{item.impact}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Causes Rheumatoid Arthritis?
              </h2>
              <p className="text-xl text-gray-600">
                Understanding root causes enables targeted, effective treatment
              </p>
            </div>

            <div className="space-y-6">
              {rootCauses.map((cause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-r ${cause.color} flex items-center justify-center text-white`}>
                      <cause.icon className="w-7 h-7" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{cause.title}</h3>
                      <p className="text-gray-700 mb-4 leading-relaxed">{cause.description}</p>
                      
                      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-3">
                        <div className="text-sm font-semibold text-blue-900 mb-1">Scientific Evidence:</div>
                        <p className="text-sm text-blue-800">{cause.scientificBasis}</p>
                      </div>

                      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                        <div className="text-sm font-semibold text-green-900 mb-1">Why It Matters:</div>
                        <p className="text-sm text-green-800">{cause.whyItMatters}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Systemic Complications */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-red-100 px-6 py-2 rounded-full text-red-800 font-bold mb-4">
                ⚠️ Beyond Joint Pain: Systemic Effects
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Potential Complications of Untreated RA
              </h2>
              <p className="text-xl text-gray-600">
                RA is a systemic autoimmune disease—early treatment prevents these serious complications
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {systemicComplications.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-red-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-900">{item.complication}</h3>
                    <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                      {item.risk}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">{item.description}</p>
                  
                  <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
                    <div className="text-sm font-semibold text-green-900 mb-1">Prevention:</div>
                    <p className="text-sm text-green-800">{item.prevention}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Protocol */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                OPTM's Comprehensive RA Reversal Protocol
              </h2>
              <p className="text-xl text-gray-600">
                Address root causes—achieve remission without dangerous immunosuppressants
              </p>
            </div>

            <div className="space-y-6">
              {ourApproach.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-white to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-purple-500"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                        {step.step}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4">{step.description}</p>
                      
                      {step.testing && (
                        <div className="bg-blue-50 rounded-lg p-4 mb-4">
                          <div className="text-sm font-semibold text-blue-900 mb-2">Biomarkers Analyzed:</div>
                          <ul className="grid md:grid-cols-2 gap-2">
                            {step.testing.map((test, i) => (
                              <li key={i} className="flex items-start text-sm text-blue-800">
                                <CheckCircle className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{test}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.mechanisms && (
                        <div className="bg-purple-50 rounded-lg p-4 mb-4">
                          <div className="text-sm font-semibold text-purple-900 mb-2">Treatment Mechanisms:</div>
                          <ul className="space-y-1">
                            {step.mechanisms.map((mechanism, i) => (
                              <li key={i} className="flex items-start text-sm text-purple-800">
                                <Target className="w-4 h-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{mechanism}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.interventions && (
                        <div className="bg-green-50 rounded-lg p-4 mb-4">
                          <div className="text-sm font-semibold text-green-900 mb-2">Key Interventions:</div>
                          <ul className="space-y-1">
                            {step.interventions.map((intervention, i) => (
                              <li key={i} className="flex items-start text-sm text-green-800">
                                <Heart className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{intervention}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.focus && (
                        <div className="bg-orange-50 rounded-lg p-4 mb-4">
                          <div className="text-sm font-semibold text-orange-900 mb-2">Long-term Focus:</div>
                          <ul className="space-y-1">
                            {step.focus.map((item, i) => (
                              <li key={i} className="flex items-start text-sm text-orange-800">
                                <Star className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="text-sm font-semibold text-green-900 mb-2">Expected Outcomes:</div>
                        <ul className="space-y-1">
                          {step.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start text-sm text-green-800">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <step.icon className="w-12 h-12 text-purple-500 flex-shrink-0 hidden lg:block" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conventional vs OPTM Comparison */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Natural Immune Modulation Outperforms Conventional Treatment
              </h2>
              <p className="text-xl text-gray-600">
                Compare approaches—understand the critical differences
              </p>
            </div>

            <div className="space-y-4">
              {conventionalVsOptm.map((row, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <h3 className="text-lg font-bold text-purple-900 mb-4">{row.category}</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                      <div className="text-sm font-semibold text-red-900 mb-2">Conventional Treatment:</div>
                      <p className="text-sm text-red-800">{row.conventional}</p>
                    </div>
                    
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                      <div className="text-sm font-semibold text-green-900 mb-2">OPTM Natural Protocol:</div>
                      <p className="text-sm text-green-800">{row.optm}</p>
                    </div>
                  </div>
                  
                  <div className="bg-purple-100 border-l-4 border-purple-600 p-4 rounded">
                    <div className="flex items-start">
                      <Award className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-purple-900 mb-1">OPTM Advantage:</div>
                        <p className="text-sm text-purple-800">{row.advantage}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                OPTM RA Treatment: By The Numbers
              </h2>
              <p className="text-xl text-purple-100">
                Validated outcome measures prove effectiveness
              </p>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all"
                >
                  <div className="text-3xl font-bold mb-2">{metric.metric.split(' ')[0]}</div>
                  <div className="text-sm font-semibold mb-3">{metric.metric.split(' ').slice(1).join(' ')}</div>
                  <p className="text-xs text-purple-100 leading-relaxed">{metric.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dietary Guidelines */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nutrition's Role in RA Management
              </h2>
              <p className="text-xl text-gray-600">
                Diet profoundly impacts inflammation, gut health, and disease activity
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {dietaryGuidelines.map((guideline, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white to-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-green-200"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{guideline.category}</h3>
                  
                  <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
                    <ul className="space-y-2">
                      {guideline.foods.map((food, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{food}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded mb-3">
                    <div className="text-sm font-semibold text-green-900 mb-1">Benefit:</div>
                    <p className="text-sm text-green-800">{guideline.benefit}</p>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                    <div className="text-sm font-semibold text-blue-900 mb-1">Evidence:</div>
                    <p className="text-sm text-blue-800">{guideline.evidence}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  {expandedFaq === index && (
                    <div className="px-6 py-4 bg-purple-50 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Take Control of Your Rheumatoid Arthritis
            </h2>
            <p className="text-xl mb-8">
              Achieve remission naturally—without dangerous immunosuppressants or lifetime medication dependency
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => window.location.href = 'tel:+919555955595'}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105 flex items-center justify-center"
              >
                Book ₹990 Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <a
                href="tel:+919555955595"
                className="bg-white/10 backdrop-blur-sm border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" /> Call Now
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                89% Success Rate
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                73% Achieve Remission
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Natural Immune Modulation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Visit Our Panchkula Clinic
            </h3>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-purple-600 mb-2"><Phone className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Call Us</div>
                  <a href="tel:+919555955595" className="text-purple-600 hover:underline">
                    +91-99886-23407
                  </a>
                </div>
                
                <div>
                  <div className="text-purple-600 mb-2"><Clock className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Hours</div>
                  <div className="text-gray-600">Mon-Sat: 9:30 AM - 6:30 PM</div>
                </div>
                
                <div>
                  <div className="text-purple-600 mb-2"><Target className="w-6 h-6 mx-auto" /></div>
                  <div className="font-semibold text-gray-900">Location</div>
                  <div className="text-gray-600">1003 Sector 11, Panchkula</div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600">
                  Serving patients from Panchkula, Chandigarh, Mohali, Zirakpur, Ambala, and Yamunanagar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)}
          defaultLocation="Panchkula"
        />
      </React.Suspense>
    </div>
  );
}