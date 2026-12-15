"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  highlighted?: boolean;
  maxTilt?: number;
  onClick?: () => void;
}

export default function TiltCard({
  children,
  className = "",
  glowColor = "rgba(34, 211, 238, 0.22)",
  highlighted = false,
  maxTilt = 8,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotlight({ x: px * 100, y: py * 100 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <motion.button
        type="button"
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        aria-label={onClick ? "Open project details" : undefined}
        style={{
          display: "block",
          width: "100%",
          textAlign: "left",
          padding: 0,
          color: "inherit",
          font: "inherit",
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={`group relative h-full appearance-none overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070b] ${
          highlighted
            ? "border-cyan-400/50 bg-gradient-to-b from-[#131a30]/90 via-[#0d1222]/85 to-[#090c17]/90 shadow-[0_0_50px_rgba(34,211,238,0.16)]"
            : "border-white/10 bg-gradient-to-b from-[#121626]/75 to-[#0a0c15]/75 hover:border-cyan-400/35"
        } ${onClick ? "cursor-pointer" : ""} ${className}`}
      >
        {/* Dynamic cursor spotlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${glowColor}, transparent 65%)`,
          }}
        />

        {/* Subtle top rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent opacity-60"
        />

        <div className="relative z-10 h-full">{children}</div>
      </motion.button>
    </div>
  );
}
