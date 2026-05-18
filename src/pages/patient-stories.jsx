import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Quote, Play, Phone } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';
import VideoPlayerModal from '../components/VideoPlayerModal';
import { SEOPageOptimizer } from '../components/SEOHelpers';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Patient Stories – OPTM Healthcare",
  "description": "Real patient testimonials from OPTM Healthcare. Watch video stories of patients who avoided surgery and found lasting relief through our non-surgical protocols.",
  "about": { "@type": "MedicalOrganization", "name": "OPTM Healthcare" }
};

const stories = [
  { id: "ppkCZRvpgvI", name: "Mrs. Sharma", age: "58", location: "Delhi", condition: "Knee Osteoarthritis", category: "knee", quote: "I was scheduled for knee replacement. After 3 months at OPTM I climbed a flight of stairs without pain for the first time in 6 years." },
  { id: "N6wcH7dAxu0", name: "Mr. Banerjee", age: "62", location: "Kolkata", condition: "Degenerative Disc Disease", category: "back", quote: "10 years of back pain. 4 specialists told me surgery was inevitable. OPTM's protocol gave me my life back in 14 weeks." },
  { id: "udzLFMiYb4Y", name: "Dr. Kumar", age: "45", location: "Panchkula", condition: "Frozen Shoulder", category: "shoulder", quote: "As a doctor myself I was sceptical. The biomarker approach changed my perspective entirely. Full range of motion restored." },
  { id: "hcDEnkWIn5E", name: "Mrs. Patel", age: "55", location: "Delhi", condition: "Knee Cartilage Damage", category: "knee", quote: "Grade 3 cartilage damage. Was told I needed microfracture surgery. I'm now pain-free and back to yoga." },
  { id: "7lqhVo2wyB0", name: "Renu Chhabra", age: "50", location: "Kolkata", condition: "Sciatica", category: "back", quote: "The radiating leg pain was unbearable. Within 6 weeks of starting phyto-molecular therapy the nerve pain had gone completely." },
  { id: "4NmyRp7E-KU", name: "Mr. Singh", age: "67", location: "Panchkula", condition: "Knee Osteoarthritis", category: "knee", quote: "Both knees Grade 3. Surgeons at three different hospitals said I needed bilateral replacement. Not anymore." },
];

const filters = [
  { key: "all", label: "All Stories" },
  { key: "knee", label: "Knee Pain" },
  { key: "back", label: "Back & Spine" },
  { key: "shoulder", label: "Shoulder" },
];

export default function PatientStoriesPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredStories = activeFilter === "all" ? stories : stories.filter(s => s.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <SEOPageOptimizer
        title="Patient Stories — Real People, Real Results | OPTM Healthcare"
        description="Watch real patient video testimonials from OPTM Healthcare. 50,000+ patients who avoided surgery, reversed osteoarthritis, and found lasting pain relief. Delhi, Kolkata, Panchkula, Mohali."
        keywords="OPTM patient stories, knee replacement avoided, back pain recovery, patient testimonials India, non-surgical recovery stories"
        schemaData={schema}
      />
      <BreadcrumbSchema breadcrumbs={[{ name: "Patient Stories", url: "/patient-stories" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-current" /> Real Patients · Real Results
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              They Were Told to "Learn to Live With It."
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mt-2">They Didn't.</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Watch real patients in their own words. These aren't polished ads — they're honest accounts of years of pain, failed treatments, and what finally worked.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map(f => (
                <button key={f.key} onClick={() => setActiveFilter(f.key)}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${activeFilter === f.key ? 'bg-green-500 text-white shadow-lg' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story, i) => (
              <motion.div key={story.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group cursor-pointer"
                onClick={() => { setSelectedVideoId(story.id); setIsVideoModalOpen(true); }}>
                <div className="relative aspect-video overflow-hidden">
                  <img src={`https://img.youtube.com/vi/${story.id}/hqdefault.jpg`} alt={`${story.name} patient story`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=480&q=80'; }} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all flex items-center justify-center">
                    <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current text-yellow-400" />)}
                  </div>
                  <Quote className="w-6 h-6 text-green-200 mb-2" />
                  <p className="text-gray-700 italic text-sm mb-4 line-clamp-3">"{story.quote}"</p>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-bold text-gray-900">{story.name}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-full text-gray-600">Age {story.age} · {story.location}</span>
                      <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full">{story.condition}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Links */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-4">Conditions featured in these stories</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[["/knee-pain", "Knee Pain"], ["/knee-osteoarthritis", "Knee OA"], ["/non-surgical-treatments", "Non-Surgical Treatments"], ["/regenerative-medicine", "Regenerative Medicine"], ["/PatientStories", "Full Video Library"]].map(([href, label]) => (
              <Link key={href} to={href} className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium hover:bg-green-100 border border-green-200 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Their Story Could Be Yours Next.</h2>
          <p className="text-green-100 mb-8 text-lg">Every one of these patients started with a ₹990 assessment. Most had given up hope. You don't have to.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsBookingModalOpen(true)} className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl">
              Book My ₹990 Assessment
            </button>
            <a href="tel:+919555955595" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <VideoPlayerModal isOpen={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)} videoId={selectedVideoId} />
    </div>
  );
}