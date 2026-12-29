/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Counts up to `value` the first time it is seen. Screen readers get the final value. */
const Counter = ({ value, prefix = "", suffix = "" }) => {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const format = (n) => `${prefix}${Math.round(n).toLocaleString("en-US")}${suffix}`;

  useEffect(() => {
    if (!seen || reduced || value < 10) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(n).toLocaleString("en-US")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [seen, reduced, value, prefix, suffix]);

  return (
    <>
      <span className="sr-only">{format(value)}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {format(value)}
      </span>
    </>
  );
};

export default Counter;
