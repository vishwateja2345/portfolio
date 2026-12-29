import CopyEmailButton from "../components/CopyEmailButton";
import { Particles } from "../components/Particles";
import Heading from "../components/ui/Heading";
import Reveal from "../components/ui/Reveal";
import { profile } from "../constants/profile";

const Contact = () => (
  <section className="relative mt-20 mb-16 md:mt-30 c-space">
    <Particles className="absolute inset-0 -z-10" quantity={50} ease={80} color="#ffffff" />
    <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 py-16 text-center">
      <Heading>{"Let's talk"}</Heading>
      <p className="subtext">
        I&apos;m happy to hear about software engineering roles, backend and AI agent work, or anything on this page you want to
        ask about.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="w-[12rem] rounded-full bg-radial from-lavender to-royal px-1 py-4 text-center text-sm hover-animation"
        >
          Email me
        </a>
        <CopyEmailButton />
      </div>
    </Reveal>
  </section>
);

export default Contact;
