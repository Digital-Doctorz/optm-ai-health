import React from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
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

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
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