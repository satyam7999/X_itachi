"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function FinalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyesTextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Text entrance
      if (eyesTextRef.current) {
        gsap.fromTo(eyesTextRef.current,
          { opacity: 0, letterSpacing: "0.5em" },
          {
            opacity: 1, letterSpacing: "0.08em",
            duration: prefersReducedMotion ? 0 : 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: eyesTextRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: prefersReducedMotion ? 0 : 1.4,
            ease: "power3.out",
            delay: 0.4,
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Circle pulse animation
      if (!prefersReducedMotion && circleRef.current) {
        gsap.to(circleRef.current, {
          scale: 1.05,
          duration: 2.5,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleButtonHover = () => {
    gsap.to(circleRef.current, { scale: 1.4, duration: 0.5, ease: "power2.out" });
    gsap.to(glowRef.current, { opacity: 0.4, scale: 1.5, duration: 0.5, ease: "power2.out" });
  };

  const handleButtonLeave = () => {
    gsap.to(circleRef.current, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    gsap.to(glowRef.current, { opacity: 0, scale: 1, duration: 0.5, ease: "power2.in" });
  };

  return (
    <section
      ref={sectionRef}
      id="final"
      className="relative min-h-screen bg-void overflow-hidden flex flex-col items-center justify-center py-32 px-8 text-center"
      aria-label="Final Call to Action"
    >
      {/* Red glow behind CTA */}
      <div
        ref={glowRef}
        className="absolute w-[60vw] h-[60vw] rounded-full bg-blood/6 blur-[160px] pointer-events-none opacity-0 will-change-transform"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-12">
        <SectionLabel text="10 — ENTER THE ARCHIVE" dim />

        {/* Main statement */}
        <p
          ref={eyesTextRef}
          className="text-[clamp(1.5rem,5vw,5rem)] font-sans-jp font-black tracking-[0.08em] text-warm-white/80 uppercase opacity-0"
        >
          THE EYES REMEMBER.
        </p>

        {/* Japanese */}
        <p className="text-[clamp(2rem,8vw,7rem)] font-serif-jp text-blood/15 leading-none select-none" lang="ja" aria-hidden="true">
          禁断
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="opacity-0">
          <MagneticButton
            cursorType="explore"
            className="flex flex-col items-center gap-8"
          >
            <div
              className="relative flex items-center justify-center"
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              {/* Circle */}
              <div
                ref={circleRef}
                className="w-32 h-32 md:w-44 md:h-44 rounded-full border border-blood/30 flex items-center justify-center will-change-transform"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-blood/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blood/60" />
                </div>
              </div>

              {/* Text on circle */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[0.55rem] tracking-[0.4em] text-white/40 uppercase font-light">
                  EXPLORE
                </span>
                <span className="text-[0.5rem] tracking-[0.3em] text-blood/50 uppercase font-light">
                  THE ARCHIVE
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-[0.7rem] tracking-[0.5em] text-white/20 uppercase font-light">
                ENTER THE FORBIDDEN ARTS
              </span>
              <div className="w-px h-8 bg-blood/20" />
            </div>
          </MagneticButton>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" aria-hidden="true" />
    </section>
  );
}
