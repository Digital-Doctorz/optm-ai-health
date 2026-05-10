import React, { useState, useEffect } from "react";
import { Phone, Menu, ChevronDown, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from './components/hooks/useLanguage';
import { motion, AnimatePresence } from "framer-motion";

const LanguageSelector = React.lazy(() => import('./components/LanguageSelector'));
const AppointmentModal = React.lazy(() => import('./components/AppointmentModal'));
const ApolloTracker = React.lazy(() => import('./components/ApolloTracker'));
import MetaTagsManager from './components/MetaTagsManager';
import ContentVisibilityChecker from './components/ContentVisibilityChecker';
import StaticGEOSchema from './components/StaticGEOSchema';
import NoScriptSEO from './components/NoScriptSEO';

const PerformanceOptimizer = React.lazy(() => import('./components/PerformanceOptimizer'));
const CriticalCSSInliner = React.lazy(() => import('./components/CriticalCSSInliner'));
const ResourceHints = React.lazy(() => import('./components/ResourceHints'));
const ScriptOptimizer = React.lazy(() => import('./components/ScriptOptimizer'));

const BookingButton = ({ className = "", variant = "default", onClick }) => {
  const { t } = useLanguage();

  if (variant === "floating") {
    return (
      <button
        onClick={onClick}
        className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse flex items-center justify-center will-change-transform gpu-accelerated"
        aria-label={t('bookingButton.text')}>
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const locations = [
    { name: t('nav.delhiClinic'), href: "/pain-management-delhi" },
    { name: t('nav.kolkataClinic'), href: "/pain-management-kolkata" },
    { name: t('nav.panchkulaClinic'), href: "/pain-management-panchkula" },
    { name: t('nav.mohaliClinic'), href: "/pain-management-mohali" },
  ];

  const conditions = [
    { name: t('conditions.kneeOsteoarthritis'), href: "/KneeOsteoarthritis" },
    { name: t('conditions.degenerativeDisc'), href: "/DegenerativeDiscDisease" },
    { name: t('conditions.cervicalSpondylosis'), href: "/CervicalSpondylosis" },
    { name: t('conditions.sciatica'), href: "/Sciatica" },
    { name: t('conditions.chronicBackPain'), href: "/chronic-back-pain-treatment-delhi" }
  ];

  const sciencePages = [
    { name: t('conditions.bioMusculoIndex'), href: "/BioMusculoIndex" },
    { name: t('conditions.aiDiagnosis'), href: "/AIPoweredDiagnosis" },
    { name: t('conditions.phytotherapy'), href: "/AdvancedPhytotherapy" }
  ];

  const handleBookAppointmentClick = () => {
    setIsBookingModalOpen(true);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaticGEOSchema />
      <NoScriptSEO />
      <MetaTagsManager />
      <ContentVisibilityChecker />
      <React.Suspense fallback={null}>
        <ApolloTracker />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <PerformanceOptimizer />
        <CriticalCSSInliner />
        <ResourceHints />
        <ScriptOptimizer />
      </React.Suspense>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 z-[60] transition-all duration-300 shadow-sm gpu-accelerated" role="navigation" aria-label={t('header.mainNavigation')}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0 w-auto md:w-48 lg:w-64">
              <Link to="/" className="flex-shrink-0" aria-label={t('header.homeLinkAltText')}>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
                    alt={t('header.logoAltText')}
                    className="h-8 sm:h-10 w-auto flex-shrink-0"
                    width="120"
                    height="40"
                    loading="eager"
                    decoding="async"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="min-w-0 hidden md:block">
                    <span className="font-bold text-sm sm:text-xl text-gray-900 leading-tight block truncate">OPTM Health Care</span>
                    <div className="text-xs text-green-700 font-medium leading-tight hidden sm:block">{t('footer.tagline')}</div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex flex-1 items-center justify-center h-full">
              <div className="flex items-center gap-0.5 lg:gap-1 h-full">

                {/* Conditions Dropdown */}
                <div 
                  className="relative h-full flex items-center" 
                  onMouseEnter={() => handleOpenMenu('conditions')}
                  onMouseLeave={handleCloseMenu}
                >
                  <button
                    onClick={() => setActiveMenu(activeMenu === 'conditions' ? null : 'conditions')}
                    className="flex items-center gap-1 text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50"
                    aria-expanded={activeMenu === 'conditions'}>
                    {t('nav.conditions')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'conditions' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeMenu === 'conditions' && (
                    <>
                      {/* Invisible bridge to prevent mouse-out flicker */}
                      <div className="absolute top-full left-0 w-full h-2 z-50"></div>
                      <div className="absolute top-[calc(100%-4px)] left-0 w-56 bg-white rounded-xl shadow-xl ring-1 ring-black/5 z-50 overflow-hidden">
                        <div className="p-1 bg-white rounded-xl shadow-lg border border-gray-100">
                          {conditions.map((condition) =>
                            <Link key={condition.href} to={condition.href} onClick={() => setActiveMenu(null)} className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors" role="menuitem">{condition.name}</Link>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Our Science Dropdown */}
                <div 
                  className="relative h-full flex items-center"
                  onMouseEnter={() => handleOpenMenu('science')}
                  onMouseLeave={handleCloseMenu}
                >
                  <button
                    onClick={() => setActiveMenu(activeMenu === 'science' ? null : 'science')}
                    className="flex items-center gap-1 text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50"
                    aria-expanded={activeMenu === 'science'}>
                    {t('nav.ourScience')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'science' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeMenu === 'science' && (
                    <>
                      {/* Invisible bridge */}
                      <div className="absolute top-full left-0 w-full h-2 z-50"></div>
                      <div className="absolute top-[calc(100%-4px)] left-0 w-52 bg-white rounded-xl shadow-xl ring-1 ring-black/5 z-50 overflow-hidden">
                        <div className="p-1 bg-white rounded-xl shadow-lg border border-gray-100">
                          {sciencePages.map((page) =>
                            <Link key={page.href} to={page.href} onClick={() => setActiveMenu(null)} className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors" role="menuitem">{page.name}</Link>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <Link to="/OurProcess" onClick={() => setActiveMenu(null)} className="text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50">
                  {t('nav.process')}
                </Link>

                <Link to="/PatientStories" onClick={() => setActiveMenu(null)} className="text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50">
                  {t('nav.successStories')}
                </Link>

                <Link to="/AboutUs" onClick={() => setActiveMenu(null)} className="text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50">
                  {t('nav.aboutUs')}
                </Link>

                <Link to="/blog" onClick={() => setActiveMenu(null)} className="text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-gray-50">
                  {t('nav.blog')}
                </Link>

                <div className="h-full flex items-center">
                  <button
                    onClick={handleBookAppointmentClick}
                    className="ml-2 bg-gradient-to-r from-green-700 to-green-800 text-white px-4 py-2 rounded-full text-sm font-semibold hover:from-green-800 hover:to-green-900 transition-all whitespace-nowrap shadow-md">
                    {t('nav.bookOffer')}
                  </button>
                </div>

                {/* Our Clinics Dropdown — at the END */}
                <div 
                  className="relative h-full flex items-center ml-1"
                  onMouseEnter={() => handleOpenMenu('locations')}
                  onMouseLeave={handleCloseMenu}
                >
                  <button
                    onClick={() => setActiveMenu(activeMenu === 'locations' ? null : 'locations')}
                    className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shadow-sm"
                    aria-expanded={activeMenu === 'locations'}>
                    {t('nav.ourClinics')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'locations' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeMenu === 'locations' && (
                    <>
                      {/* Invisible bridge */}
                      <div className="absolute top-full left-0 w-full h-2 z-50"></div>
                      <div className="absolute top-[calc(100%-4px)] right-0 w-52 bg-white rounded-xl shadow-xl ring-1 ring-black/5 z-50 overflow-hidden">
                        <div className="p-1 bg-white rounded-xl shadow-lg border border-gray-100">
                          {locations.map((loc) =>
                            <Link
                              key={loc.href}
                              to={loc.href}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium"
                              role="menuitem">
                              <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                              {loc.name}
                            </Link>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

              </div>
            </div>

            {/* Phone & Language - desktop only, compact */}
            <div className="hidden xl:flex items-center gap-4 flex-shrink-0">
              <React.Suspense fallback={<div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>}>
                <LanguageSelector />
              </React.Suspense>
              
              <a
                href="tel:+919555955595"
                className="flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 bg-green-50 hover:bg-green-100 px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                +91-95559-55595
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <div className="mr-2">
                <React.Suspense fallback={null}>
                  <LanguageSelector />
                </React.Suspense>
              </div>
              <button
                onClick={handleBookAppointmentClick}
                className="bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">
                {t('nav.book990')}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-green-700 p-2"
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? t('header.closeMenu') : t('header.openMenu')}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden fixed top-20 left-0 right-0 bg-white shadow-lg border-t z-40 gpu-accelerated max-h-[calc(100vh-5rem)] overflow-y-auto"
              >
                <div className="px-4 pt-4 pb-8 space-y-1 lg:hidden" role="menu">

                  {/* Phone CTA */}
                  <a
                    href="tel:+919555955595"
                    className="flex items-center justify-center gap-2 w-full text-base font-semibold text-white bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl transition-colors shadow-md mb-4"
                  >
                    <Phone className="w-5 h-5 flex-shrink-0" />
                    {t('header.callPhoneNumber')}
                  </a>

                  {/* Our Clinics — TOP PRIORITY */}
                  <div className="bg-green-50 rounded-xl p-3 mb-2">
                    <h3 className="px-1 pb-2 text-xs font-bold text-green-700 uppercase tracking-widest">{t('nav.ourClinics')}</h3>
                    <div className="grid grid-cols-2 gap-1">
                      {locations.map((loc) =>
                        <Link
                          key={loc.href}
                          to={loc.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-100 rounded-lg transition-colors"
                          role="menuitem">
                          <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                          {loc.name}
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Conditions */}
                  <div className="border-t pt-3">
                    <h3 className="px-3 pb-1 text-xs font-bold text-gray-500 uppercase tracking-widest">{t('nav.conditions')}</h3>
                    {conditions.map((condition) =>
                      <Link key={condition.href} to={condition.href} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg" role="menuitem">{condition.name}</Link>
                    )}
                  </div>

                  {/* Our Science */}
                  <div className="border-t pt-3">
                    <h3 className="px-3 pb-1 text-xs font-bold text-gray-500 uppercase tracking-widest">{t('nav.ourScience')}</h3>
                    {sciencePages.map((page) =>
                      <Link key={page.href} to={page.href} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg" role="menuitem">{page.name}</Link>
                    )}
                  </div>

                  {/* Other Links */}
                  <div className="border-t pt-3 grid grid-cols-2 gap-1">
                    <Link to="/OurProcess" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.process')}</Link>
                    <Link to="/PatientStories" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.successStories')}</Link>
                    <Link to="/AboutUs" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.aboutUs')}</Link>
                    <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg">{t('nav.blog')}</Link>
                  </div>

                  {/* Book CTA */}
                  <div className="pt-3">
                    <button
                      onClick={handleBookAppointmentClick}
                      className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white py-3 rounded-xl font-bold text-base hover:from-green-800 hover:to-green-900 transition-all shadow-lg">
                      {t('common.bookAssessment')}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Floating CTA Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <BookingButton variant="floating" onClick={handleBookAppointmentClick} />
      </div>

      {/* Main Content */}
      <main className="pt-20 lg:pt-24" role="main">
        {children}
      </main>

      {/* Footer */}
      <React.Suspense fallback={<div className="h-96 bg-gray-900 mt-20"></div>}>
        <footer className="bg-gray-900 text-white mt-20" role="contentinfo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="lg:col-span-1">
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/386566375_image.png"
                    alt={t('footer.logoAltText')}
                    className="h-12 w-auto"
                    width="144"
                    height="48"
                    loading="lazy"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div>
                    <span className="font-bold text-xl">OPTM Health Care</span>
                    <div className="text-sm text-green-400">{t('footer.tagline')}</div>
                  </div>
                </div>
                <p className="text-gray-400 mb-6 max-w-md">
                  {t('footer.description')}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-400">
                    <Phone className="w-4 h-4 mr-2" />
                    <a href="tel:+919555955595" className="hover:text-white" aria-label={t('footer.callUsAriaLabel', { phoneNumber: '+91-95559-55595' })}>
                      <span>{t('header.callPhoneNumber')}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-4 bg-green-800 rounded-lg p-3">
                  <p className="text-green-100 text-sm font-semibold">{t('footer.assessmentOffer')}</p>
                  <p className="text-green-200 text-xs">{t('footer.assessmentDetails')}</p>
                </div>
              </div>

              {/* Conditions We Treat */}
              <div>
                <h3 className="font-semibold mb-4 text-green-400">{t('footer.conditionsTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {conditions.map((condition) =>
                    <li key={condition.href}><Link to={condition.href} className="hover:text-white transition-colors">{condition.name}</Link></li>
                  )}
                </ul>
              </div>

              {/* Our Science */}
              <div>
                <h3 className="font-semibold mb-4 text-green-400">{t('footer.ourScienceTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {sciencePages.map((page) =>
                    <li key={page.href}><Link to={page.href} className="hover:text-white transition-colors">{page.name}</Link></li>
                  )}
                </ul>
              </div>

              {/* Company Links */}
              <div>
                <h3 className="font-semibold mb-4 text-green-400">{t('footer.companyTitle')}</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link to="/AboutUs" className="hover:text-white transition-colors">{t('nav.aboutUs')}</Link></li>
                  <li><Link to="/OurProcess" className="hover:text-white transition-colors">{t('nav.process')}</Link></li>
                  <li><Link to="/PatientStories" className="hover:text-white transition-colors">{t('nav.successStories')}</Link></li>
                  <li><Link to="/blog" className="hover:text-white transition-colors">{t('nav.blog')}</Link></li>
                  <li><Link to="/Expertise" className="hover:text-white transition-colors">{t('nav.ourExpertise')}</Link></li>
                  <li><Link to="/LlmsTxt" className="hover:text-white transition-colors text-gray-500 text-xs">AI Crawler Reference</Link></li>
                </ul>
              </div>
            </div>

            {/* Clinic Locations */}
            <div className="border-t border-gray-800 mt-8 pt-8">
              <h3 className="font-semibold text-green-400 text-center mb-6">{t('footer.clinicLocationsTitle')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-400 text-sm">
                <div className="text-center">
                  <h4 className="font-semibold text-white mb-2">
                    <Link to="/pain-management-delhi" className="hover:text-green-400 transition-colors">{t('nav.delhiClinic')}</Link>
                  </h4>
                  <p>{t('footer.delhiAddressLine1')}</p>
                  <p>{t('footer.delhiAddressLine2')}</p>
                  <a href="tel:+911140595555" className="text-green-400 hover:text-green-300 font-medium mt-1 inline-block" aria-label={t('footer.callUsAriaLabel', { phoneNumber: '+91-11-4059-5555' })}>
                    +91-11-4059-5555
                  </a>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-white mb-2">
                    <Link to="/pain-management-kolkata" className="hover:text-green-400 transition-colors">{t('nav.kolkataClinic')}</Link>
                  </h4>
                  <p>{t('footer.kolkataAddressLine1')}</p>
                  <p>{t('footer.kolkataAddressLine2')}</p>
                  <a href="tel:+913340085555" className="text-green-400 hover:text-green-300 font-medium mt-1 inline-block" aria-label={t('footer.callUsAriaLabel', { phoneNumber: '+91-33-4008-5555' })}>
                    +91-33-4008-5555
                  </a>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-white mb-2">
                    <Link to="/pain-management-panchkula" className="hover:text-green-400 transition-colors">{t('nav.panchkulaClinic')}</Link>
                  </h4>
                  <p>{t('footer.panchkulaAddressLine1')}</p>
                  <p>{t('footer.panchkulaAddressLine2')}</p>
                  <a href="tel:+919988623407" className="text-green-400 hover:text-green-300 font-medium mt-1 inline-block" aria-label={t('footer.callUsAriaLabel', { phoneNumber: '+91-99886-23407' })}>
                    +91-99886-23407
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
              <p>© {new Date().getFullYear()} OPTM Healthcare. {t('footer.copyright')}</p>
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