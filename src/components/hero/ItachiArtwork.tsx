"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import EyeTracker from "./EyeTracker";

export default function ItachiArtwork() {
  const bgRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const eyeLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ("ontouchstart" in window) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const bgX = gsap.quickTo(bgRef.current, "x", { duration: 1.5, ease: "power2.out" });
    const bgY = gsap.quickTo(bgRef.current, "y", { duration: 1.5, ease: "power2.out" });

    const smokeX = gsap.quickTo(smokeRef.current, "x", { duration: 1.2, ease: "power2.out" });
    const smokeY = gsap.quickTo(smokeRef.current, "y", { duration: 1.2, ease: "power2.out" });

    const charX = gsap.quickTo(characterRef.current, "x", { duration: 0.9, ease: "power2.out" });
    const charY = gsap.quickTo(characterRef.current, "y", { duration: 0.9, ease: "power2.out" });

    const eyeX = gsap.quickTo(eyeLayerRef.current, "x", { duration: 0.7, ease: "power2.out" });
    const eyeY = gsap.quickTo(eyeLayerRef.current, "y", { duration: 0.7, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const nx = (clientX / innerWidth - 0.5) * 2;
      const ny = (clientY / innerHeight - 0.5) * 2;

      bgX(nx * 4);
      bgY(ny * 3);

      smokeX(nx * 8);
      smokeY(ny * 6);

      charX(nx * 15);
      charY(ny * 10);

      eyeX(nx * 22);
      eyeY(ny * 16);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-visible">
      {/* Layer 1: Background Ambient Glow */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-radial-red-glow opacity-40 pointer-events-none will-change-transform"
      />

      {/* Layer 2: Smoke & Red Aura */}
      <div
        ref={smokeRef}
        className="absolute w-[900px] h-[900px] rounded-full bg-burgundy/30 blur-[140px] pointer-events-none will-change-transform"
      />

      {/* Layer 3: Main Itachi Character Artwork (Extends beyond container) */}
      <div
        ref={characterRef}
        className="relative w-full h-[90vh] max-w-6xl mx-auto will-change-transform z-10"
        data-cursor="view"
      >
        <Image
          src="/anime/itachi/hero-itachi.png"
          alt="Itachi Uchiha — The Shadow of Konoha"
          fill
          className="object-cover object-top filter brightness-[0.95] contrast-[1.08]"
          priority
          sizes="100vw"
          quality={95}
        />
        {/* Soft edge masking gradients to bleed into darkness */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/80 via-transparent to-[#030303]/80" />
      </div>

      {/* Layer 4: Interactive Eye Tracking Overlay positioned near head area */}
      <div
        ref={eyeLayerRef}
        className="absolute top-[28%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] md:w-[220px] md:h-[220px] z-20 pointer-events-auto opacity-75 hover:opacity-100 transition-opacity"
      >
        <EyeTracker />
      </div>
    </div>
  );
}
