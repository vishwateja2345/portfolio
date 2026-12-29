import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { FlipWords } from "./FlipWords";
import { scrollToId } from "../scroll";

const words = ["AI Agents", "Backend", "Full-Stack", "Cloud"];

const enter = (delay) => ({
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { delay, duration: 0.6 },
});

const HeroText = () => {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 170]);
  const scale = useTransform(scrollY, [0, 700], [1, 0.88]);
  const opacity = useTransform(scrollY, [120, 560], [1, 0]);
  return (
  <motion.div
    style={reduced ? undefined : { y, scale, opacity }}
    className="z-10 mt-24 origin-top text-center md:mt-40 md:origin-top-left md:text-left lg:px-15"
  >
    <motion.h1 className="text-3xl font-medium md:text-4xl" {...enter(0.3)}>
      Hi, I&apos;m Vishwa Teja
    </motion.h1>
    <motion.p className="mt-2 text-4xl font-medium text-neutral-300 md:text-5xl" {...enter(0.5)}>
      Creating Intelligent <br /> Products with
    </motion.p>
    <motion.div {...enter(0.7)}>
      <FlipWords words={words} className="text-5xl font-black text-white md:text-7xl" />
    </motion.div>
    <motion.p className="text-3xl font-medium text-neutral-300 md:text-4xl" {...enter(0.9)}>
      Solutions
    </motion.p>
    <motion.a
      href="#work"
      onClick={(event) => {
        event.preventDefault();
        scrollToId("work");
      }}
      className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-primary hover-animation"
      {...enter(1.1)}
    >
      See my work
    </motion.a>
  </motion.div>
  );
};

export default HeroText;
