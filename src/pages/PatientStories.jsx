import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Play } from 'lucide-react';
import { useLanguage } from '../components/hooks/useLanguage';
import AppointmentModal from '../components/AppointmentModal';
import VideoPlayerModal from '../components/VideoPlayerModal';

export default function PatientStories() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    document.title = t('patientStories.metaTitle') || "Patient Success Stories - OPTM Healthcare";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('patientStories.metaDescription') || "Real patient testimonials and success stories from OPTM Healthcare");
    }
  }, [t]);

  const handleOpenVideo = (videoId) => {
    setSelectedVideoId(videoId);
    setIsVideoModalOpen(true);
  };

  const successStories = [
    {
      id: "ppkCZRvpgvI",
      name: "Mrs. Sharma",
      age: "58",
      location: "Delhi",
      condition: t('patientStories.filterKnee'),
      result: t('patientStories.result'),
      category: "knee",
      quote: "I avoided knee replacement surgery thanks to OPTM Healthcare. Within 3 months, I was pain-free and walking normally!"
    },
    {
      id: "N6wcH7dAxu0",
      name: "Mr. Banerjee",
      age: "62",
      location: "Kolkata",
      condition: t('patientStories.filterBack'),
      result: t('patientStories.result'),
      category: "back",
      quote: "After suffering from chronic back pain for 10 years, OPTM's natural treatment gave me my life back without surgery."
    },
    {
      id: "udzLFMiYb4Y",
      name: "Dr. Kumar",
      age: "45",
      location: "Panchkula",
      condition: t('patientStories.filterShoulder'),
      result: t('patientStories.result'),
      category: "shoulder",
      quote: "As a medical professional myself, I was impressed by OPTM's scientific approach. Their AI diagnosis revealed what MRIs missed."
    },
    {
      id: "hcDEnkWIn5E",
      name: "Mrs. Patel",
      age: "55",
      location: "Delhi",
      condition: t('patientStories.filterKnee'),
      result: t('patientStories.result'),
      category: "knee",
      quote: "Grade 4 osteoarthritis reversed naturally. I can now walk without pain after just 6 weeks of treatment."
    },
    {
      id: "7lqhVo2wyB0",
      name: "Renu Chabbra",
      age: "50",
      location: "Kolkata",
      condition: t('patientStories.filterBack'),
      result: t('patientStories.result'),
      category: "back",
      quote: "OPTM Healthcare's personalized phytotherapy protocol eliminated my chronic pain completely. Life-changing experience!"
    },
    {
      id: "4NmyRp7E-KU",
      name: "Mr. Singh",
      age: "67",
      location: "Panchkula",
      condition: t('patientStories.filterKnee'),
      result: t('patientStories.result'),
      category: "knee",
      quote: "From wheelchair to walking pain-free in 12 weeks. OPTM's natural approach works when everything else fails."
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
              {t('patientStories.title')}
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {t('patientStories.subtitle')}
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
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200 group cursor-pointer"
                onClick={() => handleOpenVideo(story.id)}
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${story.id}/hqdefault.jpg`}
                    alt={`${story.name} - Patient success story`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=480&q=80'; }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </div>
                  </div>
                </div>

                {/* Story Details */}
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-green-200 mb-3" />
                  <p className="text-gray-700 italic mb-4 line-clamp-3">
                    "{story.quote}"
                  </p>

                  <div className="border-t border-gray-200 pt-4">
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

                  <button className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center">
                    <Play className="w-5 h-5 mr-2" />
                    {t('patientStories.watchVideo')}
                  </button>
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
                  {t('hero.slide1.cta1')}
                </h2>
                <p className="text-green-100 mb-8 text-lg max-w-2xl mx-auto">
                  {t('patientStories.subtitle')}
                </p>

                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  {t('bookingButton.text')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
        <VideoPlayerModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          videoId={selectedVideoId}
        />
      </React.Suspense>
    </div>
  );
}