/* eslint-disable react/prop-types */
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { easing } from "maath";
import { useMediaQuery } from "react-responsive";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

function Rig() {
  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [state.pointer.x / 10, 1 + state.pointer.y / 10, 3], 0.5, delta);
  });
  return null;
}

/** Scrolling makes the astronaut tumble and drop out of the scene. */
function Tumble({ children, still }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (still) return;
    const t = Math.min(window.scrollY / window.innerHeight, 1.2);
    easing.damp3(ref.current.position, [-t * 0.6, -t * 1.1, t * 0.5], 0.2, delta);
    easing.dampE(ref.current.rotation, [t * 0.7, t * 1.6, t * 0.9], 0.2, delta);
  });
  return <group ref={ref}>{children}</group>;
}

const HeroScene = ({ paused, still }) => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <Canvas camera={{ position: [0, 1, 3] }} dpr={[1, 1.75]} frameloop={paused ? "demand" : "always"}>
      <Suspense fallback={<Loader />}>
        <Tumble still={still}>
          <Float>
          <Astronaut still={still} scale={isMobile ? 0.16 : undefined} position={isMobile ? [0, -1.35, 0] : undefined} />
          </Float>
        </Tumble>
        <Rig />
      </Suspense>
    </Canvas>
  );
};

export default HeroScene;
