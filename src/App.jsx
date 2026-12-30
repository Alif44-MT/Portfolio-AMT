import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Design from "./components/Design.jsx";
import Achievements from "./components/Achievements.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { Suspense, lazy } from "react";
import Background from "./components/Background.jsx";
import { startSmoothScroll } from "./lib/smoothScroll.js";
import { onPerfScroll } from "./lib/perf.js";

// 3D background: lazy load, main bundle halka thake
const ParticleFlow = lazy(() => import("./components/ParticleFlow.jsx"));

function App() {
  // Refresh korle browser ager scroll position-e niye jay na, sobsomoy top theke shuru hobe
  // (URL-e #hash thakle oi section-e jabe)
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  // Lenis smooth scroll chalu (unmount-e bondho hoy)
  useEffect(() => startSmoothScroll(), []);

  // Scroll-er shomoy particle half-rate (lib/perf.js)
  useEffect(() => {
    window.addEventListener("scroll", onPerfScroll, { passive: true });
    return () => window.removeEventListener("scroll", onPerfScroll);
  }, []);

  // Scroll e .reveal element gulo fade-in hobe.
  // Mount-er pore jegulo DOM-e ashe (resize e slider/static swap, lazy render) segulo-o dhore MutationObserver diye
  // observe korha hoy, nahole refresh na korle visible hoy na.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    const watch = (el) => {
      if (!el.classList.contains("visible")) observer.observe(el);
    };
    const scan = (root) => {
      if (root.nodeType === 1 && root.classList.contains("reveal")) watch(root);
      root.querySelectorAll?.(".reveal").forEach(watch);
    };
    scan(document);
    const mutation = new MutationObserver((records) => {
      records.forEach((rec) => {
        // React className update 'visible' class-ke muche dey (same DOM node reuse hole) -> abar observe
        if (rec.type === "attributes") {
          if (rec.target.classList.contains("reveal")) watch(rec.target);
          return;
        }
        rec.addedNodes.forEach((node) => {
          if (node.nodeType === 1) scan(node);
        });
      });
    });
    mutation.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    return () => {
      mutation.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Navbar />
      <div className="hero-stack">
        <Hero />
      </div>
      <div className="dome-zone">
        <div className="ripple-zone-bg">
          <Suspense fallback={null}>
            <ParticleFlow />
          </Suspense>
        </div>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Design />
        <Achievements />
        <Testimonials />
        <Contact />
      </div>
      <Footer />
    </MotionConfig>
  );
}

export default App;
