import { lazy, Suspense } from "react";
import Heading from "../components/ui/Heading";
import ScrollIn from "../components/ui/ScrollIn";
import TechRows from "../components/TechRows";
import CopyEmailButton from "../components/CopyEmailButton";
import { mySocials } from "../constants";
import { Frameworks } from "../components/Frameworks";
import { useInView } from "../hooks/useInView";

// Globe is heavy (cobe library + canvas animation) — only load when visible
const Globe = lazy(() =>
  import("../components/globe").then((m) => ({ default: m.Globe }))
);

const About = () => {
  const [globeRef, globeInView] = useInView({ rootMargin: "100px" });

  return (
    <section className="c-space section-spacing">
      <Heading>About Me</Heading>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <ScrollIn x={-70} className="flex items-end grid-default-color grid-1">
          <img
            src="/assets/coding-pov.webp"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
            loading="lazy"
            decoding="async"
            alt=""
          />
          <div className="z-10">
            <p className="headtext">Hi, I&apos;m Vishwa Teja</p>
            <p className="subtext">
              I like building the parts you don&apos;t see: databases, backends and AI agents that get real work done.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </ScrollIn>
        {/* Grid 2 */}
        <ScrollIn x={70} className="grid-default-color grid-2">
          <TechRows />
        </ScrollIn>
        {/* Grid 3 — Globe lazy loaded */}
        <ScrollIn x={70} className="grid-black-color grid-3" innerRef={globeRef}>
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">Based in IST (UTC+5:30), open to remote work worldwide.</p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            {globeInView ? (
              <Suspense fallback={<div className="size-[30rem]" />}>
                <Globe />
              </Suspense>
            ) : (
              <div className="size-[30rem]" />
            )}
          </figure>
        </ScrollIn>
        {/* Grid 4 */}
        <ScrollIn x={-70} className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Connect with me on LinkedIn, Instagram, and GitHub
            </p>
            <div className="flex items-center gap-4">
              {mySocials
                .filter((s) => ["LinkedIn", "Instagram", "GitHub"].includes(s.name))
                .map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 transition-colors border rounded-md border-white/10 hover:bg-white/10"
                  >
                    <img src={s.icon} className={`w-5 h-5 ${s.name === "GitHub" ? "invert" : ""}`} alt={s.name} loading="lazy" width={20} height={20} />
                    <span className="text-sm">{s.name}</span>
                  </a>
                ))}
            </div>
            <CopyEmailButton />
          </div>
        </ScrollIn>
        {/* Grid 5 */}
        <ScrollIn x={70} className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              The tools I reach for most.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </ScrollIn>
      </div>
    </section>
  );
};

export default About;
