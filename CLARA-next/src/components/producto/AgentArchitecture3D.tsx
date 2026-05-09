"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Html, Line, Stars } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const SUB_AGENTS = [
  { name: "Traductor", color: "#9e91d6", angle: 0 },
  { name: "Analizador", color: "#f5c0c0", angle: Math.PI * 0.5 },
  { name: "Recomendador", color: "#cd5973", angle: Math.PI },
  { name: "Aggregator", color: "#6f63b7", angle: Math.PI * 1.5 },
];

const ORBIT_RADIUS = 2.6;

function AgentNode({ name, color, angle }: { name: string; color: string; angle: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const startAngle = useMemo(() => angle, [angle]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.18 + startAngle;
    ref.current.position.x = Math.cos(t) * ORBIT_RADIUS;
    ref.current.position.z = Math.sin(t) * ORBIT_RADIUS;
    ref.current.position.y = Math.sin(t * 1.4) * 0.3;
    ref.current.rotation.y += 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.2}
        />
        <Html distanceFactor={10} center position={[0, 0.85, 0]} className="pointer-events-none">
          <div className="whitespace-nowrap rounded-full border border-white/30 bg-[var(--color-ink)]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white shadow-md">
            {name}
          </div>
        </Html>
      </mesh>
    </Float>
  );
}

function Orchestrator() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.85, 0]} />
      <meshStandardMaterial
        color="#473982"
        emissive="#9e91d6"
        emissiveIntensity={0.4}
        roughness={0.2}
        metalness={0.5}
      />
      <Html distanceFactor={10} center position={[0, 1.3, 0]} className="pointer-events-none">
        <div className="whitespace-nowrap rounded-full border border-[var(--color-lavender)]/60 bg-gradient-to-r from-[var(--color-violet)] to-[var(--color-eggplant)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white shadow-lg">
          Orquestador · MiniMax M2.7
        </div>
      </Html>
    </mesh>
  );
}

function ConnectionLines() {
  const points = useMemo(() => {
    return SUB_AGENTS.map((a) => {
      const x = Math.cos(a.angle) * ORBIT_RADIUS;
      const z = Math.sin(a.angle) * ORBIT_RADIUS;
      return [new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, 0, z)];
    });
  }, []);

  return (
    <>
      {points.map((p, i) => (
        <Line key={i} points={p} color="#9e91d6" lineWidth={1} transparent opacity={0.25} dashed dashSize={0.18} gapSize={0.12} />
      ))}
    </>
  );
}

export function AgentArchitecture3D() {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-md bg-gradient-to-br from-[var(--color-ink)] via-[#1a1530] to-[var(--color-eggplant)] shadow-card">
      <Canvas camera={{ position: [4, 3, 5], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#9e91d6" />
        <pointLight position={[-5, -3, -5]} intensity={0.8} color="#f5c0c0" />

        <Stars radius={50} depth={50} count={1500} factor={3} saturation={0} fade speed={0.5} />

        <Orchestrator />
        <ConnectionLines />
        {SUB_AGENTS.map((a) => (
          <AgentNode key={a.name} {...a} />
        ))}

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-x-5 gap-y-2 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/80 to-transparent px-6 pb-5 pt-12 font-meta text-[10px] uppercase tracking-[0.18em] text-white/50">
        <span>Drag para rotar · auto-rota cada 12s</span>
        <span>· Renderizado con three.js + React Three Fiber</span>
      </div>
    </div>
  );
}
