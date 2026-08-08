"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import SectionLabel from "@/components/ui/SectionLabel";

export default function HeroEyes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !eyeRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Normalized mouse position -1 to 1
      const nx = (clientX / innerWidth - 0.5) * 2;
      const ny = (clientY / innerHeight - 0.5) * 2;

      gsap.to(eyeRef.current, {
        x: nx * 18,
        y: ny * 10,
        duration: 1.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      aria-label="Sharingan eye visual"
      data-cursor="view"
    >
      {/* Ambient glow layer */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

      {/* Eye container with parallax */}
      <div
        ref={eyeRef}
        className="relative w-full h-full max-w-5xl mx-auto will-change-transform"
      >
        <Image
          src="/images/sharingan-hero.png"
          alt="Sharingan — the eye of perception"
          fill
          className="object-cover object-center"
          priority
          quality={90}
          sizes="100vw"
        />
        {/* Dark overlay to blend into background */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-transparent to-void/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-transparent to-void/70" />
      </div>

      {/* Red glow orb */}
      <div
        className="absolute w-[40vw] h-[40vw] rounded-full bg-blood/5 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
