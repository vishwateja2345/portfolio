/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { scrollToId } from "../scroll";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

/** Id of the last section whose top has passed the upper third of the screen, or the last link at the page's end. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = links.filter(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= window.innerHeight / 3;
      });
      setActive((atEnd ? links : passed).at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

const MENU_CLOSE_MS = 250;

/** Removing the focused link when the mobile menu closes cancels a smooth scroll, so scroll once it has gone. */
function goTo(event, id, delay) {
  event.preventDefault();
  window.history.pushState(null, "", `#${id}`);
  setTimeout(() => scrollToId(id), delay);
}

const Navigation = ({ active, onNavigate }) => (
  <ul className="flex flex-col items-center gap-1 md:flex-row md:gap-5">
    {links.map(({ id, label }) => (
      <li key={id} className="relative py-2 whitespace-nowrap">
        <a
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            goTo(event, id, onNavigate ? MENU_CLOSE_MS + 50 : 0);
            onNavigate?.();
          }}
          className={`text-lg transition-colors hover:text-white md:text-base ${
            active === id ? "text-white" : "text-neutral-400"
          }`}
        >
          {label}
        </a>
        {active === id && (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-1 hidden h-0.5 rounded-full bg-aqua md:block" />
        )}
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <header className="fixed inset-x-0 z-20 w-full bg-primary/60 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl c-space">
        <div className="flex items-center justify-between py-2">
          <a href="#home" className="text-xl font-bold text-neutral-300 transition-colors hover:text-white">
            Vishwa
          </a>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex" aria-label="Main">
              <Navigation active={active} />
            </nav>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="flex cursor-pointer p-1 md:hidden"
            >
              <img src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"} className="size-6" alt="" />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Main"
            className="overflow-hidden text-center md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MENU_CLOSE_MS / 1000 }}
          >
            <div className="pb-5">
              <Navigation active={active} onNavigate={() => setIsOpen(false)} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-0.5 origin-left bg-gradient-to-r from-aqua via-lavender to-coral"
      />
    </header>
  );
};

export default Navbar;
