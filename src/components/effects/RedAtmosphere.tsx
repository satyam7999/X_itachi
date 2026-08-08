"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function RedAtmosphere() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ("ontouchstart" in window) return;
    const glow = glowRef.current;
    if (!glow) return;

    const xTo = gsap.quickTo(glow, "x", { duration: 1.5, ease: "power2.out" });
    const yTo = gsap.quickTo(glow, "y", { duration: 1.5, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX - 250);
      yTo(e.clientY - 250);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-radial-red-glow pointer-events-none z-[12] mix-blend-screen opacity-70 will-change-transform"
      aria-hidden="true"
    />
  );
}
