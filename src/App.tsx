
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import ScrollToTop from "./components/ScrollToTop";
import { trackContactClick, trackEvent } from "./lib/analytics";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import SoftwareApplications from "./pages/SoftwareApplications";
import WebDesignDevelopment from "./pages/WebDesignDevelopment";

const MascotaPreview = lazy(() => import("./pages/MascotaPreview"));

const loadingFallback = (
  <div className="min-h-screen flex items-center justify-center text-muted font-mono text-[11px] uppercase tracking-widest">
    Cargando...
  </div>
);

const GoogleAnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    const isLocalhost = ["localhost", "127.0.0.1"].includes(
      window.location.hostname,
    );

    if (!measurementId || isLocalhost) return;

    trackEvent("page_view", {
      page_path: `${location.pathname}${location.search}`,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location]);

  useEffect(() => {
    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  return null;
};

const App = () => (
  <>
    <ScrollToTop />
    <FloatingWhatsApp />

    <Suspense fallback={loadingFallback}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/diseno-desarrollo-web" element={<WebDesignDevelopment />} />
        <Route path="/software-aplicaciones" element={<SoftwareApplications />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="*" element={<NotFound />} />

        {import.meta.env.DEV && (
          <Route
            path="/__preview/mascota"
            element={<MascotaPreview />}
          />
        )}
      </Routes>
    </Suspense>

    {/* Va al final para registrar el título que ya puso cada página. */}
    <GoogleAnalyticsTracker />
  </>
);

export default App;
