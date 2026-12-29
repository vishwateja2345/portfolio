import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Heading from "../components/ui/Heading";
import ScrollIn from "../components/ui/ScrollIn";
import { experiences } from "../constants/profile";

/** Timeline whose line fills in as the page scrolls past it. */
const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section className="mt-20 c-space md:mt-30">
      <Heading>My Work Experience</Heading>
      <ol ref={ref} className="relative mt-10 space-y-16 py-4 md:mt-14">
        <li aria-hidden="true" className="absolute inset-y-0 left-[7px] m-0 w-0.5 bg-gradient-to-b from-neutral-700 to-transparent">
          <motion.div
            style={{ scaleY: scrollYProgress, opacity }}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-lavender via-purple-500 to-aqua"
          />
        </li>
        {experiences.map((item) => (
          <li key={item.company} className="relative grid gap-5 pl-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:pl-16">
            <span aria-hidden="true" className="absolute top-2 left-0 size-4 rounded-full border-2 border-lavender bg-midnight shadow-[0_0_16px_var(--color-lavender)]" />
            <ScrollIn x={-60} y={30} tilt={0}>
              <p className="text-2xl font-bold text-neutral-300 md:text-4xl">{item.date}</p>
              <h3 className="mt-2 text-xl font-bold text-neutral-300 md:text-2xl">{item.title}</h3>
              <p className="mt-1 text-lg font-medium text-neutral-400 md:text-xl">{item.company}</p>
            </ScrollIn>
            <dl className="space-y-5 md:pt-2">
              {item.contents.map(({ label, text }) => (
                <ScrollIn key={label} x={60} y={30} tilt={0}>
                  <dt className="font-semibold text-aqua md:text-lg">{label}</dt>
                  <dd className="mt-1 leading-relaxed text-neutral-300">{text}</dd>
                </ScrollIn>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
