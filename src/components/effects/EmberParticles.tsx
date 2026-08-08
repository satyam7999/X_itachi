"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  speedX: number;
  speedY: number;
  speedZ: number;
  opacity: number;
  color: string;
}

export default function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 80;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ["#FF1A1A", "#D40000", "#8B0000", "#FF4D4D"];

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 500 + 1,
      size: Math.random() * 2.5 + 0.8,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -(Math.random() * 0.6 + 0.2),
      speedZ: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.6 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    function handleResize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.z -= p.speedZ;

        // Reset if offscreen
        if (p.y < -10 || p.x < -10 || p.x > width + 10 || p.z <= 0) {
          p.x = Math.random() * width;
          p.y = height + 10;
          p.z = Math.random() * 500 + 1;
          p.opacity = Math.random() * 0.6 + 0.2;
        }

        // Perspective scale based on z
        const scale = 300 / p.z;
        const drawX = (p.x - width / 2) * scale + width / 2;
        const drawY = (p.y - height / 2) * scale + height / 2;
        const drawRadius = Math.max(0.5, p.size * scale * 0.5);

        if (drawX >= 0 && drawX <= width && drawY >= 0 && drawY <= height) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, drawRadius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, p.opacity * (1 - p.z / 600));
          ctx.shadowBlur = drawRadius * 3;
          ctx.shadowColor = p.color;
          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    }

    handleResize();
    render();

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[15] pointer-events-none"
      aria-hidden="true"
    />
  );
}
