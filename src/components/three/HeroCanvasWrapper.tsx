"use client";

import React, { Component, Suspense, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="animate-float-slow relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 via-indigo-500/15 to-purple-500/20 shadow-[0_0_90px_rgba(34,211,238,0.2)] backdrop-blur-xl sm:h-72 sm:w-72">
        <div className="h-44 w-44 rounded-full border border-indigo-400/30 bg-gradient-to-tr from-indigo-500/20 to-cyan-400/10" />
        <div className="absolute h-20 w-20 rotate-45 rounded-2xl border border-cyan-300/40 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,0.35)]" />
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <SceneFallback />;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function get3DCapabilitySnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reducedMotion) return false;
  return checkWebGLSupport();
}

export default function HeroCanvasWrapper() {
  const canRender3D = useSyncExternalStore(
    subscribeReducedMotion,
    get3DCapabilitySnapshot,
    () => false
  );

  if (!canRender3D) {
    return <SceneFallback />;
  }

  return (
    <WebGLErrorBoundary>
      <Suspense fallback={<SceneFallback />}>
        <HeroScene3D />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
