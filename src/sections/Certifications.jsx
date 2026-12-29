import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import Heading from "../components/ui/Heading";
import { certifications } from "../constants/certifications";

const SPEED = 45; // pixels per second

const controlClass =
  "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 text-sm font-medium text-white transition-colors hover:border-lavender/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const Icon = ({ d }) => (
  <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** Endless strip of badges. Stop it, step it with the arrows, or drag it; each badge opens its verification page. */
const Certifications = () => {
  const strip = useRef(null);
  const control = useRef({ playing: true, step: () => {} });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    control.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    const el = strip.current;
    const items = [...el.children];
    let offset = 0;
    let target = null; // set while an arrow or keyboard focus is moving the strip
    let held = false;
    let hovered = false;
    let dragX = 0;
    let moved = 0;
    let last = 0;
    let frame = 0;

    const layout = () => {
      const gap = items[0].offsetWidth;
      const total = gap * items.length;
      items.forEach((item, i) => {
        // Wrap each badge around so the strip never ends and no link is duplicated.
        const x = ((((i * gap - offset + total / 2) % total) + total) % total) - total / 2;
        item.style.transform = `translateX(${x - gap / 2}px)`;
      });
    };

    const tick = (now) => {
      const dt = Math.min(now - (last || now), 50) / 1000;
      last = now;
      if (target !== null) {
        offset += (target - offset) * (reduced ? 1 : 1 - Math.exp(-10 * dt));
        if (Math.abs(target - offset) < 0.5) {
          offset = target;
          target = null;
        }
      } else if (control.current.playing && !held && !hovered && !el.contains(document.activeElement)) {
        offset += SPEED * dt;
      }
      layout();
      frame = requestAnimationFrame(tick);
    };

    control.current.step = (direction) => {
      const gap = items[0].offsetWidth;
      target = (Math.round((target ?? offset) / gap) + direction) * gap;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    layout();
    visibility.observe(el);

    const on = {
      pointerenter: (e) => (hovered = e.pointerType === "mouse"),
      pointerleave: () => (hovered = false),
      pointerdown: (e) => {
        held = true;
        target = null;
        moved = 0;
        dragX = e.clientX;
      },
      click: (e) => moved > 8 && e.preventDefault(),
      dragstart: (e) => e.preventDefault(),
      focusin: (e) => {
        const i = items.findIndex((item) => item.contains(e.target));
        if (e.target.matches(":focus-visible")) target = i * items[0].offsetWidth;
      },
    };
    const move = (e) => {
      if (!held) return;
      offset -= e.clientX - dragX;
      moved += Math.abs(e.clientX - dragX);
      dragX = e.clientX;
    };
    const release = () => (held = false);
    Object.entries(on).forEach(([name, fn]) => el.addEventListener(name, fn));
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      Object.entries(on).forEach(([name, fn]) => el.removeEventListener(name, fn));
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [reduced]);

  return (
    <section className="mt-20 overflow-hidden md:mt-30">
      <div className="c-space flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading>Certifications</Heading>
          <p className="mt-2 text-neutral-400">Click a badge to verify it.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous badge" className={controlClass} onClick={() => control.current.step(-1)}>
            <Icon d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" className={`${controlClass} w-26`} onClick={() => setPlaying((on) => !on)}>
            <Icon d={playing ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z"} />
            {playing ? "Stop" : "Play"}
          </button>
          <button type="button" aria-label="Next badge" className={controlClass} onClick={() => control.current.step(1)}>
            <Icon d="M9 6l6 6-6 6" />
          </button>
        </div>
      </div>
      <ul ref={strip} className="relative mt-10 h-72 cursor-grab md:[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)] touch-pan-y select-none active:cursor-grabbing md:h-84">
        {certifications.map((cert) => (
          <li key={cert.id} className="absolute top-0 left-1/2 h-full w-56 px-2.5 md:w-72">
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Verify ${cert.name}`}
              className="group flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-[#0b0f24] transition-colors hover:border-lavender/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aqua"
            >
              <img
                src={cert.image}
                alt=""
                draggable={false}
                className="size-36 object-contain transition-transform duration-300 group-hover:scale-105 md:size-48"
              />
              <span className="font-medium text-white">{cert.code}</span>
              <span className="text-sm text-lavender transition-colors group-hover:text-white">Verify ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Certifications;
