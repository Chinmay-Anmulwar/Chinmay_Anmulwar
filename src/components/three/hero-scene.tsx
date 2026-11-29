"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, type Group } from "three";

type SceneProps = {
  running: boolean;
  rotation: number;
  onReady: () => void;
  onFailure: () => void;
};

function Sculpture({
  running,
  rotation,
}: Pick<SceneProps, "running" | "rotation">) {
  const group = useRef<Group>(null);
  const time = useRef(0);
  useFrame((state, delta) => {
    if (!group.current) return;
    if (running) time.current += Math.min(delta, 0.05);
    group.current.rotation.y = rotation + time.current * 0.12;
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      0.35 + state.pointer.y * 0.12,
      3,
      delta,
    );
    group.current.rotation.z = MathUtils.damp(
      group.current.rotation.z,
      -0.32 + state.pointer.x * 0.1,
      3,
      delta,
    );
    group.current.position.y = running
      ? Math.sin(time.current * 0.65) * 0.07
      : 0;
  });
  return (
    <group ref={group} rotation={[0.35, rotation, -0.32]}>
      <mesh rotation={[0.6, 0.1, 0]}>
        <torusGeometry args={[1.45, 0.29, 32, 100]} />
        <meshStandardMaterial
          color="#ec621a"
          metalness={0.55}
          roughness={0.25}
        />
      </mesh>
      <mesh rotation={[1.8, 0.7, 0.6]}>
        <torusGeometry args={[1.38, 0.23, 28, 100]} />
        <meshStandardMaterial
          color="#e65d16"
          metalness={0.5}
          roughness={0.28}
        />
      </mesh>
      <mesh rotation={[0.4, 1.6, -0.15]}>
        <torusGeometry args={[1.67, 0.085, 16, 100]} />
        <meshStandardMaterial
          color="#f5c24c"
          metalness={0.65}
          roughness={0.23}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.64, 2]} />
        <meshStandardMaterial
          color="#f5ba44"
          metalness={0.6}
          roughness={0.3}
          flatShading
        />
      </mesh>
      <mesh rotation={[0.8, 0.25, 0.3]}>
        <torusGeometry args={[2.1, 0.009, 8, 100]} />
        <meshStandardMaterial color="#b98c44" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[1.92, 0.52, 0.65]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshStandardMaterial color="#f5c24c" metalness={0.7} roughness={0.2} />
      </mesh>
    </group>
  );
}

function ContextGuard({ onFailure }: Pick<SceneProps, "onFailure">) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, onFailure]);
  return null;
}

export default function HeroScene({
  running,
  rotation,
  onReady,
  onFailure,
}: SceneProps) {
  return (
    <Canvas
      className="sculpture-canvas"
      camera={{ position: [0, 0.2, 6.8], fov: 43 }}
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={onReady}
      fallback={null}
    >
      <ambientLight intensity={1.7} />
      <directionalLight position={[3, 5, 4]} intensity={4.5} color="#fff4dc" />
      <directionalLight position={[-4, 2, 2]} intensity={2.5} color="#ffffff" />
      <pointLight position={[0, -2, -3]} intensity={12} color="#f5c24c" />
      <Sculpture running={running} rotation={rotation} />
      <ContextGuard onFailure={onFailure} />
    </Canvas>
  );
}
