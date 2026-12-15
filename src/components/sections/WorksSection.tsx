
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Layers,
  X,
} from "lucide-react";

import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

import { SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

type TrailItem = { id: number; x: number; y: number; src: string };

function PhotoTrail({ src }: { src: string }) {
  const [items, setItems] = useState<TrailItem[]>([]);
  const lastSpawn = useRef(0);
  const nextId = useRef(0);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const now = performance.now();
    if (now - lastSpawn.current < 95) return;
    lastSpawn.current = now;
    const bounds = event.currentTarget.getBoundingClientRect();
    const item: TrailItem = {
      id: nextId.current++,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      src,
    };
    setItems((current) => [...current.slice(-4), item]);
  };

  const removeItem = (id: number) =>
    setItems((current) => current.filter((item) => item.id !== id));

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      className="photo-trail-layer pointer-events-none absolute inset-0 z-[2] hidden overflow-hidden md:block"
    >
      {items.map((item) => (
        <span
          key={item.id}
          className="photo-trail-item"
          style={{ left: item.x, top: item.y }}
          onAnimationEnd={() => removeItem(item.id)}
        >
          <Image src={item.src} alt="" fill unoptimized sizes="112px" className="object-cover" />
        </span>
      ))}
    </div>
  );
}

type DatabaseProject = {
  id: string;
  title: string;
  payload: Record<string, unknown> | null;
  sort_order?: number | null;
};

const validCategories: ProjectCategory[] = [
  "Business Website",
  "WooCommerce Store",
  "Corporate Website",
  "Landing Page",
  "WordPress Plugin",
];

function mapDatabaseProject(item: DatabaseProject): ProjectItem {
  const p = item.payload ?? {};

  const getString = (key: string, fallback: string) =>
    typeof p[key] === "string" && p[key]
      ? (p[key] as string)
      : fallback;

  const categoryValue = getString(
    "category",
    "Business Website"
  );
