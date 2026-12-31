"use client";

import { useEffect, useRef } from "react";

interface NewYearFireworksProps {
  active: boolean;
  dimmed?: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  twinkle: boolean;
  trail: { x: number; y: number }[];
}

interface Shell {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  palette: string[];
  trail: { x: number; y: number }[];
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

// Warm romantic storybook New Year palettes (champagne gold, rose peach, amber, soft ivory, sky spark)
const PALETTES: string[][] = [
  ["#ffe9a8", "#ffd06b", "#fff7dc", "#f2a950"],
  ["#ffd4be", "#f7a38e", "#fff3e6", "#f4c078"],
  ["#d7ecff", "#fff5d6", "#a8d4ff", "#ffe29a"],
  ["#ffe09e", "#f7b267", "#fffaf0", "#f4978e"],
];

export function NewYearFireworks({
  active,
  dimmed = false,
}: NewYearFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Gentle storybook stars in the upper 45% sky
      const starCount = width < 640 ? 28 : 48;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.44,
        r: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.4,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    // Static gentle storybook starlight + 2 soft painted firework blooms if reduced-motion is on
    if (prefersReduced) {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.fillStyle = "rgba(255, 248, 224, 0.75)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      const staticBursts = [
        { cx: width * 0.34, cy: height * 0.22, r: 46, color: "#ffe59e" },
        { cx: width * 0.68, cy: height * 0.18, r: 54, color: "#ffd2be" },
      ];
      for (const b of staticBursts) {
        for (let i = 0; i < 20; i++) {
          const angle = (i / 20) * Math.PI * 2;
          ctx.strokeStyle = b.color;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(b.cx + Math.cos(angle) * 8, b.cy + Math.sin(angle) * 8);
          ctx.lineTo(b.cx + Math.cos(angle) * b.r, b.cy + Math.sin(angle) * b.r);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      return () => window.removeEventListener("resize", resize);
    }

    const shells: Shell[] = [];
    const sparks: Spark[] = [];

    const spawnShell = (preferSide?: "left" | "right" | "center") => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      let xMin = width * 0.18;
      let xMax = width * 0.84;
      if (preferSide === "left") {
        xMin = width * 0.22;
        xMax = width * 0.45;
      } else if (preferSide === "right") {
        xMin = width * 0.56;
        xMax = width * 0.84;
      } else if (preferSide === "center") {
        xMin = width * 0.38;
        xMax = width * 0.66;
      }

      const startX = xMin + Math.random() * Math.max(20, xMax - xMin);
      const startY = height * (0.48 + Math.random() * 0.1);
      const targetY = height * (0.12 + Math.random() * 0.22);

      shells.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(4.2 + Math.random() * 1.6),
        targetY,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    const burstShell = (shell: Shell) => {
      const count = width < 640 ? 34 : 52;
      const isWillow = Math.random() > 0.45;

      for (let i = 0; i < count; i++) {
        const angle =
          (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = (isWillow ? 1.5 : 2.1) + Math.random() * (width < 640 ? 2.1 : 2.8);
        const color =
          shell.palette[Math.floor(Math.random() * shell.palette.length)];

        sparks.push({
          x: shell.x,
          y: shell.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          alpha: 1,
          decay: isWillow
            ? 0.009 + Math.random() * 0.006
            : 0.013 + Math.random() * 0.007,
          size: 1.4 + Math.random() * 1.5,
          color,
          twinkle: Math.random() > 0.45,
          trail: [],
        });
      }

      // Soft inner golden core ring
      const innerCount = 12;
      for (let i = 0; i < innerCount; i++) {
        const angle = (i / innerCount) * Math.PI * 2;
        const speed = 0.8 + Math.random() * 0.7;
        sparks.push({
          x: shell.x,
          y: shell.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.018 + Math.random() * 0.008,
          size: 1.3,
          color: "#fff9e6",
          twinkle: true,
          trail: [],
        });
      }
    };

    // Launch two welcoming New Year fireworks right after mount so it feels immediately alive
    const welcome1 = setTimeout(() => spawnShell("right"), 350);
    const welcome2 = setTimeout(() => spawnShell("center"), 1150);

    let lastLaunch = performance.now();
    let nextDelay = 2100;
    let rafId = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);

      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling Alpine stars
      const tSec = now * 0.001;
      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(tSec * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 249, 228, ${(twinkle * 0.78).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Periodically launch calm, poetic fireworks (slower when basket is open)
      const cadence = dimmed ? nextDelay * 1.9 : nextDelay;
      if (now - lastLaunch > cadence && shells.length < 2) {
        spawnShell();
        lastLaunch = now;
        nextDelay = 1900 + Math.random() * 1900;
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 2. Update & draw rising ember shells
      for (let i = shells.length - 1; i >= 0; i--) {
        const sh = shells[i];
        sh.trail.push({ x: sh.x, y: sh.y });
        if (sh.trail.length > 9) sh.trail.shift();

        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.vy += 0.045;

        // Draw delicate golden ascent trail
        for (let k = 0; k < sh.trail.length; k++) {
          const pt = sh.trail[k];
          const frac = (k + 1) / sh.trail.length;
          ctx.fillStyle = sh.color;
          ctx.globalAlpha = frac * 0.55;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.3 * frac, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "#fff8dc";
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (sh.y <= sh.targetY || sh.vy >= -0.3) {
          burstShell(sh);
          shells.splice(i, 1);
        }
      }

      // 3. Update & draw blooming willow/chrysanthemum spark arcs
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 7) sp.trail.shift();

        sp.vx *= 0.982;
        sp.vy = sp.vy * 0.982 + 0.036;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker =
          sp.twinkle && sp.alpha < 0.55
            ? 0.55 + 0.45 * Math.sin(now * 0.03 + i)
            : 1;
        const drawAlpha = Math.max(0, Math.min(1, sp.alpha * flicker));

        // Soft glowing trail stroke
        if (sp.trail.length > 1) {
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = Math.max(0.8, sp.size * 0.72);
          ctx.lineCap = "round";
          ctx.globalAlpha = drawAlpha * 0.52;
          ctx.beginPath();
          ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
          for (let k = 1; k < sp.trail.length; k++) {
            ctx.lineTo(sp.trail[k].x, sp.trail[k].y);
          }
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();
        }

        // Crisp warm spark head
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = drawAlpha;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      clearTimeout(welcome1);
      clearTimeout(welcome2);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, dimmed]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[2] transition-opacity duration-700 ${
        dimmed ? "opacity-45" : "opacity-95"
      }`}
    />
  );
}
