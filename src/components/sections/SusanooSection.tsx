"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import { createScaleApproach } from "@/lib/animations/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SusanooSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!sectionRef.current) return;

      // Silhouette approaches viewer
      if (!prefersReducedMotion && silhouetteRef.current) {
        createScaleApproach(silhouetteRef.current, sectionRef.current);
      }

      // Smoke drift
      if (!prefersReducedMotion && smokeRef.current) {
        gsap.to(smokeRef.current, {
          scale: 1.3,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 3,
          },
        });
      }

      // Title — minimal, arrives late
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: prefersReducedMotion ? 0 : 2.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 75%",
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
      id="susanoo"
      className="relative min-h-screen bg-void overflow-hidden flex items-center justify-center py-32"
      aria-label="Susanoo — The Final Form"
    >
      {/* Silhouette — scale approach */}
      <div
        ref={silhouetteRef}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
        data-cursor="view"
        aria-hidden="true"
      >
        <Image
          src="/images/susanoo.png"
          alt=""
          fill
          className="object-cover object-center opacity-35"
          sizes="100vw"
          quality={75}
        />
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-transparent to-void" />

      {/* Red light rays */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 30% 80% at 50% 30%, rgba(139,0,0,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Smoke */}
      <div
        ref={smokeRef}
        className="absolute inset-0 opacity-10 will-change-transform"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, #2a0000 0%, transparent 70%)",
        }}
      />

      {/* Content — minimal */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <SectionLabel text="09 — SUSANOO" dim />

        <h2
          ref={titleRef}
          className="text-[clamp(4rem,14vw,16rem)] font-sans-jp font-black leading-none tracking-[-0.03em] text-warm-white uppercase opacity-0"
        >
          SUSANOO
        </h2>

        <p className="text-[1.2rem] font-serif-jp text-blood/30 tracking-wider" lang="ja">
          須佐能乎
        </p>

        <p className="text-[0.65rem] tracking-[0.5em] text-white/20 uppercase font-light mt-2">
          THE FINAL FORM
        </p>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none z-5" aria-hidden="true" />
    </section>
  );
}
