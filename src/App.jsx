import { lazy, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./sections/navbar";
import Hero from "./sections/Hero";
import Starfield from "./components/Starfield";
import { startSmoothScroll } from "./scroll";
import LazySection from "./components/LazySection";
import DeferredSection from "./components/DeferredSection";

// Code-split below-fold sections. The wrapper carries the anchor id so nav links work before a section mounts.
const sections = [
  { id: "about", minHeight: "100vh", Section: lazy(() => import("./sections/About")) },
  { id: "work", minHeight: "100vh", Section: lazy(() => import("./sections/Projects")) },
  { id: "certifications", minHeight: "100vh", Section: lazy(() => import("./sections/Certifications")) },
  { id: "experience", minHeight: "100vh", Section: lazy(() => import("./sections/Experience")) },
  { id: "achievements", minHeight: "50vh", Section: lazy(() => import("./sections/Achievements")) },
  { id: "contact", minHeight: "50vh", Section: lazy(() => import("./sections/Contact")) },
  { id: "footer", minHeight: "4rem", Section: lazy(() => import("./sections/Footer")) },
];

const App = () => {
  // Mount everything shortly after load, so jumping to a section does not shift as others appear above it.
  const [mountAll, setMountAll] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMountAll(true), window.location.hash ? 0 : 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(startSmoothScroll, []);

  return (
    <MotionConfig reducedMotion="user">
      <Starfield />
      <Navbar />
      <main className="container mx-auto max-w-7xl">
        <Hero />
        {sections.map(({ id, minHeight, Section }) => (
          <DeferredSection key={id} id={id} minHeight={minHeight} force={mountAll}>
            <LazySection minHeight={minHeight}>
              <Section />
            </LazySection>
          </DeferredSection>
        ))}
      </main>
    </MotionConfig>
  );
};

export default App;
