/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useMediaQuery } from "react-responsive";
import { lilly } from "../constants/profile";

const Scene = ({ scene, className }) => (
  <figure className={`relative shrink-0 overflow-hidden rounded-3xl ${className}`}>
    <img src={scene.image} alt="" loading="lazy" className="size-full object-cover" />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary via-primary/75 to-transparent p-6 pt-24 md:p-10 md:pt-36">
      <h3 className="text-2xl font-bold md:text-4xl">{scene.title}</h3>
      <p className="mt-2 max-w-xl text-neutral-200 md:text-lg">{scene.body}</p>
    </figcaption>
  </figure>
);

const heading = <h2 className="text-heading">My day job, at Eli Lilly</h2>;

/** Pins to the screen and slides the scenes sideways while the page scrolls down. */
const Sideways = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Travel is the track's width beyond the screen: three 70vw scenes, two gaps and the side padding.
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0vw", `-${lilly.length * 70 + (lilly.length - 1) * 2 + 16 - 100}vw`]);
  return (
    <section ref={ref} className="relative ml-[calc(50%-50vw)] w-screen" style={{ height: `${lilly.length * 100}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-14">
        <div className="px-[8vw]">{heading}</div>
        <motion.div style={{ x }} className="flex gap-[2vw] px-[8vw]">
          {lilly.map((scene) => (
            <Scene key={scene.title} scene={scene} className="h-[66vh] w-[70vw]" />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Experience = () => {
  const wide = useMediaQuery({ minWidth: 768 });
  const reduced = useReducedMotion();
  if (wide && !reduced) return <Sideways />;
  return (
    <section className="mt-20 c-space">
      {heading}
      <div className="mt-10 grid gap-4">
        {lilly.map((scene) => (
          <Scene key={scene.title} scene={scene} className="aspect-[4/5] sm:aspect-video" />
        ))}
      </div>
    </section>
  );
};

export default Experience;
