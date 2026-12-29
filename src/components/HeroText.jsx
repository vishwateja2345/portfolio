import { motion } from "motion/react";
import { FlipWords } from "./FlipWords";
import { profile } from "../constants/profile";

const words = ["AI Agents", "Backend Systems", "Rust Databases", "Full-Stack Apps"];

const enter = (delay) => ({
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { delay, duration: 0.6 },
});

const HeroText = () => (
  <div className="z-10 mt-24 text-center md:mt-36 md:text-left lg:px-15">
    <motion.h1 className="text-3xl font-medium md:text-4xl" {...enter(0.2)}>
      Hi, I&apos;m Vishwateja
    </motion.h1>
    <motion.p className="mt-2 text-4xl font-medium text-neutral-300 md:text-5xl" {...enter(0.35)}>
      I build
    </motion.p>
    <motion.div {...enter(0.5)}>
      <FlipWords words={words} className="text-4xl font-black text-white md:text-6xl lg:text-7xl" />
    </motion.div>
    <motion.p className="mt-3 max-w-lg text-base text-neutral-100 [text-shadow:0_1px_12px_rgb(3_4_18/0.9)] md:text-lg" {...enter(0.65)}>
      Software Engineering Intern at Eli Lilly, working on MCP and A2A integrations and ServiceNow AI agents.
    </motion.p>
    <motion.div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start" {...enter(0.8)}>
      <a href="#work" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-primary hover-animation">
        See my work
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-white/30 bg-primary/40 px-6 py-3 text-sm backdrop-blur hover-animation"
      >
        GitHub
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-white/30 bg-primary/40 px-6 py-3 text-sm backdrop-blur hover-animation"
      >
        LinkedIn
      </a>
    </motion.div>
  </div>
);

export default HeroText;
