import { Suspense, lazy, useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { myProjects } from "../constants";
import ProjectCard from "../components/Project";
import { playSound } from "../lib/sound.js";

// Code-split: the dialog loads when a project is first opened
const ProjectDetails = lazy(() => import("../components/ProjectDetails"));

const filters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI and Agents" },
  { id: "fullstack", label: "Full Stack" },
  { id: "systems", label: "Backend and Systems" },
];

const Grid = ({ projects, columns, onOpen }) => (
  <motion.ul layout className={`grid grid-cols-1 gap-6 ${columns}`}>
    <AnimatePresence mode="popLayout" initial={false}>
      {projects.map((project) => (
        <motion.li
          key={project.id}
          layout
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <ProjectCard project={project} onOpen={onOpen} />
        </motion.li>
      ))}
    </AnimatePresence>
  </motion.ul>
);

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const { featured, more } = useMemo(() => {
    const visible = myProjects.filter(
      (p) => filter === "all" || p.category === filter
    );
    return {
      featured: visible.filter((p) => p.featured),
      more: visible.filter((p) => !p.featured),
    };
  }, [filter]);

  const openProject = useCallback((project) => {
    playSound("select");
    setSelected(project);
  }, []);
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative c-space section-spacing"
       
        aria-labelledby="projects-heading"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="projects-heading" className="text-heading">
            My Projects
          </h2>
          <a
            href="https://github.com/vishwateja2345"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-neutral-400 transition-colors hover:text-white"
          >
            <img
              src="/assets/logos/github.svg"
              className="size-4 opacity-70 invert"
              alt=""
              width={16}
              height={16}
            />
            View all on GitHub
          </a>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          className="mt-8 flex flex-wrap gap-x-1 gap-y-2"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => {
                playSound("select");
                setFilter(id);
              }}
              className={`relative cursor-pointer rounded-full px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-aqua ${
                filter === id
                  ? "text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {filter === id && (
                <motion.span
                  layoutId="activeProjectFilter"
                  className="absolute inset-0 rounded-full border border-lavender/50 bg-royal/30"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <Grid
            projects={featured}
            columns="md:grid-cols-2"
            onOpen={openProject}
          />
        </div>

        {more.length > 0 && (
          <motion.div layout="position" className="mt-14">
            <h3 className="mb-6 text-xl font-semibold text-neutral-200">
              More projects
            </h3>
            <Grid
              projects={more}
              columns="sm:grid-cols-2 lg:grid-cols-3"
              onOpen={openProject}
            />
          </motion.div>
        )}

        {/* In a portal so no transformed ancestor can trap the fixed dialog */}
        {createPortal(
          <Suspense fallback={null}>
            <AnimatePresence>
              {selected && (
                <ProjectDetails
                  key={selected.id}
                  project={selected}
                  onClose={closeProject}
                />
              )}
            </AnimatePresence>
          </Suspense>,
          document.body
        )}
      </section>
    </MotionConfig>
  );
};

export default Projects;
