import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { Navbar } from './components/layout/Navbar';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Home } from './pages/Home';
import {
  loadAboutPage,
  loadContactPage,
  loadCyberSecurityPage,
  loadNotFoundPage,
  loadPolicyPage,
  loadPortfolioPage,
  loadPreBuildsPage,
  loadProductDetailPage,
  loadProjectDetailPage,
  loadServiceDetailPage,
  loadServicesPage
} from './utils/routePrefetch';

const Services = lazy(loadServicesPage);
const CyberSecurity = lazy(loadCyberSecurityPage);
const ServiceDetail = lazy(loadServiceDetailPage);
const PreBuilds = lazy(loadPreBuildsPage);
const ProductDetail = lazy(loadProductDetailPage);
const Portfolio = lazy(loadPortfolioPage);
const ProjectDetail = lazy(loadProjectDetailPage);
const About = lazy(loadAboutPage);
const Contact = lazy(loadContactPage);
const Policy = lazy(loadPolicyPage);
const NotFound = lazy(loadNotFoundPage);

function LegacyProductRedirect() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/pre-builts/${slug}` : '/pre-builts'} replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <CurrencyProvider>
        <div className="min-h-screen w-full bg-canvas font-sans text-ink">
          <Navbar />
          <AppRoutes />
        </div>
      </CurrencyProvider>
    </BrowserRouter>
  );
}

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <ErrorBoundary resetKey={location.pathname}>
      <Suspense fallback={<div className="min-h-screen bg-canvas" aria-busy="true" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/cyber-security" element={<CyberSecurity />} />
          <Route path="/cyber-security/:slug" element={<ServiceDetail catalog="cyber-security" />} />
          <Route path="/pre-builts" element={<PreBuilds />} />
          <Route path="/pre-builts/:slug" element={<ProductDetail />} />
          <Route path="/pre-builds" element={<Navigate to="/pre-builts" replace />} />
          <Route path="/pre-builds/:slug" element={<LegacyProductRedirect />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/sunrise-residencies-ams" element={<Navigate to="/portfolio/rising-sun-residences-ams" replace />} />
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:slug" element={<Policy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
