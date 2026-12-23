"use client";

import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";

export type SparkCanvasHandle = {
  burst: (x?: number, y?: number) => void;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
};

export const SparkCanvas = forwardRef<SparkCanvasHandle>(function SparkCanvas(
  _props,
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      sizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const tick = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      rafRef.current = null;
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      rafRef.current = null;
      return;
    }

    const { width, height } = sizeRef.current;
    ctx.clearRect(0, 0, width, height);

    const alive: Spark[] = [];
    for (const s of sparksRef.current) {
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.965;
      s.vy = s.vy * 0.965 + 0.14;
      s.life += 1;

      if (s.life < s.maxLife) {
        const alpha = 1 - s.life / s.maxLife;
        const tailX = s.x - s.vx * 2.2;
        const tailY = s.y - s.vy * 2.2;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = `hsla(${s.hue}, 96%, 62%, ${alpha.toFixed(3)})`;
        ctx.lineWidth = s.size * alpha;
        ctx.lineCap = "round";
        ctx.stroke();

        alive.push(s);
      }
    }

    sparksRef.current = alive;
    if (alive.length > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, width, height);
      rafRef.current = null;
    }
  };

  useImperativeHandle(ref, () => ({
    burst(x?: number, y?: number) {
      if (
        typeof window === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const originX = x ?? sizeRef.current.width * 0.5;
      const originY = y ?? sizeRef.current.height * 0.44;
      const count = 28;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.6 + Math.random() * 6.8;
        sparksRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.6,
          life: 0,
          maxLife: 28 + Math.floor(Math.random() * 24),
          size: 1.8 + Math.random() * 2.4,
          hue: 12 + Math.random() * 26,
        });
      }

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      className="spark-canvas"
      aria-hidden="true"
    />
  );
});
