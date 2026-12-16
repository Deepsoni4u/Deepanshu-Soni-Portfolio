"use client";

import React, { useEffect, useRef } from "react";

type Particle = { u: number; v: number; size: number; phase: number };

function ParticleOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles: Particle[] = [];
    const count = window.innerWidth < 640 ? 850 : 1450;
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      particles.push({
        u: Math.cos(theta) * radius,
        v: y,
        size: 0.55 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let raf = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let rotation = 0;
    let visible = true;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.65;
    };
    const onPointerLeave = () => { targetX = 0; targetY = 0; };

    const draw = () => {
      if (!visible) return;
      frame += 1;
      rotation += reduceMotion ? 0 : 0.0028;
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.49;
      const radius = Math.min(width * 0.39, height * 0.43, 250);
      const rot = rotation + pointerX;
      const tilt = pointerY;

      // Soft atmospheric halo behind the particle sphere.
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.25);
      halo.addColorStop(0, "rgba(34,211,238,0.12)");
      halo.addColorStop(0.48, "rgba(59,130,246,0.055)");
      halo.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      const projected = particles.map((p) => {
        const x1 = p.u * Math.cos(rot) - p.v * Math.sin(rot) * 0.12;
        const y1 = p.v * Math.cos(tilt) - p.u * Math.sin(rot) * Math.sin(tilt);
        const z1 = p.u * Math.sin(rot) + p.v * Math.sin(tilt) + Math.sqrt(Math.max(0, 1 - p.u * p.u - p.v * p.v)) * Math.cos(rot);
        return { x: cx + x1 * radius, y: cy + y1 * radius, z: z1, size: p.size, phase: p.phase };
      }).sort((a, b) => a.z - b.z);

      for (const p of projected) {
        const depth = (p.z + 1) / 2;
        const twinkle = reduceMotion ? 0.82 : 0.68 + Math.sin(frame * 0.025 + p.phase) * 0.2;
        const alpha = (0.12 + depth * 0.78) * twinkle;
        const hue = 188 + depth * 48;
        ctx.fillStyle = `hsla(${hue}, 95%, ${68 + depth * 15}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.55 + depth * 0.8), 0, Math.PI * 2);
        ctx.fill();
      }

      // Fine orbit rings give the orb a dimensional, technical feel.
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28 + pointerX * 0.15);
      ctx.strokeStyle = "rgba(103,232,249,0.13)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.04, radius * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(1.02);
      ctx.strokeStyle = "rgba(167,139,250,0.11)";
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 0.98, radius * 0.25, 0, 0, Math.PI * 2);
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
    <div ref={wrapRef} className="relative mx-auto h-[330px] w-full max-w-[560px] sm:h-[430px]" aria-label="Interactive animated particle orb">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
        <span className="rounded-full border border-cyan-200/15 bg-slate-950/60 px-3 py-1 text-[9px] font-semibold tracking-[0.28em] text-cyan-100/55 backdrop-blur-xl">MOVE YOUR CURSOR AROUND THE ORB</span>
      </div>
    </div>
  );
}

export default function ParticleOrbSection() {
  return (
    <section id="particle-orb" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(14,165,233,0.09),transparent_48%),radial-gradient(ellipse_at_85%_75%,rgba(139,92,246,0.07),transparent_35%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-8">
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" /> Interactive experiment
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            A universe of <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-400 bg-clip-text text-transparent">possibilities.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base lg:mx-0">
            Thousands of tiny particles come together to form a living digital sphere. Move your cursor around it and watch the orb respond.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#works" className="rounded-full border border-cyan-200/30 bg-cyan-300/10 px-5 py-2.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15">Explore my work <span aria-hidden="true">↗</span></a>
            <a href="#contact" className="rounded-full border border-white/10 bg-white/[0.035] px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.07]">Let's connect</a>
          </div>
        </div>
        <ParticleOrb />
      </div>
    </section>
  );
}
