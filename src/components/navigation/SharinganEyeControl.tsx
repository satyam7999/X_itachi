"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import Image from "next/image";
import gsap from "gsap";

interface SharinganEyeControlProps {
  isHoveredItem: boolean;
}

export interface SharinganEyeRefHandle {
  getElement: () => HTMLDivElement | null;
}

const SharinganEyeControl = forwardRef<SharinganEyeRefHandle, SharinganEyeControlProps>(
  ({ isHoveredItem }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const eyeArtRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const tweenRef = useRef<gsap.core.Tween | null>(null);

    useImperativeHandle(ref, () => ({
      getElement: () => containerRef.current,
    }));

    // Continuous slow rotation (~25s per revolution)
    useEffect(() => {
      if (!eyeArtRef.current) return;

      tweenRef.current = gsap.to(eyeArtRef.current, {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });

      return () => {
        tweenRef.current?.kill();
      };
    }, []);

    // Mouse movement eye tracking (5-15px shift)
    useEffect(() => {
      if ("ontouchstart" in window) return;
      const eye = containerRef.current;
      if (!eye) return;

      const xTo = gsap.quickTo(eye, "x", { duration: 0.9, ease: "power2.out" });
      const yTo = gsap.quickTo(eye, "y", { duration: 0.9, ease: "power2.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const nx = (clientX / innerWidth - 0.5) * 2;
        const ny = (clientY / innerHeight - 0.5) * 2;

        xTo(nx * 14);
        yTo(ny * 10);
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // React to nav item hover (slow rotation, intensify red glow)
    useEffect(() => {
      if (tweenRef.current) {
        gsap.to(tweenRef.current, {
          timeScale: isHoveredItem ? 0.35 : 1,
          duration: 0.4,
        });
      }
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scale: isHoveredItem ? 1.6 : 1.1,
          opacity: isHoveredItem ? 0.85 : 0.45,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    }, [isHoveredItem]);

    return (
      <div
        ref={containerRef}
        className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full flex items-center justify-center will-change-transform z-15 pointer-events-none select-none"
      >
        {/* Layer 1: Background Red Glow */}
        <div
          ref={glowRef}
          className="absolute inset-0 rounded-full bg-sharingan-red/30 blur-[70px] pointer-events-none opacity-45 will-change-transform transition-all"
        />

        {/* Layer 2: Sharingan Eye Artwork (Iris & Pupil) */}
        <div
          ref={eyeArtRef}
          className="relative w-[75%] h-[75%] rounded-full overflow-hidden shadow-[0_0_80px_rgba(212,0,0,0.6)] will-change-transform"
        >
          <Image
            src="/anime/sharingan/sharingan-eye.png"
            alt="Spatial Sharingan Eye Navigation Control"
            fill
            className="object-cover object-center filter brightness-105 contrast-110"
            sizes="380px"
            priority
          />
          {/* Light reflection overlay */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/15 to-transparent" />
        </div>
      </div>
    );
  }
);

SharinganEyeControl.displayName = "SharinganEyeControl";
export default SharinganEyeControl;
