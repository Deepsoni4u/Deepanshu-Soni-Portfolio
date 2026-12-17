"use client";

import React, { Component, Suspense, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

// Keep the Three.js bundle out of the initial page load. The interactive scene
// is downloaded only after a visitor explicitly asks to enable it.
const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
      <div className="animate-float-slow relative h-64 w-64 rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 via-indigo-500/15 to-purple-500/20 shadow-[0_0_90px_rgba(34,211,238,0.2)] backdrop-blur-xl sm:h-72 sm:w-72">
        <div className="absolute inset-10 rounded-full border border-indigo-400/30 bg-gradient-to-tr from-indigo-500/20 to-cyan-400/10" />
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? <SceneFallback /> : this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => undefined;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function get3DCapabilitySnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && checkWebGLSupport();
}

export default function HeroCanvasWrapper() {
  const [requested, setRequested] = useState(false);
  const [failed, setFailed] = useState(false);
  const canRender3D = useSyncExternalStore(subscribeReducedMotion, get3DCapabilitySnapshot, () => false);
  const show3D = requested && canRender3D && !failed;

  if (show3D) {
    return (
      <div className="relative h-full w-full">
        <WebGLErrorBoundary onError={() => setFailed(true)}>
          <Suspense fallback={<SceneFallback />}>
            <HeroScene3D />
          </Suspense>
        </WebGLErrorBoundary>
        <button
          type="button"
          onClick={() => setRequested(false)}
          className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-lg backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-200"
          aria-label="Turn off interactive 3D robot"
        >
          Turn off 3D
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <Image
        src="/images/ai-robot.webp"
        alt="A friendly futuristic robot floating above a glowing platform"
        width={554}
        height={554}
        priority
        sizes="(max-width: 639px) 80vw, (max-width: 1023px) 55vw, 500px"
        className="h-full w-full object-contain drop-shadow-[0_0_38px_rgba(34,211,238,.16)]"
      />
      {canRender3D && !failed && (
        <button
          type="button"
          onClick={() => setRequested(true)}
          className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-cyan-300/35 bg-slate-950/85 px-4 py-2 text-xs font-bold text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,.16)] backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-slate-900"
        >
          Enable interactive 3D
        </button>
      )}
    </div>
  );
}
