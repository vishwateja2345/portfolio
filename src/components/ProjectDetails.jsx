import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { canMorph } from "../morph";

const actionClass =
  "inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const ProjectDetails = ({ project, onClose }) => {
  const { title, tagline, badge, description, highlights, techStack, image, href } =
    project;
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Move focus into the dialog, lock page scroll, and undo both on close
  useEffect(() => {
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep Tab inside the dialog
      const items = dialogRef.current?.querySelectorAll("button, a[href]");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = dialogRef.current.contains(document.activeElement);
      if (event.shiftKey && (!inside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      data-lenis-prevent
      className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-black/80"
      initial={canMorph() ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="flex min-h-full items-start justify-center p-3 sm:items-center sm:p-8"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d20] shadow-2xl shadow-black/60"
          style={{ transformPerspective: 1200 }}
          initial={canMorph() ? false : { y: 48, rotateX: 8, scale: 0.97 }}
          animate={{ y: 0, rotateX: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-3 top-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-aqua"
          >
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>

          {image && (
            <img
              src={image}
              alt=""
              style={{ viewTransitionName: "project-image" }}
              width={1600}
              height={837}
              className="aspect-[1734/907] w-full border-b border-white/10 object-cover object-top"
            />
          )}

          <div className="p-5 sm:p-8">
            {badge && (
              <p className="mb-1.5 pr-12 text-sm font-medium text-sand">{badge}</p>
            )}
            <h3 id="project-dialog-title" className="pr-12 text-3xl font-bold">
              {title}
            </h3>
            <p className="mt-1 text-neutral-400">{tagline}</p>
            <p className="mt-5 leading-relaxed text-neutral-200">{description}</p>

            <h4 className="mt-7 font-semibold">What it does</h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300 marker:text-aqua">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="mt-7 font-semibold">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-200"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {href.live && (
                <a
                  href={href.live}
                  target="_blank"
                  rel="noreferrer"
                  className={`${actionClass} bg-royal text-white hover:bg-lavender`}
                >
                  Open live demo
                </a>
              )}
              {href.github && (
                <a
                  href={href.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`${actionClass} border border-white/20 text-neutral-200 hover:bg-white/10 hover:text-white`}
                >
                  View on GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
