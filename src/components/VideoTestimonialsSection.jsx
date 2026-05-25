import React, { useState, useEffect, lazy } from "react";
import { motion } from "framer-motion";
import { useLanguage } from '@/components/hooks/useLanguage';

// Lazy load the VideoPlayerModal for performance optimization
const VideoPlayerModal = lazy(() => import('./VideoPlayerModal'));

export default function VideoTestimonialsSection() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [shuffledVideos, setShuffledVideos] = useState([]);

  const handleOpenModal = (videoId) => {
    setSelectedVideoId(videoId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVideoId(null);
  };

  const baseVideoTestimonials = [
    {
      id: "ppkCZRvpgvI",
      title: "Complete Knee Pain Relief Without Surgery - Patient Success Story",
      description: "Real patient shares their inspiring journey from chronic knee pain and limited mobility to complete recovery using OPTM Healthcare's natural, non-surgical treatment protocol. See how AI-powered diagnosis and phytotherapy eliminated years of suffering.",
      uploadDate: "2023-08-15",
      category: "Knee Pain Treatment",
      duration: "3:45",
      patientName: "Verified Patient - Delhi Clinic"
    },
    {
      id: "N6wcH7dAxu0",
      title: "Chronic Back Pain Recovery - Natural Treatment Success at OPTM Healthcare",
      description: "Discover how our evidence-based natural treatment protocol eliminated chronic back pain and restored normal mobility without surgery or harmful medications. Patient testimonial from OPTM Healthcare's Kolkata clinic showcasing the power of biomarker-guided therapy.",
      uploadDate: "2023-07-22",
      category: "Back Pain Treatment",
      duration: "4:12",
      patientName: "Verified Patient - Kolkata Clinic"
    },
    {
      id: "udzLFMiYb4Y",
      title: "Medical Professional's Endorsement - Doctor Reviews OPTM Healthcare Protocol",
      description: "A practicing medical doctor shares their professional opinion on OPTM Healthcare's revolutionary AI-driven, evidence-based treatment approach for chronic pain management. Learn why healthcare professionals trust our scientifically validated protocols.",
      uploadDate: "2023-06-10",
      category: "Medical Professional Review",
      duration: "5:30",
      patientName: "Dr. [Name] - Medical Professional"
    },
    {
      id: "hcDEnkWIn5E",
      title: "Severe Joint Pain Transformation - Patient's Complete Recovery Journey",
      description: "Witness the remarkable recovery journey of a patient who suffered from severe joint pain conditions including arthritis and inflammation. See how OPTM Healthcare's natural phytotherapy protocol restored mobility and eliminated pain permanently.",
      uploadDate: "2023-05-01",
      category: "Joint Pain & Arthritis",
      duration: "4:55",
      patientName: "Verified Patient - Panchkula Clinic"
    },
    {
      id: "7lqhVo2wyB0",
      title: "Patient Success Story: Renu Chabbra's Journey to Pain-Free Living",
      description: "Watch Renu Chabbra share her inspiring personal experience with OPTM Healthcare's revolutionary pain management treatment. Learn how AI-powered biomarker diagnostics and natural phytotherapy protocol helped her overcome chronic pain and regain quality of life without surgery.",
      uploadDate: "2024-03-18",
      category: "Patient Success Story",
      duration: "6:20",
      patientName: "Renu Chabbra - Verified Patient"
    },
    {
      id: "4NmyRp7E-KU",
      title: "From Wheelchair to Walking - Patient's Inspiring Pain-Free Journey",
      description: "A detailed account from a patient who regained complete mobility and quality of life after years of debilitating chronic pain. See how OPTM Healthcare's non-surgical protocol transformed their life, allowing them to walk pain-free again.",
      uploadDate: "2024-02-25",
      category: "Mobility Restoration",
      duration: "7:15",
      patientName: "Verified Patient - Delhi Clinic"
    }
  ];

  useEffect(() => {
    // Function to shuffle an array
    const shuffleArray = (array) => {
      const newArray = [...array]; // Create a shallow copy to avoid modifying the original array
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    };
    setShuffledVideos(shuffleArray(baseVideoTestimonials));
  }, []);

  return (
    <>
      {/* Schema Markup for Video Testimonials */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "itemListElement": baseVideoTestimonials.map((video, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "VideoObject",
              "name": video.title,
              "description": video.description,
              "thumbnailUrl": `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`,
              "uploadDate": video.uploadDate,
              "duration": `PT${video.duration.replace(':', 'M')}S`,
              "embedUrl": `https://www.youtube.com/embed/${video.id}`,
              "contentUrl": `https://www.youtube.com/watch?v=${video.id}`,
              "publisher": {
                "@type": "Organization",
                "name": "OPTM Healthcare",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
                }
              }
            }
          }))
        })}
      </script>

      <React.Suspense fallback={null}>
        <VideoPlayerModal isOpen={isModalOpen} onClose={handleCloseModal} videoId={selectedVideoId} />
      </React.Suspense>
      
      <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12 sm:mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full text-green-800 text-sm font-bold mb-6 will-change-transform"
              >
                {t('testimonials.successStoriesBadge')}
              </motion.div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold mb-6 text-gray-900">
                {t('testimonials.hearDirectlyTitle')}
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                {t('testimonials.testimonialSubtitle')}
              </p>
            </div>

            {/* Optimized Video Carousel */}
            <div 
              className="w-full overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              <div className="flex space-x-6 pb-4">
                {/* Show only original videos once, no duplication */}
                {shuffledVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex-shrink-0 w-80 sm:w-96 group cursor-pointer"
                    onClick={() => handleOpenModal(video.id)}
                  >
                    <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200">
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                          alt={`${video.title} - Patient testimonial`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          decoding="async"
                          width="480"
                          height="360"
                          onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=480&q=80'; }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300" aria-label="Play video">
                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </div>
                        </div>
                        
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded" aria-label={`Video duration: ${video.duration}`}>
                          {video.duration}
                        </div>

                        <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                          {video.category}
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-green-700 transition-colors leading-tight line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm mb-4 line-clamp-3">
                          {video.description}
                        </p>
                        
                        <div className="flex items-center justify-between border-t pt-3">
                          <div className="flex items-center text-green-600 text-sm font-medium">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                            </svg>
                            Verified Patient
                          </div>
                          <div className="text-gray-400 text-xs">
                            {video.uploadDate ? new Date(video.uploadDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' }) : 'Recently added'}
                          </div>
                        </div>

                        <div className="mt-3 text-xs text-gray-500 italic">
                          {video.patientName}
                        </div>
                      </div>
                    </article>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <style>{`
          .scrollbar-hide {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none; /* Firefox */
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Opera*/
          }

          .cursor-grab {
            cursor: grab;
          }
          .cursor-grab:active {
            cursor: grabbing;
          }

          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .line-clamp-3 {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
      </section>
    </>
  );
}