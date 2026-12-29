import { mySocials } from "../constants";

const Footer = () => (
  <footer className="flex flex-wrap items-center justify-between gap-5 pb-5 text-sm text-neutral-400 c-space">
    <div className="mb-4 h-px w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
    <div>
      <p>© {new Date().getFullYear()} Vishwateja Gangishetty</p>
      <p className="mt-1 text-xs text-neutral-500">
        Astronaut:{" "}
        <a
          className="underline"
          href="https://sketchfab.com/3d-models/tenhun-falling-spaceman-fanart-9fd80b6a259f41fd99e6f56eee686dc5"
          target="_blank"
          rel="noreferrer"
        >
          model by wallmasterr
        </a>
        , CC BY 4.0
      </p>
    </div>
    <div className="flex gap-4">
      {mySocials.map((social) => (
        <a href={social.href} key={social.name} target="_blank" rel="noreferrer" className="p-1 hover-animation">
          <img src={social.icon} className={`size-5 ${social.name === "GitHub" ? "invert" : ""}`} alt={social.name} />
        </a>
      ))}
    </div>
  </footer>
);

export default Footer;
