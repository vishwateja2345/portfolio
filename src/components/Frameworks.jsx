import { OrbitingCircles } from "./OrbitingCircles";

export function Frameworks() {
  const skills = [
    "python",
    "rust",
    "java",
    "go",
    "typescript",
    "fastapi",
    "spring",
    "postgresql",
    "redis",
    "docker",
    "azure",
    "react",
  ];
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icon key={index} src={`/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {[...skills].reverse().map((skill, index) => (
          <Icon key={index} src={`/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

// eslint-disable-next-line react/prop-types
const Icon = ({ src }) => (
  <img src={src} alt="" className={`${src === "/assets/logos/rust.svg" ? "invert " : ""}duration-200 rounded-sm hover:scale-110`} />
);
