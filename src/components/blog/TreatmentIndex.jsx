import React from 'react';
import { Link } from 'react-router-dom';
import { Microscope, Activity, HeartPulse, Brain, ShieldCheck, Stethoscope } from 'lucide-react';

const TreatmentIndex = () => {
  const categories = [
    {
      title: "Core Specialties",
      icon: <Microscope className="w-5 h-5 text-green-600" />,
      links: [
        { name: "AI Powered Diagnosis", href: "/ai-powered-diagnosis" },
        { name: "Advanced Phytotherapy", href: "/advanced-phytotherapy" },
        { name: "Bio Musculo Index", href: "/bio-musculo-index" },
        { name: "Biomarker Diagnostics", href: "/biomarker-diagnostics" },
        { name: "AI Pain Diagnosis Test", href: "/ai-pain-diagnosis-test" }
      ]
    },
    {
      title: "Spine & Back",
      icon: <Activity className="w-5 h-5 text-blue-600" />,
      links: [
        { name: "Cervical Spondylosis", href: "/cervical-spondylosis" },
        { name: "Degenerative Disc Disease", href: "/degenerative-disc-disease" },
        { name: "Sciatica Treatment", href: "/sciatica" },
        { name: "Spine Pain Treatment", href: "/spine-pain-treatment" },
        { name: "Best Slipped Disc Delhi", href: "/best-slipped-disc-treatment-delhi" }
      ]
    },
    {
      title: "Joints & Limbs",
      icon: <HeartPulse className="w-5 h-5 text-red-600" />,
      links: [
        { name: "Knee Osteoarthritis", href: "/knee-osteoarthritis" },
        { name: "Avoid Knee Surgery", href: "/avoid-knee-surgery-protocol" },
        { name: "Frozen Shoulder Therapy", href: "/frozen-shoulder-therapy-delhi" },
        { name: "Ankle Heel Spur Clinic", href: "/clinic-for-ankle-heel-spur-kolkata" },
        { name: "Varicose Vein Relief", href: "/varicose-vein-relief-delhi" }
      ]
    },
    {
      title: "Specialized Care",
      icon: <Brain className="w-5 h-5 text-purple-600" />,
      links: [
        { name: "Migraine Specialist", href: "/migraine-specialist-delhi" },
        { name: "PCOS Natural Treatment", href: "/pcos-natural-treatment-delhi" },
        { name: "Urinary Incontinence", href: "/urinary-incontinence-clinic-delhi" },
        { name: "Fibrosis Therapy", href: "/fibrosis-therapy" },
        { name: "Pelvic Floor Rehabilitation", href: "/urinary-incontinence-clinic-delhi" }
      ]
    }
  ];

  return (
    <section className="bg-white py-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Medical Knowledge Hub</h2>
            <p className="text-slate-500 font-medium mt-2">Comprehensive directory of non-surgical clinical protocols.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[#006D44] bg-green-50 px-4 py-2 rounded-full border border-green-100">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wider">Clinically Verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {categories.map((cat, i) => (
            <div key={i} className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                {cat.icon}
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide">{cat.title}</h3>
              </div>
              <ul className="space-y-4">
                {cat.links.map((link, j) => (
                  <li key={j}>
                    <Link 
                      to={link.href} 
                      className="text-slate-600 hover:text-[#006D44] text-sm font-semibold transition-all flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-[#006D44] mr-3 transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-20 pt-8 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
            <span>Est. 1991</span>
            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
            <span>AI Diagnosed</span>
            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
            <span>Patient First</span>
          </div>
          <div className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-slate-300" />
            <span className="text-xs text-slate-400 font-medium italic">Medical resources updated for 2024 standards.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TreatmentIndex;
