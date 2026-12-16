"use client";

import React, { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
};

type ProjectedParticle = Particle & {
  sx: number;
  sy: number;
  depth: number;
  scale: number;
};

function ParticleOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !wrap || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const count = isMobile ? 1750 : 3100;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const particles: Particle[] = [];

    // Evenly distribute points over a true 3D spherical surface.
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      particles.push({
        x: Math.cos(theta) * ringRadius,
        y,
        z: Math.sin(theta) * ringRadius,
        size: 0.65 + Math.random() * 1.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let width = 0;
    let height = 0;
    let raf = 0;
    let frame = 0;
    let rotation = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let visible = false;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.65;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const draw = () => {
      if (!visible) return;
      frame += 1;
      if (!reduceMotion) rotation += 0.0021;
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.47;
      const radius = Math.min(width * 0.44, height * 0.46, 270);
      const rotY = rotation + pointerX;
      const rotX = -0.22 + pointerY;

      // Atmospheric light around the sphere.
      const atmosphere = ctx.createRadialGradient(
        cx, cy, radius * 0.12, cx, cy, radius * 1.38
      );
      atmosphere.addColorStop(0, "rgba(25, 180, 255, 0.17)");
      atmosphere.addColorStop(0.42, "rgba(35, 110, 230, 0.09)");
      atmosphere.addColorStop(0.72, "rgba(120, 70, 245, 0.045)");
      atmosphere.addColorStop(1, "rgba(80, 60, 180, 0)");
      ctx.fillStyle = atmosphere;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // Dim spherical core gives the point cloud a stronger sense of volume.
      const core = ctx.createRadialGradient(
        cx - radius * 0.28, cy - radius * 0.3, radius * 0.04,
        cx, cy, radius * 0.98
      );
      core.addColorStop(0, "rgba(17, 92, 145, 0.14)");
      core.addColorStop(0.55, "rgba(9, 35, 72, 0.10)");
      core.addColorStop(1, "rgba(7, 10, 28, 0.015)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);
      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);

      const projected: ProjectedParticle[] = particles.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) * 0.5;
        const perspective = 0.82 + depth * 0.25;

        return {
          ...p,
          sx: cx + x1 * radius * perspective,
          sy: cy + y1 * radius * perspective,
          depth,
          scale: perspective,
        };
      });

      // Fine mesh connections make the sphere read as a connected 3D object.
      ctx.lineWidth = 0.55;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        const candidates = [i + 1, i + 2, i + 3, i + 5];
        for (const j of candidates) {
          if (j >= projected.length) continue;
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distance = Math.hypot(dx, dy);
          if (distance < radius * 0.105) {
            const front = (a.depth + b.depth) * 0.5;
            const alpha = (0.025 + front * 0.105) * (1 - distance / (radius * 0.14));
            ctx.strokeStyle = `rgba(92, 190, 255, ${Math.max(0, alpha)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Back-facing particles are intentionally dimmer; front particles glow.
      for (const p of projected) {
        const twinkle = reduceMotion
          ? 0.9
          : 0.78 + Math.sin(frame * 0.022 + p.phase) * 0.2;
        const backFace = p.depth < 0.48;
        const alpha = (backFace ? 0.16 + p.depth * 0.38 : 0.5 + p.depth * 0.48) * twinkle;
        const hue = 190 + p.depth * 35;
        const dotRadius = p.size * (0.65 + p.depth * 0.85);

        if (!backFace && dotRadius > 1.15) {
          ctx.shadowBlur = 7;
          ctx.shadowColor = "rgba(64, 190, 255, 0.72)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `hsla(${hue}, 96%, ${68 + p.depth * 14}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // A few soft orbital paths add scale without overpowering the sphere.
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32 + pointerX * 0.12);
      ctx.strokeStyle = "rgba(95, 190, 255, 0.19)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.02, radius * 0.29, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(1.06);
      ctx.strokeStyle = "rgba(157, 117, 255, 0.13)";
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 0.96, radius * 0.23, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (!reduceMotion) raf = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (reduceMotion) draw();
        else if (!raf) raf = window.requestAnimationFrame(draw);
      } else {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0.05 });

    resize();
    observer.observe(wrap);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto h-[360px] w-full max-w-[620px] sm:h-[500px]"
      aria-label="Interactive 3D particle sphere"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-center">
        <span className="rounded-full border border-cyan-200/15 bg-slate-950/65 px-3 py-1.5 text-[9px] font-semibold tracking-[0.24em] text-cyan-100/65 backdrop-blur-xl">
          MOVE YOUR CURSOR TO ROTATE THE ORB
        </span>
      </div>
    </div>
  );
}

export default function ParticleOrbSection() {
  return (
    <section
      id="particle-orb"
      className="relative isolate overflow-hidden py-16 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_52%_48%,rgba(14,165,233,0.12),transparent_48%),radial-gradient(ellipse_at_88%_72%,rgba(139,92,246,0.10),transparent_38%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-5 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:px-8">
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100/85">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
            Interactive 3D experiment
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            A universe of{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              possibilities.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base lg:mx-0">
            A living field of thousands of connected particles, forming a
            dimensional sphere that responds to your movement.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#works"
              className="rounded-full border border-cyan-200/35 bg-cyan-300/10 px-5 py-2.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15"
            >
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/[0.045] px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              Let's connect
            </a>
          </div>
        </div>
        <ParticleOrb />
      </div>
    </section>
  );
}
