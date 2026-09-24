import React from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { keyToPath } from './seo/constants'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ErrorBoundary from '@/components/ErrorBoundary';

const VisualEditAgent = React.lazy(() => import('@/lib/VisualEditAgent'));

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => {
  const content = (
    <ErrorBoundary fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-4xl mb-4">&#9888;&#65039;</div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Page Error</h2>
          <p className="text-slate-500 mb-6 text-sm">This page failed to load. Try refreshing or return to the homepage.</p>
          <a href="/" className="inline-block bg-[#004D40] text-white px-6 py-3 rounded-xl font-bold text-sm">Go Home</a>
        </div>
      </div>
    }>
      <React.Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50/50">
          <div className="w-10 h-10 border-4 border-green-200 border-t-green-700 rounded-full animate-spin"></div>
        </div>
      }>
        {children}
      </React.Suspense>
    </ErrorBoundary>
  );
  return Layout ?
    <Layout currentPageName={currentPageName}>{content}</Layout>
    : <>{content}</>;
};

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, isAuthenticated, isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AuthenticatedApp = () => {
  const { authError } = useAuth();

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
  }

  // Dedupe: pages.config holds both PascalCase + kebab-case keys for the
  // same page (e.g. "AIPoweredDiagnosis" + "ai-powered-diagnosis").
  // Register each canonical path once so React Router has no duplicates.
  const canonicalRoutes = (() => {
    const seen = new Map();
    // Prefer kebab-case keys so duplicate PascalCase + kebab pairs
    // (KneeOsteoarthritis vs knee-osteoarthritis) serve the canonical page.
    const entries = Object.entries(Pages).sort(([a], [b]) => {
      const aScore = a.includes('-') ? 0 : 1;
      const bScore = b.includes('-') ? 0 : 1;
      return aScore - bScore;
    });
    for (const [key, Page] of entries) {
      const canonical = keyToPath(key);
      if (canonical === '/') continue; // main page handled above
      if (!seen.has(canonical)) seen.set(canonical, { key, Page });
    }
    return [...seen.entries()];
  })();

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {canonicalRoutes.map(([canonical, { key, Page }]) => (
        <Route
          key={canonical}
          path={canonical}
          element={
            <LayoutWrapper currentPageName={key}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/blog/:slug" element={
        <LayoutWrapper currentPageName="blog-post">
          {(() => { const BlogPostPage = Pages["blog-post"]; return BlogPostPage ? <BlogPostPage /> : <PageNotFound />; })()}
        </LayoutWrapper>
      } />
      {[
        ['/rheumatoid-arthritis-relief-delhi', '/treatments'],
        ['/rheumatoid-arthritis-relief-kolkata', '/treatments'],
        ['/rheumatoid-arthritis-relief-panchkula', '/treatments'],
        ['/migraine-specialist-delhi', '/pain-management-delhi'],
        ['/migraine-specialist-kolkata', '/pain-management-kolkata'],
        ['/migraine-specialist-panchkula', '/pain-management-panchkula'],
        ['/migraine-treatment-delhi', '/pain-management-delhi'],
        ['/migraine-treatment-kolkata', '/pain-management-kolkata'],
        ['/migraine-treatment-panchkula', '/pain-management-panchkula'],
        ['/knee-pain-treatment-kolkata', '/knee-joint-degeneration-therapy'],
        ['/knee-pain-treatment-panchkula', '/knee-joint-degeneration-therapy'],
        ['/knee-joint-degeneration', '/knee-joint-degeneration-therapy'],
        ['/knee-pain-treatment-delhi', '/knee-pain-treatment'],
        ['/dr-apurba-ganguly', '/about-us'],
        ['/Dr-Apurba-Ganguly', '/about-us'],
        // Legacy city-suffixed treatment URLs → base routes (pages were renamed)
        ['/delhi-osteoarthritis-clinic', '/osteoarthritis-clinic'],
        ['/best-slipped-disc-treatment-delhi', '/best-slipped-disc-treatment'],
        ['/best-slipped-disc-treatment-kolkata', '/best-slipped-disc-treatment'],
        ['/best-slipped-disc-treatment-panchkula', '/best-slipped-disc-treatment'],
        ['/knee-joint-degeneration-therapy-delhi', '/knee-joint-degeneration-therapy'],
        ['/knee-joint-degeneration-therapy-kolkata', '/knee-joint-degeneration-therapy'],
        ['/knee-joint-degeneration-therapy-panchkula', '/knee-joint-degeneration-therapy'],
        ['/chronic-back-pain-treatment-delhi', '/chronic-back-pain-treatment'],
        ['/chronic-back-pain-treatment-kolkata', '/chronic-back-pain-treatment'],
        ['/chronic-back-pain-treatment-panchkula', '/chronic-back-pain-treatment'],
        ['/frozen-shoulder-therapy-delhi', '/frozen-shoulder-therapy'],
        ['/frozen-shoulder-therapy-kolkata', '/frozen-shoulder-therapy'],
        ['/frozen-shoulder-therapy-panchkula', '/frozen-shoulder-therapy'],
        ['/fibrosis-massage-delhi', '/fibrosis-massage'],
        ['/fibrosis-massage-kolkata', '/fibrosis-massage'],
        ['/fibrosis-massage-panchkula', '/fibrosis-massage'],
        ['/pcos-natural-treatment-delhi', '/pcos-natural-treatment'],
        ['/pcos-natural-treatment-kolkata', '/pcos-natural-treatment'],
        ['/pcos-natural-treatment-panchkula', '/pcos-natural-treatment'],
        ['/varicose-vein-relief-delhi', '/varicose-vein-relief'],
        ['/varicose-vein-relief-kolkata', '/varicose-vein-relief'],
        ['/varicose-vein-relief-panchkula', '/varicose-vein-relief'],
        ['/urinary-incontinence-clinic-delhi', '/urinary-incontinence-clinic'],
        ['/urinary-incontinence-clinic-kolkata', '/urinary-incontinence-clinic'],
        ['/urinary-incontinence-clinic-panchkula', '/urinary-incontinence-clinic'],
        ['/clinic-for-ankle-heel-spur-delhi', '/clinic-for-ankle-heel-spur'],
        ['/clinic-for-ankle-heel-spur-kolkata', '/clinic-for-ankle-heel-spur'],
        ['/clinic-for-ankle-heel-spur-panchkula', '/clinic-for-ankle-heel-spur'],
        ['/sciatica-treatment-delhi', '/sciatica-treatment'],
        ['/sciatica-treatment-kolkata', '/sciatica-treatment'],
        ['/sciatica-treatment-panchkula', '/sciatica-treatment'],
      ].map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {
  const isInIframe = typeof window !== 'undefined' && window.self !== window.top;

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        {isInIframe && (
          <React.Suspense fallback={null}>
            <VisualEditAgent />
          </React.Suspense>
        )}
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App