import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { LazyMotion, MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { PATHS } from './routes';
import { SERVICE_PAGES } from './data/servicePages';

// Only the homepage ships in the main bundle — it's what mobile visitors land on first.
// Every other route loads on demand, so first load doesn't pay for pages the visitor may never open.
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const MadeBySmoothPage = lazy(() => import('./pages/MadeBySmoothPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const MarekPage = lazy(() => import('./pages/MarekPage'));
const AuditPage = lazy(() => import('./pages/AuditPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));

// A client-side route change keeps the previous page's scroll position, so a link clicked
// near the bottom of one page would open the next page near its bottom. Start each new page
// at the top — except on browser back/forward (POP), where returning to the old spot is expected.
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // 'instant' overrides the global `scroll-behavior: smooth`, which would otherwise animate the jump.
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  return null;
}

// Shared chrome (Smooth Development header/footer) for the main site's routes only —
// /marek is Marek's own page and must never show the Smooth Development logo or nav.
function SiteLayout() {
  return (
    <div className="bg-black text-white min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

// The router itself is supplied by the entry point: BrowserRouter in the browser (main.tsx),
// StaticRouter during the build-time prerender (entry-server.tsx).
// Animation code loads as a separate chunk after the page is already visible and interactive.
const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Routes>
        <Route
          path={PATHS.marek}
          element={
            <Suspense fallback={null}>
              <MarekPage />
            </Suspense>
          }
        />
        <Route element={<SiteLayout />}>
          <Route path={PATHS.home} element={<HomePage />} />
          <Route path={PATHS.services} element={<ServicesPage />} />
          <Route path={PATHS.about} element={<AboutPage />} />
          <Route path={PATHS.work} element={<MadeBySmoothPage />} />
          <Route path={PATHS.contact} element={<ContactPage />} />
          <Route path={PATHS.audit} element={<AuditPage />} />
          <Route path={PATHS.privacy} element={<PrivacyPage />} />
          {SERVICE_PAGES.map((page) => (
            <Route key={page.path} path={page.path} element={<ServiceDetailPage />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MotionConfig>
    </LazyMotion>
  );
}

export default App;
