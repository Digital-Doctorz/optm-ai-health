import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../components/hooks/useLanguage';
import AppointmentModal from '../components/AppointmentModal';

export default function PatientStories() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    document.title = t('patientStories.metaTitle') || "Patient Success Stories - OPTM Healthcare";const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('patientStories.metaDescription') || "Real patient testimonials and success stories from OPTM Healthcare");
    }
  }, [t]);


  const successStories = [
    {
      id: "ppkCZRvpgvI",
      name: "Sri Sunil Shastri",
      age: "65",
      location: "Delhi",
      condition: "Knee Pain",
      result: t('patientStories.result'),
      category: "knee",
      quote: "Within 15 days, I felt five years younger. His therapy is nothing short of a blessing for those living with chronic pain."
    },
    {
      id: "N6wcH7dAxu0",
      name: "Mr. Avash Saksaria",
      age: "60",
      location: "Kolkata",
      condition: "Rheumatoid Arthritis",
      result: t('patientStories.result'),
      category: "knee",
      quote: "It reversed my Rheumatoid Arthritis completely. Ten years since the treatment and I've never had a relapse."
    },
    {
      id: "udzLFMiYb4Y",
      name: "Press Conference Patient",
      age: "55",
      location: "OPTM Clinic",
      condition: "Chronic Pain",
      result: t('patientStories.result'),
      category: "back",
      quote: "Watch the press conference where patients share their incredible recovery journeys with OPTM's natural treatment."
    },
    {
      id: "hcDEnkWIn5E",
      name: "Susama Paul",
      age: "56",
      location: "Kolkata",
      condition: "Osteoarthritis",
      result: t('patientStories.result'),
      category: "knee",
      quote: "I was diagnosed with severe osteoarthritis. OPTM's non-surgical treatment helped me recover and get back to my normal life."
    },
    {
      id: "7lqhVo2wyB0",
      name: "Ms. Reenu",
      age: "50",
      location: "Delhi",
      condition: "Joint Pain & Knee Osteoarthritis",
      result: t('patientStories.result'),
      category: "knee",
      quote: "The joint pain and osteoarthritis were making daily tasks impossible. OPTM changed everything for me and restored my mobility."
    },
    {
      id: "4NmyRp7E-KU",
      name: "Ms. Ruchi",
      age: "45",
      location: "Delhi",
      condition: "Muscle Pain & Dystrophy",
      result: t('patientStories.result'),
      category: "back",
      quote: "Living with muscle pain and dystrophy was a constant struggle. Finding OPTM gave me a new lease on life."
    }
  ];

  const filteredStories = activeFilter === 'all' 
    ? successStories 
    : successStories.filter(story => story.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6"
            >
              <Star className="w-5 h-5 mr-2" />
              {t('testimonials.successStoriesBadge')}
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Patient Success Stories — Pain Relief
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Read real patients — in their own words — describe what years of pain, failed treatments, and nearly giving up felt like. And then what happened when they found us. Warning: these are not polished ads. They're real stories.
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { key: 'all', label: t('patientStories.filterAll') },
                { key: 'knee', label: t('patientStories.filterKnee') },
                { key: 'back', label: t('patientStories.filterBack') },
                { key: 'shoulder', label: t('patientStories.filterShoulder') }
              ].map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    activeFilter === filter.key
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Success Stories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200 group flex flex-col"
              >
                {/* Video Container */}
                <div className="relative pt-[56.25%] bg-gray-900 w-full">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${story.id}?rel=0`}
                    title={`${story.name} - OPTM Healthcare Patient Testimonial`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>

                {/* Story Details */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-green-200 mb-3" />
                  <p className="text-gray-700 italic mb-4 flex-1">
                    "{story.quote}"
                  </p>

                  <div className="border-t border-gray-200 pt-4 mt-auto">
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{story.name}</h3>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                      <span className="bg-gray-100 px-3 py-1 rounded-full">
                        {t('patientStories.age')}: {story.age}
                      </span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        {story.condition}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-green-700 via-emerald-700 to-green-700 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full transform translate-x-32 -translate-y-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full transform -translate-x-24 translate-y-24"></div>
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Their Story Could Be Yours Next.
                </h2>
                <p className="text-green-100 mb-8 text-lg max-w-2xl mx-auto">
                  Every person in these stories came to us frustrated, exhausted, and out of options. Most had tried physio, injections, and multiple consultations. For ₹990, they finally got their answer. You can too.
                </p>

                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  Book My ₹990 Assessment — Start My Story
                </button>
                <p className="text-green-200 text-sm mt-3">AI Diagnosis + Expert Consult + Personalised Report</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
    </div>
  );
}