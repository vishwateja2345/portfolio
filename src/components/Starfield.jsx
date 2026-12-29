import { useEffect, useRef } from "react";

const COUNT = 170;
const COLORS = ["#ffffff", "#ffffff", "#8ff0f5", "#c9b8ff", "#ffc9a8"];

/** Stars behind the whole page. Near ones move faster, and fast scrolling stretches them into warp streaks. */
const Starfield = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.15 + Math.random() ** 2 * 0.85,
      phase: Math.random() * 6.28,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    let w = 0;
    let h = 0;
    let frame = 0;
    let lastY = window.scrollY;
    let speed = 0;

    const draw = (now) => {
      const y = window.scrollY;
      speed += (y - lastY - speed) * 0.15;
      lastY = y;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const s of stars) {
        const sy = (((s.y * h - y * s.depth * 0.35) % h) + h) % h;
        const streak = still ? 0 : Math.max(-90, Math.min(90, speed * s.depth * 1.6));
        ctx.globalAlpha = (0.35 + 0.65 * s.depth) * (still ? 0.8 : 0.75 + 0.25 * Math.sin(now / 900 + s.phase));
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 0.6 + s.depth * 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x * w, sy);
        ctx.lineTo(s.x * w, sy + streak + 0.01);
        ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0);
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(draw);
    };
    resize();
    onVisibility();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-60 size-full" />;
};

export default Starfield;
