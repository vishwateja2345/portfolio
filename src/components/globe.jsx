/* eslint-disable react/prop-types */
import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const HYDERABAD = [17.385, 78.4867];
const START_PHI = 3.3; // turns India towards the viewer

/** Dotted globe that spins slowly and can be dragged. Stops drawing while off screen. */
export function Globe({ className = "" }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    let phi = START_PHI;
    let dragX = null;
    let frame = 0;
    const size = canvas.offsetWidth;

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio, 2),
      width: size,
      height: size,
      phi,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 12000,
      mapBrightness: 7,
      baseColor: [0.35, 0.33, 0.55],
      markerColor: [0.2, 0.76, 0.8],
      glowColor: [0.25, 0.2, 0.5],
      markers: [{ location: HYDERABAD, size: 0.08 }],
    });

    const draw = () => {
      if (dragX === null && !reduced) phi += 0.003;
      globe.update({ phi });
      frame = requestAnimationFrame(draw);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    const down = (e) => {
      dragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (dragX === null) return;
      phi += (e.clientX - dragX) / 200;
      dragX = e.clientX;
    };
    const up = () => {
      dragX = null;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      globe.destroy();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`size-[30rem] cursor-grab touch-pan-y active:cursor-grabbing ${className}`}
    />
  );
}
