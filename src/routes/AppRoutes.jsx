import React, { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";
import ScrollToTop from "../components/layouts/ScrollToTop";
import Loader from "../components/ui/Loader";
import ErrorBoundary from "../components/common/ErrorBoundary";

// Lazy-loaded pages
const Home = lazy(() => import("../pages/home/Home"));
const About = lazy(() => import("../pages/about/About"));
const Menu = lazy(() => import("../pages/menu/Menu"));
const Gallery = lazy(() => import("../pages/gallery/Gallery"));
const Contact = lazy(() => import("../pages/contact/Contact"));

export default function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <AnimatePresence mode="wait">
        {/* Animate the whole page container instead of individual routes */}
        <motion.div
          key={location.pathname} // unique key per route
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ErrorBoundary>
          <Suspense fallback={<Loader />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
          </ErrorBoundary>
        </motion.div>
      </AnimatePresence>

      <Footer />
    </>
  );
}
