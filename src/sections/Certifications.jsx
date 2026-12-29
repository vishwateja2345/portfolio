import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { certifications } from "../constants/certifications";

const SPEED = 45; // pixels per second

/** Endless strip of badges that bends in 3D towards the edges. Drag it, or hover to stop it. */
const Certifications = () => {
  const strip = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = strip.current;
    const items = [...el.children];
    let offset = 0;
    let held = false;
    let hovered = false;
    let dragX = 0;
    let moved = 0;
    let last = 0;
    let frame = 0;

    const layout = () => {
      const gap = items[0].offsetWidth;
      const total = gap * items.length;
      const half = el.offsetWidth / 2;
      items.forEach((item, i) => {
        // Wrap each badge around so the strip never ends and no link is duplicated.
        const x = ((((i * gap - offset + total / 2) % total) + total) % total) - total / 2;
        const t = Math.max(-1, Math.min(1, x / half));
        item.style.transform = `translateX(${x - gap / 2}px) translateZ(${-260 * t * t}px) rotateY(${-48 * t}deg)`;
        item.style.opacity = Math.abs(x) > half + gap ? 0 : 1 - 0.55 * Math.abs(t);
      });
    };

    const tick = (now) => {
      const dt = Math.min(now - (last || now), 50) / 1000;
      last = now;
      if (!held && !hovered && !reduced && !el.contains(document.activeElement)) offset += SPEED * dt;
      layout();
      frame = requestAnimationFrame(tick);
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
        moved = 0;
        dragX = e.clientX;
      },
      click: (e) => moved > 8 && e.preventDefault(),
      dragstart: (e) => e.preventDefault(),
      focusin: (e) => {
        const i = items.findIndex((item) => item.contains(e.target));
        if (e.target.matches(":focus-visible")) offset = i * items[0].offsetWidth;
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
      <h2 className="text-heading c-space">Certifications</h2>
      <ul
        ref={strip}
        className="relative mt-10 h-72 cursor-grab touch-pan-y select-none [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] [perspective:900px] active:cursor-grabbing md:h-96"
      >
        {certifications.map((cert) => (
          <li key={cert.id} className="absolute top-0 left-1/2 h-full w-48 md:w-72">
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              aria-label={cert.name}
              className="group flex h-full flex-col items-center justify-center gap-5"
            >
              <img
                src={cert.image}
                alt=""
                draggable={false}
                className="h-40 w-40 object-contain drop-shadow-[0_18px_30px_rgb(92_51_204/0.45)] transition-transform duration-300 group-hover:scale-110 md:h-60 md:w-60"
              />
              <span className="text-sm text-neutral-400 transition-colors group-hover:text-white md:text-base">{cert.code}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Certifications;
