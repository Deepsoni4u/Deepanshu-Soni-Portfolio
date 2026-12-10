'use client';

import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float, OrbitControls } from '@react-three/drei';

type PlatformKey = 'wordpress' | 'elementor' | 'shopify' | 'php';

const PLATFORMS: Record<
  PlatformKey,
  {
    name: string;
    role: string;
    color: string;
    accent: string;
  }
> = {
  wordpress: {
    name: 'WordPress',
    role: 'Custom Themes & CMS Core',
    color: '#21759B',
    accent: '#38BDF8',
  },
  elementor: {
    name: 'Elementor',
    role: 'Visual Page Builder & Motion UI',
    color: '#92003B',
    accent: '#C084FC',
  },
  shopify: {
    name: 'Shopify',
    role: 'High-Converting Storefronts',
    color: '#5E8E3E',
    accent: '#22D3EE',
  },
  php: {
    name: 'PHP',
    role: 'Backend Logic, Hooks & Custom APIs',
    color: '#4F5B93',
    accent: '#A5B4FC',
  },
};

function DiamondMarker({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 1.4;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.08;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[0.14, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.45}
        roughness={0.25}
        metalness={0.2}
      />
    </mesh>
  );
}

function OrbitSceneContent({
  activePlatform,
  onSelectPlatform,
}: {
  activePlatform: PlatformKey | null;
  onSelectPlatform: (key: PlatformKey | null) => void;
}) {
  const rootGroup = useRef<THREE.Group>(null);
  const coreMesh = useRef<THREE.Mesh>(null);
  const wireMesh = useRef<THREE.LineSegments>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const wpCard = useRef<THREE.Group>(null);
  const elementorCard = useRef<THREE.Group>(null);
  const shopifyCard = useRef<THREE.Group>(null);
  const phpCard = useRef<THREE.Group>(null);

  const wireGeometry = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.52, 1);
    return new THREE.EdgesGeometry(ico);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootGroup.current) {
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        pointerX * 0.45,
        0.06
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        -pointerY * 0.3,
        0.06
      );
    }

    if (coreMesh.current) {
      coreMesh.current.rotation.y += delta * 0.22;
      coreMesh.current.rotation.x += delta * 0.1;
    }

    if (wireMesh.current) {
      wireMesh.current.rotation.y -= delta * 0.16;
      wireMesh.current.rotation.z += delta * 0.08;
    }

    if (innerRing.current) {
      innerRing.current.rotation.z += delta * 0.35;
    }

    if (outerRing.current) {
      outerRing.current.rotation.z -= delta * 0.22;
    }

    if (wpCard.current) {
      wpCard.current.position.y = 0.65 + Math.sin(t * 1.8) * 0.08;
    }

    if (elementorCard.current) {
      elementorCard.current.position.y = -0.25 + Math.cos(t * 2.1) * 0.08;
    }

    if (shopifyCard.current) {
      shopifyCard.current.position.y = -1.18 + Math.sin(t * 1.6 + 1) * 0.07;
    }

    if (phpCard.current) {
      phpCard.current.position.y = -0.68 + Math.cos(t * 1.9 + 0.5) * 0.07;
    }
  });

  return (
    <>
      <color attach="background" args={['#060813']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#93C5FD" />
      <directionalLight position={[-4, -3, 3]} intensity={1.1} color="#C084FC" />
      <pointLight position={[0, 0, 2.5]} intensity={1.2} color="#22D3EE" />

      <group ref={rootGroup}>
        {/* Central Dark Polyhedron (Core Architecture) */}
        <mesh
          ref={coreMesh}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPlatform('wordpress');
          }}
        >
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color={activePlatform === 'wordpress' ? '#132A4A' : '#0B1024'}
            roughness={0.45}
            metalness={0.35}
          />
        </mesh>

        {/* Outer Wireframe Cage */}
        <lineSegments ref={wireMesh} geometry={wireGeometry}>
          <lineBasicMaterial color="#5BA4B5" transparent opacity={0.7} />
        </lineSegments>

        {/* Cyan Ring (Shopify Orbit) */}
        <mesh
          ref={innerRing}
          rotation={[Math.PI / 2.35, 0.15, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPlatform('shopify');
          }}
        >
          <torusGeometry args={[1.82, 0.022, 16, 120]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Violet/Blue Ring (Elementor & PHP Orbit) */}
        <mesh
          ref={outerRing}
          rotation={[Math.PI / 3.1, -0.45, 0.35]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPlatform('elementor');
          }}
        >
          <torusGeometry args={[2.18, 0.028, 16, 120]} />
          <meshStandardMaterial
            color="#818CF8"
            emissive="#818CF8"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Top-Left Floating Card: WordPress */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
          <group
            ref={wpCard}
            position={[-2.1, 0.65, 0.25]}
            rotation={[0.08, 0.35, -0.05]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlatform('wordpress');
            }}
          >
            <mesh>
              <boxGeometry args={[1.05, 0.58, 0.06]} />
              <meshStandardMaterial
                color="#0F4C6C"
                emissive="#21759B"
                emissiveIntensity={activePlatform === 'wordpress' ? 0.55 : 0.22}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            <Html center distanceFactor={6}>
              <div className="pointer-events-none select-none rounded-md border border-sky-400/30 bg-slate-950/80 px-2.5 py-1 text-center backdrop-blur-sm">
                <div className="text-[11px] font-semibold tracking-wide text-sky-300">
                  WordPress
                </div>
                <div className="text-[9px] text-slate-300">CMS & Themes</div>
              </div>
            </Html>
          </group>
        </Float>

        {/* Bottom-Left Floating Card: PHP */}
        <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.2}>
          <group
            ref={phpCard}
            position={[-1.85, -0.68, 0.3]}
            rotation={[0.06, 0.28, -0.04]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlatform('php');
            }}
          >
            <mesh>
              <boxGeometry args={[0.96, 0.54, 0.06]} />
              <meshStandardMaterial
                color="#262F59"
                emissive="#777BB4"
                emissiveIntensity={activePlatform === 'php' ? 0.58 : 0.24}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            <Html center distanceFactor={6}>
              <div className="pointer-events-none select-none rounded-md border border-indigo-400/35 bg-slate-950/80 px-2.5 py-1 text-center backdrop-blur-sm">
                <div className="text-[11px] font-semibold tracking-wide text-indigo-300">
                  PHP
                </div>
                <div className="text-[9px] text-slate-300">Backend & Logic</div>
              </div>
            </Html>
          </group>
        </Float>

        {/* Right Floating Card: Elementor */}
        <Float speed={1.7} rotationIntensity={0.25} floatIntensity={0.25}>
          <group
            ref={elementorCard}
            position={[2.05, -0.25, 0.3]}
            rotation={[-0.06, -0.38, 0.06]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlatform('elementor');
            }}
          >
            <mesh>
              <boxGeometry args={[1.05, 0.58, 0.06]} />
              <meshStandardMaterial
                color="#3B1469"
                emissive="#9333EA"
                emissiveIntensity={activePlatform === 'elementor' ? 0.6 : 0.25}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            <Html center distanceFactor={6}>
              <div className="pointer-events-none select-none rounded-md border border-purple-400/30 bg-slate-950/80 px-2.5 py-1 text-center backdrop-blur-sm">
                <div className="text-[11px] font-semibold tracking-wide text-purple-300">
                  Elementor
                </div>
                <div className="text-[9px] text-slate-300">Visual Builder</div>
              </div>
            </Html>
          </group>
        </Float>

        {/* Bottom-Right Floating Card: Shopify */}
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.2}>
          <group
            ref={shopifyCard}
            position={[1.35, -1.18, 0.45]}
            rotation={[0.1, -0.22, -0.04]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlatform('shopify');
            }}
          >
            <mesh>
              <boxGeometry args={[1.02, 0.54, 0.06]} />
              <meshStandardMaterial
                color="#143D29"
                emissive="#22D3EE"
                emissiveIntensity={activePlatform === 'shopify' ? 0.55 : 0.2}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            <Html center distanceFactor={6}>
              <div className="pointer-events-none select-none rounded-md border border-cyan-400/30 bg-slate-950/80 px-2.5 py-1 text-center backdrop-blur-sm">
                <div className="text-[11px] font-semibold tracking-wide text-emerald-300">
                  Shopify
                </div>
                <div className="text-[9px] text-slate-300">E-Commerce</div>
              </div>
            </Html>
          </group>
        </Float>

        {/* Sparkling Diamond Accents */}
        <DiamondMarker position={[0.18, 1.92, 0.1]} color="#22D3EE" scale={1.05} />
        <DiamondMarker position={[2.25, 1.05, -0.2]} color="#22D3EE" scale={1.15} />
        <DiamondMarker position={[-1.25, 1.05, 0.2]} color="#E879F9" scale={0.75} />
        <DiamondMarker position={[2.05, -1.65, 0.1]} color="#22D3EE" scale={1.1} />
      </group>

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export default function PlatformOrbitScene() {
  const [activePlatform, setActivePlatform] = useState<PlatformKey | null>(
    'wordpress'
  );

  const selected = activePlatform ? PLATFORMS[activePlatform] : null;

  return (
    <div
      className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#060813]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 42 }}
        dpr={[1, 2]}
        onPointerMissed={() => setActivePlatform(null)}
      >
        <OrbitSceneContent
          activePlatform={activePlatform}
          onSelectPlatform={setActivePlatform}
        />
      </Canvas>

      {/* Top-Left Platform Selector Pills */}
      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        {(Object.keys(PLATFORMS) as PlatformKey[]).map((key) => {
          const item = PLATFORMS[key];
          const isActive = activePlatform === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActivePlatform(key)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                isActive
                  ? 'border-cyan-400/60 bg-slate-900/90 text-white'
                  : 'border-slate-700/70 bg-slate-950/65 text-slate-300 hover:border-slate-500'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Selected Platform Info Chip */}
      {selected && (
        <div className="absolute bottom-4 left-4 rounded-xl border border-slate-800 bg-slate-950/85 px-3.5 py-2 backdrop-blur-md">
          <div className="text-xs font-semibold text-white">{selected.name}</div>
          <div className="text-[11px] text-slate-400">{selected.role}</div>
        </div>
      )}

      {/* Bottom-Right Interactive Badge */}
      <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-950/85 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-md">
        <span className="text-cyan-400">✦</span>
        <span>Interactive 3D · Move cursor</span>
      </div>
    </div>
  );
}
