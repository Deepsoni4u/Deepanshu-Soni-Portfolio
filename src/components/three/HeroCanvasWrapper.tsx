"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Lightweight animated robot visual for the portfolio hero.
 * Uses the supplied robot artwork (including its glowing hover platform)
 * instead of rendering the previous geometric Three.js core.
 */
export default function HeroCanvasWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerX = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerX.set(x * 10);
    pointerY.set(y * -8);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label="Floating AI robot illustration"
      className="pointer-events-auto absolute inset-0 z-[1] flex items-center justify-center overflow-hidden"
    >
      <motion.div
        animate={{ y: [0, -11, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotateX: pointerY, rotateY: pointerX, transformPerspective: 900 }}
        className="relative h-full w-full max-w-[500px]"
      >
        <Image
          src="/images/ai-robot.webp"
          alt="Cute futuristic AI robot floating above a glowing cyan platform"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 500px"
          draggable={false}
          className="select-none object-contain"
          style={{
            mixBlendMode: "screen",
            maskImage: "radial-gradient(ellipse 68% 68% at 50% 48%, #000 58%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 68% 68% at 50% 48%, #000 58%, transparent 100%)",
          }}
        />
      </motion.div>
    </div>
  );
}
