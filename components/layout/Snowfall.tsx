"use client";

import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmplitude: number;
  swayFrequency: number;
  phase: number;
  opacity: number;
  variant: number;
}

const SPRITE_SIZE = 32;
const SNOW_COLOR = "rgba(47, 107, 74, 0.95)";

function createFlakeSprite(withCrystal: boolean): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = SPRITE_SIZE / 2;

  if (withCrystal) {
    sctx.save();
    sctx.translate(half, half);
    sctx.strokeStyle = SNOW_COLOR;
    sctx.lineWidth = 1.6;
    sctx.lineCap = "round";

    const arm = half * 0.78;
    for (let i = 0; i < 6; i++) {
      sctx.rotate(Math.PI / 3);
      sctx.beginPath();
      sctx.moveTo(0, 0);
      sctx.lineTo(0, -arm);
      sctx.moveTo(0, -arm * 0.55);
      sctx.lineTo(-arm * 0.28, -arm * 0.8);
      sctx.moveTo(0, -arm * 0.55);
      sctx.lineTo(arm * 0.28, -arm * 0.8);
      sctx.stroke();
    }
    sctx.restore();
  } else {
    sctx.fillStyle = SNOW_COLOR;
    sctx.beginPath();
    sctx.arc(half, half, half * 0.72, 0, Math.PI * 2);
    sctx.fill();
  }

  return sprite;
}

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  const depth = Math.random();
  const isCrystal = depth > 0.78;
  const radius = isCrystal ? 4.5 + depth * 3 : 1.5 + depth * 3;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 2,
    radius,
    speedY: 22 + depth * 42,
    speedX: (Math.random() - 0.35) * 12,
    swayAmplitude: 10 + Math.random() * 20,
    swayFrequency: 0.6 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.45 + depth * 0.45,
    variant: isCrystal ? 1 : 0,
  };
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (new Date().getMonth() !== 11) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = [createFlakeSprite(false), createFlakeSprite(true)];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];
    let animationId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const getTargetCount = (w: number) => {
      if (w < 640) return 38;
      if (w < 1024) return 58;
      return 80;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length < target) {
        while (flakes.length < target) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    };

    resize();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        flake.x +=
          (flake.speedX +
            Math.sin(elapsed * flake.swayFrequency + flake.phase) *
              flake.swayAmplitude) *
          dt;

        if (flake.y - flake.radius > height) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (flake.x - flake.radius > width) {
          flake.x = -flake.radius;
        } else if (flake.x + flake.radius < 0) {
          flake.x = width + flake.radius;
        }

        const size = flake.radius * 2;
        ctx.globalAlpha = flake.opacity;
        ctx.drawImage(
          sprites[flake.variant],
          flake.x - flake.radius,
          flake.y - flake.radius,
          size,
          size
        );
      }

      ctx.globalAlpha = 1;
      animationId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
      } else {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        window.cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, width, height);
      } else {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(tick);
      }
    };

    animationId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
    />
  );
}