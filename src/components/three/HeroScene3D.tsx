"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface PointerState { x: number; y: number }

function Smile({ color = "#67fff0" }: { color?: string }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.13, 0.02, 0),
    new THREE.Vector3(-0.07, -0.075, 0),
    new THREE.Vector3(0.07, -0.075, 0),
    new THREE.Vector3(0.13, 0.02, 0),
  ]), []);
  return <mesh position={[0, 0, 0]}><tubeGeometry args={[curve, 24, 0.018, 8, false]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>;
}

function Robot({ pointerRef }: { pointerRef: React.MutableRefObject<PointerState> }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const leftEye = useRef<THREE.Mesh>(null);
  const rightEye = useRef<THREE.Mesh>(null);
  const platformRing = useRef<THREE.Mesh>(null);

  const white = "#dcecf2";
  const whiteShade = "#91adbb";
  const cyan = "#43f5ed";
  const dark = "#071a2b";

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.04);
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointerRef.current.x * 0.34 + Math.sin(t * 0.45) * 0.05, 5, dt);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointerRef.current.y * 0.18, 5, dt);
    }
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, pointerRef.current.x * 0.13, 4, dt);
      head.current.rotation.z = Math.sin(t * 0.8) * 0.025;
    }
    if (leftArm.current) leftArm.current.rotation.z = -0.12 + Math.sin(t * 1.7) * 0.08;
    if (rightArm.current) rightArm.current.rotation.z = 0.12 - Math.sin(t * 1.7) * 0.08;
    if (leftLeg.current) leftLeg.current.rotation.x = Math.sin(t * 1.5) * 0.045;
    if (rightLeg.current) rightLeg.current.rotation.x = -Math.sin(t * 1.5) * 0.045;
    // A quick, gentle blink every few seconds.
    const blink = Math.pow(Math.max(0, Math.cos(t * 0.72 + 1.1)), 42);
    if (leftEye.current) leftEye.current.scale.y = 0.16 * (1 - blink * 0.88);
    if (rightEye.current) rightEye.current.scale.y = 0.16 * (1 - blink * 0.88);
    if (platformRing.current) platformRing.current.rotation.z += dt * 0.18;
  });

  return (
    <group>
      {/* Holographic hover pad */}
      <group position={[0, -2.08, 0]}>
        <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[1.13, 1.2, 0.16, 64]} /><meshStandardMaterial color="#172b3a" metalness={0.88} roughness={0.25} /></mesh>
        <mesh position={[0, -0.025, 0]}><cylinderGeometry args={[1.02, 1.08, 0.045, 64]} /><meshStandardMaterial color="#294456" metalness={0.8} roughness={0.2} /></mesh>
        <mesh ref={platformRing} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}><torusGeometry args={[0.82, 0.035, 12, 100]} /><meshBasicMaterial color={cyan} toneMapped={false} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}><torusGeometry args={[0.98, 0.012, 8, 100]} /><meshBasicMaterial color="#38aaff" toneMapped={false} /></mesh>
        <pointLight position={[0, 0.22, 0]} color="#27eaff" intensity={1.5} distance={3.5} />
      </group>

      <Float speed={1.35} floatIntensity={0.22} rotationIntensity={0.035}>
        <group ref={root} position={[0, 0.25, 0]}>
          {/* Legs and glowing boots */}
          <group ref={leftLeg} position={[-0.3, -1.05, 0]}>
            <mesh position={[0, -0.22, 0]} rotation={[0, 0, -0.12]}><capsuleGeometry args={[0.19, 0.42, 6, 16]} /><meshStandardMaterial color={white} metalness={0.55} roughness={0.27} /></mesh>
            <mesh position={[0, -0.61, 0.12]} scale={[0.27, 0.32, 0.38]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color={white} metalness={0.62} roughness={0.22} /></mesh>
            <mesh position={[0, -0.82, 0.16]} scale={[0.16, 0.055, 0.18]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color={cyan} toneMapped={false} /></mesh>
          </group>
          <group ref={rightLeg} position={[0.3, -1.05, 0]}>
            <mesh position={[0, -0.22, 0]} rotation={[0, 0, 0.12]}><capsuleGeometry args={[0.19, 0.42, 6, 16]} /><meshStandardMaterial color={white} metalness={0.55} roughness={0.27} /></mesh>
            <mesh position={[0, -0.61, 0.12]} scale={[0.27, 0.32, 0.38]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color={white} metalness={0.62} roughness={0.22} /></mesh>
            <mesh position={[0, -0.82, 0.16]} scale={[0.16, 0.055, 0.18]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color={cyan} toneMapped={false} /></mesh>
          </group>

          {/* Rounded torso */}
          <mesh position={[0, -0.55, 0]} scale={[0.57, 0.72, 0.43]}><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color={white} metalness={0.58} roughness={0.24} /></mesh>
          <mesh position={[0, -0.79, 0.365]} scale={[0.42, 0.035, 0.025]}><sphereGeometry args={[1, 32, 16]} /><meshStandardMaterial color={whiteShade} metalness={0.6} roughness={0.25} /></mesh>
          {/* Chest reactor */}
          <mesh position={[0, -0.42, 0.424]}><cylinderGeometry args={[0.16, 0.16, 0.055, 40]} /><meshStandardMaterial color="#254d60" metalness={0.8} roughness={0.2} /></mesh>
          <mesh position={[0, -0.42, 0.46]}><circleGeometry args={[0.105, 40]} /><meshBasicMaterial color="#a9ffff" toneMapped={false} /></mesh>
          <mesh position={[0, -0.42, 0.47]}><circleGeometry args={[0.062, 32]} /><meshBasicMaterial color="#19cce6" toneMapped={false} /></mesh>
          <pointLight position={[0, -0.4, 0.65]} color="#3ffbff" intensity={0.65} distance={1.2} />

          {/* Arms with shoulder joints and little fingers */}
          <group ref={leftArm} position={[-0.55, -0.26, 0]}>
            <mesh position={[-0.12, -0.28, 0]} rotation={[0, 0, -0.34]}><capsuleGeometry args={[0.15, 0.42, 6, 16]} /><meshStandardMaterial color={white} metalness={0.58} roughness={0.25} /></mesh>
            <mesh position={[-0.22, -0.55, 0.04]} rotation={[0, 0, -0.25]}><capsuleGeometry args={[0.105, 0.2, 5, 12]} /><meshStandardMaterial color={whiteShade} metalness={0.65} roughness={0.24} /></mesh>
            <mesh position={[-0.25, -0.68, 0.08]}><sphereGeometry args={[0.105, 20, 16]} /><meshStandardMaterial color="#203e51" metalness={0.7} roughness={0.25} /></mesh>
          </group>
          <group ref={rightArm} position={[0.55, -0.26, 0]}>
            <mesh position={[0.12, -0.28, 0]} rotation={[0, 0, 0.34]}><capsuleGeometry args={[0.15, 0.42, 6, 16]} /><meshStandardMaterial color={white} metalness={0.58} roughness={0.25} /></mesh>
            <mesh position={[0.22, -0.55, 0.04]} rotation={[0, 0, 0.25]}><capsuleGeometry args={[0.105, 0.2, 5, 12]} /><meshStandardMaterial color={whiteShade} metalness={0.65} roughness={0.24} /></mesh>
            <mesh position={[0.25, -0.68, 0.08]}><sphereGeometry args={[0.105, 20, 16]} /><meshStandardMaterial color="#203e51" metalness={0.7} roughness={0.25} /></mesh>
          </group>

          {/* Head assembly */}
          <group ref={head} position={[0, 0.62, 0]}>
            <mesh scale={[0.91, 0.82, 0.72]}><sphereGeometry args={[1, 64, 48]} /><meshStandardMaterial color={white} metalness={0.62} roughness={0.2} /></mesh>
            {/* Front visor */}
            <mesh position={[0, -0.005, 0.61]} scale={[0.75, 0.43, 0.16]}><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color={dark} metalness={0.65} roughness={0.12} /></mesh>
            <mesh position={[0, 0.01, 0.725]} scale={[0.68, 0.37, 0.035]}><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color="#0b2030" metalness={0.4} roughness={0.18} /></mesh>
            {/* Eyes */}
            <mesh ref={leftEye} position={[-0.27, 0.02, 0.77]} scale={[0.07, 0.16, 0.035]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#7dfff3" toneMapped={false} /></mesh>
            <mesh ref={rightEye} position={[0.27, 0.02, 0.77]} scale={[0.07, 0.16, 0.035]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#7dfff3" toneMapped={false} /></mesh>
            <group position={[0, -0.19, 0.78]}><Smile /></group>
            {/* Side ear pods */}
            {([-1, 1] as const).map((side) => <group key={side} position={[side * 0.84, -0.03, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.23, 0.23, 0.13, 40]} /><meshStandardMaterial color="#7898a9" metalness={0.75} roughness={0.22} /></mesh>
              <mesh position={[0, 0, side * 0.075]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.17, 0.17, 0.035, 40]} /><meshStandardMaterial color="#15394d" metalness={0.7} roughness={0.2} /></mesh>
              <mesh position={[0, 0, side * 0.098]}><circleGeometry args={[0.105, 32]} /><meshBasicMaterial color={cyan} toneMapped={false} /></mesh>
              <mesh position={[0, 0, side * 0.105]}><circleGeometry args={[0.045, 24]} /><meshBasicMaterial color="#d7ffff" toneMapped={false} /></mesh>
            </group>)}
            {/* Small antenna */}
            <mesh position={[0, 0.86, 0]}><cylinderGeometry args={[0.018, 0.026, 0.22, 12]} /><meshStandardMaterial color="#9db8c4" metalness={0.8} roughness={0.2} /></mesh>
            <mesh position={[0, 0.98, 0]}><sphereGeometry args={[0.045, 16, 12]} /><meshBasicMaterial color={cyan} toneMapped={false} /></mesh>
            {/* Crown cyan accent */}
            <mesh position={[0.37, 0.62, 0.25]} rotation={[0, 0, -0.25]} scale={[0.22, 0.055, 0.035]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#5ff8ed" toneMapped={false} /></mesh>
          </group>
        </group>
      </Float>
      <Sparkles count={28} scale={[3.4, 4.4, 2.4]} size={1.8} speed={0.25} opacity={0.55} color="#6beeff" />
    </group>
  );
}

export default function HeroScene3D() {
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const onPointerMove = (event: PointerEvent) => {
    pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
  };
  React.useEffect(() => {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6.8], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} className="h-full w-full pointer-events-none">
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#dffaff", "#102033", 1.05]} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#e8fbff" />
      <pointLight position={[-3, 1, 3]} intensity={2.4} color="#31eaff" distance={8} />
      <pointLight position={[3, -1, -2]} intensity={2.2} color="#8b5cf6" distance={8} />
      <Robot pointerRef={pointerRef} />
    </Canvas>
  );
}
