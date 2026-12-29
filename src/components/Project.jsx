import { memo } from "react";

const CATEGORY = {
  ai: {
    label: "AI & Agents",
    text: "text-violet-300",
    glow: "from-violet-500/20",
    ring: "hover:border-violet-400/50",
    accent: "from-violet-400 to-fuchsia-500",
  },
  fullstack: {
    label: "Full Stack",
    text: "text-emerald-300",
    glow: "from-emerald-500/20",
    ring: "hover:border-emerald-400/50",
    accent: "from-emerald-400 to-teal-500",
  },
  systems: {
    label: "Backend & Systems",
    text: "text-sky-300",
    glow: "from-sky-500/20",
    ring: "hover:border-sky-400/50",
    accent: "from-sky-400 to-blue-500",
  },
};

const ProjectCard = memo(({ project, onOpen }) => {
  const { title, tagline, description, techStack, image } = project;
  const cat = CATEGORY[project.category];

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f24] transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/50 ${cat.ring}`}
    >
      <div className={`absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r ${cat.accent} opacity-50 transition-opacity duration-300 group-hover:opacity-100`} />
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${cat.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

      <div className="relative aspect-[1734/907] w-full overflow-hidden border-b border-white/10">
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className={`text-xs font-semibold ${cat.text}`}>{cat.label}</p>
        <h3 className="mt-1.5 text-xl font-semibold text-white">
          {/* The button's ::after covers the card, so the whole card is clickable */}
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget.closest("article").querySelector("img"))}
            className="cursor-pointer text-left after:absolute after:inset-0 after:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
          >
            {title}
          </button>
        </h3>
        <p className="mt-1 text-sm text-neutral-300">{tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">{description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {techStack.slice(0, 4).map((tech) => (
            <li key={tech} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-neutral-300">
              {tech}
            </li>
          ))}
          {techStack.length > 4 && (
            <li className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-neutral-400">
              +{techStack.length - 4}
            </li>
          )}
        </ul>
        <span aria-hidden="true" className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-medium text-lavender transition-colors group-hover:text-white">
          View details
          <svg className="size-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </span>
      </div>
    </article>
  );
});

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
