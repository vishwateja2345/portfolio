import Counter from "../components/ui/Counter";
import Heading from "../components/ui/Heading";
import ScrollIn from "../components/ui/ScrollIn";
import TiltCard from "../components/ui/TiltCard";
import { achievements } from "../constants/profile";

const Achievements = () => (
  <section className="mt-20 md:mt-30 c-space">
    <Heading>Achievements</Heading>
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {achievements.map((item, i) => (
        <li key={item.title}>
          <ScrollIn delay={i * 0.1} className="h-full">
            <TiltCard max={10}>
              <p className="bg-gradient-to-r from-aqua to-lavender bg-clip-text text-4xl font-bold text-transparent">
                <Counter value={item.value} prefix={item.prefix} suffix={item.suffix} />
              </p>
              <h3 className="mt-4 text-lg font-medium">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 hover:text-aqua">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-2 subtext">{item.body}</p>
            </TiltCard>
          </ScrollIn>
        </li>
      ))}
    </ul>
  </section>
);

export default Achievements;
