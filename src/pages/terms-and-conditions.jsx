import React from 'react';
import { ShieldAlert, PhoneCall, HeartHandshake, AlertTriangle, Scale, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Terms & <span className="text-[#00C853]">Conditions</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Please read these terms carefully before using the OPTM Healthcare website.
          </p>
        </div>

        {/* AI Disclaimer Alert */}
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-6 mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="bg-amber-100 p-2 rounded-full shrink-0">
              <ShieldAlert className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h3 className="text-amber-900 font-bold text-lg mb-2">Important AI Disclaimer & Community Verification</h3>
              <p className="text-amber-800 leading-relaxed mb-4">
                Since this massive website is maintained and built by AI, all information needs to be independently verified if there is any doubt. While we strive for absolute medical accuracy, AI-generated content may occasionally lack the nuanced context of a direct medical consultation.
              </p>
              <div className="bg-white/60 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-amber-900 font-medium text-sm flex-1">
                  We need you, the readers, to help us in this massive website build-up to make sure we build a healthy and safe society together. Like an ethical citizen, if you notice anything wrong, irrelevant, or incorrect, please do inform us. Let's make it a better place together.
                </p>
                <a href="tel:+919555955595" className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-colors shrink-0 shadow-sm">
                  <PhoneCall className="w-4 h-4" />
                  Call +91-9555-9555-95
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 space-y-12">
          
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-[#00C853]" />
              <h2 className="text-2xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                By accessing and using the OPTM Healthcare website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-[#00C853]" />
              <h2 className="text-2xl font-bold text-slate-900">2. Medical Disclaimer</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                The content on this website is for informational and educational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
              </p>
              <p>
                Never disregard professional medical advice or delay in seeking it because of something you have read on this website. Reliance on any information provided by OPTM Healthcare, its employees, or others appearing on the site is solely at your own risk.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-6 h-6 text-[#00C853]" />
              <h2 className="text-2xl font-bold text-slate-900">3. AI-Assisted Content</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                Our platform utilizes advanced Artificial Intelligence (AI) to organize, format, and present medical literature and protocols. Because of the vast amount of data processed, minor inaccuracies may occasionally occur. 
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>All specific treatment protocols (like the â‚¹ Initial Assessment) are accurate as per our clinical guidelines, but broader educational content is AI-assisted.</li>
                <li>Users are strictly advised to cross-verify any critical health information.</li>
                <li>OPTM Healthcare holds no liability for actions taken based solely on the educational content of this website.</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <HeartHandshake className="w-6 h-6 text-[#00C853]" />
              <h2 className="text-2xl font-bold text-slate-900">4. Community Responsibility & Reporting</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                We believe in building a safe and reliable healthcare ecosystem. If you encounter any information on this site that seems irrelevant, incorrect, or misleading, we urge you to act as an ethical citizen and report it to us immediately. 
              </p>
              <p className="font-semibold text-slate-800">
                Please contact our dedicated support line at +91-9555-9555-95 to report any discrepancies. Together, we can ensure the highest standard of medical information for everyone.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert className="w-6 h-6 text-[#00C853]" />
              <h2 className="text-2xl font-bold text-slate-900">5. Limitation of Liability</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                In no event shall OPTM Healthcare, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the website.
              </p>
            </div>
          </section>

        </div>

        {/* Footer Contact */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-6 font-medium">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <Link to="/" className="inline-flex items-center justify-center text-[#004D40] hover:text-[#00C853] font-bold underline underline-offset-4 transition-colors">
            Return to Homepage
          </Link>
        </div>

      </div>
    </div>
  );
}


