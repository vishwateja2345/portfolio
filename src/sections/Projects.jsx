import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { myProjects } from "../constants";
import Heading from "../components/ui/Heading";
import ScrollIn from "../components/ui/ScrollIn";
import ProjectCard from "../components/Project";
import { morphClose, morphOpen } from "../morph";

// Code-split: the dialog loads when a project is first opened
const loadDetails = () => import("../components/ProjectDetails");

const tabs = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "fullstack", label: "Full Stack" },
  { id: "systems", label: "Backend & Systems" },
].map((tab) => ({
  ...tab,
  projects: tab.id === "all" ? myProjects : myProjects.filter((p) => p.category === tab.id),
}));

const Projects = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [open, setOpen] = useState(null); // { project, Details }
  const cardImage = useRef(null);
  const openProject = useCallback(async (project, image) => {
    // Load first, so the page never waits half-way through the transition
    const { default: Details } = await loadDetails();
    cardImage.current = image;
    morphOpen(image, () => setOpen({ project, Details }));
  }, []);
  const closeProject = useCallback(() => morphClose(cardImage.current, () => setOpen(null)), []);
  const { projects } = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="relative c-space section-spacing">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Heading>My Projects</Heading>
        <a
          href="https://github.com/vishwateja2345"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-white"
        >
          <img src="/assets/logos/github.svg" className="size-4 opacity-60 invert" alt="" width={16} height={16} />
          View all on GitHub
        </a>
      </div>

      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-aqua sm:px-5 ${
              activeTab === tab.id ? "text-white" : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {activeTab === tab.id && (
              <motion.span
                layoutId="activeProjectTab"
                className="absolute inset-0 rounded-full border border-lavender/40 bg-gradient-to-r from-lavender/30 to-royal/30"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">
              {tab.label} <span className="text-neutral-400">{tab.projects.length}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

      <ul className="relative mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {projects.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <ScrollIn delay={(i % 3) * 0.12} className="h-full">
                <ProjectCard project={project} onOpen={openProject} />
              </ScrollIn>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* In a portal so no transformed ancestor can trap the fixed dialog */}
      {open && createPortal(<open.Details project={open.project} onClose={closeProject} />, document.body)}
    </section>
  );
};

export default Projects;
