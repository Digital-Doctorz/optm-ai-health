import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Phone, Menu, ChevronDown, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { toCanonicalPath } from './seo/constants';
import { LanguageProvider, useLanguage } from './components/hooks/useLanguage';
import { motion, AnimatePresence } from "framer-motion";
import EEATFooterSection from './components/EEATFooterSection';

const LanguageSelector = React.lazy(() => import('./components/LanguageSelector'));
const ApolloTracker = React.lazy(() => import('./components/ApolloTracker'));
const AppointmentModal = React.lazy(() => import('./components/AppointmentModal'));
const FloatingReviews = React.lazy(() => import('./components/FloatingReviews'));
const MetaTagsManager = React.lazy(() => import('./components/MetaTagsManager'));
const StaticGEOSchema = React.lazy(() => import('./components/StaticGEOSchema'));
const NoScriptSEO = React.lazy(() => import('./components/NoScriptSEO'));
const MedicalBusinessSchema = React.lazy(() => import('./components/MedicalBusinessSchema'));
const FloatingWhatsAppButton = React.lazy(() => import('./components/FloatingWhatsAppButton'));
const ResourceHints = React.lazy(() => import('./components/ResourceHints'));
const StickyMobileCTA = React.lazy(() => import('./components/StickyMobileCTA'));
import { VoiceSearchPortalContext } from './components/SpeakableSchema';

const BookingButton = ({ className = "", variant = "default", onClick }) => {
  const { t } = useLanguage();

  if (variant === "floating") {
    return (
      <button
        onClick={onClick}
        className="bg-gradient-to-r from-green-600 to-green-700 text-white p-2.5 sm:p-3 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse flex items-center justify-center will-change-transform gpu-accelerated"
        aria-label={t('bookingButton.text')}>
        <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-r from-green-700 to-green-800 text-white px-6 py-2 rounded-full font-semibold hover:from-green-800 hover:to-green-900 transition-all duration-300 transform hover:scale-105 shadow-lg will-change-transform gpu-accelerated ${className}`}>
      {t('bookingButton.text')}
    </button>
  );
};

const LayoutContent = ({ children, currentPageName }) => {
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // 'conditions', 'science', 'locations', or null
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [voiceSearchSlots, setVoiceSearchSlots] = useState({
    schemaSlot: null,
    sectionSlot: null
  });
  const timeoutRef = React.useRef(null);

  const setSchemaSlot = useCallback((node) => {
    setVoiceSearchSlots((current) =>
      current.schemaSlot === node
        ? current
        : { ...current, schemaSlot: node }
    );
  }, []);

  const setSectionSlot = useCallback((node) => {
    setVoiceSearchSlots((current) =>
      current.sectionSlot === node
        ? current
        : { ...current, sectionSlot: node }
    );
  }, []);

  const handleOpenMenu = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleCloseMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  const { pathname } = useLocation();
  const currentPath = pathname.toLowerCase();
  
  // Detect active city based on current URL path
  let activeCity = "delhi"; // default to delhi
  if (currentPath.includes("kolkata")) {
    activeCity = "kolkata";
  } else if (currentPath.includes("panchkula")) {
    activeCity = "panchkula";
  }

  // Get active route dynamically to match active location context
  const getActiveRoute = useMemo(() => (basePath) => {
    if (activeCity === "kolkata") {
      if (basePath === "slipped-disc") return "/best-slipped-disc-treatment";
      if (basePath === "back-pain") return "/chronic-back-pain-treatment";
      if (basePath === "osteoarthritis") return "/osteoarthritis-clinic";
      if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy";
      if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy";
      if (basePath === "fibrosis") return "/fibrosis-massage";
      if (basePath === "pcos") return "/pcos-natural-treatment";
      if (basePath === "incontinence") return "/urinary-incontinence-clinic";
      if (basePath === "varicose") return "/varicose-vein-relief";
      if (basePath === "ankle-heel-spur") return "/clinic-for-ankle-heel-spur";
      if (basePath === "sciatica") return "/sciatica-treatment";
    } else if (activeCity === "panchkula") {
      if (basePath === "slipped-disc") return "/best-slipped-disc-treatment";
      if (basePath === "back-pain") return "/chronic-back-pain-treatment";
      if (basePath === "osteoarthritis") return "/osteoarthritis-clinic";
      if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy";
      if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy";
      if (basePath === "sciatica") return "/sciatica-treatment";
      if (basePath === "ankle-heel-spur") return "/clinic-for-ankle-heel-spur";
      if (basePath === "fibrosis") return "/fibrosis-massage";
      if (basePath === "pcos") return "/pcos-natural-treatment";
      if (basePath === "incontinence") return "/urinary-incontinence-clinic";
      if (basePath === "varicose") return "/varicose-vein-relief";
    }
    
    // Default to Delhi
    if (basePath === "slipped-disc") return "/best-slipped-disc-treatment";
    if (basePath === "back-pain") return "/chronic-back-pain-treatment";
    if (basePath === "osteoarthritis") return "/osteoarthritis-clinic";
    if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy";
    if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy";
    if (basePath === "fibrosis") return "/fibrosis-massage";
    if (basePath === "ankle-heel-spur") return "/clinic-for-ankle-heel-spur";
    if (basePath === "pcos") return "/pcos-natural-treatment";
    if (basePath === "incontinence") return "/urinary-incontinence-clinic";
    if (basePath === "varicose") return "/varicose-vein-relief";
    if (basePath === "sciatica") return "/sciatica-treatment";
    
    return "/";
  }, [activeCity]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false); // close mobile menu on navigation
  }, [pathname]);

  const locations = [
    { name: t('nav.delhiClinic'), href: "/delhi" },
    { name: t('nav.kolkataClinic'), href: "/kolkata" },
    { name: t('nav.panchkulaClinic'), href: "/panchkula" },
  ];
  const cityHubs = [
    { name: t('nav.delhi'), href: "/delhi" },
    { name: t('nav.kolkata'), href: "/kolkata" },
    { name: t('nav.panchkula'), href: "/panchkula" },
  ];

  const navCategories = useMemo(() => [
    {
      title: t('footer.spineBackTitle'),
      items: [
        { name: t('footer.slippedDisc'), href: getActiveRoute("slipped-disc") },
        { name: t('footer.chronicBackPain'), href: getActiveRoute("back-pain") },
        { name: t('footer.sciatica'), href: getActiveRoute("sciatica") },
        { name: t('footer.degenerativeDisc'), href: "/degenerative-disc-disease" },
        { name: t('footer.cervicalSpondylosis'), href: "/cervical-spondylosis" },
        { name: t('footer.spinePain'), href: "/spine-pain-treatment" }
      ]
    },
    {
      title: t('footer.jointMuscleTitle'),
      items: [
        { name: t('footer.osteoarthritisClinic'), href: getActiveRoute("osteoarthritis") },
        { name: t('footer.kneeJointDegeneration'), href: getActiveRoute("knee-joint") },
        { name: t('footer.frozenShoulderTherapy'), href: getActiveRoute("frozen-shoulder") },
        { name: t('footer.ankleHeelSpur'), href: getActiveRoute("ankle-heel-spur") },
        { name: t('footer.muscleJointConnection'), href: "/muscle-joint-connection-osteoarthritis" }
      ]
    },
    {
      title: t('footer.specializedCareTitle'),
      items: [
        { name: t('footer.fibrosisMassage'), href: getActiveRoute("fibrosis") },
        { name: t('footer.pcosNaturalTreatment'), href: getActiveRoute("pcos") },
        { name: t('footer.urinaryIncontinence'), href: getActiveRoute("incontinence") },
        { name: t('footer.varicoseVeinRelief'), href: getActiveRoute("varicose") },
        { name: t('footer.chronicPainRelief'), href: "/chronic-pain-treatment" },
        { name: t('footer.naturalPainRelief'), href: "/natural-pain-relief" },
        { name: t('footer.fibrosisTherapy'), href: "/fibrosis-therapy" }
      ]
    },
    {
      title: t('footer.kneePainHubTitle'),
      items: [
        { name: t('footer.kneePainOverview'), href: "/knee-pain" },
        { name: t('footer.nonSurgicalGuide'), href: "/non-surgical-knee-guide" },
        { name: t('footer.kneeOsteoarthritis'), href: "/knee-osteoarthritis" },
        { name: t('footer.oaNaturalTreatment'), href: "/knee-oa-natural-treatment" },
        { name: t('footer.cartilageRegeneration'), href: "/cartilage-regeneration-knee" },
        { name: t('footer.avoidKneeReplacement'), href: "/avoid-knee-replacement" },
        { name: "Knee Pain Delhi Clinic", href: "/knee-pain-treatment" },
        { name: "Phytotherapy for Knee", href: "/phytotherapy-knee-pain" },
        { name: "Knee Bursitis", href: "/knee-bursitis" },
        { name: "Knee Tendonitis", href: "/knee-tendonitis" },
        { name: "Cartilage Damage", href: "/knee-cartilage-damage" },
        { name: "Knee Cartilage Repair", href: "/knee-cartilage-repair" },
        { name: "Knee OA Reversal", href: "/knee-oa-reversal" },
        { name: t('nav.kolkataOsteoarthritisClinic'), href: "/kolkata-osteoarthritis-clinic" }
      ]
    }
  ], [t, getActiveRoute]);

  const sciencePages = [
    { name: t('conditions.bioMusculoIndex'), href: "/bio-musculo-index" },
    { name: t('conditions.aiDiagnosis'), href: "/ai-powered-diagnosis" },
    { name: t('conditions.phytotherapy'), href: "/advanced-phytotherapy" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <React.Suspense fallback={null}>
        <StaticGEOSchema />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <NoScriptSEO />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <MedicalBusinessSchema location="all" />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <MetaTagsManager />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <ApolloTracker />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <ResourceHints />
      </React.Suspense>

      {/* Navigation — Two-tier desktop, hamburger mobile */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-[200] shadow-sm isolate" role="navigation" aria-label={t('header.mainNavigation')}>

        {/* ── TOP BAR: Logo | Language | Phone | Book CTA ── */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">

              {/* Logo */}
              <Link to="/" aria-label={t('header.homeLinkAltText')} className="flex items-center gap-3 flex-shrink-0">
                <img
                  src="/images/brand/386566375_image.png"
                  alt={t('header.logoAltText')}
                  className="h-9 w-auto"
                  width="120" height="40"
                  loading="eager" decoding="async"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="hidden sm:block">
                  <span className="font-bold text-base text-gray-900 leading-tight block">OPTM Health Care</span>
                  <span className="text-xs text-green-600 font-medium leading-tight">{t('footer.tagline')}</span>
                </div>
              </Link>

              {/* Right actions */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Language — desktop only in top bar */}
                <div className="hidden lg:block">
                  <React.Suspense fallback={<div className="w-20 h-8 bg-gray-100 rounded-lg animate-pulse" />}>
                    <LanguageSelector />
                  </React.Suspense>
                </div>

                {/* Phone — lg+ */}
                <a href="tel:+919555955595"
                  className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 bg-green-50 hover:bg-green-100 px-3 py-2 rounded-lg transition-colors whitespace-nowrap border border-green-200">
                  <Phone className="w-3.5 h-3.5" />
                  +91-9555-9555-95
                </a>

                {/* Book CTA — desktop */}
                <button
                  onClick={() => window.location.href = 'tel:+919555955595'}
                  className="hidden lg:inline-flex items-center bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-md whitespace-nowrap">
                  {t('nav.bookOffer')}
                </button>

                {/* Mobile controls */}
                <div className="flex lg:hidden items-center gap-2">
                  <React.Suspense fallback={null}>
                    <LanguageSelector />
                  </React.Suspense>
                  <button
                    onClick={() => window.location.href = 'tel:+919555955595'}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap transition-colors">
                    {t('nav.book1800')}
                  </button>
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-gray-600 hover:text-green-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? t('header.closeMenu') : t('header.openMenu')}>
                    {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR: Nav links — desktop only ── */}
        <div className="hidden lg:block bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 h-11">

              {/* Conditions Dropdown (Mega Menu) */}
              <div className="relative flex items-center h-full" onMouseEnter={() => handleOpenMenu('conditions')} onMouseLeave={handleCloseMenu}>
                <button
                  onClick={() => setActiveMenu(activeMenu === 'conditions' ? null : 'conditions')}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${activeMenu === 'conditions' ? 'text-green-700 bg-green-50' : 'text-gray-700 hover:text-green-700 hover:bg-white'}`}
                  aria-expanded={activeMenu === 'conditions'}>
                  {t('nav.conditions')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'conditions' ? 'rotate-180' : ''}`} />
                </button>
                {activeMenu === 'conditions' && (
                  <div className="absolute top-full left-0 mt-1 w-[900px] bg-white rounded-xl shadow-2xl ring-1 ring-black/5 z-[70] p-5">
                    <div className="grid grid-cols-4 gap-8">
                      {navCategories.map((category, idx) => (
                        <div key={idx}>
                          <h3 className="text-xs font-bold uppercase tracking-widest text-green-600 mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                            {category.title}
                          </h3>
                          <ul className="space-y-1">
                            {category.items.map((c) => (
                              <li key={c.href}>
                                <Link to={toCanonicalPath(c.href)} onClick={() => setActiveMenu(null)}
                                  className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                                  {c.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Our Science Dropdown */}
              <div className="relative flex items-center h-full" onMouseEnter={() => handleOpenMenu('science')} onMouseLeave={handleCloseMenu}>
                <button
                  onClick={() => setActiveMenu(activeMenu === 'science' ? null : 'science')}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${activeMenu === 'science' ? 'text-green-700 bg-green-50' : 'text-gray-700 hover:text-green-700 hover:bg-white'}`}
                  aria-expanded={activeMenu === 'science'}>
                  {t('nav.ourScience')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'science' ? 'rotate-180' : ''}`} />
                </button>
                {activeMenu === 'science' && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-2xl ring-1 ring-black/5 z-[70] p-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-green-600 mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      {t('nav.coreScience')}
                    </h3>
                    <ul className="space-y-1">
                      {sciencePages.map((p) => (
                        <li key={p.href}>
                          <Link to={toCanonicalPath(p.href)} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link to={toCanonicalPath("/treatments")} onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.allTreatments')}</Link>
              <Link to={toCanonicalPath("/our-process")} onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.process')}</Link>
              <Link to={toCanonicalPath("/patient-stories")} onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.successStories')}</Link>
              <Link to={toCanonicalPath("/about-us")} onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.aboutUs')}</Link>
              <Link to={toCanonicalPath("/blog")} onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.blog')}</Link>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Our Clinics Dropdown — right side of nav bar */}
              <div className="relative flex items-center h-full" onMouseEnter={() => handleOpenMenu('locations')} onMouseLeave={handleCloseMenu}>
                <button
                  onClick={() => setActiveMenu(activeMenu === 'locations' ? null : 'locations')}
                  className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shadow-sm"
                  aria-expanded={activeMenu === 'locations'}>
                  {t('nav.ourClinics')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'locations' ? 'rotate-180' : ''}`} />
                </button>
                {activeMenu === 'locations' && (
                  <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-xl shadow-2xl ring-1 ring-black/5 z-[70] p-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-green-600 mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      {t('nav.clinicLocations')}
                    </h3>
                    <ul className="space-y-1">
                      {locations.map((loc) => (
                        <li key={loc.href}>
                          <Link to={toCanonicalPath(loc.href)} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                            {loc.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-4 mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                      City Hubs
                    </h4>
                    <ul className="space-y-1">
                      {cityHubs.map((hub) => (
                        <li key={hub.href}>
                          <Link to={toCanonicalPath(hub.href)} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-lg transition-colors">
                            {hub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

      </nav>

      {/* ── MOBILE MENU — rendered outside <nav> to avoid stacking context issues ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="lg:hidden fixed inset-0 bg-black/40 z-[250]"
              onClick={() => setIsMenuOpen(false)}
            />
            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden fixed top-14 left-0 right-0 bg-white shadow-2xl border-t border-gray-100 z-[260] max-h-[calc(100vh-3.5rem)] overflow-y-auto"
            >
              <div className="px-4 pt-4 pb-8 space-y-2" role="menu">

                {/* Phone */}
                <a href="tel:+919555955595"
                  className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl transition-colors shadow-md">
                  <Phone className="w-4 h-4" />
                  {t('header.callPhoneNumber')}
                </a>

                {/* Our Clinics */}
                <div className="bg-green-50 rounded-xl p-3">
                  <h3 className="px-1 pb-2 text-xs font-bold text-green-700 uppercase tracking-wider">{t('nav.ourClinics')}</h3>
                  <div className="grid grid-cols-2 gap-1">
                    {locations.map((loc) => (
                      <Link key={loc.href} to={toCanonicalPath(loc.href)} onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-100 rounded-lg transition-colors">
                        <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-3 mb-1">City Hubs</h4>
                  <div className="grid grid-cols-2 gap-1">
                    {cityHubs.map((hub) => (
                      <Link key={hub.href} to={toCanonicalPath(hub.href)} onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-500 hover:bg-green-100 rounded-lg transition-colors">
                        <span className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0" />
                        {hub.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Conditions */}
                <div className="border-t pt-3">
                  <h3 className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{t('nav.conditions')}</h3>
                  <div className="space-y-4 px-2 mt-2">
                    {navCategories.map((category, idx) => (
                      <div key={idx}>
                        <h4 className="px-3 text-xs font-semibold text-green-600 mb-1">{category.title}</h4>
                        {category.items.map((c) => (
                          <Link key={c.href} to={toCanonicalPath(c.href)} onClick={() => setIsMenuOpen(false)}
                            className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg transition-colors">
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Our Science */}
                <div className="border-t pt-3">
                  <h3 className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{t('nav.ourScience')}</h3>
                  <div className="space-y-1 px-2 mt-1">
                    {sciencePages.map((p) => (
                      <Link key={p.href} to={toCanonicalPath(p.href)} onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg transition-colors">
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Other links */}
                <div className="border-t pt-2 grid grid-cols-2 gap-1">
                  <Link to={toCanonicalPath("/treatments")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.allTreatments')}</Link>
                  <Link to={toCanonicalPath("/our-process")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.process')}</Link>
                  <Link to={toCanonicalPath("/patient-stories")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.successStories')}</Link>
                  <Link to={toCanonicalPath("/about-us")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.aboutUs')}</Link>
                  <Link to={toCanonicalPath("/blog")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.blog')}</Link>
                  <Link to={toCanonicalPath("/sitemap")} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.siteMap')}</Link>
                </div>

                {/* Book CTA */}
                <div className="pt-2">
                  <button
                    onClick={() => window.location.href = 'tel:+919555955595'}
                    className="flex w-full justify-center bg-gradient-to-r from-green-700 to-green-800 text-white py-3 rounded-xl font-bold text-base hover:from-green-800 hover:to-green-900 transition-all shadow-lg">
                    {t('common.bookAssessment')}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating CTA Buttons */}
      <React.Suspense fallback={null}>
        <FloatingWhatsAppButton />
      </React.Suspense>
      
      {/* Sticky Mobile CTA */}
      <React.Suspense fallback={null}>
        <StickyMobileCTA />
      </React.Suspense>

      {/* Main Content — top bar 14 (3.5rem) + nav bar 11 (~2.75rem) = ~6.25rem on desktop */}
      <main className="pt-14 lg:pt-[6.25rem]" role="main">
        <VoiceSearchPortalContext.Provider value={voiceSearchSlots}>
          {children}

          {/* Keep speakable schema and visible voice-search Q&A at the end of
              the main content, immediately before the E-E-A-T trust section. */}
          <div ref={setSchemaSlot} data-voice-search-schema-slot="true" />
          <div ref={setSectionSlot} data-voice-search-section-slot="true" />
        </VoiceSearchPortalContext.Provider>
      </main>

      {/* E-E-A-T Trust Signals Section — above footer */}
      <EEATFooterSection currentPageName={currentPageName} />

      {/* Footer */}
      <React.Suspense fallback={<div className="h-96 bg-gray-900 mt-20"></div>}>
        <footer className="bg-gray-900 text-white mt-20" role="contentinfo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

            {/* Top: Logo + tagline + phone */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10 pb-10 border-b border-gray-800">
              <div className="max-w-xs">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src="/images/brand/386566375_image.png"
                    alt={t('footer.logoAltText')}
                    className="h-12 w-auto"
                    width="144" height="48"
                    loading="lazy"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div>
                    <span className="font-bold text-xl">OPTM Health Care</span>
                    <div className="text-sm text-green-400">{t('footer.tagline')}</div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{t('footer.description')}</p>
                <a href="tel:+919555955595" className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 hover:text-green-300">
                  <Phone className="w-4 h-4" /> +91-9555-9555-95
                </a>
              </div>
              <div className="bg-green-800/60 border border-green-700 rounded-xl p-4 max-w-xs">
                <p className="text-green-100 text-sm font-semibold">{t('footer.assessmentOffer')}</p>
                <p className="text-green-300 text-xs mt-1">{t('footer.assessmentDetails')}</p>
              </div>
            </div>

            {/* Main link grid — 6 columns on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10 text-sm">

              {/* Col 1 — Company */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6">{t('footer.companyTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={toCanonicalPath("/about-us")} className="hover:text-white transition-colors">{t('footer.aboutUs')}</Link></li>
                  <li><Link to={toCanonicalPath("/our-process")} className="hover:text-white transition-colors">{t('footer.ourProcess')}</Link></li>
                  <li><Link to={toCanonicalPath("/expertise")} className="hover:text-white transition-colors">{t('footer.ourExpertise')}</Link></li>
                  <li><Link to={toCanonicalPath("/patient-stories")} className="hover:text-white transition-colors">{t('footer.successStories')}</Link></li>
                  <li><Link to={toCanonicalPath("/research")} className="hover:text-white transition-colors">{t('footer.research')}</Link></li>
                  <li><Link to={toCanonicalPath("/services")} className="hover:text-white transition-colors">{t('footer.services')}</Link></li>
                  <li><Link to={toCanonicalPath("/treatments")} className="hover:text-white transition-colors">{t('footer.allTreatments')}</Link></li>
                  <li><Link to={toCanonicalPath("/contact-us")} className="hover:text-white transition-colors">Contact Us</Link></li>
                  <li><Link to={toCanonicalPath("/blog")} className="hover:text-white transition-colors">{t('footer.blog')}</Link></li>
                  <li><Link to={toCanonicalPath("/sitemap")} className="hover:text-white transition-colors">{t('footer.siteMap')}</Link></li>
                  <li className="pt-2 mt-2 border-t border-gray-700/50">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">City Hubs</h4>
                    <ul className="space-y-1">
                      <li><Link to={toCanonicalPath("/delhi")} className="hover:text-white transition-colors">Delhi</Link></li>
                      <li><Link to={toCanonicalPath("/kolkata")} className="hover:text-white transition-colors">Kolkata</Link></li>
                      <li><Link to={toCanonicalPath("/panchkula")} className="hover:text-white transition-colors">Panchkula</Link></li>
                    </ul>
                  </li>
                </ul>
              </div>

              {/* Col 2 — Spine & Back Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.spineBackTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={getActiveRoute("slipped-disc")} className="hover:text-white transition-colors block">{t('footer.slippedDisc')}</Link></li>
                  <li><Link to={getActiveRoute("back-pain")} className="hover:text-white transition-colors block">{t('footer.chronicBackPain')}</Link></li>
                  <li><Link to={getActiveRoute("sciatica")} className="hover:text-white transition-colors block">{t('footer.sciatica')}</Link></li>
                  <li><Link to="/degenerative-disc-disease" className="hover:text-white transition-colors block">{t('footer.degenerativeDisc')}</Link></li>
                  <li><Link to="/cervical-spondylosis" className="hover:text-white transition-colors block">{t('footer.cervicalSpondylosis')}</Link></li>
                  <li><Link to="/spine-pain-treatment" className="hover:text-white transition-colors block">{t('footer.spinePain')}</Link></li>
                </ul>
              </div>

              {/* Col 3 — Joint & Muscle Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.jointMuscleTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={getActiveRoute("osteoarthritis")} className="hover:text-white transition-colors block">{t('footer.osteoarthritisClinic')}</Link></li>
                  <li><Link to={getActiveRoute("knee-joint")} className="hover:text-white transition-colors block">{t('footer.kneeJointDegeneration')}</Link></li>
                  <li><Link to={getActiveRoute("frozen-shoulder")} className="hover:text-white transition-colors block">{t('footer.frozenShoulderTherapy')}</Link></li>
                  <li><Link to={getActiveRoute("ankle-heel-spur")} className="hover:text-white transition-colors block">{t('footer.ankleHeelSpur')}</Link></li>
                  <li><Link to="/muscle-joint-connection-osteoarthritis" className="hover:text-white transition-colors block">{t('footer.muscleJointConnection')}</Link></li>
                </ul>
              </div>

              {/* Col 4 — Specialized Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.specializedCareTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to="/pain-management" className="hover:text-white transition-colors block">Pain Management</Link></li>
                  <li><Link to={getActiveRoute("fibrosis")} className="hover:text-white transition-colors block">{t('footer.fibrosisMassage')}</Link></li>
                  <li><Link to="/fibrosis-massage-safety" className="hover:text-white transition-colors block">Fibrosis Massage Safety</Link></li>
                  <li><Link to={getActiveRoute("pcos")} className="hover:text-white transition-colors block">{t('footer.pcosNaturalTreatment')}</Link></li>
                  <li><Link to={getActiveRoute("incontinence")} className="hover:text-white transition-colors block">{t('footer.urinaryIncontinence')}</Link></li>
                  <li><Link to={getActiveRoute("varicose")} className="hover:text-white transition-colors block">{t('footer.varicoseVeinRelief')}</Link></li>
                  <li><Link to="/chronic-pain-treatment" className="hover:text-white transition-colors block">{t('footer.chronicPainRelief')}</Link></li>
                  <li><Link to="/natural-pain-relief" className="hover:text-white transition-colors block">{t('footer.naturalPainRelief')}</Link></li>
                  <li><Link to="/fibrosis-therapy" className="hover:text-white transition-colors block">{t('footer.fibrosisTherapy')}</Link></li>
                </ul>
              </div>

              {/* Col 5 — Knee Pain Hub */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6">{t('footer.kneePainHubTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to="/knee-pain" className="hover:text-white transition-colors block">{t('footer.kneePainOverview')}</Link></li>
                  <li><Link to="/non-surgical-knee-guide" className="hover:text-white transition-colors block">{t('footer.nonSurgicalGuide')}</Link></li>
                  <li><Link to="/knee-osteoarthritis" className="hover:text-white transition-colors block">{t('footer.kneeOsteoarthritis')}</Link></li>
                  <li><Link to="/knee-oa-natural-treatment" className="hover:text-white transition-colors block">{t('footer.oaNaturalTreatment')}</Link></li>
                  <li><Link to="/cartilage-regeneration-knee" className="hover:text-white transition-colors block">{t('footer.cartilageRegeneration')}</Link></li>
                  <li><Link to="/avoid-knee-replacement" className="hover:text-white transition-colors block">{t('footer.avoidKneeReplacement')}</Link></li>
                  <li><Link to="/knee-pain-treatment" className="hover:text-white transition-colors block">Knee Pain Delhi Clinic</Link></li>
                  <li><Link to="/phytotherapy-knee-pain" className="hover:text-white transition-colors block">Phytotherapy for Knee</Link></li>
                  <li><Link to="/knee-bursitis" className="hover:text-white transition-colors block">Knee Bursitis</Link></li>
                  <li><Link to="/knee-tendonitis" className="hover:text-white transition-colors block">Knee Tendonitis</Link></li>
                  <li><Link to="/knee-cartilage-damage" className="hover:text-white transition-colors block">Cartilage Damage</Link></li>
                  <li><Link to="/knee-cartilage-repair" className="hover:text-white transition-colors block">Knee Cartilage Repair</Link></li>
                  <li><Link to="/knee-oa-reversal" className="hover:text-white transition-colors block">Knee OA Reversal</Link></li>
                  <li><Link to="/kolkata-osteoarthritis-clinic" className="hover:text-white transition-colors block">Knee Pain Clinic Kolkata</Link></li>
                </ul>
              </div>

              {/* Col 6 — Our Science */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6">Our Science</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to="/bio-musculo-index" className="hover:text-white transition-colors block">Bio-Musculo Index</Link></li>
                  <li><Link to="/ai-powered-diagnosis" className="hover:text-white transition-colors block">AI-Powered Diagnosis</Link></li>
                  <li><Link to="/advanced-phytotherapy" className="hover:text-white transition-colors block">Advanced Phytotherapy</Link></li>
                  <li><Link to="/ai-powered-pain-management" className="hover:text-white transition-colors block">AI Pain Management</Link></li>
                  <li><Link to="/biomarker-diagnostics" className="hover:text-white transition-colors block">Biomarker Diagnostics</Link></li>
                  <li><Link to="/ai-pain-diagnosis-test" className="hover:text-white transition-colors block">AI Pain Diagnosis Test</Link></li>
                  <li><Link to="/plant-based-muscle-healing-study" className="hover:text-white transition-colors block">Plant-Based Study</Link></li>
                  <li><Link to="/regenerative-medicine" className="hover:text-white transition-colors block">Regenerative Medicine</Link></li>
                  <li><Link to="/non-surgical-pain-management" className="hover:text-white transition-colors block">Non-Surgical Pain Mgmt</Link></li>
                  <li><Link to="/non-surgical-treatments" className="hover:text-white transition-colors block">Non-Surgical Treatments</Link></li>
                  <li className="pt-2 mt-2 border-t border-gray-700/50">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Compare OPTM</h4>
                    <ul className="space-y-1">
                      <li><Link to="/qi-spine-vs-optm" className="hover:text-white transition-colors block">OPTM vs Qi Spine</Link></li>
                      <li><Link to="/dpmc-vs-optm" className="hover:text-white transition-colors block">OPTM vs DPMC</Link></li>
                      <li><Link to="/jiva-ayurveda-vs-optm" className="hover:text-white transition-colors block">OPTM vs Jiva Ayurveda</Link></li>
                    </ul>
                  </li>
                </ul>
              </div>

            </div>

            {/* Clinic Addresses */}
            <div className="border-t border-gray-800/60 mt-10 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="text-green-400 mt-0.5 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <Link to="/delhi" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Delhi – South Extension</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">F-38, Block-F, South Extension-1, New Delhi</p>
                    <a href="tel:+911140595555" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-11-4059-5555</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-green-400 mt-0.5 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <Link to="/kolkata" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Kolkata – Gariahat</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">145, Rash Behari Avenue, Gariahat, Kolkata</p>
                    <a href="tel:+919555955595" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-9555-9555-95</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-green-400 mt-0.5 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <Link to="/panchkula" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Panchkula – Sector 11</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">1003, Sector 11, Near Golf Club, Panchkula</p>
                    <a href="tel:+919988623407" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-99886-23407</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 pt-6 mt-8 text-center text-gray-500 text-xs">
              <p>© {new Date().getFullYear()} OPTM Healthcare. {t('footer.copyright')} &nbsp;·&nbsp; <Link to="/sitemap" className="hover:text-gray-300 transition-colors">Site Map</Link> &nbsp;·&nbsp; <Link to="/llms-txt" className="hover:text-gray-300 transition-colors">AI Crawler Reference</Link> &nbsp;·&nbsp; <Link to="/terms-and-conditions" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link></p>
            </div>


          </div>
        </footer>
      </React.Suspense>

      <React.Suspense fallback={null}>
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <FloatingReviews />
      </React.Suspense>
    </div>
  );
};

export default function Layout({ children, currentPageName }) {
  return (
    <LanguageProvider>
      <LayoutContent currentPageName={currentPageName}>
        {children}
      </LayoutContent>
    </LanguageProvider>
  );
}
