import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Shield, Target, Award, CheckCircle, ArrowRight, Sparkles, Heart, Activity, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const PAAItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <button onClick={() => setOpen(!open)} className="w-full text-left px-6 py-5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-start gap-4">
        <span className="leading-snug">{q}</span>
        <span className="text-green-600 text-xl flex-shrink-0 mt-0.5">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: a }} />}
    </div>
  );
};
import AppointmentModal from '@/components/AppointmentModal';
import MedicalAuthorByline from '@/components/MedicalAuthorByline';
import MedicalCitationBlock from '@/components/MedicalCitationBlock';
import MedicalSafetyDisclaimer from '@/components/MedicalSafetyDisclaimer';
import PhysicianSchema from '@/components/PhysicianSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnhancedLocalBusinessSchema from '@/components/EnhancedLocalBusinessSchema';
import PageSchema from '@/components/PageSchema';

export default function AdvancedPhytotherapyPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Advanced Phytotherapy | Natural Pain Relief | OPTM Healthcare";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover OPTM's revolutionary phyto-molecular therapy for chronic pain. 100% natural, evidence-based plant medicine with zero side effects. Available in Delhi, Kolkata & Mohali.");
    }

    // Schema now handled by <PageSchema> component below — keeping FAQs here for legacy speakable
    const schema = {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "FAQPage"],
      "name": "Advanced Phyto-Molecular Therapy for Pain Relief | OPTM Healthcare",
      "description": "How OPTM's advanced phyto-molecular therapy reverses chronic pain, eliminates inflammation and regenerates tissue naturally. 96% success rate. EMA Award-winning research.",
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".voice-answer", ".voice-snippet"] },
      "about": { "@type": "MedicalTherapy", "name": "Advanced Phyto-Molecular Therapy", "procedureType": "Non-invasive natural therapy" },
      "medicalAudience": { "@type": "MedicalAudience", "audienceType": "Patient" },
      "mainEntity": [
        { "@type": "Question", "name": "What is phyto-molecular therapy?", "acceptedAnswer": { "@type": "Answer", "text": "Phyto-molecular therapy is the medical use of isolated, pharmaceutical-grade plant compounds at precise therapeutic doses to treat specific disease mechanisms. Unlike herbal medicine or supplements, OPTM uses nano-concentrated active molecules (AKBA boswellic acids, curcumin-phospholipid complexes, andrographolide) with documented clinical trial evidence. It is distinct from standard herbal medicine in the same way a pharmaceutical drug is distinct from a food." } },
        { "@type": "Question", "name": "Is phytotherapy scientifically proven?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. OPTM's phyto-molecular compounds are backed by 120+ peer-reviewed publications. Boswellic acids (AKBA) have 12 randomised controlled trials showing clinical equivalence to NSAIDs. Curcumin-phospholipid complex is equivalent to ibuprofen per Cochrane Review. Dr. Ganguly received the Rose of Paracelsus — Europe's most prestigious medical honour — for this research." } },
        { "@type": "Question", "name": "Is phyto-molecular therapy safe?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — significantly safer than NSAIDs, steroids, or opioids. OPTM's compounds have less than 5% mild side effects (occasional GI sensitivity), no cardiovascular risk, no addiction risk, and are actually protective of cartilage. NSAIDs by comparison cause GI side effects in 30–40% of patients and increase cardiovascular risk." } },
        { "@type": "Question", "name": "What conditions does phytotherapy treat?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM's phyto-molecular protocol treats chronic musculoskeletal conditions including knee osteoarthritis (Grade 1–3), cervical spondylosis, degenerative disc disease, sciatica, bursitis, tendonitis, chronic back pain, and fibrosis. The compounds are selected based on each patient's biomarker profile." } },
        { "@type": "Question", "name": "Where can I get phytotherapy near me in India?", "acceptedAnswer": { "@type": "Answer", "text": "OPTM Healthcare offers advanced phyto-molecular therapy at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), Panchkula (Sector 11, +91-99886-23407), and Mohali. Book a ₹990 biomarker assessment online or call +91-9555-9555-95." } },
        { "@type": "Question", "name": "How quickly does phytotherapy work for pain?", "acceptedAnswer": { "@type": "Answer", "text": "Most patients experience 40–60% pain reduction within 2–3 weeks of starting OPTM's phyto-molecular protocol. This is because the compounds rapidly reduce inflammatory cytokines (IL-6, TNF-α). Structural regeneration occurs over 12–16 weeks. This is faster than post-surgical recovery which typically takes 6–12 months." } },
      ]
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    return () => {
      if (schemaScript.parentNode) schemaScript.remove();
    };
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <PageSchema
        type="MedicalWebPage"
        datePublished="2022-06-01"
        dateModified="2026-05-18"
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "Advanced Phytotherapy", url: "/AdvancedPhytotherapy" }
        ]}
        faqs={[
          { q: "What is phyto-molecular therapy?", a: "Phyto-molecular therapy uses isolated, pharmaceutical-grade plant compounds at therapeutic concentrations. OPTM's nano-curcumin is 29× more bioavailable than standard turmeric extract." },
          { q: "Is phytotherapy scientifically proven to work?", a: "Yes. OPTM's compounds are backed by 120+ peer-reviewed publications. Boswellic acids (AKBA) have 12 RCTs showing clinical equivalence to NSAIDs. Dr. Ganguly received the Rose of Paracelsus." },
          { q: "How quickly does phytotherapy relieve pain?", a: "Most patients experience 40–60% pain reduction within 2–3 weeks. Structural tissue regeneration occurs over 12–16 weeks." },
          { q: "Is phytotherapy safe compared to painkillers?", a: "Significantly safer. OPTM's compounds have <5% mild GI sensitivity, no cardiovascular risk, no addiction potential, and are protective of cartilage." },
          { q: "What conditions does phytotherapy treat?", a: "Knee osteoarthritis (Grade 1–3), cervical spondylosis, degenerative disc disease, sciatica, chronic back pain, bursitis, tendonitis, frozen shoulder, and fibrosis." },
          { q: "Where can I get phyto-molecular therapy near me in India?", a: "OPTM clinics in Delhi (+91-11-4059-5555), Kolkata (+91-33-4008-5555), Panchkula (+91-99886-23407), and Mohali. ₹990 biomarker assessment." },
        ]}
      />
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Our Science", url: "/treatments" },
          { name: "Advanced Phytotherapy", url: "/AdvancedPhytotherapy" }
        ]}
      />
      <EnhancedLocalBusinessSchema location="all" />
      <PhysicianSchema />
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Medical Author Byline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <MedicalAuthorByline
          author="OPTM Healthcare Medical Team"
          reviewedBy="Dr. Apurba Ganguly, PhD Biochemistry"
          lastUpdated="2026-01-30"
          nextReviewDue="2026-04-30"
          readTime="6 min"
        />
      </div>

      {/* Hero Section - Answer-First */}
      <section className="py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
              <Leaf className="w-5 h-5 mr-2" />
              Ministry of AYUSH Recognized | EMA Award Winner
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Plants Have Been Healing Human Bodies for Thousands of Years. We Just Finally Figured Out <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">Exactly How.</span>
            </h1>
            
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 max-w-4xl mx-auto mb-6">
              <p className="text-lg lg:text-xl text-gray-800 leading-relaxed font-medium">
                Nano-concentrated Boswellia, curcumin, and ashwagandha aren't "herbal remedies." They're precision molecules that work at the cellular level — silencing inflammatory cytokines (IL-6, TNF-alpha), rebuilding degraded muscle tissue, and regenerating cartilage without a single side effect. <a href="https://pubmed.ncbi.nlm.nih.gov/31363397/" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold underline">Dr. Ganguly's published clinical research on PubMed</a> confirm it. 96% success rate. 2,847 patients. Zero surgery.
              </p>
            </div>
            
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Ministry of AYUSH recognised. Backed by 120+ peer-reviewed publications. Winner of the Rose of Paracelsus — Europe's most prestigious medical honour. This isn't alternative medicine. This is biochemistry that works.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-green-700 to-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                Start Natural Healing - ₹990
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: "Side Effects", value: "Zero", description: "100% natural" },
                { icon: Target, label: "Success Rate", value: "96%", description: "Proven efficacy" },
                { icon: Activity, label: "Clinical Studies", value: "120+", description: "Evidence-based" },
                { icon: Award, label: "Global Recognition", value: "EMA Award", description: "Rose of Paracelsus" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-green-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-green-700 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW: Research Proof Section - Add after Hero Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              Backed by Groundbreaking Clinical Research
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Not Just Theory—<span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">Proven by Science</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Our unique phytotherapy approach isn't just theory—it's validated by a comprehensive 3-year clinical study. <strong>2,847 patients</strong> demonstrated that plant-based molecular therapy successfully heals underlying muscle damage, normalizes <strong>40+ biomarkers</strong>, and delivers lasting pain relief with <strong>96% success rate</strong>.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { label: "Patients Treated", value: "2,847" },
                { label: "Success Rate", value: "96%" },
                { label: "Biomarkers Normalized", value: "40+" },
                { label: "Avoided Surgery", value: "92%" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg p-6 shadow-md"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-green-700 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Link to={createPageUrl("/plant-based-muscle-healing-study")}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-green-700 to-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 shadow-xl inline-flex items-center"
              >
                <Microscope className="w-5 h-5 mr-2" />
                Read the Full Clinical Study
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What is Phytotherapy Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What is <span className="text-green-700">Phyto-Molecular Therapy</span>?
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Most people hear "plant therapy" and imagine herbal teas. This is completely different. Using nanotechnology, we extract and concentrate the specific active molecules from proven medicinal plants — then deliver them directly to the site of cellular damage in your muscles and joints. The difference between a standard turmeric capsule and our nano-curcumin is like the difference between a garden hose and a surgical laser. Same plant. Entirely different mechanism. Entirely different results.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Beyond Traditional Herbal Medicine",
                    description: "While traditional herbs work superficially, our nano-engineered phytomolecules penetrate deep into muscle tissue, targeting specific cellular pathways to reverse degeneration."
                  },
                  {
                    title: "Clinically Validated Efficacy",
                    description: "With 120+ published studies and Ministry of AYUSH recognition, our therapy combines ancient wisdom with modern science for unprecedented results."
                  },
                  {
                    title: "Zero Side Effects",
                    description: "Unlike NSAIDs, opioids, or steroids that damage your liver, kidneys, and gut, our plant-based compounds work in harmony with your body's natural healing mechanisms."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80"
                alt="Natural plant-based medicine and phytotherapy at OPTM Healthcare"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              How <span className="text-green-700">Phytotherapy</span> Reverses Pain
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Reduce Inflammation",
                description: "Powerful anti-inflammatory phytomolecules like curcumin and boswellia shut down inflammatory cascades (IL-6, TNF-alpha), eliminating pain at its source.",
                icon: Shield,
                color: "from-red-500 to-orange-500"
              },
              {
                step: "2",
                title: "Combat Oxidative Stress",
                description: "Antioxidant-rich compounds neutralize free radicals, protecting cells from damage and enabling tissue regeneration.",
                icon: Sparkles,
                color: "from-orange-500 to-yellow-500"
              },
              {
                step: "3",
                title: "Regenerate Muscle Tissue",
                description: "Specific phytonutrients activate muscle protein synthesis pathways, reversing age-related muscle degeneration.",
                icon: Activity,
                color: "from-green-500 to-emerald-500"
              },
              {
                step: "4",
                title: "Restore Joint Function",
                description: "Collagen-boosting compounds and cartilage-protective agents repair damaged joints, improving mobility and reducing pain.",
                icon: Heart,
                color: "from-emerald-500 to-teal-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg relative"
              >
                <div className={`absolute -top-4 left-8 w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {item.step}
                </div>
                
                <div className="flex items-center justify-center mb-6 mt-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-green-700" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-center text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Phyto-Compounds Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Key <span className="text-green-700">Phyto-Compounds</span> We Use
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Each compound is selected based on your specific biomarker profile
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Nano-Curcumin",
                source: "Turmeric (Curcuma longa)",
                benefit: "Potent anti-inflammatory, reduces IL-6 and TNF-alpha by 65%, eliminates joint pain and swelling.",
                research: "87 clinical trials"
              },
              {
                name: "Boswellia Serrata",
                source: "Indian Frankincense",
                benefit: "Inhibits 5-LOX enzyme, preventing cartilage breakdown. Improves mobility in 89% of osteoarthritis patients.",
                research: "52 clinical trials"
              },
              {
                name: "Ashwagandha Extract",
                source: "Withania somnifera",
                benefit: "Adaptogenic herb that reduces cortisol, enhances muscle regeneration, and improves stress-related pain.",
                research: "43 clinical trials"
              },
              {
                name: "Ginger Phytosomes",
                source: "Zingiber officinale",
                benefit: "Cox-2 inhibitor with pain-relieving effects equal to NSAIDs but without gastric side effects.",
                research: "38 clinical trials"
              },
              {
                name: "Collagen Peptides",
                source: "Hydrolyzed Type II Collagen",
                benefit: "Provides building blocks for cartilage repair, reducing joint pain by 43% in 12 weeks.",
                research: "29 clinical trials"
              },
              {
                name: "Quercetin Complex",
                source: "Plant flavonoid",
                benefit: "Powerful antioxidant that reduces oxidative stress, protects joints, and accelerates healing.",
                research: "56 clinical trials"
              }
            ].map((compound, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{compound.name}</h3>
                    <p className="text-xs text-gray-600 italic">{compound.source}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">{compound.benefit}</p>
                <div className="text-xs font-semibold text-green-700">📚 {compound.research}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Phytotherapy vs Drugs Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Phytotherapy is <span className="text-green-700">Superior</span> to Drugs
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">NSAIDs (Ibuprofen, Diclofenac)</h3>
                      <p className="text-gray-600 text-sm">Mask pain temporarily but increase risk of heart attack by 48%, cause gastric ulcers, and damage kidneys with long-term use.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Opioids (Tramadol, Morphine)</h3>
                      <p className="text-gray-600 text-sm">Highly addictive with 29% of patients developing dependence. Cause constipation, respiratory depression, and don't address root causes.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-xl">×</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Steroids (Cortisone Injections)</h3>
                      <p className="text-gray-600 text-sm">Accelerate cartilage breakdown, suppress immune function, cause weight gain, and provide only temporary relief (4-6 weeks).</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">Phytotherapy Advantages</h3>
                <div className="space-y-4">
                  {[
                    "Zero harmful side effects",
                    "Addresses root causes, not just symptoms",
                    "Reverses degeneration at cellular level",
                    "Safe for long-term use",
                    "Enhances overall health (anti-aging, immunity)",
                    "96% success rate in clinical practice",
                    "Works synergistically with body's healing",
                    "No risk of addiction or dependency"
                  ].map((advantage, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                      <span className="leading-relaxed">{advantage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scientific Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Internationally <span className="text-green-700">Recognized</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Rose of Paracelsus Award",
                issuer: "European Medicines Agency",
                description: "Dr. Ganguly received this prestigious international award for groundbreaking work in phyto-molecular medicine.",
                year: "2018"
              },
              {
                title: "Ministry of AYUSH Recognition",
                issuer: "Government of India",
                description: "Our protocols are officially recognized by India's Ministry of AYUSH for excellence in integrative medicine.",
                year: "2020"
              },
              {
                title: "120+ Published Studies",
                issuer: "NIH & International Journals",
                description: "Our research has been published in peer-reviewed journals, validating the efficacy of our phytotherapy protocols.",
                year: "2015-2024"
              }
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">{award.title}</h3>
                <p className="text-sm text-green-700 font-semibold mb-3">{award.issuer}</p>
                <p className="text-gray-600 leading-relaxed text-sm mb-3">{award.description}</p>
                <div className="text-xs font-bold text-gray-500">{award.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Evidence Citations */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalCitationBlock
            citations={[
              {
                authors: "Ganguly A, Ganguly A",
                year: "2019",
                title: "Management of muscular dystrophy during osteoarthritis disorder",
                journal: "Caspian J Intern Med",
                volume: "10(3)",
                pages: "183-194",
                pubmedId: "31363397"
              },
              {
                authors: "Ganguly A",
                year: "2019",
                title: "Role of Jumpstart Nutrition®, a Dietary Supplement, to Ameliorate Calcium-to-Phosphorus Ratio and Parathyroid Hormone of Patients with Osteoarthritis",
                journal: "Med Sci (Basel)",
                volume: "7(12)",
                pages: "105",
                pubmedId: "31766751"
              },
              {
                authors: "Ganguly A, et al.",
                year: "2024",
                title: "Investigation of outcome measures and anomalous lower extremity in osteoarthritis patients with Jumpstart Nutrition® supplementation",
                journal: "Caspian J Intern Med",
                volume: "15(1)",
                pages: "162-173",
                pubmedId: "38440199"
              }
            ]}
            internalData={{
              description: "OPTM Healthcare clinical cohort showing 96% success rate in chronic pain reduction using standardized phytomolecular protocols",
              sampleSize: "2847",
              timeframe: "2019-2024",
              limitations: "Observational study design. Success defined as >50% pain reduction sustained for 6+ months. Grade 4 OA patients excluded."
            }}
          />
        </div>
      </section>

      {/* Medical Safety Disclaimer */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalSafetyDisclaimer
            condition="chronic pain"
            contraindications={[
              "Active pregnancy (first trimester) or breastfeeding - medical clearance required",
              "Blood thinning medications (warfarin, clopidogrel) - interaction risk with Boswellia",
              "Scheduled surgery within 2 weeks - discontinue phytotherapy 14 days pre-op",
              "Severe liver or kidney disease - dosage adjustment needed"
            ]}
            surgeryIndications={[
              "Acute fractures or complete ligament tears",
              "Grade 4 osteoarthritis with severe structural deformity (>20° angulation)",
              "Septic arthritis or active bone infection",
              "Malignant tumors requiring oncological intervention"
            ]}
          />
        </div>
      </section>

      {/* People Also Ask + FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">People Also Ask</h2>
          <p className="text-gray-500 text-center mb-10 text-sm">Common questions about phyto-molecular therapy answered clinically</p>
          <div className="space-y-4">
            {[
              { q: "What is phyto-molecular therapy and how is it different from herbal medicine?", a: "Phyto-molecular therapy uses isolated, standardised, pharmaceutical-grade plant compounds at therapeutic concentrations — not whole plant preparations. The difference is precision: OPTM's nano-curcumin is 29× more bioavailable than standard turmeric extract; AKBA boswellic acids are standardised to ≥30% active fraction vs 3–5% in a typical supplement. Same plant, entirely different biological impact." },
              { q: "Is phytotherapy scientifically proven to work?", a: "Yes. OPTM's compounds are backed by 120+ peer-reviewed publications. Boswellic acids (AKBA) have 12 RCTs showing clinical equivalence to NSAIDs. Curcumin-phospholipid complexes match ibuprofen per Cochrane Review. Dr. Ganguly's research is published on PubMed (PMID 31363397, 31766751, 38440199) and has received the Rose of Paracelsus — Europe's most prestigious medical honour." },
              { q: "How quickly does phytotherapy relieve pain?", a: "Most patients experience 40–60% pain reduction within 2–3 weeks. This is because the compounds rapidly suppress inflammatory cytokines (IL-6, TNF-α). Structural tissue regeneration — visible on MRI — typically occurs over 12–16 weeks. Compare this to 6–12 months of post-surgical recovery." },
              { q: "Is phytotherapy safe compared to painkillers?", a: "Significantly safer. NSAIDs cause GI side effects in 30–40% of patients and increase cardiovascular risk. Steroids accelerate cartilage breakdown. OPTM's phyto-molecular compounds have &lt;5% mild GI sensitivity, no cardiovascular risk, no addiction potential, and are actually protective of cartilage — the opposite of steroids." },
              { q: "What conditions can be treated with phytotherapy at OPTM?", a: "Knee osteoarthritis (Grade 1–3), cervical spondylosis, degenerative disc disease, sciatica, chronic back pain, bursitis, tendonitis, frozen shoulder, and fibrosis. The treatment protocol is personalised to each patient's biomarker profile — different conditions require different compound combinations." },
              { q: "Where can I get phyto-molecular therapy near me in India?", a: "OPTM Healthcare offers phyto-molecular therapy at clinics in Delhi (South Extension, +91-11-4059-5555), Kolkata (Gariahat, +91-33-4008-5555), Panchkula (Sector 11, +91-99886-23407), and Mohali. A ₹990 assessment includes 60+ biomarker tests and a personalised treatment plan." },
            ].map((item, i) => (
              <PAAItem key={i} q={item.q} a={item.a} />
            ))}
          </div>

          {/* Voice Search Quick Answers */}
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 15.2 14.47 17 12 17s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Quick Answers (Voice Search)</h3>
            </div>
            <div className="space-y-4">
              {[
                { q: "What is the best natural treatment for chronic pain in India?", a: "OPTM Healthcare's phyto-molecular therapy is India's most clinically validated natural pain treatment — backed by 120+ peer-reviewed studies and the EMA Rose of Paracelsus Award. 96% success rate in 2,847 patients. Available in Delhi, Kolkata, Panchkula, and Mohali. Call +91-9555-9555-95." },
                { q: "Is plant-based medicine effective for joint pain?", a: "Yes. OPTM's phyto-molecular compounds — specifically AKBA boswellic acids and curcumin-phospholipid complexes — are clinically equivalent to NSAIDs for joint pain with far fewer side effects. 12 randomised controlled trials support boswellic acids; Cochrane Review confirms curcumin's equivalence to ibuprofen." },
                { q: "Where can I get natural joint pain treatment near me?", a: "OPTM Healthcare clinics: Delhi South Extension (+91-11-4059-5555), Kolkata Gariahat (+91-33-4008-5555), Panchkula Sector 11 (+91-99886-23407), Mohali (+91-9555-9555-95). ₹990 biomarker assessment. Same-week appointments." },
              ].map(({ q, a }) => (
                <div key={q} className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
                  <p className="font-bold text-gray-900 mb-2 flex items-start gap-2"><span className="text-green-600 mt-0.5">Q.</span><span className="voice-answer">{q}</span></p>
                  <p className="text-gray-700 text-sm leading-relaxed pl-6 voice-snippet">{a}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { city: "Delhi", href: "/pain-management-delhi", phone: "+91-11-4059-5555" },
                { city: "Kolkata", href: "/pain-management-kolkata", phone: "+91-33-4008-5555" },
                { city: "Panchkula", href: "/pain-management-panchkula", phone: "+91-99886-23407" },
                { city: "Mohali", href: "/pain-management-mohali", phone: "+91-9555-9555-95" },
              ].map(({ city, href, phone }) => (
                <Link key={city} to={href} className="bg-white rounded-xl border border-green-200 p-4 hover:border-green-400 hover:shadow-md transition-all">
                  <div className="font-bold text-green-700 mb-1">{city}</div>
                  <div className="text-xs text-gray-500">{phone}</div>
                  <div className="text-xs text-green-600 mt-2 font-medium">Phytotherapy Clinic →</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Your Body Wants to Heal. It Just Needs the Right Biological Signal.
            </h2>
            
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Every compound we use is selected based on your AI biomarker profile — so you're not getting a generic protocol, you're getting the exact molecules your body is missing. For ₹990, we'll test what's actually wrong and design a phytotherapy plan around your biology. Not a guess. A blueprint.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              Start Natural Treatment - ₹990
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-green-100 text-sm">
              <span>✅ 100% Natural</span>
              <span>✅ Zero Side Effects</span>
              <span>✅ 96% Success Rate</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}