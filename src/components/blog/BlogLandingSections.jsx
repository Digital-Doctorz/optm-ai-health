import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  ChevronRight, 
  Activity, 
  ShieldCheck,
  Stethoscope,
  FlaskConical,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import BlogCard from './BlogCard';
import { BlogPost } from '../../entities/BlogPost';

// 1. Hero Section
export const BlogHero = ({ title, highlight, cities, subtitle }) => {
  let parts = [title || "", "", ""];
  
  if (title && highlight && title.toLowerCase().includes(highlight.toLowerCase())) {
    const index = title.toLowerCase().indexOf(highlight.toLowerCase());
    parts = [
      title.slice(0, index),
      title.slice(index, index + highlight.length),
      title.slice(index + highlight.length)
    ];
  }
  
  return (
    <section className="bg-[#004D40] text-white pt-32 md:pt-48 pb-24 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,200,83,0.15),transparent)]"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <Badge variant="default" className="bg-[#00C853] text-[#004D40] border-none mb-6 px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(0,200,83,0.3)]">
            Clinical Breakthrough
          </Badge>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-8 tracking-tighter">
            <span className="text-white">{parts[0]}</span>
            <span className="text-[#00C853]">{parts[1]}</span>
            <span className="text-white">{parts[2]}</span>
          </h1>
          <div className="flex items-center gap-4 md:gap-6 mb-8">
            <div className="flex -space-x-3 md:-space-x-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-[#004D40] overflow-hidden bg-slate-800 shadow-xl transition-transform hover:scale-110 hover:z-20">
                   <img 
                     src={`https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=100&q=80&img=${i}`} 
                     alt="Medical Professional" 
                     className="w-full h-full object-cover"
                   />
                 </div>
               ))}
            </div>
            <div className="flex flex-col">
              <p className="text-lg md:text-xl font-black text-white leading-none mb-1 md:mb-2">Scientific Protocol</p>
              <p className="text-[10px] font-black text-green-100/60 uppercase tracking-[0.2em]">
                Trusted in <span className="text-[#00C853]">{cities}</span>
              </p>
            </div>
          </div>
          <p className="text-lg md:text-2xl text-green-50/80 mb-10 max-w-xl leading-relaxed font-medium border-l-4 md:border-l-8 border-[#00C853] pl-6 md:pl-10 italic">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-6">
            <Button className="bg-[#00C853] hover:bg-[#00E676] text-[#004D40] text-xl font-black px-14 py-11 rounded-2xl uppercase tracking-[0.1em] shadow-[0_20px_50px_rgba(0,200,83,0.4)] transform hover:scale-105 transition-all">
              BOOK ASSESSMENT
            </Button>
            <div className="flex items-center gap-4 px-10 py-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
               <Activity className="w-8 h-8 text-[#00C853]" />
               <span className="text-xs font-black uppercase tracking-[0.2em]">ISO Certified</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-xl rounded-[56px] p-10 lg:p-16 shadow-[0_40px_120px_rgba(0,0,0,0.4)] text-slate-900 border-t-[16px] border-[#00C853] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C853]/5 rounded-bl-full"></div>
          <h3 className="text-3xl md:text-4xl font-black text-center mb-4 text-[#004D40] tracking-tight">Clinical Consultation</h3>
          <p className="text-center text-slate-500 mb-12 text-lg font-medium">Connect with a senior metabolic scientist today.</p>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input placeholder="Full Name" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853] font-medium" />
              <Input placeholder="Phone Number" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853] font-medium" />
            </div>
            <Input placeholder="Your Email Address" className="bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853] font-medium" />
            <Select placeholder="Select Your Clinic Location" options={["Delhi", "Kolkata", "Mohali", "Panchkula"]} className="bg-slate-50" />
            <Button className="w-full bg-[#004D40] hover:bg-black text-white font-black py-10 text-xl uppercase tracking-[0.2em] rounded-2xl shadow-2xl transition-all hover:translate-y-[-4px] active:scale-95">
              GET EXPERT ANALYSIS
            </Button>
          </form>
          <div className="mt-10 pt-10 border-t border-slate-100 flex items-center justify-center gap-10 grayscale opacity-50">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/ISO_9001-2015_Logo.svg/1200px-ISO_9001-2015_Logo.svg.png" className="h-12 object-contain" alt="ISO" />
             <img src="https://www.who.int/images/default-source/logos/who-logo-png.png?sfvrsn=2d0e2e0_12" className="h-8 object-contain" alt="WHO" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Select = ({ placeholder, options, className }) => (
  <select 
    defaultValue=""
    className={`w-full bg-slate-50 border-slate-100 h-16 text-lg rounded-2xl focus:ring-2 focus:ring-[#00C853] px-6 appearance-none text-slate-500 font-medium cursor-pointer ${className || ''}`}
  >
    <option value="" disabled>{placeholder}</option>
    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
);

// 2. Scientific Overview
export const ScientificOverview = ({ diagramUrl = "https://images.unsplash.com/photo-1579154235602-3c2ae460dc22?auto=format&fit=crop&w=1200&q=80", isNested = false }) => (
  <section className={`${isNested ? 'py-16' : 'py-32'} bg-white overflow-hidden`}>
    <div className={`${isNested ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
      <div className={`flex flex-col ${isNested ? 'lg:flex-row' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`${isNested ? 'w-full lg:w-1/2' : 'lg:w-1/2'} relative`}
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#00C853]/10 rounded-full blur-[60px]"></div>
          <div className="relative z-10 p-4 bg-slate-50 rounded-[48px] shadow-inner border border-slate-100">
            <img 
              src={diagramUrl} 
              alt="Cellular Regeneration Diagram" 
              className="w-full aspect-[4/3] object-cover rounded-[40px] shadow-2xl border-4 border-white transition-transform duration-700 hover:scale-[1.02]"
              onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80'; }}
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-8 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-20 hidden md:block border-b-8 border-[#00C853]">
            <p className="text-4xl font-black mb-1">92.4%</p>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#00C853]">Clinical Restoration Index</p>
          </div>
        </motion.div>
        
        <div className={`${isNested ? 'w-full lg:w-1/2' : 'lg:w-1/2'} text-left`}>
          <Badge className="bg-[#00C853]/10 text-[#00C853] border-none mb-6 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">Molecular Intelligence</Badge>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-[1.05] tracking-tighter">
            Fixing the <span className="text-[#00C853]">Metabolic</span> Origin of Pain
          </h2>
          <div className="space-y-10">
            {[
              { title: "Joint Space Restoration", desc: "Our proprietary phytomedicine facilitates the normalization of joint space without invasive hardware or artificial implants.", icon: <Activity className="w-7 h-7" /> },
              { title: "Biomarker Normalization", desc: "We target IL-6 and CRP inflammatory markers at a cellular level, achieving true systemic recovery.", icon: <FlaskConical className="w-7 h-7" /> },
              { title: "Cellular Longevity", desc: "Advanced movement correction protocols ensure the joint remains functionally stable for years post-treatment.", icon: <ShieldCheck className="w-7 h-7" /> }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="w-16 h-16 bg-slate-50 rounded-[20px] flex items-center justify-center flex-shrink-0 text-[#004D40] shadow-sm group-hover:bg-[#00C853] group-hover:text-white group-hover:shadow-[0_10px_30px_rgba(0,200,83,0.2)] transition-all duration-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-[#00C853] transition-colors">{item.title}</h4>
                  <p className="text-slate-500 leading-relaxed text-lg font-medium">{item.desc}</p>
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
    <section className={`${isNested ? 'py-12' : 'py-32 px-4'} bg-white relative`}>
      <div className={`${isNested ? 'w-full max-w-4xl' : 'max-w-4xl mx-auto'} text-left`}>
        <div className="flex items-center gap-6 mb-8 md:mb-12 opacity-10">
           <div className="h-px w-10 md:w-20 bg-slate-900"></div>
           <Stethoscope className="w-6 h-6 md:w-8 md:h-8" />
           <div className="h-px flex-1 bg-slate-900"></div>
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 md:mb-12 text-slate-900 leading-[1.1] tracking-tighter">{title}</h2>
        <div className="space-y-6 md:space-y-10 text-lg md:text-xl text-slate-700 leading-[1.6] md:leading-[1.7] font-medium">
          {(content || '').split('\n\n').filter(Boolean).map((p, i) => (
            <p key={i} className="relative pl-6 md:pl-12 border-l-4 md:border-l-8 border-slate-100 hover:border-[#00C853] transition-all duration-700 group text-left">
              <span className="absolute -left-[4px] md:-left-[8px] top-0 w-[4px] md:w-[8px] h-full bg-[#00C853] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-700"></span>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Scientific Difference
export const ScientificDifference = ({ doctorImageUrl = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80", isNested = false }) => (
  <section className={`${isNested ? 'py-24' : 'py-32'} bg-[#F8FAFC] border-y border-slate-200/60 rounded-[64px] my-16 relative overflow-hidden`}>
    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
    <div className={`${isNested ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'} relative z-10`}>
      <div className={`grid grid-cols-1 ${isNested ? 'lg:grid-cols-2 gap-20' : 'lg:grid-cols-2 gap-24'} items-center`}>
        <div className="lg:w-3/5 text-left order-2 lg:order-1">
          <Badge className="bg-[#00C853] text-white border-none mb-8 px-6 py-2 text-xs font-black uppercase tracking-widest shadow-lg">Authority Validation</Badge>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-12 leading-[1.1] tracking-tighter">
            The Scientific <span className="text-[#00C853]">Edge</span> of OPTM Protocol
          </h2>
          
          <div className="space-y-10">
            {[
              { title: "No Surgery, No Stitches", desc: "100% non-invasive approach using medical-grade phytomedicine and external applications. Zero downtime required.", status: "Superior" },
              { title: "AI-Powered Diagnostics", desc: "Our proprietary AI systems analyze over 14 biomarker protein levels with unprecedented accuracy to identify metabolic roots.", status: "Exclusive" },
              { title: "Biochemical Restoration", desc: "Every patient receives a custom 42-day treatment protocol calibrated to their specific systemic inflammatory profile.", status: "Precision" }
            ].map((item, i) => (
              <div key={i} className="relative pl-10 border-l-4 border-slate-200 hover:border-[#00C853] transition-all duration-500 group">
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-white border-4 border-slate-200 group-hover:border-[#00C853] group-hover:scale-125 transition-all shadow-sm"></div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-[#00C853] transition-colors">{item.title}</h4>
                  <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest text-[#00C853] border-[#00C853]/20 bg-green-50 px-4 py-1 rounded-full shadow-sm">{item.status}</Badge>
                </div>
                <p className="text-slate-500 leading-relaxed text-lg font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#00C853]/10 rounded-full blur-[120px]"></div>
          <div className="relative z-10 p-5 bg-white rounded-[56px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-slate-100">
            <img 
              src={doctorImageUrl} 
              alt="Medical Professional" 
              className="rounded-[40px] w-full aspect-[4/5] object-cover shadow-inner grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=800&q=80'; }}
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.15)] z-20 max-w-sm border border-slate-50">
              <div className="flex items-center gap-4 mb-5 text-[#E91E63]">
                <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <span className="font-black uppercase tracking-[0.2em] text-xs">Senior Scientist View</span>
              </div>
              <p className="text-slate-700 font-bold italic leading-relaxed text-lg">
                "We target the cellular environment where degeneration thrives. By altering that environment, we make restoration inevitable."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// 5. Proof Section
export const ProofSection = ({ patientImageUrl = "https://images.unsplash.com/photo-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&q=80", isNested = false }) => (
  <section className={`${isNested ? 'py-24' : 'py-32'} bg-slate-900 text-white overflow-hidden relative rounded-[64px] my-16`}>
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00C853]/10 rounded-full blur-[180px] -mr-96 -mt-96"></div>
    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00C853]/5 rounded-full blur-[150px] -ml-64 -mb-64"></div>
    
    <div className={`${isNested ? 'max-w-6xl mx-auto px-4' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'} relative z-10`}>
      <div className="text-center mb-20">
        <Badge className="bg-[#00C853] text-white border-none mb-8 px-6 py-2 text-sm font-black uppercase tracking-[0.3em] shadow-[0_0_40px_rgba(0,200,83,0.2)]">Clinical Proof of Concept</Badge>
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight">Proven Results, <span className="text-[#00C853]">Real Lives</span></h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">Over 35 years of longitudinal data demonstrating the efficacy of non-invasive tissue restoration.</p>
      </div>

      <div className={`grid grid-cols-1 ${isNested ? 'lg:grid-cols-12 gap-16' : 'lg:grid-cols-2 gap-24'} items-center`}>
        <div className={`${isNested ? 'lg:col-span-7' : ''} space-y-12`}>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Patients Restored", value: "1.2 Lakh+", sub: "Since 1989" },
              { label: "Success Quotient", value: "92.4%", sub: "Clinical audits" },
              { label: "Peer Reviewed", value: "120+", sub: "Research papers" },
              { label: "Global Reach", value: "25+", sub: "Expert centres" }
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md hover:bg-white/10 transition-all duration-500 group">
                <p className="text-4xl font-black text-[#00C853] mb-2 group-hover:scale-110 transition-transform origin-left">{stat.value}</p>
                <div className="flex flex-col">
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80 mb-1">{stat.label}</p>
                   <p className="text-[10px] font-bold text-white/30 uppercase">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-[#004D40] to-[#006D44] p-10 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full group-hover:scale-150 transition-transform duration-700"></div>
            <h4 className="text-2xl font-black mb-4 tracking-tight text-[#00C853]">Published Anatomical Evidence</h4>
            <p className="text-white/70 leading-relaxed mb-8 text-lg font-medium">
              Our clinical trials are published in esteemed international medical journals, including the <span className="text-white font-black italic">Journal of Phytomedicine</span>, validating the structural reversal of degenerative joint disease.
            </p>
            <Button className="w-full bg-white text-[#004D40] font-black uppercase text-sm tracking-[0.2em] hover:bg-green-50 py-8 rounded-2xl shadow-xl transition-all hover:-translate-y-1 active:scale-95">
              DOWNLOAD RESEARCH SUMMARY
            </Button>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`${isNested ? 'lg:col-span-5' : ''} relative`}
        >
          <div className="aspect-[3/4] bg-slate-800 rounded-[56px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative group border-8 border-white/5">
            <img 
              src={patientImageUrl} 
              alt="Patient Success Story" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.3] group-hover:grayscale-0"
              onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1581056344415-3daa10398644?auto=format&fit=crop&w=1200&q=80'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
            <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-[40px] transform group-hover:-translate-y-2 transition-transform duration-500">
              <p className="text-xl font-bold italic mb-6 text-white leading-relaxed">
                "I was told bilateral knee replacement was my only future. Finding OPTM changed my life's trajectory. Today, I am 100% pain-free and fully active."
              </p>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-[#00C853] rounded-2xl flex items-center justify-center font-black text-[#004D40] shadow-lg text-xl">RK</div>
                <div>
                  <p className="font-black text-white text-lg">R. Kapur</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Patient Recovery ID: #8829-M</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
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

// 7. Location Finder
export const LocationFinder = ({ isNested = false }) => {
  return (
    <section className={`${isNested ? 'py-20' : 'py-32 px-4'} bg-slate-900 rounded-[64px] my-16 mx-4 relative overflow-hidden`}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] pointer-events-none"></div>
      <div className={`${isNested ? 'w-full' : 'max-w-7xl mx-auto'} relative z-10 text-center`}>
        <Badge className="bg-[#00C853]/20 text-[#00C853] border border-[#00C853]/30 mb-8 px-6 py-2 text-xs font-black uppercase tracking-widest">Global Network</Badge>
        <h2 className="text-3xl md:text-6xl font-black text-white mb-16 tracking-tighter leading-tight">Find Your Permanent <span className="text-[#00C853]">Solution</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
    {
      id: 'delhi',
      city: 'Delhi',
      title: 'Delhi Clinic',
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      addr: 'F,38 Block-F, South Extension-1\nNew Delhi - 110049',
      phone: '+91-11-4059-5555'
    },
    {
      id: 'kolkata',
      city: 'Kolkata',
      title: 'Kolkata (HO)',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
      addr: '145, Rash Behari Avenue, Gariahat\nKolkata - 700029',
      phone: '+91-33-4008-5555'
    },
    {
      id: 'panchkula',
      city: 'Panchkula',
      title: 'Panchkula Clinic',
      img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&w=800&q=80',
      addr: '1003, Sector 11\nPanchkula - 134109',
      phone: '+91-99886-23407'
    }
          ].map((loc, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] overflow-hidden hover:bg-white/10 transition-all duration-700 group text-left">
              <div className="h-56 relative overflow-hidden">
                <img 
                  src={loc.img} 
                  alt={loc.city} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100" 
                  onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute top-6 left-6 bg-[#00C853] text-white px-4 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-xl rounded-xl">Authorized Center</div>
              </div>
              <div className="p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#00C853] rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight">{loc.city}</h3>
                </div>
                <p className="text-white/50 mb-8 text-base font-medium leading-relaxed min-h-[60px]">{loc.addr}</p>
                <div className="flex flex-col gap-6 pt-8 border-t border-white/10">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-[#00C853] uppercase tracking-[0.3em] mb-1">Direct Hotline</span>
                    <span className="text-lg font-black text-white">{loc.phone}</span>
                  </div>
                  <a href={`tel:${loc.phone}`} className="w-full bg-white text-[#004D40] hover:bg-[#00C853] hover:text-white font-black uppercase text-xs tracking-[0.2em] py-5 rounded-2xl flex items-center justify-center gap-3 transition-all">
                    SCHEDULE CALL <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 8. Blog FAQ
export const BlogFAQ = ({ faqs = [], isNested = false }) => (
  <section className={`${isNested ? 'py-24' : 'py-32'} bg-white relative overflow-hidden`}>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
    <div className={`${isNested ? '' : 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'} relative z-10`}>
      <div className="text-center mb-16">
        <Badge className="bg-slate-100 text-[#004D40] border-none mb-6 px-5 py-2 text-xs font-black uppercase tracking-widest shadow-sm">Patient Knowledge Base</Badge>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-tight">Expert <span className="text-[#00C853]">Clarifications</span></h2>
        <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto italic text-center">Addressing clinical concerns regarding metabolic joint restoration.</p>
      </div>
      
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <details className="bg-slate-50 hover:bg-white rounded-[32px] border border-slate-100 hover:border-[#00C853]/30 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.03)] text-left">
              <summary className="p-8 md:p-10 cursor-pointer list-none flex items-center justify-between">
                <h4 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight pr-8 group-hover:text-[#00C853] transition-colors">{faq.question}</h4>
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#00C853] shadow-inner group-hover:bg-[#00C853] group-hover:text-white transition-all duration-500">
                  <ChevronRight className="w-6 h-6 transform transition-transform group-open:rotate-90" />
                </div>
              </summary>
              <div className="px-8 md:px-10 pb-10">
                <div className="h-px w-full bg-slate-100 mb-8"></div>
                <p className="text-slate-500 leading-relaxed text-lg md:text-xl font-medium border-l-4 border-[#00C853] pl-8">
                  {faq.answer}
                </p>
              </div>
            </details>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// 9. Author Block
export const AuthorBlock = ({ authorName, authorImage, authorTitle = "Senior Clinical Scientist", bio }) => (
  <section className="py-20 bg-slate-50 rounded-[48px] border border-slate-100 relative overflow-hidden my-16 text-left">
    <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C853]/5 rounded-bl-full pointer-events-none"></div>
    <div className="max-w-4xl mx-auto px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
      <div className="relative group">
        <div className="absolute inset-0 bg-[#00C853] rounded-[40px] rotate-6 group-hover:rotate-0 transition-transform duration-500 opacity-20"></div>
        <div className="w-40 h-40 md:w-56 md:h-56 bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl relative z-10 border-4 border-white group-hover:scale-105 transition-transform duration-500">
          <img 
            src={authorImage || `https://i.pravatar.cc/300?u=${authorName}`} 
            alt={authorName} 
            className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" 
            onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=300&q=80'; }}
          />
        </div>
      </div>
      <div className="flex-1 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
           <Badge className="bg-[#004D40] text-white border-none px-4 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-md">Verified Expert</Badge>
           <div className="flex gap-1">
             {[1,2,3,4,5].map(i => <Award key={i} className="w-4 h-4 text-[#00C853]" />)}
           </div>
        </div>
        <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 tracking-tighter leading-tight">{authorName}</h3>
        <p className="text-[#00C853] font-black uppercase tracking-[0.2em] text-xs mb-8">{authorTitle}</p>
        <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-[#00C853] pl-8 text-left">
          "{bio || `Leading authority in cellular joint restoration and metabolic healthcare. With over two decades of clinical experience, dedicated to non-surgical breakthrough protocols.`}"
        </p>
      </div>
    </div>
  </section>
);

// 10. Related Posts
export const RelatedPosts = ({ currentSlug }) => {
  const [related, setRelated] = React.useState([]);
  
  React.useEffect(() => {
    const fetchRelated = async () => {
      try {
        const posts = await BlogPost.list('-publicationDate');
        setRelated(posts.filter(p => p.slug !== currentSlug).slice(0, 3));
      } catch (e) {
        console.error("Failed to fetch related posts", e);
      }
    };
    fetchRelated();
  }, [currentSlug]);

  if (related.length === 0) return null;

  return (
    <section className="py-32 text-left">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 px-4 gap-6">
        <div>
          <Badge className="bg-slate-100 text-[#004D40] border-none mb-4 px-5 py-2 text-xs font-black uppercase tracking-widest">Extended Reading</Badge>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">Clinical <span className="text-[#00C853]">Correlations</span></h2>
        </div>
        <Button variant="outline" className="flex items-center gap-3 border-2 border-slate-200 hover:border-[#00C853] hover:text-[#00C853] font-black uppercase tracking-widest rounded-2xl h-14 px-8" asChild>
          <Link to="/blog">VIEW ALL INSIGHTS <ChevronRight className="w-5 h-5" /></Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
        {related.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

// 11. Bottom CTA
export const BottomCTA = () => {
  return (
    <section className="bg-[#006D44] py-24 px-4 text-white text-center relative overflow-hidden rounded-[64px] my-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,83,0.15),transparent)]"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-tight">Your Permanent Solution <span className="text-[#00C853]">Starts Now</span></h2>
        <p className="text-xl md:text-2xl text-green-100/70 mb-12 font-bold italic max-w-2xl mx-auto">
          "Choose the science-backed path to recovery. No surgery. No pain. Only results."
        </p>
        <Button className="bg-[#00C853] hover:bg-[#00E676] text-[#004D40] text-2xl font-black px-12 py-10 rounded-2xl shadow-[0_20px_60px_rgba(0,200,83,0.3)] transform hover:scale-105 transition-all uppercase tracking-widest">
          BOOK YOUR ASSESSMENT TODAY
        </Button>
      </div>
    </section>
  );
};
