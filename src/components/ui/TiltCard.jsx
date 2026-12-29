/* eslint-disable react/prop-types */
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { twMerge } from "tailwind-merge";

/** Card that tilts in 3D towards the pointer, with a light that follows it. */
const TiltCard = ({ children, className, max = 7 }) => {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const left = useTransform(px, (v) => v * 100);
  const top = useTransform(py, (v) => v * 100);
  const light = useMotionTemplate`radial-gradient(22rem circle at ${left}% ${top}%, rgb(122 87 219 / 0.28), transparent 65%)`;

  const onPointerMove = (e) => {
    if (reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className="h-full" style={{ perspective: 900 }} onPointerMove={onPointerMove} onPointerLeave={reset}>
      <motion.div
        style={{ rotateX, rotateY }}
        className={twMerge(
          "group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-storm/80 to-indigo/80 p-6",
          className
        )}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: light }}
        />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
};

export default TiltCard;
