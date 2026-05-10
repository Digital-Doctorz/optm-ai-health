import React, { useState, useEffect, useMemo } from "react";
import { ArrowRight, Play, Award, Users, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import ImageOptimizer from './ImageOptimizer';


// Memoize static SVG component
const NeuralNetwork = React.memo(() => (
    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
            <linearGradient id="neuron-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
            </linearGradient>
        </defs>
        <g>
            <circle cx="100" cy="200" r="3" fill="url(#neuron-gradient)" />
            <circle cx="250" cy="500" r="2" fill="url(#neuron-gradient)" />
            <circle cx="500" cy="100" r="2.5" fill="url(#neuron-gradient)" />
            <circle cx="750" cy="400" r="2" fill="url(#neuron-gradient)" />
            <circle cx="900" cy="700" r="3" fill="url(#neuron-gradient)" />
        </g>
    </svg>
));

NeuralNetwork.displayName = 'NeuralNetwork';

export default function HeroSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const slides = useMemo(() => [
    {
      badge: "🏆 Rose of Paracelsus Winner — Europe's Highest Medical Honour",
      headline: "Still In Pain After Years of Treatment? There's a Reason — And a Fix.",
      subheadline: "Most chronic pain isn't treated. It's managed. Pills, injections, repeat visits — none of them fix the underlying muscle degeneration that's destroying your joints. We do. 100,000+ patients. 35 years of research. Zero surgery.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide1.cta2')
    },
    {
      badge: "🔬 AI Biomarker Testing — 40+ Markers Standard MRIs Miss",
      headline: "Your MRI Is Normal But Your Pain Is a 9/10. We Know Why.",
      subheadline: "MRIs show structure. They don't show muscle age, cytokine levels, or inflammatory markers — the real drivers of chronic pain. Our AI reads 40+ biomarkers to find what's actually wrong, in one visit, for ₹990.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide2.cta2')
    },
    {
      badge: "🌿 Ministry of AYUSH Recognised — NIH-Published Research",
      headline: "89% of Our Patients Were Told Surgery Was Their Only Option. They Were Wrong.",
      subheadline: "Plant-derived compounds. Cellular-level healing. No steroids, no scalpels, no side effects. Just your body doing what it was built to do — with the precise biological support it's been missing.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide3.cta2')
    }
  ], [t]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const trustIndicators = useMemo(() => [
    { icon: Award, text: "Rose of Paracelsus Recipient" },
    { icon: Users, text: "100,000+ Patients Healed" },
    { icon: TrendingUp, text: "97% Diagnostic Accuracy" }
  ], [t]);

  return (
    <div className="relative bg-gray-50 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/80 via-gray-50/80 to-emerald-100/80"></div>
        <NeuralNetwork />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-4 sm:gap-6 lg:gap-8">
          
          {/* Content Section */}
          <div className="w-full z-10 order-1 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.4 }}
                className="space-y-3 sm:space-y-4 lg:space-y-5 text-center lg:text-left"
              >
                <div className="inline-flex items-center px-3 py-1.5 bg-green-100 rounded-full text-green-800 text-xs sm:text-sm font-semibold">
                  {slides[activeSlide].badge}
                </div>

                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-gray-900 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
                    {slides[activeSlide].headline.split(':')[0]}:
                  </span>
                  {' '}{slides[activeSlide].headline.split(':').slice(1).join(':')}
                </h1>
                  
                <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {slides[activeSlide].subheadline}
                </p>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center justify-center lg:justify-start">
                  <button 
                    onClick={() => setIsBookingModalOpen(true)}
                    className="w-full sm:w-auto bg-gradient-to-r from-green-700 to-green-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base hover:from-green-800 hover:to-green-900 transition-all duration-200 shadow-lg flex items-center justify-center group"
                  >
                    <span>{slides[activeSlide].cta1}</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </button>
                  
                  <button 
                    onClick={() => navigate(createPageUrl('treatments'))}
                    className="w-full sm:w-auto border-2 border-green-700 text-green-700 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base hover:bg-green-50 transition-all duration-200 flex items-center justify-center group"
                  >
                    <Play className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span>{slides[activeSlide].cta2}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-gray-700">
                  {trustIndicators.map((indicator, index) => (
                    <div key={index} className="flex items-center group bg-white/60 backdrop-blur-sm rounded-full px-2.5 py-1.5 shadow-sm">
                      <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center mr-1.5 group-hover:bg-green-200 transition-colors flex-shrink-0">
                        <indicator.icon className="w-2.5 h-2.5 text-green-700" />
                      </div>
                      <span className="font-medium leading-tight">{indicator.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Doctor Image - Desktop Only */}
          <div className="relative w-full h-[450px] order-2 lg:order-2 hidden lg:flex items-center justify-center">
            <div className="w-full h-full relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/30 to-emerald-100/30 rounded-3xl"></div>
              
              <ImageOptimizer
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7538caff5_dadpic.png"
                alt="Dr. Apurba Ganguly, Founder of OPTM Healthcare"
                width={600}
                height={600}
                priority={true}
                className="relative z-10 w-full h-full object-contain"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-green-50/20 via-transparent to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="relative pb-6 flex justify-center space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`w-6 h-2 sm:w-8 sm:h-2 rounded-full transition-all ${
              activeSlide === index ? 'bg-green-700' : 'bg-green-200 hover:bg-green-300'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </React.Suspense>
    </div>
  );
}