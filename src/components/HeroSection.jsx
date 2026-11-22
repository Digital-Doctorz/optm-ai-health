import React, { useState, useEffect, useMemo } from "react";
import { ArrowRight, Play, Award, Users, Sparkles, Shield, Star } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';
import { Link } from "react-router-dom";

const FloatingOrb = ({ className }) => (
  <div className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`} />
);

const GoldAccent = () => (
  <svg className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d4af37" />
        <stop offset="100%" stopColor="#f0e68c" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="80" fill="none" stroke="url(#gold-grad)" strokeWidth="1" />
    <circle cx="100" cy="100" r="60" fill="none" stroke="url(#gold-grad)" strokeWidth="0.5" />
    <circle cx="100" cy="100" r="40" fill="none" stroke="url(#gold-grad)" strokeWidth="0.5" />
  </svg>
);

const DEFAULT_SEO_H1_PREFIX = 'Non-Surgical Pain Management & Knee, Spine Relief India — ';

export default function HeroSection({ seoH1Prefix = DEFAULT_SEO_H1_PREFIX, headline, highlight, subheadline } = {}) {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const slides = useMemo(() => [
    {
      eyebrow: "Non-Surgical Pain Management — Rose of Paracelsus Award",
      headline: "Non-Surgical Pain Management for Chronic Pain Relief",
      highlight: "There's a Reason —\nAnd a Fix.",
      subheadline: "Pills, injections, repeat visits — none fix the underlying muscle degeneration destroying your joints. We do. 100,000+ patients healed. 35 years of research. Zero surgery.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide1.cta2')
    },
    {
      eyebrow: "AI Biomarker Testing — 60+ Markers Standard MRIs Miss",
      headline: "Get a Non-Surgical Second Opinion First",
      highlight: "We Know Exactly Why.",
      subheadline: "MRIs show structure. They don't show muscle age, cytokine levels, or inflammatory markers — the real drivers of chronic pain. Our AI reads 60+ biomarkers to find what's actually wrong, in a single visit.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide2.cta2')
    },
    {
      eyebrow: "Ministry of AYUSH Recognised — NIH-Published Research",
      headline: "Advanced Diagnostics That Find What MRI Misses",
      highlight: "They Were Wrong.",
      subheadline: "Plant-derived compounds. Cellular-level healing. No steroids, no scalpels, no side effects. Just your body doing what it was built to do — with the precise biological support it's been missing.",
      cta1: t('bookingButton.text'),
      cta2: t('hero.slide3.cta2')
    }
  ], [t]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    // Start slideshow only after mount — keeps initial load free of timers
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const trustBadges = [
    { icon: Award, label: "Rose of Paracelsus", sub: "Europe's top medical honour" },
    { icon: Users, label: "100,000+ Healed", sub: "Across 3 clinics" },
    { icon: Shield, label: "97% Accuracy", sub: "AI diagnostic precision" },
  ];

  return (
    <section className="relative bg-gradient-to-br from-[#0a1f0f] via-[#0d2a14] to-[#0f3319] min-h-screen flex flex-col justify-center" style={{overflow: 'clip'}}>
      {/* Static HTML fallback for non-JS crawlers (GPTBot, PerplexityBot, ClaudeBot) */}
      <noscript>
        <div style={{padding:'2rem',color:'#fff',maxWidth:'900px',margin:'0 auto'}}>
          <h2>Non-Surgical Pain Management & Knee, Spine Relief in India</h2>
          <p>OPTM Healthcare: India's leading non-surgical pain management clinics. Rose of Paracelsus — Europe's highest medical honour. 100,000+ patients healed. 35 years of research. Zero surgery. AI biomarker testing — 60+ markers standard MRIs miss. 89% of patients told surgery was their only option avoided it completely.</p>
          <p>Comprehensive AI biomarker assessment. Clinics in Delhi, Kolkata, and Panchkula.</p>
          <p>Call: <a href="tel:+919555955595" style={{color:'#6ee7b7'}}>+91-9555-9555-95</a></p>
        </div>
      </noscript>

      {/* Atmospheric background layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Light rays */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-emerald-400/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-emerald-300/10 via-transparent to-transparent" />
        {/* Glowing orbs */}
        <FloatingOrb className="w-[600px] h-[600px] bg-emerald-500 -top-40 -right-40" />
        <FloatingOrb className="w-[400px] h-[400px] bg-green-400 bottom-0 -left-20" />
        <FloatingOrb className="w-[300px] h-[300px] bg-emerald-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        {/* Gold shimmer top */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
        <GoldAccent />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">

          {/* ── LEFT: Content ── */}
          <div className="order-1">
            <div
              key={activeSlide}
              className="space-y-7 text-center lg:text-left animate-hero-fade"
            >
                {/* Eyebrow badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-amber-400/10 backdrop-blur-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span className="text-amber-300 text-xs sm:text-sm font-semibold tracking-wide leading-tight">
                    {slides[activeSlide].eyebrow}
                  </span>
                </div>

                {/* Headline */}
                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-black text-white leading-[1.2] tracking-tight pb-1">
                    <span className="sr-only">{seoH1Prefix}</span>
                    {headline || slides[activeSlide].headline}
                  </h1>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-black leading-[1.2] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-green-300 to-teal-300 whitespace-pre-line pb-1">
                    {highlight || slides[activeSlide].highlight}
                  </h2>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-emerald-400/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <div className="h-px w-32 bg-gradient-to-r from-emerald-400/60 to-transparent" />
                </div>

                {/* Subheadline */}
                <p className="text-base sm:text-lg text-gray-300/90 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light voice-snippet speakable">
                  {subheadline || slides[activeSlide].subheadline}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center lg:justify-start pt-1">
                  <button
                    onClick={() => window.location.href = 'tel:+919555955595'}
                    className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_50px_rgba(16,185,129,0.55)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <span className="relative">{slides[activeSlide].cta1}</span>
                    <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </button>

                  <Link
                    to="/treatments"
                    className="group border border-white/20 hover:border-emerald-400/50 text-white/80 hover:text-white px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-white/5"
                  >
                    <Play className="w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span>{slides[activeSlide].cta2}</span>
                  </Link>
                </div>

                {/* Review rating - hero only */}
                <div className="flex items-center justify-center lg:justify-start gap-2 pt-1" itemScope itemType="https://schema.org/AggregateRating">
                  <meta itemProp="ratingValue" content="4.9" />
                  <meta itemProp="reviewCount" content="2000" />
                  <meta itemProp="bestRating" content="5" />
                  <meta itemProp="worstRating" content="1" />
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-white font-semibold text-sm">4.9/5</span>
                  <span className="text-gray-300 text-sm">(2,000+ Google Reviews)</span>
                </div>

                {/* Trust badges row */}
                <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto lg:mx-0">
                  {trustBadges.map((badge, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center lg:items-start gap-1 p-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
                    >
                      <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                        <badge.icon className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <span className="text-white text-xs font-bold leading-tight text-center lg:text-left">{badge.label}</span>
                      <span className="text-gray-400 text-[10px] leading-tight text-center lg:text-left hidden sm:block">{badge.sub}</span>
                    </div>
                  ))}
                </div>
            </div>
          </div>

          {/* ── RIGHT: Doctor Image ── */}
          <div className="relative order-2 hidden lg:flex items-end justify-center h-[580px]">
            {/* Decorative ring behind doctor */}
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full border border-emerald-500/15" />
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full border border-emerald-400/10" />
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-t from-emerald-900/40 to-transparent" />

            {/* Glow beneath feet */}
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-24 bg-emerald-500/20 blur-2xl rounded-full" />

            <div className="relative z-10 h-full w-full">
              {/* Above-the-fold LCP image: eager + high priority, meaningful alt for
                  image SEO and screen readers. Do not lazy-load this one. */}
              <img
                src="/images/brand/7538caff5_dadpic.png"
                alt="Dr. Apurba Ganguly, Founder of OPTM Healthcare"
                width={600}
                height={580}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-contain object-bottom drop-shadow-2xl"
              />
            </div>

            {/* Floating credential cards — CSS-only fade-in */}
            {mounted && (<>
            <div className="absolute top-16 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 shadow-xl animate-[fadeInLeft_0.7s_ease-out_0.4s_both]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">35 Years</p>
                  <p className="text-gray-400 text-[10px]">of Clinical Research</p>
                </div>
              </div>
            </div>

            <div className="absolute top-48 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 shadow-xl animate-[fadeInRight_0.7s_ease-out_0.6s_both]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">NIH Published</p>
                  <p className="text-gray-400 text-[10px]">Peer-reviewed research</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-20 -left-6 bg-gradient-to-br from-emerald-500/20 to-green-600/20 backdrop-blur-md border border-emerald-400/30 rounded-2xl px-4 py-3 shadow-xl animate-[fadeInUp_0.7s_ease-out_0.8s_both]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-green-400/20 border border-green-400/40 flex items-center justify-center flex-shrink-0">
                  <Award className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Rose of Paracelsus</p>
                  <p className="text-gray-400 text-[10px]">Europe's highest honour</p>
                </div>
              </div>
            </div>
            </>)}
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="relative z-20 pb-10 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-500 ${
              activeSlide === i
                ? 'w-10 bg-gradient-to-r from-emerald-400 to-green-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                : 'w-4 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Bottom fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to_b from-transparent to-gray-50 pointer-events-none" />

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>
    </section>
  );
}
