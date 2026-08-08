"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import { createSharinganRotation } from "@/lib/animations/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SharinganSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!sectionRef.current) return;

      if (!prefersReducedMotion) {
        // Eye rotation on scroll
        if (eyeRef.current) {
          createSharinganRotation(eyeRef.current, sectionRef.current);
        }

        // Glow intensifies
        if (glowRef.current) {
          gsap.to(glowRef.current, {
            opacity: 0.5,
            scale: 1.3,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          });
        }
      }

      // Title reveal
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, letterSpacing: "0.5em" },
          {
            opacity: 1, letterSpacing: "0.1em",
            duration: prefersReducedMotion ? 0 : 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sharingan"
      className="relative min-h-screen bg-void overflow-hidden flex items-center justify-center"
      aria-label="Sharingan — The Eye of Perception"
    >
      {/* Full background eye */}
      <div className="absolute inset-0">
        <Image
          src="/images/sharingan-hero.png"
          alt=""
          fill
          className="object-cover object-center opacity-30"
          sizes="100vw"
          quality={80}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-void/70" />
      </div>

      {/* Rotating eye overlay */}
      <div
        ref={eyeRef}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
        aria-hidden="true"
      >
        {/* SVG Sharingan rings */}
        <svg
          width="60vw"
          height="60vw"
          viewBox="0 0 200 200"
          className="opacity-15 max-w-[600px]"
        >
          <circle cx="100" cy="100" r="90" fill="none" stroke="#8b0000" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="#8b0000" strokeWidth="0.3" strokeDasharray="8 4" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="#8b0000" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="20" fill="#3d0000" opacity="0.8" />
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle}, 100, 100)`}>
              <circle cx="100" cy="55" r="8" fill="#8b0000" />
              <path d="M100 55 Q115 72 100 80 Q85 72 100 55" fill="#8b0000" opacity="0.6" />
            </g>
          ))}
        </svg>
      </div>

      {/* Red glow */}
      <div
        ref={glowRef}
        className="absolute w-[50vw] h-[50vw] rounded-full bg-blood/10 blur-[120px] pointer-events-none opacity-20"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <SectionLabel text="04 — SHARINGAN" dim />

        <h2
          ref={titleRef}
          className="text-[clamp(4rem,14vw,14rem)] font-sans-jp font-black leading-none tracking-[0.1em] text-warm-white uppercase opacity-0"
        >
          SHARINGAN
        </h2>

        <p className="text-[0.7rem] tracking-[0.4em] text-white/30 uppercase font-light">
          写輪眼
        </p>

        <div className="max-w-xs mt-4">
          <p className="text-[0.75rem] leading-loose text-white/25 font-light">
            The Eye of Insight. Capable of perceiving the flow of chakra,
            predicting movement, and copying any technique observed.
          </p>
        </div>
      </div>

      {/* Side labels */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:block">
        <SectionLabel text="写輪眼" orientation="vertical" position="left" dim />
      </div>
    </section>
  );
}
