import React, { useEffect, Suspense, lazy } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Hero from "./components/Hero"; // KEEP Hero synchronous (Critical)

// LAZY LOAD everything else (Non-critical)
const Services = lazy(() => import("./components/Services"));
const CaseStudies = lazy(() => import("./components/CaseStudies"));
const About = lazy(() => import("./components/About"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const CTA = lazy(() => import("./components/CTA"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  useEffect(() => {
    // Keep your jQuery/ScrollTrigger logic, but REMOVE the gsap.from("main")
  }, []);

  return (
    <ThemeProvider>
      <Header />
      <main>
        <Hero /> {/* Rendered immediately */}
        
        <Suspense fallback={<div style={{ height: '400px' }} />}>
          <Services />
          <CaseStudies />
          <About />
          <Testimonials />
          <CTA />
          <Footer />
        </Suspense>
      </main>
    </ThemeProvider>
  );
}