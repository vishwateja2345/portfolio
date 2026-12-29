import { memo } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { playSound } from "../lib/sound.js";

const COVER = {
  ai: "from-royal/60 via-indigo to-midnight",
  fullstack: "from-aqua/35 via-navy to-midnight",
  systems: "from-orange/40 via-navy to-midnight",
};
const TILT = 7; // degrees at the card edge
const spring = { stiffness: 220, damping: 22 };

const linkClass =
  "relative z-10 inline-flex min-h-10 items-center text-sm font-medium text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const ProjectCard = memo(({ project, onOpen }) => {
  const { title, tagline, badge, description, techStack, image, cover, href } =
    project;
  const large = project.featured;
  const shownTech = techStack.slice(0, large ? 5 : 3);
  const reduceMotion = useReducedMotion();

  // Pointer position inside the card, 0 to 1 on each axis
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [TILT, -TILT]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-TILT, TILT]), spring);
  const glareX = useTransform(x, [0, 1], [0, 100]);
  const glareY = useTransform(y, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.12), transparent 65%)`;

  const handleMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
  };
  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      className="h-full"
      style={{ perspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") playSound("hover");
      }}
    >
      <motion.article
        style={{ rotateX, rotateY }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d20] transition-[border-color,box-shadow] duration-300 focus-within:border-aqua/60 hover:border-lavender/60 hover:shadow-2xl hover:shadow-royal/20"
      >
        <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-white/10 bg-midnight">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          ) : (
            <div
              className={`flex h-full flex-col justify-end bg-gradient-to-br p-5 sm:p-6 ${COVER[project.category]}`}
            >
              <span
                className={`font-bold leading-none ${large ? "text-6xl sm:text-7xl" : "text-5xl"}`}
              >
                {cover.stat}
              </span>
              <span className="mt-2 text-sm text-neutral-200">
                {cover.label}
              </span>
            </div>
          )}
        </div>

        <div className={`flex flex-1 flex-col ${large ? "p-5 sm:p-6" : "p-5"}`}>
          {badge && (
            <p className="mb-1.5 text-sm font-medium text-sand">{badge}</p>
          )}
          <h3 className={`font-bold ${large ? "text-2xl" : "text-lg"}`}>
            {/* The button's ::after covers the card, so the whole card opens it */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
              className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-aqua"
            >
              {title}
            </button>
          </h3>
          <p className="mt-0.5 text-sm text-neutral-400">{tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            {description}
          </p>

          <div className="mt-auto pt-4">
            <p className="text-sm text-neutral-400">
              {shownTech.join(", ")}
              {techStack.length > shownTech.length &&
                ` and ${techStack.length - shownTech.length} more`}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5">
              <span
                aria-hidden="true"
                className="text-sm font-medium text-aqua transition-colors group-hover:text-white"
              >
                View details
              </span>
              {href.live && (
                <a
                  href={href.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${title} live demo`}
                  className={linkClass}
                >
                  Live demo
                </a>
              )}
              {href.github && (
                <a
                  href={href.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${title} on GitHub`}
                  className={linkClass}
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.article>
    </div>
  );
});

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
