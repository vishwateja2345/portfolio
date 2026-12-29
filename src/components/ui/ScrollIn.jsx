/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Moves its content into place as it is scrolled into view, and back out again.
 * `x` and `y` are the starting offsets in pixels, `tilt` the starting lean in degrees.
 */
const ScrollIn = ({ children, className, innerRef, x = 0, y = 90, tilt = 14, delay = 0 }) => {
  const own = useRef(null);
  const ref = innerRef ?? own;
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.72"] });
  // `delay` (0 to 0.4) holds back later cards in a row so they follow one another
  const eased = useTransform(scrollYProgress, [delay, 0.6 + delay], [0, 1]);
  const progress = useSpring(eased, { stiffness: 170, damping: 28, mass: 0.6 });
  const style = {
    x: useTransform(progress, [0, 1], [x, 0]),
    y: useTransform(progress, [0, 1], [y, 0]),
    rotateX: useTransform(progress, [0, 1], [tilt, 0]),
    scale: useTransform(progress, [0, 1], [0.93, 1]),
    opacity: useTransform(progress, [0, 0.7], [0, 1]),
    transformPerspective: 1100,
  };
  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : style}>
      {children}
    </motion.div>
  );
};

export default ScrollIn;
