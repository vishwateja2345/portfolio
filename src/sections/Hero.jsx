import { lazy, Suspense } from "react";
import { useReducedMotion } from "motion/react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";
import { useInView } from "../hooks/useInView";

// three.js is most of the bundle, so the text and background paint before it loads.
const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = () => {
  const [ref, visible] = useInView({ rootMargin: "0px", triggerOnce: false });
  const reduced = useReducedMotion();
  return (
    <section
      id="home"
      ref={ref}
      className="flex min-h-screen items-start justify-center overflow-hidden md:justify-start c-space"
    >
      <HeroText />
      <ParallaxBackground />
      <figure className="absolute inset-0" style={{ width: "100vw", height: "100vh" }} aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene still={reduced} paused={reduced || !visible} />
        </Suspense>
      </figure>
    </section>
  );
};

export default Hero;
