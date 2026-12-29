/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const linkClass = "relative z-10 py-2 text-neutral-200 underline decoration-white/30 underline-offset-4 hover:text-white";

const StackCard = ({ project, index, count, progress, onOpen }) => {
  const reduced = useReducedMotion();
  // Each card shrinks back a little as the next ones slide over it.
  const scale = useTransform(progress, [index / count, 1], [1, reduced ? 1 : 1 - (count - 1 - index) * 0.035]);
  const { title, tagline, image, href } = project;

  return (
    <li className="mb-6 md:sticky md:mb-[12vh]" style={{ top: `calc(5.5rem + ${index * 0.8}rem)` }}>
      <motion.article
        style={{ scale }}
        className="group relative origin-top overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d20] shadow-[0_-20px_60px_rgb(3_4_18/0.8)]"
      >
        <div className="aspect-video overflow-hidden md:aspect-auto md:h-[66vh]">
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-col gap-2 p-5 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:bg-gradient-to-t md:from-primary md:via-primary/85 md:to-transparent md:p-8 md:pt-28">
          <div>
            <h3 className="text-2xl font-bold md:text-4xl">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpen(project)}
                className="cursor-pointer text-left after:absolute after:inset-0"
              >
                {title}
              </button>
            </h3>
            <p className="mt-1 text-neutral-200 md:text-lg">{tagline}</p>
          </div>
          <div className="flex gap-6">
            {href.live && (
              <a href={href.live} target="_blank" rel="noreferrer" aria-label={`${title} live demo`} className={linkClass}>
                Live demo
              </a>
            )}
            {href.github && (
              <a href={href.github} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`} className={linkClass}>
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </li>
  );
};

/** Full-width project cards that pin and pile up as you scroll. */
const ProjectStack = ({ projects, onOpen }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ul ref={ref}>
      {projects.map((project, i) => (
        <StackCard
          key={project.id}
          project={project}
          index={i}
          count={projects.length}
          progress={scrollYProgress}
          onOpen={onOpen}
        />
      ))}
    </ul>
  );
};

export default ProjectStack;
