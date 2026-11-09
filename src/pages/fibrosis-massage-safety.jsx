import { getFaqsForPath } from '@/seo/faq-data';
﻿import React from 'react';
import { CheckCircle, AlertTriangle, Clock, ArrowRight, Activity } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import SEOOptimizer from '@/components/SEOOptimizer';

export default function FibrosisMassageSafety() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  // SEO Schema for an Article/FAQPage
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Is Fibrosis Massage Safe After Surgery? Expert Safety Guide",
    "description": "Learn when it's safe to start fibrosis massage after surgery, the risks of starting too early, and how specialized protocols differ from regular massage.",
    "author": {
      "@type": "Person",
      "name": "Dr. Apurba Ganguly"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OPTM Healthcare",
      "logo": {
        "@type": "ImageObject",
        "url": "https://optmhealthcare.com/images/brand/386566375_image.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://optmhealthcare.com/fibrosis-massage-safety"
    }
  };

  const faqData = [
    {
      question: "Is fibrosis massage safe immediately after surgery?",
      answer: "No. You must typically wait until the incision has fully closed and your surgeon gives clearance, usually 6-8 weeks post-op. Starting too early can reopen wounds or increase infection risk."
    },
    {
      question: "Does fibrosis massage hurt?",
      answer: "It can be uncomfortable as it targets deep scar tissue, but it should not be excruciating. Specialized phyto-therapeutic applications can make the process smoother and less painful."
    },
    {
      question: "Can fibrosis massage break up internal scar tissue?",
      answer: "Yes, specialized manual therapy combined with phyto-molecular agents can effectively soften and remodel internal scar tissue (adhesions) that restricts movement."
    },
    {
      question: "How long after C-section can I start fibrosis massage?",
      answer: "Generally 8-12 weeks after a C-section, once the incision is fully healed and your obstetrician has cleared you for physical therapy. OPTM uses safe phyto-molecular oils that are compatible with breastfeeding and do not enter the bloodstream."
    },
    {
      question: "Can fibrosis massage help with frozen shoulder?",
      answer: "Yes. Frozen shoulder (adhesive capsulitis) is a form of fibrosis affecting the shoulder joint capsule. Targeted fibrosis massage combined with phyto-molecular therapy can break down capsular adhesions and restore shoulder range of motion without surgery."
    },
    {
      question: "What is the difference between fibrosis massage and regular deep tissue massage?",
      answer: "Deep tissue massage targets muscle knots and general tension, while fibrosis massage specifically targets pathological scar tissue and adhesions. Fibrosis massage uses slower, more sustained pressure along with phyto-molecular agents that chemically soften collagen, making it safer and more effective for post-surgical recovery."
    },
    {
      question: "Are there any conditions where fibrosis massage is not recommended?",
      answer: "Yes. Fibrosis massage is contraindicated for active infections, open wounds, deep vein thrombosis (DVT), uncontrolled lymphedema, cancer at the treatment site, and certain autoimmune conditions like active scleroderma. Always consult with a specialist who can assess your individual risk factors."
    },

    // Questions carried in the FAQPage schema for this route (src/seo/faq-data.js).
    ...getFaqsForPath('/fibrosis-massage-safety').map((f) => ({ question: f.question, answer: f.answer })),
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOOptimizer 
        page={{ name: "Is Fibrosis Massage Safe After Surgery?", url: "/fibrosis-massage-safety" }}
        customSchema={pageSchema}
        faqData={faqData}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded-full mb-4">
            Patient Education & Safety
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Fibrosis Massage Safety After Surgery: Healing Without Fluid Retention
          </h1>
          <p className="text-xl text-gray-600">
            When it is safe to start, what happens if you start too early, and why a spa massage after surgery is a bad idea.
          </p>
        </header>

        {/* Quick Answer Box */}
        <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg mb-12">
          <h2 className="text-xl font-bold text-green-900 mb-2">The Short Answer</h2>
          <p className="text-green-800 text-lg leading-relaxed">
            <strong>Yes, but timing is critical.</strong> Fibrosis massage is highly effective for preventing stiffness and chronic pain, but it is generally <strong>unsafe</strong> to apply direct pressure over an incision site until it has fully healed (typically 6-8 weeks). However, <em>surrounding</em> areas can often be treated sooner by a specialist to improve circulation and reduce swelling.
          </p>
        </div>



        {/* Main Content Sections */}
        <div className="prose prose-lg max-w-none text-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Why Do You Need Fibrosis Massage?</h2>
          <p>
            After any surgery—whether it's a knee replacement, C-section, or ligament repair—your body creates collagen fibers to close the wound. This is called <strong>scar tissue</strong>. 
          </p>
          <p>
            While necessary for healing, this tissue is messy and disorganized. It can glue layers of muscle and skin together (adhesions), leading to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-8">
            <li>Restricted range of motion</li>
            <li>Chronic pain or "pulling" sensations</li>
            <li>Trapped nerves (numbness or tingling)</li>
            <li>Muscle weakness due to inhibition</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Safety Timeline: When to Start</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8 not-prose">
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <div className="flex items-center mb-3">
                <Clock className="w-6 h-6 text-red-600 mr-2" />
                <h3 className="font-bold text-red-900">Weeks 0-4</h3>
              </div>
              <p className="text-sm text-red-800">
                <strong>High Risk.</strong> Do not massage the incision. Focus on gentle movement and reducing swelling (lymphatic drainage) only if approved by your surgeon.
              </p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
              <div className="flex items-center mb-3">
                <Activity className="w-6 h-6 text-yellow-600 mr-2" />
                <h3 className="font-bold text-yellow-900">Weeks 4-8</h3>
              </div>
              <p className="text-sm text-yellow-800">
                <strong>Caution.</strong> Once incisions close (scabs fall off), gentle mobilization of surrounding tissue usually begins. Direct pressure on the scar is still avoided.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="flex items-center mb-3">
                <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                <h3 className="font-bold text-green-900">Week 8+</h3>
              </div>
              <p className="text-sm text-green-800">
                <strong>Safe Zone.</strong> Aggressive remodeling therapy (fibrosis massage) typically begins to break down adhesions and restore elasticity.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Risks of "DIY" or Non-Medical Massage</h2>
          <p>
            Not all massage is the same. Going to a standard spa for post-surgical fibrosis can be dangerous. An untrained therapist might:
          </p>
          <div className="bg-red-50 p-6 rounded-lg mb-8 not-prose">
            <ul className="space-y-3">
              <li className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-red-800"><strong>Reopen wounds:</strong> Applying too much tension to a fresh scar can cause dehiscence (reopening).</span>
              </li>
              <li className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-red-800"><strong>Increase inflammation:</strong> Aggressive rubbing can trigger a new inflammatory response, leading to <em>more</em> scar tissue.</span>
              </li>
              <li className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-red-800"><strong>Dislodge clots:</strong> In the weeks following surgery, deep pressure increases the risk of moving a blood clot (DVT).</span>
              </li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">The OPTM Safety Protocol</h2>
          <p>
            We do not just scrape scar. Plant oils go through the skin and soften the collagen chemically. Then the hands work. Less force. Less pain. Safer than Graston-style scraping on a surgical scar.
          </p>
          <p>
            We still wait for the incision to close. Chemistry does not make week two safe.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Who Needs Fibrosis Massage?</h2>
          <p>
            Fibrosis massage is beneficial for anyone recovering from surgery or injury who has developed adhesions, restricted movement, or chronic pulling sensations. Common scenarios include:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-8">
            <li><strong>Knee replacement or ACL repair</strong> — scar tissue restricting full extension or flexion of the knee joint, often leading to chronic pain and limping.</li>
            <li><strong>C-section or abdominal surgery</strong> — internal adhesions causing discomfort, bloating, or pulling sensations with movement.</li>
            <li><strong>Rotator cuff or shoulder surgery</strong> — frozen shoulder symptoms caused by fibrotic tissue limiting range of motion.</li>
            <li><strong>Spinal surgery (laminectomy, fusion)</strong> — epidural fibrosis and nerve root tethering causing persistent back or leg pain.</li>
            <li><strong>Sports injuries</strong> — repetitive strain injuries where muscle fibrosis develops from chronic micro-trauma rather than a single surgical event.</li>
            <li><strong>Burn scars</strong> — hypertrophic scarring that restricts movement and causes cosmetic concern.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Signs of Healthy vs. Problematic Scar Healing</h2>
          <p>
            Not all scar tissue heals the same way. Knowing the difference between normal healing and problematic fibrosis can help you decide when to seek professional intervention:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8 not-prose">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h3 className="font-bold text-green-900 mb-3 text-lg">Healthy Healing</h3>
              <ul className="space-y-2 text-sm text-green-800">
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" /> Scar fades and softens over time (6-12 months)</li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" /> Full range of motion returns gradually</li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" /> No persistent pulling or tugging sensation</li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" /> Pain decreases steadily week over week</li>
                <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" /> No numbness or tingling around scar area</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h3 className="font-bold text-red-900 mb-3 text-lg">Problematic Scarring</h3>
              <ul className="space-y-2 text-sm text-red-800">
                <li className="flex items-start"><AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" /> Scar remains thick, raised, or red beyond 6 months</li>
                <li className="flex items-start"><AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" /> Movement remains restricted or worsens over time</li>
                <li className="flex items-start"><AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" /> Persistent sharp pain or pulling sensation with activity</li>
                <li className="flex items-start"><AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" /> Numbness, tingling, or burning near the incision site</li>
                <li className="flex items-start"><AlertTriangle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" /> Visible dimpling or tethering of skin when moving</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Types of Fibrosis: Superficial vs. Deep</h2>
          <p>
            Fibrosis can affect different tissue layers, and each type requires a different approach. <strong>Superficial fibrosis</strong> involves the skin and subcutaneous layers — easily accessible but often more visible. <strong>Deep fibrosis</strong> affects muscle, fascia, and even organ surfaces, requiring specialized techniques to access safely.
          </p>
          <p>
            The OPTM Phyto-Molecular protocol is uniquely effective for deep fibrosis because the plant-based active compounds penetrate through multiple tissue layers, reaching adhesions that manual massage alone cannot access. This is particularly important for conditions like frozen shoulder, where deep capsular fibrosis is the primary driver of restricted movement.
          </p>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 border-t border-gray-200 pt-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Common Questions About Fibrosis Safety</h2>
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-start">
                  <span className="text-green-600 mr-2">Q.</span>
                  {faq.question}
                </h3>
                <p className="text-gray-700 pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">If the Scar Still Pulls, Don't Guess the Timeline</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            We will tell you whether you are in the high-risk window, the caution window, or the safe zone — and what to do in each.
          </p>
          <button
            onClick={() => window.location.href = 'tel:+919555955595'}
            className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg inline-flex items-center"
          >
            Check My Fibrosis Safety
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </article>

      <AppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}

