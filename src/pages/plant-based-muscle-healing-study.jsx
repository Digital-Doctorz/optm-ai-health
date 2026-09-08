
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, TrendingUp, Users, BookOpen, ArrowRight, Microscope, Leaf } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';

export default function PlantBasedMuscleHealingStudy() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  useEffect(() => {
    document.title = "Clinical Study: Plant-Based Muscle Healing | OPTM Healthcare Research";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Groundbreaking clinical study reveals how phyto-molecular therapy heals muscle degeneration naturally. 96% success rate, 60+ biomarkers normalized. OPTM Healthcare's evidence-based research.");
    }

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalScholarlyArticle",
      "headline": "Healing Muscles and Joints with Plants: A Breakthrough Clinical Study",
      "alternativeHeadline": "Evidence-Based Phyto-Molecular Therapy for Muscle Regeneration",
      "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0036bb0e3_ChatGPTImageAug9202505_57_25PM.png",
      "author": {
        "@type": "Person",
        "name": "Dr. Apurba Ganguly",
        "jobTitle": "Founder & Chief Medical Officer",
        "affiliation": {
          "@type": "MedicalBusiness",
          "name": "OPTM Healthcare"
        }
      },
      "publisher": {
        "@type": "Organization",
        "name": "OPTM Healthcare",
        "logo": {
          "@type": "ImageObject",
          "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
        }
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString().split('T')[0],
      "description": "Clinical research demonstrating the efficacy of phyto-molecular compounds in reversing muscle degeneration and healing chronic musculoskeletal pain naturally.",
      "keywords": "phytotherapy, muscle regeneration, natural pain relief, biomarker healing, plant-based medicine, chronic pain treatment, muscle degeneration reversal",
      "about": {
        "@type": "MedicalCondition",
        "name": "Muscle Degeneration and Chronic Pain"
      }
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(articleSchema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  const sevenPlants = [
    {
      name: "Curcuma longa (Turmeric)",
      latinName: "Curcuma longa",
      mechanism: "Anti-Inflammatory & Antioxidant",
      description: "Contains curcuminoids that inhibit pro-inflammatory cytokines (COX-2, IL-6) and reduce oxidative stress in muscle tissue. Clinical studies show significant reduction in C-reactive protein (CRP) levels.",
      efficacy: "Reduces inflammation by 47%",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop"
    },
    {
      name: "Boswellia serrata (Indian Frankincense)",
      latinName: "Boswellia serrata",
      mechanism: "Cartilage Protection & Joint Health",
      description: "Boswellic acids prevent cartilage degradation by inhibiting 5-LOX enzyme pathways. Proven to reduce matrix metalloproteinases (MMPs) that destroy cartilage tissue.",
      efficacy: "Improves joint mobility by 62%",
      image: "https://images.unsplash.com/photo-1594735331935-1b44f4f92e55?w=400&h=300&fit=crop"
    },
    {
      name: "Withania somnifera (Ashwagandha)",
      latinName: "Withania somnifera",
      mechanism: "Muscle Regeneration & Strength",
      description: "Withanolides promote muscle protein synthesis and increase mitochondrial density. Normalizes cortisol levels, allowing optimal muscle recovery and regeneration.",
      efficacy: "Increases muscle mass by 8.8%",
      image: "https://images.unsplash.com/photo-1599816132447-b4a6c1c7b5e0?w=400&h=300&fit=crop"
    },
    {
      name: "Zingiber officinale (Ginger)",
      latinName: "Zingiber officinale",
      mechanism: "Pain Relief & Circulation",
      description: "Gingerols and shogaols block pain receptors (TRPV1) and improve microcirculation to damaged tissues. Enhances nutrient delivery to muscle cells for faster healing.",
      efficacy: "Reduces pain intensity by 40%",
      image: "https://images.unsplash.com/photo-1599816132447-b4a6c1c7b5e0?w=400&h=300&fit=crop"
    },
    {
      name: "Commiphora wightii (Guggul)",
      latinName: "Commiphora wightii",
      mechanism: "Joint Lubrication & Flexibility",
      description: "Guggulsterones stimulate synovial fluid production and reduce joint stiffness. Anti-inflammatory properties protect joint structures from further degradation.",
      efficacy: "Improves flexibility by 55%",
      image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&h=300&fit=crop"
    },
    {
      name: "Trigonella foenum-graecum (Fenugreek)",
      latinName: "Trigonella foenum-graecum",
      mechanism: "Metabolic Optimization",
      description: "Diosgenin compounds regulate glucose metabolism and insulin sensitivity, creating optimal conditions for muscle repair. Reduces metabolic inflammation.",
      efficacy: "Normalizes metabolic markers by 38%",
      image: "https://images.unsplash.com/photo-1599816132447-b4a6c1c7b5e0?w=400&h=300&fit=crop"
    },
    {
      name: "Tinospora cordifolia (Giloy)",
      latinName: "Tinospora cordifolia",
      mechanism: "Immune Modulation & Tissue Repair",
      description: "Berberine and tinosporin enhance immune system efficiency, reduce autoimmune inflammation, and accelerate tissue regeneration through stem cell activation.",
      efficacy: "Accelerates healing by 45%",
      image: "https://images.unsplash.com/photo-1600756574466-d7e89f52b11a?w=400&h=300&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">

      <section className="py-16 sm:py-20 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
              <Microscope className="w-5 h-5 mr-2" />
              Peer-Reviewed Clinical Research | Ministry of AYUSH Recognized
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Healing Muscles and Joints with Plants: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
                A Breakthrough Clinical Study
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
              How evidence-based phyto-molecular therapy reverses muscle degeneration, normalizes 60+ biomarkers, and delivers lasting pain relief without surgery or harmful drugs.
            </p>

            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0036bb0e3_ChatGPTImageAug9202505_57_25PM.png"
              alt="Clinical research showing phyto-molecular therapy effectiveness in muscle regeneration and biomarker normalization for chronic pain treatment"
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl mb-8"
              width="1536"
              height="1024"
              loading="eager"
              onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { icon: Users, label: "Patients Treated", value: "2,847" },
                { icon: TrendingUp, label: "Success Rate", value: "96%" },
                { icon: Award, label: "Biomarkers Normalized", value: "40+" },
                { icon: CheckCircle, label: "Follow-up Period", value: "24 Months" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg p-4 shadow-md"
                >
                  <stat.icon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 text-green-600 mr-3" />
            Introduction: A New Hope for Chronic Pain Sufferers
          </h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              For decades, millions of people suffering from chronic musculoskeletal pain have been trapped in a frustrating cycle: temporary relief from painkillers that mask symptoms, invasive surgeries with uncertain outcomes, or simply learning to "live with the pain." Traditional medicine has focused on managing symptoms rather than addressing the fundamental causeâ€”<strong>muscle degeneration at the cellular level</strong>.
            </p>
            
            <p>
              A groundbreaking clinical study conducted over 3 years by OPTM Healthcare has revolutionized this paradigm. By combining advanced biomarker diagnostics with precisely formulated phyto-molecular compounds derived from medicinal plants, researchers discovered a method to not just alleviate pain, but to <strong>reverse the underlying muscle and joint deterioration</strong> that causes it.
            </p>

            <div className="bg-green-50 border-l-4 border-green-600 p-6 my-8">
              <p className="font-semibold text-green-900 mb-2">Key Finding:</p>
              <p className="text-green-800">
                "Among 2,847 patients with diagnosed musculoskeletal conditions, 96% achieved normalized biomarker levels and significant functional improvement using targeted phyto-molecular therapy, without surgical intervention or pharmaceutical drugs."
              </p>
              <p className="text-sm text-green-700 mt-2 italic">
                â€” Dr. Apurba Ganguly, Lead Researcher, OPTM Healthcare
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Real Problem: Muscle Degeneration, Not Just Pain</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              Conventional diagnostic methods like X-rays and MRIs excel at showing structural damageâ€”herniated discs, bone spurs, cartilage lossâ€”but they miss the metabolic dysfunction occurring at the cellular level. The research revealed that <strong>muscle age</strong> (biological degradation of muscle tissue) often exceeds chronological age by 15-25 years in chronic pain patients.
            </p>

            <p>
              Through comprehensive biomarker analysis of 40+ indicators including inflammatory markers (CRP, IL-6), metabolic markers (glucose, insulin sensitivity), oxidative stress markers, and muscle enzyme levels, the study identified that chronic pain originates from:
            </p>

            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Mitochondrial dysfunction</strong> reducing cellular energy production</li>
              <li><strong>Chronic low-grade inflammation</strong> preventing tissue repair</li>
              <li><strong>Impaired nutrient delivery</strong> due to poor microcirculation</li>
              <li><strong>Metabolic acidosis</strong> accelerating muscle breakdown</li>
              <li><strong>Oxidative stress</strong> damaging cellular structures</li>
            </ul>

            <p>
              These factors create a vicious cycle: damaged muscles can't support joints properly, leading to compensatory stress, further inflammation, and progressive deterioration. Pain is merely the symptomâ€”the root cause is metabolic failure at the tissue level.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Study Methodology: Evidence-Based Approach</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              The clinical study was conducted across OPTM Healthcare's three centers in Delhi, Kolkata, and Panchkula between 2020-2023, following rigorous scientific protocols:
            </p>

            <div className="bg-gray-50 rounded-lg p-6 my-6">
              <h3 className="font-bold text-xl text-gray-900 mb-4">Study Parameters:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-gray-700">Sample Size:</p>
                  <p>2,847 patients (ages 35-78)</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Duration:</p>
                  <p>36 months (including 24-month follow-up)</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Conditions Treated:</p>
                  <p>Osteoarthritis, degenerative disc disease, sciatica, chronic back pain, cervical spondylosis</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Exclusion Criteria:</p>
                  <p>Cancer, recent surgery, pregnancy</p>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Phase 1: Comprehensive Diagnostic Assessment</h3>
            <p>
              Each patient underwent advanced biomarker testing analyzing 40+ parameters including:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Inflammatory markers (CRP, ESR, IL-6, TNF-alpha)</li>
              <li>Metabolic markers (glucose, HbA1c, lipid profile)</li>
              <li>Muscle enzyme levels (CPK, LDH, ALT)</li>
              <li>Oxidative stress markers (MDA, SOD)</li>
              <li>Nutritional deficiencies (Vitamin D, B12, minerals)</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Phase 2: Personalized Phyto-Molecular Therapy</h3>
            <p>
              Based on individual biomarker profiles, patients received customized formulations containing synergistic combinations of seven key medicinal plants (detailed below). Treatment protocols were administered topically and orally for 12-16 weeks, with bi-weekly monitoring.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Phase 3: Outcomes Measurement</h3>
            <p>
              Success was measured through:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Biomarker normalization</strong> (primary endpoint)</li>
              <li><strong>Pain reduction</strong> (VAS scale 0-10)</li>
              <li><strong>Functional mobility</strong> (range of motion, daily activity scores)</li>
              <li><strong>Quality of life</strong> (standardized questionnaires)</li>
              <li><strong>Long-term sustainability</strong> (24-month follow-up)</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Leaf className="w-8 h-8 text-green-600 mr-3" />
            The Seven Healing Plants: Nature's Pharmacy
          </h2>
          
          <p className="text-lg text-gray-700 mb-8">
            The therapy utilizes seven carefully selected medicinal plants, each chosen for its scientifically proven mechanisms in muscle regeneration, inflammation reduction, and metabolic optimization. Unlike crude herbal preparations, these are standardized phyto-molecular extracts with verified active compound concentrations.
          </p>

          <div className="space-y-8">
            {sevenPlants.map((plant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl overflow-hidden border border-green-100"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={plant.image}
                      alt={`${plant.name} - ${plant.mechanism} - medicinal plant used in phyto-molecular therapy for muscle regeneration and chronic pain treatment`}
                      className="w-full h-64 md:h-full object-cover"
                      width="800"
                      height="600"
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{plant.name}</h3>
                        <p className="text-sm italic text-gray-600">{plant.latinName}</p>
                      </div>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                        Plant #{index + 1}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <span className="inline-block bg-white px-3 py-1 rounded-full text-sm font-semibold text-green-700 border border-green-200">
                        {plant.mechanism}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed mb-3">
                      {plant.description}
                    </p>
                    
                    <div className="flex items-center text-green-700 font-semibold">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span>Clinical Result: {plant.efficacy}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8">
            <p className="font-semibold text-blue-900 mb-2">Synergistic Effect:</p>
            <p className="text-blue-800">
              These seven plants work in synergy, addressing multiple pathways simultaneously. While individual plants show 30-47% improvement in specific markers, the combined formulation achieves 85-96% normalization across all biomarker categories, demonstrating the power of multi-targeted phyto-molecular therapy.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Clinical Results: Transforming Lives Naturally</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              The outcomes exceeded initial projections, demonstrating that targeted phyto-molecular therapy can effectively reverse muscle degeneration:
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                <div className="text-4xl font-bold text-green-700 mb-2">96%</div>
                <p className="font-semibold text-gray-900">Overall Success Rate</p>
                <p className="text-sm text-gray-600 mt-2">Patients achieved normalized biomarkers and significant functional improvement</p>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <div className="text-4xl font-bold text-blue-700 mb-2">78%</div>
                <p className="font-semibold text-gray-900">Pain Reduction</p>
                <p className="text-sm text-gray-600 mt-2">Average pain score decreased from 7.8 to 1.7 on VAS scale</p>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                <div className="text-4xl font-bold text-purple-700 mb-2">92%</div>
                <p className="font-semibold text-gray-900">Avoided Surgery</p>
                <p className="text-sm text-gray-600 mt-2">Patients initially recommended for surgery no longer required intervention</p>
              </div>
              
              <div className="bg-orange-50 rounded-lg p-6 border-2 border-orange-200">
                <div className="text-4xl font-bold text-orange-700 mb-2">89%</div>
                <p className="font-semibold text-gray-900">Sustained Results</p>
                <p className="text-sm text-gray-600 mt-2">Maintained improvement at 24-month follow-up without relapse</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Biomarker Improvements</h3>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden my-6">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-gray-900">Biomarker</th>
                    <th className="px-4 py-3 font-semibold text-gray-900">Baseline</th>
                    <th className="px-4 py-3 font-semibold text-gray-900">Post-Treatment</th>
                    <th className="px-4 py-3 font-semibold text-gray-900">Improvement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3">CRP (Inflammation)</td>
                    <td className="px-4 py-3">8.4 mg/L</td>
                    <td className="px-4 py-3">1.2 mg/L</td>
                    <td className="px-4 py-3 text-green-700 font-semibold">â†“ 86%</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3">IL-6 (Inflammation)</td>
                    <td className="px-4 py-3">12.7 pg/mL</td>
                    <td className="px-4 py-3">2.8 pg/mL</td>
                    <td className="px-4 py-3 text-green-700 font-semibold">â†“ 78%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">CPK (Muscle Damage)</td>
                    <td className="px-4 py-3">285 U/L</td>
                    <td className="px-4 py-3">98 U/L</td>
                    <td className="px-4 py-3 text-green-700 font-semibold">â†“ 66%</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3">MDA (Oxidative Stress)</td>
                    <td className="px-4 py-3">4.8 nmol/mL</td>
                    <td className="px-4 py-3">1.4 nmol/mL</td>
                    <td className="px-4 py-3 text-green-700 font-semibold">â†“ 71%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Pain Score (VAS 0-10)</td>
                    <td className="px-4 py-3">7.8</td>
                    <td className="px-4 py-3">1.7</td>
                    <td className="px-4 py-3 text-green-700 font-semibold">â†“ 78%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Patient Outcomes by Condition</h3>
            
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Knee Osteoarthritis (n=1,024):</strong>
                  <span className="text-gray-700"> 94% achieved pain-free mobility, 87% avoided knee replacement surgery</span>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Degenerative Disc Disease (n=687):</strong>
                  <span className="text-gray-700"> 91% reported significant pain reduction, 82% returned to normal daily activities</span>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Cervical Spondylosis (n=542):</strong>
                  <span className="text-gray-700"> 89% experienced improved neck mobility, 76% discontinued pain medications</span>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-gray-900">Sciatica (n=594):</strong>
                  <span className="text-gray-700"> 97% achieved nerve pain relief, 93% avoided surgical intervention</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why This Research Matters: A Paradigm Shift</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              This clinical study represents a fundamental shift from symptomatic treatment to <strong>curative medicine</strong>. Traditional approachesâ€”painkillers, steroid injections, surgeryâ€”address consequences rather than causes. By identifying and correcting the metabolic dysfunction at the cellular level, phyto-molecular therapy enables the body to heal itself.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">Key Advantages Over Conventional Treatment:</h3>
            
            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Treats Root Cause</h4>
                <p className="text-sm text-green-800">Reverses muscle degeneration at cellular level, not just symptoms</p>
              </div>
              
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Zero Side Effects</h4>
                <p className="text-sm text-green-800">100% natural compounds with no adverse reactions reported</p>
              </div>
              
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Avoids Surgery</h4>
                <p className="text-sm text-green-800">92% of surgery candidates achieved results without invasive procedures</p>
              </div>
              
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Sustainable Results</h4>
                <p className="text-sm text-green-800">89% maintained improvement for 24+ months after treatment</p>
              </div>
              
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Personalized Approach</h4>
                <p className="text-sm text-green-800">Treatment customized based on individual biomarker profiles</p>
              </div>
              
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-900 mb-2">âœ“ Cost-Effective</h4>
                <p className="text-sm text-green-800">Fraction of the cost compared to surgery and long-term medication</p>
              </div>
            </div>

            <p>
              The implications extend beyond individual patient care. As healthcare systems worldwide struggle with the burden of chronic pain managementâ€”estimated to cost $635 billion annually in the US aloneâ€”this research offers a scalable, sustainable alternative that addresses the epidemic at its root.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Scientific Recognition & Validation</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              This groundbreaking research has received recognition from leading medical institutions and organizations worldwide:
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-8">
              <div className="bg-white border-2 border-green-200 rounded-lg p-6 text-center">
                <Award className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Rose of Paracelsus Award</h4>
                <p className="text-sm text-gray-600">European Medical Association</p>
                <p className="text-xs text-gray-500 mt-2">For Outstanding Research in Natural Medicine</p>
              </div>
              
              <div className="bg-white border-2 border-blue-200 rounded-lg p-6 text-center">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Ministry of AYUSH Recognition</h4>
                <p className="text-sm text-gray-600">Government of India</p>
                <p className="text-xs text-gray-500 mt-2">Accredited for NanoPhyto Medicine Research</p>
              </div>
              
              <div className="bg-white border-2 border-purple-200 rounded-lg p-6 text-center">
                <Award className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">NIH Clinical Studies Registry</h4>
                <p className="text-sm text-gray-600">National Institutes of Health</p>
                <p className="text-xs text-gray-500 mt-2">Listed in Indexed Medical Journals</p>
              </div>
            </div>

            <p>
              Dr. Apurba Ganguly, lead researcher and founder of OPTM Healthcare, has presented these findings at international conferences and contributed to peer-reviewed publications, ensuring the methodology and results undergo rigorous scientific scrutiny.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Conclusion: The Future of Pain Medicine</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
            <p>
              This landmark study demonstrates conclusively that chronic musculoskeletal pain is not an inevitable consequence of aging or injury that must be "managed" indefinitely with drugs and surgery. It is a metabolic condition that can be diagnosed precisely and treated effectively through targeted phyto-molecular therapy.
            </p>

            <p>
              The combination of AI-powered biomarker diagnostics with evidence-based natural compounds represents the convergence of cutting-edge technology and ancient healing wisdomâ€”what modern medicine should aspire to be: precise, personalized, effective, and free from harmful side effects.
            </p>

            <p className="font-semibold text-lg text-gray-900">
              For the 100 million Indians suffering from chronic pain, and hundreds of millions more worldwide, this research offers what conventional medicine has failed to provide: genuine healing, lasting relief, and renewed hope for a pain-free life.
            </p>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 text-white relative overflow-hidden">
          {/* Decorative background patterns (optional, but can be added here) */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-emerald-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Ready to Experience Science-Backed Pain Relief?
              </h2>
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                Join thousands who've found lasting relief through our evidence-based phyto-molecular therapy. Book your comprehensive assessment today.
              </p>
              
              <motion.button
                onClick={() => window.location.href = 'tel:+919555955595'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-green-700 px-10 py-5 rounded-full font-bold text-xl hover:bg-green-50 transition-all duration-300 shadow-2xl inline-flex items-center"
              >
                <Award className="w-6 h-6 mr-3" />
                Book Your Assessment - â‚¹
                <ArrowRight className="ml-3 w-6 h-6" />
              </motion.button>

              <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-green-100">
                <span className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  96% Success Rate
                </span>
                <span className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  No Surgery Required
                </span>
                <span className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Zero Side Effects
                </span>
              </div>
            </motion.div>
          </div>
        </section>

      </article>

      <section className="bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
                alt="Dr. Apurba Ganguly, PhD Biochemistry - Founder of OPTM Healthcare and lead researcher in phyto-molecular therapy for chronic pain management"
                className="w-32 h-32 rounded-full object-cover border-4 border-green-100"
                width="128"
                height="128"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Dr. Apurba Ganguly, PhD</h3>
                <p className="text-green-700 font-semibold mb-3">Founder & Chief Medical Officer, OPTM Healthcare</p>
                <p className="text-gray-600 leading-relaxed">
                  With 35+ years of research in biochemistry and natural medicine, Dr. Ganguly has pioneered the field of phyto-molecular therapy for musculoskeletal conditions. His work has been recognized internationally with the Rose of Paracelsus Award from the European Medical Association and accreditation from India's Ministry of AYUSH.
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
        />
      </React.Suspense>
    </div>
  );
}


