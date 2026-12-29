import { useRef, lazy, Suspense } from "react";
import Card from "../components/Card";
import CopyEmailButton from "../components/CopyEmailButton";
import { mySocials } from "../constants";
import { Frameworks } from "../components/Frameworks";
import { useInView } from "../hooks/useInView";

// Globe is heavy (cobe library + canvas animation) — only load when visible
const Globe = lazy(() =>
  import("../components/globe").then((m) => ({ default: m.Globe }))
);

const About = () => {
  const grid2Container = useRef();
  const [globeRef, globeInView] = useInView({ rootMargin: "100px" });

  return (
    <section className="c-space section-spacing">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="/assets/scenes/coding.webp"
            className="absolute inset-0 size-full object-cover"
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
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-3/4 bg-gradient-to-t from-primary via-primary/70" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="text-3xl text-gray-500 md:text-5xl">CODE IS CRAFT</p>
            <Card
              style={{ rotate: "-8deg", top: "8%", left: "5%" }}
              image="/assets/logos/spring.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "12deg", top: "12%", left: "25%" }}
              image="/assets/logos/react.svg"
              containerRef={grid2Container}
            />
            <Card
              className="invert"
              style={{ rotate: "10deg", top: "10%", left: "84%" }}
              image="/assets/logos/rust.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "8deg", top: "66%", left: "5%" }}
              image="/assets/logos/postgresql.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-10deg", top: "70%", left: "24%" }}
              image="/assets/logos/python.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-8deg", top: "66%", left: "84%" }}
              image="/assets/logos/azure.svg"
              containerRef={grid2Container}
            />
            <Card style={{ rotate: "6deg", top: "9%", left: "47%" }} text="MCP + A2A" containerRef={grid2Container} />
            <Card style={{ rotate: "-6deg", top: "68%", left: "46%" }} text="ServiceNow" containerRef={grid2Container} />
          </div>
        </div>
        {/* Grid 3 — Globe lazy loaded */}
        <div className="grid-black-color grid-3" ref={globeRef}>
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
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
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
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              The tools I reach for most.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
