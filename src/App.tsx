import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useThemeStore } from "./Store/useThemeStore";
import Layout from "./Components/Layout/Layout";
import Home from "./Pages/Home";
import ErrorBoundary from "./Components/ErrorBoundary";
import { trackPageView } from "./utils/analytics";

const ProjectDetail = lazy(() => import("./Pages/ProjectDetail"));
const NotFound = lazy(() => import("./Pages/NotFound"));

const PageFallback = () => (
  <div className="container-page flex min-h-[60vh] items-center justify-center">
    <div className="h-8 w-44 animate-pulse rounded-md bg-[var(--surface-subtle)]" />
  </div>
);

const RouteEffects = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const trackTimer = window.setTimeout(() => {
      trackPageView(pathname, document.title);
    }, 0);
    return () => window.clearTimeout(trackTimer);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const attemptScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (!attemptScroll()) {
        const timer = window.setTimeout(attemptScroll, 80);
        return () => window.clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const initializeTheme = useThemeStore((state) => state.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Router>
          <RouteEffects />
          <Layout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </Router>
      </MotionConfig>
    </ErrorBoundary>
  );
};

export default App;
