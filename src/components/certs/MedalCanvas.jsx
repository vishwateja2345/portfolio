/* eslint-disable react/prop-types, react/no-unknown-property -- three.js elements */
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useTexture } from "@react-three/drei";
import { easing } from "maath";
import * as THREE from "three";
import { issuerColors } from "../../constants/certifications";
import { medalShapes } from "./medalShapes";

const DEPTH = 0.16;
const SPARKS = 36;

/** Shortest signed distance from the active medal, wrapping around the ends. */
const wrapOffset = (index, active, count) => {
  const raw = (((index - active) % count) + count) % count;
  return raw > count / 2 ? raw - count : raw;
};

function useMedalGeometry(id) {
  const geometry = useMemo(() => {
    const flat = medalShapes[id];
    const points = [];
    for (let i = 0; i < flat.length; i += 2) {
      // Pull the body in slightly so the bevel stays behind the badge image.
      points.push(new THREE.Vector2(flat[i] * 0.985, flat[i + 1] * 0.985));
    }
    const body = new THREE.ExtrudeGeometry(new THREE.Shape(points), {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    body.translate(0, 0, -DEPTH / 2);
    return body;
  }, [id]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

/** Plain engraving for the back of the medal: only the exam code. */
function useBackTexture(code, color) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 ${code.length > 10 ? 44 : 76}px sans-serif`;
    ctx.fillText(code, 256, 64);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    return result;
  }, [code, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Medal({ cert, offset, spinKey, still, onSelect, onHover }) {
  const group = useRef();
  const spinner = useRef();
  const spin = useRef(0);
  const face = useTexture(cert.image, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
  });
  const geometry = useMedalGeometry(cert.id);
  const color = issuerColors[cert.issuer];
  const back = useBackTexture(cert.code, color);
  const invalidate = useThree((state) => state.invalidate);

  const distance = Math.abs(offset);
  const active = offset === 0;
  const target = useMemo(
    () => ({
      position: [
        Math.sign(offset) * (distance === 0 ? 0 : 0.65 + distance * 1.7),
        0,
        -distance * 0.8,
      ],
      rotation: -Math.sign(offset) * Math.min(0.9, 0.45 + distance * 0.15),
      scale: distance > 2 ? 0 : active ? 1.15 : 0.8,
    }),
    [offset, distance, active]
  );

  // Each selection flips the medal once, back to front.
  useEffect(() => {
    if (active && !still) spin.current = Math.PI * 2;
  }, [active, spinKey, still]);

  useEffect(() => {
    if (!still) return;
    group.current.position.set(...target.position);
    group.current.scale.setScalar(target.scale);
    spinner.current.rotation.set(0, active ? 0 : target.rotation, 0);
    invalidate();
  }, [still, target, active, invalidate]);

  useFrame((state, delta) => {
    if (still) return;
    const dt = Math.min(delta, 0.05);
    easing.damp3(group.current.position, target.position, 0.25, dt);
    easing.damp3(group.current.scale, target.scale, 0.2, dt);
    group.current.visible = group.current.scale.x > 0.02;
    easing.damp(spin, "current", 0, 0.3, dt);
    const sway = active ? Math.sin(state.clock.elapsedTime * 0.9) * 0.35 : 0;
    const lookX = active ? state.pointer.x * 0.25 : 0;
    spinner.current.rotation.y =
      (active ? 0 : target.rotation) + sway + lookX - spin.current;
    easing.damp(
      spinner.current.rotation,
      "x",
      active ? -state.pointer.y * 0.15 : 0,
      0.2,
      dt
    );
  });

  return (
    <group ref={group} scale={0.001} position={target.position}>
      <group ref={spinner}>
        <mesh
          geometry={geometry}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(cert.id);
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            document.body.style.cursor = "pointer";
            if (event.pointerType === "mouse") onHover();
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        >
          <meshStandardMaterial
            color="#c3cae0"
            metalness={0.75}
            roughness={0.35}
          />
        </mesh>
        <mesh position-z={DEPTH / 2 + 0.03} raycast={() => null}>
          <planeGeometry args={[2, 2]} />
          <meshBasicMaterial map={face} transparent toneMapped={false} />
        </mesh>
        <mesh
          position-z={-DEPTH / 2 - 0.03}
          rotation-y={Math.PI}
          raycast={() => null}
        >
          <planeGeometry args={[1.2, 0.3]} />
          <meshBasicMaterial map={back} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** One short burst of sparks, replayed whenever burstKey changes. */
function Burst({ burstKey, color }) {
  const points = useRef();
  const age = useRef(1);
  const { positions, velocities } = useMemo(() => {
    const speed = [];
    for (let i = 0; i < SPARKS; i++) {
      const angle = (i / SPARKS) * Math.PI * 2;
      const force = 1.6 + ((i * 7) % 11) / 8;
      speed.push(
        Math.cos(angle) * force,
        Math.sin(angle) * force,
        ((i % 5) - 2) * 0.25
      );
    }
    return {
      positions: new Float32Array(SPARKS * 3),
      velocities: speed,
    };
  }, []);

  useEffect(() => {
    if (burstKey > 0) age.current = 0;
  }, [burstKey]);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.visible = age.current < 1;
    if (age.current >= 1) return;
    age.current = Math.min(1, age.current + delta / 0.9);
    const reach = 1 - (1 - age.current) ** 3;
    const attribute = points.current.geometry.attributes.position;
    for (let i = 0; i < attribute.array.length; i++) {
      attribute.array[i] = velocities[i] * (0.35 + reach * 0.75);
    }
    attribute.needsUpdate = true;
    points.current.material.opacity = 1 - age.current;
  });

  return (
    <points ref={points} position-z={-0.25} visible={false} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.07}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Keeps the active medal at a sensible size on narrow screens. */
function FitCamera() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    camera.position.z = size.width / size.height < 1.2 ? 5.6 : 4.9;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  return null;
}

const MedalCanvas = ({
  certs,
  activeIndex,
  spinKey,
  burstKey,
  visible,
  still,
  onSelect,
  onHover,
}) => {
  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    []
  );

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={!visible ? "never" : still ? "demand" : "always"}
      camera={{ position: [0, 0, 4.9], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ touchAction: "pan-y" }}
    >
      <FitCamera />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Suspense fallback={null}>
        {certs.map((cert, index) => (
          <Medal
            key={cert.id}
            cert={cert}
            offset={wrapOffset(index, activeIndex, certs.length)}
            spinKey={spinKey}
            still={still}
            onSelect={onSelect}
            onHover={onHover}
          />
        ))}
        {/* Reflections built in code, so no HDR file is downloaded */}
        <Environment resolution={64} frames={1}>
          <Lightformer position={[0, 3, 3]} scale={[6, 1, 1]} intensity={5} />
          <Lightformer
            position={[-4, 0, 2]}
            scale={[2, 5, 1]}
            intensity={6}
            color="#7a57db"
          />
          <Lightformer
            position={[4, 0, 2]}
            scale={[2, 5, 1]}
            intensity={6}
            color="#33c2cc"
          />
        </Environment>
      </Suspense>
      {!still && (
        <Burst
          burstKey={burstKey}
          color={issuerColors[certs[activeIndex].issuer]}
        />
      )}
    </Canvas>
  );
};

export default MedalCanvas;
