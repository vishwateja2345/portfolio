/* eslint-disable react/prop-types */
import { Suspense } from "react";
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

const HeroScene = ({ paused, still }) => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <Canvas camera={{ position: [0, 1, 3] }} dpr={[1, 1.75]} frameloop={paused ? "demand" : "always"}>
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut still={still} scale={isMobile ? 0.16 : undefined} position={isMobile ? [0, -1.35, 0] : undefined} />
        </Float>
        <Rig />
      </Suspense>
    </Canvas>
  );
};

export default HeroScene;
