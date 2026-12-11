"use client";

import React, { Component, Suspense, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="h-full w-full animate-pulse rounded-full bg-cyan-400/5" />,
});

class WebGLErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? <div className="flex h-full items-center justify-center text-6xl" aria-label="AI robot">🤖</div> : this.props.children; }
}

let cachedWebGLSupport: boolean | null = null;
function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch { cachedWebGLSupport = false; }
  return cachedWebGLSupport;
}
function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function getSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && checkWebGLSupport();
}

export default function HeroCanvasWrapper() {
  const canRender3D = useSyncExternalStore(subscribeReducedMotion, getSnapshot, () => false);
  if (!canRender3D) return <div className="flex h-full items-center justify-center text-6xl" aria-label="AI robot">🤖</div>;
  return <WebGLErrorBoundary><Suspense fallback={<div className="h-full w-full animate-pulse rounded-full bg-cyan-400/5" />}><HeroScene3D /></Suspense></WebGLErrorBoundary>;
}
