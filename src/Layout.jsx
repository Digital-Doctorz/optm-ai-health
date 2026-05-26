import React, { useState, useEffect } from "react";
import { Phone, Menu, ChevronDown, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from './components/hooks/useLanguage';
import { motion, AnimatePresence } from "framer-motion";

const LanguageSelector = React.lazy(() => import('./components/LanguageSelector'));
const ApolloTracker = React.lazy(() => import('./components/ApolloTracker'));
const AppointmentModal = React.lazy(() => import('./components/AppointmentModal'));
import FloatingReviews from './components/FloatingReviews';
import MetaTagsManager from './components/MetaTagsManager';
import StaticGEOSchema from './components/StaticGEOSchema';
import NoScriptSEO from './components/NoScriptSEO';
import MedicalBusinessSchema from './components/MedicalBusinessSchema';

const ResourceHints = React.lazy(() => import('./components/ResourceHints'));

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
  const timeoutRef = React.useRef(null);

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
  const getActiveRoute = (basePath) => {
    if (activeCity === "kolkata") {
      if (basePath === "slipped-disc") return "/best-slipped-disc-treatment-kolkata";
      if (basePath === "back-pain") return "/chronic-back-pain-treatment-kolkata";
      if (basePath === "osteoarthritis") return "/kolkata-osteoarthritis-clinic";
      if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy-kolkata";
      if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy-kolkata";
      if (basePath === "rheumatoid") return "/rheumatoid-arthritis-relief-kolkata";
      if (basePath === "fibrosis") return "/fibrosis-massage-kolkata";
      if (basePath === "migraine") return "/migraine-specialist-kolkata";
      if (basePath === "pcos") return "/pcos-natural-treatment-kolkata";
      if (basePath === "incontinence") return "/urinary-incontinence-clinic-kolkata";
      if (basePath === "varicose") return "/varicose-vein-relief-kolkata";
    } else if (activeCity === "panchkula") {
      if (basePath === "slipped-disc") return "/best-slipped-disc-treatment-panchkula";
      if (basePath === "back-pain") return "/chronic-back-pain-treatment-panchkula";
      if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy-panchkula";
      if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy-panchkula";
      if (basePath === "rheumatoid") return "/rheumatoid-arthritis-relief-panchkula";
      if (basePath === "sciatica") return "/sciatica-treatment-panchkula";
    }
    
    // Default to Delhi
    if (basePath === "slipped-disc") return "/best-slipped-disc-treatment-delhi";
    if (basePath === "back-pain") return "/chronic-back-pain-treatment-delhi";
    if (basePath === "osteoarthritis") return "/delhi-osteoarthritis-clinic";
    if (basePath === "knee-joint") return "/knee-joint-degeneration-therapy-delhi";
    if (basePath === "frozen-shoulder") return "/frozen-shoulder-therapy-delhi";
    if (basePath === "rheumatoid") return "/rheumatoid-arthritis-relief-kolkata";
    if (basePath === "fibrosis") return "/fibrosis-massage-delhi";
    if (basePath === "migraine") return "/migraine-specialist-delhi";
    if (basePath === "pcos") return "/pcos-natural-treatment-delhi";
    if (basePath === "incontinence") return "/urinary-incontinence-clinic-delhi";
    if (basePath === "varicose") return "/varicose-vein-relief-delhi";
    if (basePath === "sciatica") return "/Sciatica";
    
    return "/";
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false); // close mobile menu on navigation
  }, [pathname]);

  const locations = [
    { name: t('nav.delhiClinic'), href: "/pain-management-delhi" },
    { name: t('nav.kolkataClinic'), href: "/pain-management-kolkata" },
    { name: t('nav.panchkulaClinic'), href: "/pain-management-panchkula" },
  ];

  const navCategories = [
    {
      title: t('footer.spineBackTitle'),
      items: [
        { name: t('footer.slippedDisc'), href: getActiveRoute("slipped-disc") },
        { name: t('footer.chronicBackPain'), href: getActiveRoute("back-pain") },
        { name: t('footer.sciatica'), href: getActiveRoute("sciatica") },
        { name: t('footer.degenerativeDisc'), href: "/DegenerativeDiscDisease" },
        { name: t('footer.cervicalSpondylosis'), href: "/CervicalSpondylosis" },
        { name: t('footer.spinePain'), href: "/SpinePainTreatment" }
      ]
    },
    {
      title: t('footer.jointMuscleTitle'),
      items: [
        { name: t('footer.osteoarthritisClinic'), href: getActiveRoute("osteoarthritis") },
        { name: t('footer.kneeJointDegeneration'), href: getActiveRoute("knee-joint") },
        { name: t('footer.frozenShoulderTherapy'), href: getActiveRoute("frozen-shoulder") },
        { name: t('footer.rheumatoidArthritis'), href: getActiveRoute("rheumatoid") },
        { name: t('footer.ankleHeelSpur'), href: "/clinic-for-ankle-heel-spur-kolkata" }
      ]
    },
    {
      title: t('footer.specializedCareTitle'),
      items: [
        { name: t('footer.fibrosisMassage'), href: getActiveRoute("fibrosis") },
        { name: t('footer.migraineSpecialist'), href: getActiveRoute("migraine") },
        { name: t('footer.pcosNaturalTreatment'), href: getActiveRoute("pcos") },
        { name: t('footer.urinaryIncontinence'), href: getActiveRoute("incontinence") },
        { name: t('footer.varicoseVeinRelief'), href: getActiveRoute("varicose") },
        { name: t('footer.chronicPainRelief'), href: "/chronic-pain-treatment" },
        { name: t('footer.naturalPainRelief'), href: "/natural-pain-relief" },
        { name: t('footer.fibrosisTherapy'), href: "/FibrosisTherapy" }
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
        { name: "Knee Pain Delhi Clinic", href: "/knee-pain-treatment-delhi" },
        { name: "Phytotherapy for Knee", href: "/phytotherapy-knee-pain" },
        { name: "Knee Bursitis", href: "/knee-bursitis" },
        { name: "Knee Tendonitis", href: "/knee-tendonitis" },
        { name: "Cartilage Damage", href: "/knee-cartilage-damage" },
        { name: "Knee Cartilage Repair", href: "/knee-cartilage-repair" },
        { name: "Knee OA Reversal", href: "/knee-oa-reversal" }
      ]
    }
  ];

  const sciencePages = [
    { name: t('conditions.bioMusculoIndex'), href: "/BioMusculoIndex" },
    { name: t('conditions.aiDiagnosis'), href: "/AIPoweredDiagnosis" },
    { name: t('conditions.phytotherapy'), href: "/AdvancedPhytotherapy" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <StaticGEOSchema />
      <NoScriptSEO />
      <MedicalBusinessSchema location="all" />
      <MetaTagsManager />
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
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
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
                    {t('nav.book990')}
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
                                <Link to={c.href} onClick={() => setActiveMenu(null)}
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
                          <Link to={p.href} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link to="/treatments" onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.allTreatments')}</Link>
              <Link to="/OurProcess" onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.process')}</Link>
              <Link to="/PatientStories" onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.successStories')}</Link>
              <Link to="/AboutUs" onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.aboutUs')}</Link>
              <Link to="/blog" onClick={() => setActiveMenu(null)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-white rounded-md transition-colors whitespace-nowrap">{t('nav.blog')}</Link>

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
                          <Link to={loc.href} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                            {loc.name}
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
                      <Link key={loc.href} to={loc.href} onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-100 rounded-lg transition-colors">
                        <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                        {loc.name}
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
                          <Link key={c.href} to={c.href} onClick={() => setIsMenuOpen(false)}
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
                      <Link key={p.href} to={p.href} onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg transition-colors">
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Other links */}
                <div className="border-t pt-2 grid grid-cols-2 gap-1">
                  <Link to="/treatments" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.allTreatments')}</Link>
                  <Link to="/OurProcess" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.process')}</Link>
                  <Link to="/PatientStories" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.successStories')}</Link>
                  <Link to="/AboutUs" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.aboutUs')}</Link>
                  <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.blog')}</Link>
                  <Link to="/sitemap" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.siteMap')}</Link>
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
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2 sm:gap-3 items-center">
        <a
          href="https://wa.me/919555955595?text=hi%0Ai%20want%20to%20inquire%20about%20OPTM%20Health%20Crae%20and%20want%20to%20know%20more"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-2.5 sm:p-3 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center will-change-transform gpu-accelerated"
          aria-label="Contact us on WhatsApp"
        >
          <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437-9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>

      {/* Main Content — top bar 14 (3.5rem) + nav bar 11 (~2.75rem) = ~6.25rem on desktop */}
      <main className="pt-14 lg:pt-[6.25rem]" role="main">
        {children}
      </main>

      {/* Footer */}
      <React.Suspense fallback={<div className="h-96 bg-gray-900 mt-20"></div>}>
        <footer className="bg-gray-900 text-white mt-20" role="contentinfo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

            {/* Top: Logo + tagline + phone */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10 pb-10 border-b border-gray-800">
              <div className="max-w-xs">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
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
                  <li><Link to="/AboutUs" className="hover:text-white transition-colors">{t('footer.aboutUs')}</Link></li>
                  <li><Link to="/OurProcess" className="hover:text-white transition-colors">{t('footer.ourProcess')}</Link></li>
                  <li><Link to="/Expertise" className="hover:text-white transition-colors">{t('footer.ourExpertise')}</Link></li>
                  <li><Link to="/PatientStories" className="hover:text-white transition-colors">{t('footer.successStories')}</Link></li>
                  <li><Link to="/Research" className="hover:text-white transition-colors">{t('footer.research')}</Link></li>
                  <li><Link to="/Services" className="hover:text-white transition-colors">{t('footer.services')}</Link></li>
                  <li><Link to="/treatments" className="hover:text-white transition-colors">{t('footer.allTreatments')}</Link></li>
                  <li><Link to="/blog" className="hover:text-white transition-colors">{t('footer.blog')}</Link></li>
                  <li><Link to="/sitemap" className="hover:text-white transition-colors">{t('footer.siteMap')}</Link></li>
                </ul>
              </div>

              {/* Col 2 — Spine & Back Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.spineBackTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={getActiveRoute("slipped-disc")} className="hover:text-white transition-colors block">{t('footer.slippedDisc')}</Link></li>
                  <li><Link to={getActiveRoute("back-pain")} className="hover:text-white transition-colors block">{t('footer.chronicBackPain')}</Link></li>
                  <li><Link to={getActiveRoute("sciatica")} className="hover:text-white transition-colors block">{t('footer.sciatica')}</Link></li>
                  <li><Link to="/DegenerativeDiscDisease" className="hover:text-white transition-colors block">{t('footer.degenerativeDisc')}</Link></li>
                  <li><Link to="/CervicalSpondylosis" className="hover:text-white transition-colors block">{t('footer.cervicalSpondylosis')}</Link></li>
                  <li><Link to="/SpinePainTreatment" className="hover:text-white transition-colors block">{t('footer.spinePain')}</Link></li>
                </ul>
              </div>

              {/* Col 3 — Joint & Muscle Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.jointMuscleTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={getActiveRoute("osteoarthritis")} className="hover:text-white transition-colors block">{t('footer.osteoarthritisClinic')}</Link></li>
                  <li><Link to={getActiveRoute("knee-joint")} className="hover:text-white transition-colors block">{t('footer.kneeJointDegeneration')}</Link></li>
                  <li><Link to={getActiveRoute("frozen-shoulder")} className="hover:text-white transition-colors block">{t('footer.frozenShoulderTherapy')}</Link></li>
                  <li><Link to={getActiveRoute("rheumatoid")} className="hover:text-white transition-colors block">{t('footer.rheumatoidArthritis')}</Link></li>
                  <li><Link to="/clinic-for-ankle-heel-spur-kolkata" className="hover:text-white transition-colors block">{t('footer.ankleHeelSpur')}</Link></li>
                </ul>
              </div>

              {/* Col 4 — Specialized Care */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t('footer.specializedCareTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to={getActiveRoute("fibrosis")} className="hover:text-white transition-colors block">{t('footer.fibrosisMassage')}</Link></li>
                  <li><Link to={getActiveRoute("migraine")} className="hover:text-white transition-colors block">{t('footer.migraineSpecialist')}</Link></li>
                  <li><Link to={getActiveRoute("pcos")} className="hover:text-white transition-colors block">{t('footer.pcosNaturalTreatment')}</Link></li>
                  <li><Link to={getActiveRoute("incontinence")} className="hover:text-white transition-colors block">{t('footer.urinaryIncontinence')}</Link></li>
                  <li><Link to={getActiveRoute("varicose")} className="hover:text-white transition-colors block">{t('footer.varicoseVeinRelief')}</Link></li>
                  <li><Link to="/chronic-pain-treatment" className="hover:text-white transition-colors block">{t('footer.chronicPainRelief')}</Link></li>
                  <li><Link to="/natural-pain-relief" className="hover:text-white transition-colors block">{t('footer.naturalPainRelief')}</Link></li>
                  <li><Link to="/FibrosisTherapy" className="hover:text-white transition-colors block">{t('footer.fibrosisTherapy')}</Link></li>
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
                  <li><Link to="/knee-pain-treatment-delhi" className="hover:text-white transition-colors block">Knee Pain Delhi Clinic</Link></li>
                  <li><Link to="/phytotherapy-knee-pain" className="hover:text-white transition-colors block">Phytotherapy for Knee</Link></li>
                  <li><Link to="/knee-bursitis" className="hover:text-white transition-colors block">Knee Bursitis</Link></li>
                  <li><Link to="/knee-tendonitis" className="hover:text-white transition-colors block">Knee Tendonitis</Link></li>
                  <li><Link to="/knee-cartilage-damage" className="hover:text-white transition-colors block">Cartilage Damage</Link></li>
                  <li><Link to="/knee-cartilage-repair" className="hover:text-white transition-colors block">Knee Cartilage Repair</Link></li>
                  <li><Link to="/knee-oa-reversal" className="hover:text-white transition-colors block">Knee OA Reversal</Link></li>
                </ul>
              </div>

              {/* Col 6 — Our Science */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-6">Our Science</h3>
                <ul className="space-y-2 text-gray-400 text-sm font-medium">
                  <li><Link to="/BioMusculoIndex" className="hover:text-white transition-colors block">Bio-Musculo Index</Link></li>
                  <li><Link to="/AIPoweredDiagnosis" className="hover:text-white transition-colors block">AI-Powered Diagnosis</Link></li>
                  <li><Link to="/AdvancedPhytotherapy" className="hover:text-white transition-colors block">Advanced Phytotherapy</Link></li>
                  <li><Link to="/ai-powered-pain-management" className="hover:text-white transition-colors block">AI Pain Management</Link></li>
                  <li><Link to="/biomarker-diagnostics" className="hover:text-white transition-colors block">Biomarker Diagnostics</Link></li>
                  <li><Link to="/ai-pain-diagnosis-test" className="hover:text-white transition-colors block">AI Pain Diagnosis Test</Link></li>
                  <li><Link to="/plant-based-muscle-healing-study" className="hover:text-white transition-colors block">Plant-Based Study</Link></li>
                  <li><Link to="/regenerative-medicine" className="hover:text-white transition-colors block">Regenerative Medicine</Link></li>
                  <li><Link to="/non-surgical-pain-management" className="hover:text-white transition-colors block">Non-Surgical Pain Mgmt</Link></li>
                  <li><Link to="/non-surgical-treatments" className="hover:text-white transition-colors block">Non-Surgical Treatments</Link></li>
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
                    <Link to="/pain-management-delhi" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Delhi – South Extension</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">F-38, Block-F, South Extension-1, New Delhi</p>
                    <a href="tel:+919555955595" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-8981-5388-11</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-green-400 mt-0.5 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <Link to="/pain-management-kolkata" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Kolkata – Gariahat</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">145, Rash Behari Avenue, Gariahat, Kolkata</p>
                    <a href="tel:+919555955595" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-8276-9953-88</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-green-400 mt-0.5 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <Link to="/pain-management-panchkula" className="text-white font-semibold text-sm hover:text-green-400 transition-colors">Panchkula – Sector 11</Link>
                    <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">1003, Sector 11, Near Golf Club, Panchkula</p>
                    <a href="tel:+919555955595" className="text-green-400 hover:text-green-300 text-xs font-medium mt-1 inline-block">+91-99886-23407</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 pt-6 mt-8 text-center text-gray-500 text-xs">
              <p>© {new Date().getFullYear()} OPTM Healthcare. {t('footer.copyright')} &nbsp;·&nbsp; <Link to="/sitemap" className="hover:text-gray-300 transition-colors">Site Map</Link> &nbsp;·&nbsp; <Link to="/LlmsTxt" className="hover:text-gray-300 transition-colors">AI Crawler Reference</Link></p>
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
      <FloatingReviews />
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