"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface PointerState {
  x: number;
  y: number;
}

function TechCore({ pointerRef }: { pointerRef: React.MutableRefObject<PointerState> }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreWireRef = useRef<THREE.Mesh>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / 650, 1.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nodePositions = useMemo<[number, number, number][]>(
    () => [
      [1.85, 0.95, 0.45],
      [-1.95, -0.75, 0.55],
      [1.45, -1.25, -0.5],
      [-1.55, 1.25, -0.35],
      [0.25, 1.95, 0.3],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.48 + t * 0.16;
      const targetRotX = -pointerRef.current.y * 0.32 + scrollRef.current * 0.45;
      const targetPosY = -scrollRef.current * 0.45;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 4.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 4.5
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetPosY,
        dt * 4
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.25;
      outerRingRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.35;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.25;
    }

    if (coreWireRef.current) {
      coreWireRef.current.rotation.y -= dt * 0.22;
      coreWireRef.current.rotation.z += dt * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Faceted dark metallic core */}
        <mesh>
          <icosahedronGeometry args={[1.02, 0]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.85}
            roughness={0.18}
            emissive="#1e1b4b"
            emissiveIntensity={0.55}
          />
        </mesh>

        {/* Glowing cyan wireframe shell */}
        <mesh ref={coreWireRef} scale={1.18}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Orbiting indigo ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[1.75, 0.022, 16, 96]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#6366f1"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Secondary tilted cyan ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 3.2, 0.6, 0]}>
          <torusGeometry args={[1.45, 0.015, 16, 80]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>

        {/* Stylized floating workspace UI glass slabs */}
        <mesh position={[-1.35, 0.45, 0.9]} rotation={[0.15, 0.45, -0.08]}>
          <boxGeometry args={[0.78, 0.48, 0.03]} />
          <meshStandardMaterial
            color="#0b1120"
            metalness={0.5}
            roughness={0.2}
            emissive="#22d3ee"
            emissiveIntensity={0.22}
            transparent
            opacity={0.88}
          />
        </mesh>

        <mesh position={[1.38, -0.45, 0.72]} rotation={[-0.12, -0.42, 0.1]}>
          <boxGeometry args={[0.72, 0.44, 0.03]} />
          <meshStandardMaterial
            color="#111827"
            metalness={0.5}
            roughness={0.2}
            emissive="#8b5cf6"
            emissiveIntensity={0.28}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Glowing orbital nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#22d3ee" : "#a855f7"}
              emissive={idx % 2 === 0 ? "#22d3ee" : "#a855f7"}
              emissiveIntensity={1.8}
              toneMapped={false}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export default function HeroScene3D() {
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full pointer-events-none"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#e0f2fe" />
      <pointLight position={[-4, -2, 3]} intensity={2.4} color="#22d3ee" distance={10} />
      <pointLight position={[4, 3, -2]} intensity={2.2} color="#8b5cf6" distance={10} />

      <TechCore pointerRef={pointerRef} />

      <Sparkles
        count={42}
        scale={5.2}
        size={1.6}
        speed={0.35}
        opacity={0.55}
        color="#38bdf8"
      />
    </Canvas>
  );
}
