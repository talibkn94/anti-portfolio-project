"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_POSITIONS: [number, number, number][] = [
  [-2, 1, 0], [0, 1.5, 0], [2, 1, 0],
  [-1.5, 0, 0], [0, 0, 0], [1.5, 0, 0],
  [-2, -1, 0], [0, -1.5, 0], [2, -1, 0],
];

const CONNECTIONS = [
  [0, 1], [1, 2], [0, 3], [1, 4], [2, 5],
  [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8],
];

function Node({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const startPhase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(() => {
    if (!ref.current) return;
    const t = performance.now() / 1000;
    const s = 0.08 + Math.sin(t * 1.5 + startPhase) * 0.03;
    ref.current.scale.setScalar(s / 0.08);
    (ref.current.material as THREE.MeshBasicMaterial).opacity =
      0.5 + Math.sin(t * 2 + startPhase) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshBasicMaterial color="#00d4ff" transparent opacity={0.7} />
    </mesh>
  );
}

function Connections() {
  const lineObjects = useMemo(() => {
    return CONNECTIONS.map(([a, b]) => {
      const points = [
        new THREE.Vector3(...NODE_POSITIONS[a]),
        new THREE.Vector3(...NODE_POSITIONS[b]),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({ color: "#00d4ff", transparent: true, opacity: 0.15 });
      return new THREE.Line(geo, mat);
    });
  }, []);

  return (
    <>
      {lineObjects.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    const t = performance.now() / 1000;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    groupRef.current.rotation.y = t * 0.06;
  });

  return (
    <group ref={groupRef}>
      <Connections />
      {NODE_POSITIONS.map((pos, i) => (
        <Node key={i} position={pos} />
      ))}
    </group>
  );
}

export default function FloatingGrid() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  );
}
