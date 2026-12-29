/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

const rows = [
  ["claude", "mcp", "servicenow", "langgraph", "python", "fastapi", "pytorch", "tensorflow", "azure"],
  ["rust", "java", "go", "spring", "nodejs", "kafka", "postgres", "redis", "mongodb"],
  ["react", "ts", "next", "docker", "kubernetes", "aws", "git", "github", "linux"],
];

const SPEED = 2.6; // percent of one set of icons per second

const Row = ({ icons, direction, boost, active }) => {
  const offset = useMotionValue(0);
  const hovered = useRef(false);
  const heading = useRef(1);
  // The track holds two identical sets, so wrapping at one set (half the track) is seamless
  const x = useTransform(offset, (v) => `${(((v % 100) + 100) % 100) / 2 - 50}%`);

  useAnimationFrame((_, delta) => {
    if (!active || hovered.current) return;
    const push = boost.get();
    if (Math.abs(push) > 0.4) heading.current = Math.sign(push);
    offset.set(offset.get() + direction * heading.current * SPEED * (1 + Math.abs(push)) * (Math.min(delta, 50) / 1000));
  });

  return (
    <motion.div
      style={{ x }}
      onPointerEnter={(e) => (hovered.current = e.pointerType === "mouse")}
      onPointerLeave={() => (hovered.current = false)}
      className="flex w-max shrink-0"
    >
      {[...icons, ...icons].map((icon, i) => (
        <img
          key={i}
          src={`/assets/tiles/${icon}.svg`}
          alt=""
          draggable={false}
          className="mr-4 size-14 shrink-0 transition-transform duration-200 hover:-translate-y-1 hover:scale-110 md:size-16"
        />
      ))}
    </motion.div>
  );
};

/** Rows of tool icons that drift in alternate directions, and follow the page's scroll speed and direction. */
const TechRows = () => {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-9, 0, 9]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Tools I use, including Claude, MCP, ServiceNow, LangGraph, Python, Rust, Java, Go, React, Azure and AWS"
      className="absolute inset-0 flex flex-col justify-center gap-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      {rows.map((icons, i) => (
        <Row key={icons[0]} icons={icons} direction={i % 2 ? 1 : -1} boost={boost} active={inView && !reduced} />
      ))}
    </div>
  );
};

export default TechRows;
