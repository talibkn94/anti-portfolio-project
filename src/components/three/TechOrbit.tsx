"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

const techLabels = [
  "Java", "Spring", "Kafka", "Redis", "MySQL",
  "Docker", "AWS", "K8s", "MongoDB", "Stripe",
  "React", "WOWZA", "MUX", "Grafana", "Jenkins",
];

interface OrbitNodeProps {
  label: string;
  index: number;
  total: number;
  radius: number;
  speed: number;
  color: string;
}

function OrbitNode({ label, index, total, radius, speed, color }: OrbitNodeProps) {
  const ref = useRef<THREE.Group>(null);
  const offset = (index / total) * Math.PI * 2;

  useFrame(() => {
    if (!ref.current) return;
    const t = (performance.now() / 1000) * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t * 0.5) * (radius * 0.4);
    ref.current.position.z = Math.sin(t) * radius * 0.6;
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <Text
        fontSize={0.14}
        color={color}
        anchorX="center"
        anchorY="bottom"
        position={[0, 0.15, 0]}
        fillOpacity={0.85}
      >
        {label}
      </Text>
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const colors = useMemo(
    () => techLabels.map((_, i) => (i % 3 === 0 ? "#00d4ff" : i % 3 === 1 ? "#a855f7" : "#00ffff")),
    []
  );

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = (performance.now() / 1000) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Core sphere */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} wireframe />
      </mesh>
      {techLabels.map((label, i) => (
        <OrbitNode
          key={label}
          label={label}
          index={i}
          total={techLabels.length}
          radius={1.6 + (i % 3) * 0.4}
          speed={0.15 + (i % 4) * 0.05}
          color={colors[i]}
        />
      ))}
    </group>
  );
}

export default function TechOrbit() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 60 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.5} />
      <Scene />
    </Canvas>
  );
}
