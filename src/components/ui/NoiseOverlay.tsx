"use client";

import { useEffect, useRef } from "react";

export default function NoiseOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId: number;
    let frame = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function generateNoise() {
      if (!ctx || !canvas) return;
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const buffer = imageData.data;

      for (let i = 0; i < buffer.length; i += 4) {
        const value = (Math.random() * 255) | 0;
        buffer[i] = value;     // R
        buffer[i + 1] = value; // G
        buffer[i + 2] = value; // B
        buffer[i + 3] = 8;    // A — very subtle
      }

      ctx.putImageData(imageData, 0, 0);
    }

    function animate() {
      frame++;
      // Only regenerate every 3 frames to reduce CPU usage
      if (frame % 3 === 0 && !prefersReducedMotion) {
        generateNoise();
      } else if (prefersReducedMotion && frame === 1) {
        generateNoise(); // Static grain for reduced motion
      }
      animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[100] pointer-events-none opacity-[0.035] mix-blend-screen"
      aria-hidden="true"
    />
  );
}
