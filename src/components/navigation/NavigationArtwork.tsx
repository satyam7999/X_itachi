"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface NavigationArtworkProps {
  imagePath: string | null;
}

export default function NavigationArtwork({ imagePath }: NavigationArtworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imagePath || !containerRef.current) return;

    // Smooth reveal animation on image change
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 1.08 },
      { opacity: 0.35, scale: 1, duration: 0.6, ease: "power2.out" }
    );

    // Mouse parallax drift
    if ("ontouchstart" in window) return;
    const xTo = gsap.quickTo(containerRef.current, "x", { duration: 1.2, ease: "power2.out" });
    const yTo = gsap.quickTo(containerRef.current, "y", { duration: 1.2, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const nx = (clientX / innerWidth - 0.5) * 2;
      const ny = (clientY / innerHeight - 0.5) * 2;
      xTo(nx * 12);
      yTo(ny * 8);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [imagePath]);

  if (!imagePath) return null;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-0 will-change-transform"
    >
      <div ref={imageRef} className="relative w-full h-full">
        <Image
          src={imagePath}
          alt="Navigation Hover Artwork Preview"
          fill
          className="object-cover object-center filter brightness-65 contrast-125 saturate-125"
          sizes="100vw"
          quality={90}
        />
        {/* Dark red atmosphere grading */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/60 to-[#030303]/80" />
        <div className="absolute inset-0 bg-radial-red-glow opacity-60" />
      </div>
    </div>
  );
}
