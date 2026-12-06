
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import HomePage from "./pages/HomePage";

// Load secondary pages only when needed.
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const SolutionsPage = lazy(() => import("./pages/SolutionsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const Careers = lazy(() => import("./pages/Careers"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsOfServicePage = lazy(() => import("./pages/TermsOfServicePage"));

function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-dvh items-center justify-center bg-[#FAF9F6]"
    >
      <div className="flex items-center gap-3 text-sm font-medium text-[#10264A]">
        <span
          aria-hidden="true"
          className="h-5 w-5 rounded-full border-2 border-[#E7E3DC] border-t-[#038DCA] motion-safe:animate-spin"
        />
        Loading page...
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      {/* Automatically scroll to top when changing pages */}
      <ScrollToTop />

      <Navbar />

      <main>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            {/* Main Website Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<Careers />} />

            {/* Legal Pages */}
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicyPage />}
            />

            <Route
              path="/terms-of-service"
              element={<TermsOfServicePage />}
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;
