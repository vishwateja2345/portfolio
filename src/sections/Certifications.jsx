/* eslint-disable react/prop-types */
import { lazy, Suspense, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  certifications,
  issuerColors,
  issuers,
} from "../constants/certifications";
import CanvasBoundary from "../components/certs/CanvasBoundary";
import { useInView } from "../hooks/useInView";
import { playSound } from "../lib/sound";
import "../components/certs/certs.css";

// three.js is only fetched when the section is close to the viewport
const MedalCanvas = lazy(() => import("../components/certs/MedalCanvas"));

const SWIPE_PX = 40;

const hasWebGL = (() => {
  let result;
  return () => {
    if (result === undefined) {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        result = Boolean(gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        result = false;
      }
    }
    return result;
  };
})();

const ArrowButton = ({ label, path, onClick, className }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`absolute top-[140px] sm:top-[180px] z-10 -translate-y-1/2 inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-primary/60 text-neutral-300 cursor-pointer transition-colors hover:text-white hover:border-white/30 focus-visible:outline-2 focus-visible:outline-aqua ${className}`}
  >
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  </button>
);

const Certifications = () => {
  const reducedMotion = useReducedMotion();
  const [stageRef, stageInView] = useInView({
    rootMargin: "0px",
    triggerOnce: false,
  });
  const [loadRef, shouldLoad] = useInView({ rootMargin: "300px" });
  const [issuer, setIssuer] = useState("All");
  const [activeId, setActiveId] = useState(certifications[0].id);
  const [viewed, setViewed] = useState(() => new Set([certifications[0].id]));
  const [spinKey, setSpinKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const swipeStart = useRef(null);
  const swiped = useRef(false);

  const visibleCerts =
    issuer === "All"
      ? certifications
      : certifications.filter((c) => c.issuer === issuer);
  const activeIndex = visibleCerts.findIndex((c) => c.id === activeId);
  const active = visibleCerts[activeIndex];

  const select = (id) => {
    setActiveId(id);
    setSpinKey((n) => n + 1);
    if (viewed.has(id)) {
      playSound("select");
    } else {
      setViewed(new Set(viewed).add(id));
      setBurstKey((n) => n + 1);
      playSound("unlock");
    }
  };

  const step = (direction) => {
    const count = visibleCerts.length;
    select(visibleCerts[(activeIndex + direction + count) % count].id);
  };

  const changeIssuer = (next) => {
    if (next === issuer) return;
    setIssuer(next);
    if (next !== "All" && active.issuer !== next) {
      select(certifications.find((c) => c.issuer === next).id);
    } else {
      playSound("select");
    }
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  };

  const onPointerUp = (event) => {
    if (swipeStart.current === null) return;
    const moved = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(moved) < SWIPE_PX) return;
    swiped.current = true;
    step(moved < 0 ? 1 : -1);
  };

  const selectFromCanvas = (id) => {
    // The click that ends a swipe must not also select a medal.
    if (!swiped.current) select(id);
  };

  const flatBadge = (
    <div className="flex h-full items-center justify-center">
      <img
        src={active.image}
        alt=""
        width={220}
        height={220}
        className="size-[220px] object-contain"
      />
    </div>
  );

  return (
    <section
      ref={loadRef}
      className="relative c-space section-spacing"
     
      aria-labelledby="certifications-title"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="certifications-title" className="text-heading">
          Certifications
        </h2>
        <p className="text-sm text-neutral-400">
          <span className="font-semibold text-white">
            {certifications.length} earned
          </span>
          , {viewed.size === certifications.length
            ? "all explored"
            : `${viewed.size} explored`}
        </p>
      </div>

      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter certifications by issuer"
      >
        {issuers.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={issuer === name}
            onClick={() => changeIssuer(name)}
            className={`relative px-5 py-2.5 text-sm font-medium rounded-full cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-aqua ${
              issuer === name
                ? "text-white"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {issuer === name && (
              <motion.span
                layoutId="activeCertTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-lavender/30 to-royal/30 border border-lavender/40"
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 30 }
                }
              />
            )}
            <span className="relative z-10">{name}</span>
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-6 h-[1px] w-full" />

      {/* 3D stage */}
      <div
        className="cert-stage relative mt-6 rounded-2xl"
        style={{ "--cert-color": issuerColors[active.issuer] }}
        onKeyDown={onKeyDown}
        role="group"
        aria-label="Badge viewer. Use the left and right arrow keys to change badge."
      >
        <div
          ref={stageRef}
          className="h-[280px] sm:h-[360px]"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(event) => {
            swipeStart.current = event.clientX;
            swiped.current = false;
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStart.current = null)}
          aria-hidden="true"
        >
          {shouldLoad && hasWebGL() ? (
            <CanvasBoundary fallback={flatBadge}>
              <Suspense fallback={flatBadge}>
                <MedalCanvas
                  certs={visibleCerts}
                  activeIndex={activeIndex}
                  spinKey={spinKey}
                  burstKey={burstKey}
                  visible={stageInView}
                  still={Boolean(reducedMotion)}
                  onSelect={selectFromCanvas}
                  onHover={() => playSound("hover")}
                />
              </Suspense>
            </CanvasBoundary>
          ) : (
            flatBadge
          )}
        </div>
        <ArrowButton
          label="Previous badge"
          path="m15 5-7 7 7 7"
          onClick={() => step(-1)}
          className="left-1 sm:left-4"
        />
        <ArrowButton
          label="Next badge"
          path="m9 5 7 7-7 7"
          onClick={() => step(1)}
          className="right-1 sm:right-4"
        />

        <div
          className="mx-auto flex min-h-[11.5rem] sm:min-h-[10.5rem] max-w-xl flex-col items-center px-4 pb-6 text-center"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : -10 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="flex flex-col items-center"
            >
              <p
                className="text-sm font-medium"
                style={{ color: issuerColors[active.issuer] }}
              >
                {active.issuer}
              </p>
              <p className="mt-1 text-lg font-semibold text-balance md:text-xl">
                {active.name}
              </p>
              <a
                href={active.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 rounded-full bg-gradient-to-r from-lavender to-royal px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
              >
                Verify credential
                <span className="sr-only">: {active.name} (opens in a new tab)</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Full list: works without WebGL */}
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleCerts.map((cert) => (
          <li
            key={cert.id}
            data-active={cert.id === activeId}
            className="cert-card flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-storm to-indigo"
            style={{ "--cert-color": issuerColors[cert.issuer] }}
            onPointerEnter={(event) =>
              event.pointerType === "mouse" && playSound("hover")
            }
          >
            <button
              type="button"
              onClick={() => select(cert.id)}
              aria-pressed={cert.id === activeId}
              className="flex flex-1 items-center gap-4 rounded-t-2xl p-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-aqua sm:flex-col sm:pt-6 sm:text-center"
            >
              <img
                src={cert.image}
                alt=""
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="cert-card-badge size-20 shrink-0 object-contain sm:size-28"
              />
              <span className="text-sm leading-snug font-medium text-balance">
                {cert.name}
              </span>
            </button>
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="mx-4 border-t border-white/10 py-3 text-center text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-aqua"
            >
              Verify<span className="sr-only"> {cert.name} (opens in a new tab)</span>{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Certifications;
