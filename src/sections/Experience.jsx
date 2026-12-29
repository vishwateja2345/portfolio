import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Reveal from "../components/ui/Reveal";
import TiltCard from "../components/ui/TiltCard";
import { education, experience } from "../constants/profile";

const Experience = () => {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="mt-20 md:mt-30 c-space">
      <h2 className="text-heading">Experience</h2>

      <Reveal className="mt-12 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">{experience.role}</h3>
          <p className="text-lg text-aqua">{experience.company}</p>
        </div>
        <div className="text-neutral-400 md:text-right">
          <p>{experience.period}</p>
          <p className="text-sm">{experience.location}</p>
        </div>
      </Reveal>

      <div ref={track} className="relative mt-8 pl-8 md:pl-12">
        <div aria-hidden="true" className="absolute inset-y-0 left-2 w-px bg-white/10 md:left-4" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute inset-y-0 left-2 w-px origin-top bg-gradient-to-b from-aqua via-lavender to-coral md:left-4"
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {experience.highlights.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <TiltCard>
                  <h4 className="text-lg font-medium">{item.title}</h4>
                  <p className="mt-2 subtext">{item.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-10 flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-medium">{education.school}</h3>
          <p className="text-neutral-400">{education.degree}</p>
        </div>
        <div className="text-neutral-400 md:text-right">
          <p>{education.period}</p>
          <p className="text-sm">{education.detail}</p>
        </div>
      </Reveal>
    </section>
  );
};

export default Experience;
