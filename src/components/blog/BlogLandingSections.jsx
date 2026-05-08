import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  ChevronRight, 
  Activity, 
  ShieldCheck,
  Stethoscope,
  FlaskConical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

// 1. Hero Section
export const BlogHero = ({ title, highlight, cities, subtitle }) => {
  const parts = [];
if (title && highlight && title.includes(highlight)) {
  const index = title.indexOf(highlight);
  parts.push(title.slice(0, index));
  parts.push(highlight);
  parts.push(title.slice(index + highlight.length));
} else {
  parts.push(title);
  parts.push("");
}
  
  return (
    <section className="bg-[#004D40] text-white pt-32 md:pt-48 pb-32 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,200,83,0.1),transparent)]"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge className="bg-[#00C853] text-[#004D40] border-none mb-8 px-6 py-2 text-sm font-black uppercase tracking-[0.2em] shadow-lg">
            Clinical Breakthrough
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-relaxed mb-6 text-center tracking-tight">
            <span className="text-white">{parts[0]}</span>
            <span className="text-[#00C853]">{highlight}</span>
            <span className="text-white">{parts[1]}</span>
          </h1>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex -space-x-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-12 h-12 rounded-full border-4 border-[#004D40] overflow-hidden bg-slate-200">
                   <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" />
                 </div>
               ))}
            </div>
            <p className="text-lg font-bold text-green-100/80">
              Trusted in <span className="text-white underline decoration-[#00C853] underline-offset-8">{cities}</span>
            </p>
          </div>
          <p className="text-xl text-green-50/70 mb-12 max-w-xl leading-relaxed font-medium">
            {subtitle}
          </p>
          <Button className="bg-[#00C853] hover:bg-[#00E676] text-[#004D40] text-xl font-black px-12 py-10 rounded-2xl uppercase tracking-widest shadow-[0_20px_50px_rgba(0,200,83,0.3)] transform hover:scale-105 transition-all">
            BOOK CLINICAL ASSESSMENT
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-xl rounded-[40px] p-10 lg:p-16 shadow-[0_40px_100px_rgba(0,0,0,0.3)] text-slate-900 border-t-[12px] border-[#00C853]"
        >
          <h3 className="text-3xl font-black text-center mb-4 text-[#004D40] tracking-tight">Clinical Consultation</h3>
          <p className="text-center text-slate-500 mb-10 text-lg font-medium">Get your AI-driven biomarker analysis report.</p>
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input placeholder="Full Name" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853]" />
              <Input placeholder="Phone Number" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853]" />
            </div>
            <Input placeholder="Your Email Address" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853]" />
            <Select placeholder="Select Your City" options={["Delhi", "Kolkata", "Mohali"]} className="bg-slate-50" />
            <Button className="w-full bg-[#004D40] hover:bg-black text-white font-black py-10 text-xl uppercase tracking-[0.2em] rounded-2xl shadow-2xl transition-all hover:translate-y-[-4px]">
              GET EXPERT ANALYSIS
            </Button>
          </form>
          <p className="mt-8 text-center text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#00C853]" /> ISO 9001:2015 Certified Healthcare
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Placeholder Select component for the form if it doesn't exist, otherwise just use a styled input
const Select = ({ placeholder, options, className }) => (
  <select className={`w-full bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853] px-6 appearance-none text-slate-500 font-medium cursor-pointer ${className || ''}`}>
    <option value="" disabled>{placeholder}</option>
    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
);

// 2. Scientific Overview
export const ScientificOverview = ({ diagramUrl = "https://images.unsplash.com/photo-1579154235602-3c4676f1837c?auto=format&fit=crop&w=800&q=80", isNested = false }) => (
  <section className={`${isNested ? 'py-12' : 'py-32'} bg-white overflow-hidden`}>
    <div className={`${isNested ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
      <div className={`flex flex-col ${isNested ? 'lg:flex-col' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`${isNested ? 'w-full' : 'lg:w-1/2'} relative`}
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#00C853]/5 rounded-full blur-[60px]"></div>
          <div className="relative z-10 p-4 bg-slate-50 rounded-[48px] shadow-sm">
            <img 
              src={diagramUrl} 
              alt="Cellular Regeneration Diagram" 
              className="w-full aspect-video md:aspect-square object-cover rounded-[40px] shadow-xl border-2 border-white"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-[24px] shadow-xl z-20 hidden md:block border-b-4 border-[#00C853]">
            <p className="text-3xl font-black mb-1">92%</p>
            <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#00C853]">Recovery Alpha</p>
          </div>
        </motion.div>
        
        <div className={`${isNested ? 'w-full' : 'lg:w-1/2'}`}>
          <Badge className="bg-slate-100 text-[#004D40] border-none mb-6 px-4 py-1 text-xs font-black uppercase tracking-widest">Molecular Intelligence</Badge>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
            Fixing the <span className="text-[#00C853]">Metabolic</span> Origin of Pain
          </h2>
          <div className="space-y-8">
            {[
              { title: "Joint Space Restoration", desc: "Our proprietary phytomedicine facilitates the normalization of joint space without invasive hardware.", icon: <Activity className="w-6 h-6" /> },
              { title: "Biomarker Normalization", desc: "We target IL-6 and CRP inflammatory markers at a cellular level, achieving systemic recovery.", icon: <FlaskConical className="w-6 h-6" /> },
              { title: "Cellular Longevity", desc: "Movement RX protocols ensure that once the pain is gone, the joint remains functionally stable for years.", icon: <ShieldCheck className="w-6 h-6" /> }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-[#004D40] shadow-sm group-hover:bg-[#00C853] group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{item.title}</h4>
                  <p className="text-slate-500 leading-relaxed text-base font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 3. Narrative Section
export const NarrativeSection = ({ title, content, isNested = false }) => {
  return (
    <section className={`${isNested ? 'py-12' : 'py-20 px-4'} bg-white`}>
      <div className={`${isNested ? '' : 'max-w-4xl mx-auto'} ${isNested ? 'text-left' : 'text-center'}`}>
        <h2 className="text-3xl md:text-5xl font-black mb-10 text-slate-900 leading-tight tracking-tight">{title}</h2>
        <div className="space-y-8 text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          {(content || '').split('\n\n').filter(Boolean).map((p, i) => (
            <p key={i} className="border-l-4 border-slate-50 pl-6 hover:border-[#00C853] transition-colors duration-300">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Scientific Difference
export const ScientificDifference = ({ doctorImageUrl = "/src/assets/blog/medical-scientist.png", isNested = false }) => (
  <section className={`${isNested ? 'py-16' : 'py-24'} bg-slate-50 border-y border-slate-100 rounded-[40px] my-12`}>
    <div className={`${isNested ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
      <div className={`grid grid-cols-1 ${isNested ? 'lg:grid-cols-1 gap-12' : 'lg:grid-cols-2 gap-16'} items-center`}>
        <div>
          <Badge className="bg-[#E91E63] text-white border-none mb-6 px-4 py-1 text-xs font-bold uppercase tracking-widest">THE DIFFERENCE</Badge>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-10 leading-tight tracking-tight">
            The Scientific <span className="text-[#00C853]">Edge</span> of OPTM Protocol
          </h2>
          
          <div className="space-y-8">
            {[
              { title: "No Surgery, No Stitches", desc: "100% non-invasive approach using phytomedicine and external applications. No downtime required.", status: "Superior" },
              { title: "AI-Powered Diagnostics", desc: "Our proprietary AI systems analyze joint scans with 99.8% accuracy to identify root causes.", status: "Exclusive" },
              { title: "Personalized Protocol", desc: "Every patient receives a custom 42-day treatment plan based on their specific metabolic profile.", status: "Custom" }
            ].map((item, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-slate-200 hover:border-[#00C853] transition-colors group">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-200 group-hover:bg-[#00C853] transition-colors"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-slate-900 tracking-tight">{item.title}</h4>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#00C853] bg-green-50 px-3 py-1 rounded-full">{item.status}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-base font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {!isNested && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#00C853]/10 rounded-full blur-[100px]"></div>
            <img 
              src={doctorImageUrl} 
              alt="Medical Professional" 
              className="rounded-[40px] shadow-2xl relative z-10"
            />
            <div className="absolute top-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl z-20 max-w-xs border border-slate-100">
              <div className="flex items-center gap-3 mb-4 text-[#E91E63]">
                <Stethoscope className="w-6 h-6" />
                <span className="font-black uppercase tracking-widest text-xs">Expert Insights</span>
              </div>
              <p className="text-slate-700 font-medium italic leading-relaxed">
                "We've seen thousands of cases where patients were told surgery was their only option. OPTM proved them wrong."
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  </section>
);

// 5. Proof Section
export const ProofSection = ({ patientImageUrl = "/src/assets/blog/happy-patient.png", isNested = false }) => (
  <section className={`${isNested ? 'py-16' : 'py-24'} bg-slate-900 text-white overflow-hidden relative rounded-[40px] my-12`}>
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00C853]/5 rounded-full blur-[150px]"></div>
    
    <div className={`${isNested ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'} relative z-10`}>
      <div className={`text-center ${isNested ? 'mb-12' : 'mb-20'}`}>
        <Badge className="bg-[#00C853] text-white border-none mb-6 px-4 py-1 text-xs font-black uppercase tracking-widest">REAL PROOF</Badge>
        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Proven Results, <span className="text-[#00C853]">Real Lives</span></h2>
      </div>

      <div className={`grid grid-cols-1 ${isNested ? 'gap-12' : 'lg:grid-cols-2 gap-16'} items-center`}>
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Patients", value: "100K+", sub: "Successful cases" },
              { label: "Success", value: "92%", sub: "Satisfaction" },
              { label: "Years", value: "35+", sub: "Research" },
              { label: "Clinics", value: "25+", sub: "Across India" }
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-3xl font-black text-[#00C853] mb-1">{stat.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-[#004D40] to-[#006D44] p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-bold mb-4 tracking-tight text-[#00C853]">Anatomical Restoration</h4>
            <p className="text-white/70 leading-relaxed mb-6 text-sm font-medium">
              Our clinical studies have been published in top international medical journals, proving the efficacy of non-surgical joint repair.
            </p>
            <Button className="w-full bg-white text-[#004D40] font-black uppercase text-xs tracking-widest hover:bg-green-50 py-6">
              View Research Papers
            </Button>
          </div>
        </div>

        {!isNested && (
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-slate-800 rounded-[50px] overflow-hidden shadow-2xl relative group">
              <img 
                src={patientImageUrl} 
                alt="Happy Patient" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl">
                <p className="text-lg font-medium italic mb-4 text-white">
                  "I was scheduled for surgery in 2 weeks. Finding OPTM changed everything. Today, I walk 5km every morning without a cane."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#00C853] rounded-full flex items-center justify-center font-bold">RK</div>
                  <div>
                    <p className="font-bold">Rajesh Kumar</p>
                    <p className="text-xs text-slate-400">Treated in 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  </section>
);

// 6. Comparison Table
export const ComparisonTable = ({ isNested = false }) => {
  const rows = [
    { label: "Root Cause", prp: "High - Only masks", steroid: "Masks symptoms", optm: "Fixes root cause" },
    { label: "Permanence", prp: "6-12 months", steroid: "Temporary", optm: "Permanent fix" },
    { label: "Side Effects", prp: "Low", steroid: "High risks", optm: "Zero" },
    { label: "Anatomical Fix", prp: "None", steroid: "None", optm: "Full restoration" }
  ];

  return (
    <section className={`${isNested ? 'py-12' : 'py-24 px-4'} bg-white`}>
      <div className={`${isNested ? '' : 'max-w-7xl mx-auto'}`}>
        <div className="bg-blue-50/50 rounded-[40px] p-8 md:p-16 overflow-hidden relative border border-blue-100 shadow-sm">
          <h2 className="text-2xl md:text-4xl font-black text-center mb-12 text-slate-900 leading-tight tracking-tight">
            Why PRP, Steroids, and NSAIDs Are a <span className="text-blue-600">Leaking Pipe</span>
          </h2>
          
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-blue-100">
                  <th className="pb-6 text-sm md:text-lg font-black text-slate-900">Feature</th>
                  <th className="pb-6 text-sm md:text-lg font-black text-[#E91E63]">PRP</th>
                  <th className="pb-6 text-sm md:text-lg font-black text-slate-500">Steroids</th>
                  <th className="pb-6 text-sm md:text-lg font-black text-[#00C853]">OPTM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {rows.map((row, i) => (
                  <tr key={i} className="hover:bg-blue-100/30 transition-colors">
                    <td className="py-5 font-bold text-slate-700 text-xs md:text-base">{row.label}</td>
                    <td className="py-5 text-slate-500 text-xs md:text-base">{row.prp}</td>
                    <td className="py-5 text-slate-500 text-xs md:text-base">{row.steroid}</td>
                    <td className="py-5 font-black text-[#00C853] text-xs md:text-base">{row.optm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LocationFinder = ({ isNested = false }) => {
    const locations = [
      { city: "Kolkata (HO)", addr: "Head Office, Kolkata", link: "#" },
      { city: "Delhi", addr: "Gariahat Main Rd, Delhi", link: "#" },
      { city: "Mohali", addr: "Phase 3B2, Mohali", link: "#" }
    ];

  return (
    <section className={`${isNested ? 'py-12' : 'py-24 px-4'} bg-slate-50 rounded-[40px] my-12`}>
      <div className={`${isNested ? '' : 'max-w-7xl mx-auto'}`}>
        <h2 className="text-2xl md:text-4xl font-black text-center mb-12 tracking-tight">Find Your Permanent Solution</h2>
        <div className={`grid grid-cols-1 ${isNested ? 'md:grid-cols-2 lg:grid-cols-1' : 'md:grid-cols-3'} gap-6`}>
          {locations.map((loc, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border-l-4 border-[#FFC107] shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-[#E91E63]" />
                <h3 className="text-lg font-black text-slate-900">{loc.city}</h3>
              </div>
              <p className="text-slate-500 mb-6 text-sm font-medium">{loc.addr}</p>
              <a href={loc.link} className="text-[#E91E63] font-black uppercase text-xs tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                Visit Clinic <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 8. FAQ Section (Styled)
export const BlogFAQ = ({ faqs, isNested = false }) => {
  return (
    <section className={`${isNested ? 'py-12' : 'py-24 px-4'} bg-white`}>
      <div className={`${isNested ? '' : 'max-w-4xl mx-auto'}`}>
        <div className="text-center mb-12">
          <span className="text-3xl">❓</span>
          <h2 className="text-3xl font-black mt-4 tracking-tight">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 transition-all duration-300 open:shadow-md">
              <summary className="p-5 font-black text-base md:text-lg text-slate-800 cursor-pointer flex items-center justify-between list-none">
                {faq.question}
                <ChevronRight className="w-5 h-5 text-[#00C853] group-open:rotate-90 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-600 text-base leading-relaxed font-medium">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

// 9. Bottom CTA
export const BottomCTA = () => {
  return (
    <section className="bg-[#006D44] py-20 px-4 text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-black mb-8">Your Permanent Solution Starts Now</h2>
        <p className="text-xl md:text-2xl text-green-100 mb-12 font-bold italic">
          Choose the science-backed path to recovery.
        </p>
        <Button className="bg-[#E91E63] hover:bg-[#C2185B] text-white text-2xl font-black px-12 py-10 rounded-2xl shadow-2xl transform hover:scale-110 transition-all uppercase tracking-widest">
          BOOK YOUR ASSESSMENT TODAY
        </Button>
      </div>
    </section>
  );
};
