"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export interface FireworksHandle {
  burst: (mode?: "small" | "medium" | "show") => void;
}

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  drag: number;
  twinkle: boolean;
  shape: "circle" | "star";
};

type Rocket = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  pattern: "heart" | "chrysanthemum" | "willow";
};

const COLORS = ["#D64036", "#E87A8A", "#E5A93C", "#C48B45", "#9E3B32", "#F2C66D", "#D96480", "#8E4A69"];

function createBurstParticles(rocket: Rocket): Particle[] {
  const particles: Particle[] = [];
  const color = rocket.color || COLORS[Math.floor(Math.random() * COLORS.length)];
  const secondary = COLORS[Math.floor(Math.random() * COLORS.length)];

  if (rocket.pattern === "heart") {
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const speed = 0.22 + Math.random() * 0.03;
      particles.push({
        x: rocket.x,
        y: rocket.y,
        vx: hx * speed,
        vy: hy * speed,
        life: 0,
        maxLife: 85 + Math.random() * 30,
        color: i % 3 === 0 ? "#F2C66D" : color,
        size: 2.4 + Math.random() * 1.4,
        gravity: 0.055,
        drag: 0.975,
        twinkle: true,
        shape: "circle",
      });
    }
    // Soft inner fill
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 2.1;
      particles.push({
        x: rocket.x,
        y: rocket.y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0,
        maxLife: 55 + Math.random() * 25,
        color: secondary,
        size: 1.8,
        gravity: 0.06,
        drag: 0.97,
        twinkle: true,
        shape: "star",
      });
    }
    return particles;
  }

  const count = rocket.pattern === "willow" ? 90 : 76;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.06;
    const speed = rocket.pattern === "willow" ? 2.2 + Math.random() * 3.8 : 1.8 + Math.random() * 4.8;
    particles.push({
      x: rocket.x,
      y: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: (rocket.pattern === "willow" ? 110 : 70) + Math.random() * 40,
      color: rocket.pattern === "willow" ? "#E5B95C" : i % 4 === 0 ? secondary : color,
      size: 1.7 + Math.random() * 1.8,
      gravity: rocket.pattern === "willow" ? 0.075 : 0.05,
      drag: 0.976,
      twinkle: i % 2 === 0,
      shape: i % 5 === 0 ? "star" : "circle",
    });
  }
  return particles;
}

const FireworksCanvas = forwardRef<FireworksHandle, { onSound?: () => void }>(function FireworksCanvas(
  { onSound },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);
  const rafRef = useRef<number | null>(null);
  const timeoutsRef = useRef<number[]>([]);
  const runningRef = useRef(false);
  const onSoundRef = useRef(onSound);

  useEffect(() => {
    onSoundRef.current = onSound;
  }, [onSound]);

  const ensureLoop = () => {
    if (runningRef.current) return;
    runningRef.current = true;

    const frame = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        runningRef.current = false;
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        runningRef.current = false;
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = window.devicePixelRatio || 1;

      // Update rockets
      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;
        ctx.beginPath();
        ctx.arc(r.x * dpr, r.y * dpr, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.vy >= -1.2 || r.y <= r.targetY) {
          particlesRef.current.push(...createBurstParticles(r));
          rockets.splice(i, 1);
        }
      }

      // Update particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        let alpha = 1 - progress;
        if (p.twinkle && progress > 0.4) {
          alpha *= Math.sin(p.life * 0.55) > -0.2 ? 1 : 0.25;
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = p.color;

        const px = p.x * dpr;
        const py = p.y * dpr;
        const size = p.size * dpr;
        ctx.beginPath();
        if (p.shape === "star") {
          ctx.moveTo(px, py - size * 1.6);
          ctx.lineTo(px + size * 0.45, py - size * 0.45);
          ctx.lineTo(px + size * 1.6, py);
          ctx.lineTo(px + size * 0.45, py + size * 0.45);
          ctx.lineTo(px, py + size * 1.6);
          ctx.lineTo(px - size * 0.45, py + size * 0.45);
          ctx.lineTo(px - size * 1.6, py);
          ctx.lineTo(px - size * 0.45, py - size * 0.45);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (rockets.length > 0 || particles.length > 0) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        runningRef.current = false;
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  const launchRocket = (xRatio?: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const x = (xRatio !== undefined ? xRatio : 0.15 + Math.random() * 0.7) * w;
    const targetY = (0.12 + Math.random() * 0.34) * h;
    const patternRoll = Math.random();
    const pattern: Rocket["pattern"] =
      patternRoll < 0.34 ? "heart" : patternRoll < 0.74 ? "chrysanthemum" : "willow";
    rocketsRef.current.push({
      x,
      y: h + 12,
      vx: (w * 0.5 - x) * 0.004,
      vy: -9.5 - Math.random() * 3.2,
      targetY,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      pattern,
    });
    ensureLoop();
  };

  useImperativeHandle(ref, () => ({
    burst(mode = "medium") {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        launchRocket(0.3);
        launchRocket(0.7);
        return;
      }

      const clearTimers = () => {
        timeoutsRef.current.forEach((t) => window.clearTimeout(t));
        timeoutsRef.current = [];
      };
      clearTimers();

      if (mode === "small") {
        launchRocket(0.25 + Math.random() * 0.5);
        onSoundRef.current?.();
        return;
      }

      if (mode === "medium") {
        for (let i = 0; i < 5; i++) {
          const t = window.setTimeout(() => launchRocket(0.2 + Math.random() * 0.6), i * 260);
          timeoutsRef.current.push(t);
        }
        onSoundRef.current?.();
        return;
      }

      // Big New Year's show (~7 seconds)
      const schedule: number[] = [0, 120, 260, 450, 700, 950, 1250, 1500, 1850, 2200, 2550, 2900, 3300, 3700, 4100, 4500, 4900, 5400, 5900, 6400];
      schedule.forEach((delay, i) => {
        const t = window.setTimeout(() => {
          launchRocket(i % 4 === 0 ? 0.18 : i % 4 === 2 ? 0.82 : undefined);
          if (i % 5 === 0) launchRocket(0.3 + Math.random() * 0.4);
        }, delay);
        timeoutsRef.current.push(t);
      });
      onSoundRef.current?.();
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round((window.innerWidth || 1200) * dpr);
      canvas.height = Math.round((window.innerHeight || 800) * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const timers = timeoutsRef.current;
    return () => {
      window.removeEventListener("resize", resize);
      timers.forEach((t) => window.clearTimeout(t));
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
});

export default FireworksCanvas;
