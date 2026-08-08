"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function TsukuyomiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!sectionRef.current) return;

      // Slow drift — dreamlike camera movement
      if (!prefersReducedMotion && imageRef.current) {
        gsap.fromTo(imageRef.current,
          { scale: 1.2, x: 20 },
          {
            scale: 1.0, x: -20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 4,
            },
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(contentRef.current.children,
          { opacity: 0, y: 40, filter: "blur(6px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: prefersReducedMotion ? 0 : 1.6,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: contentRef.current,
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
      id="tsukuyomi"
      className="relative min-h-screen bg-void overflow-hidden flex items-center"
      aria-label="Tsukuyomi — The Mind World"
    >
      {/* Background — full bleed slow-moving image */}
      <div
        ref={imageRef}
        className="absolute inset-[-10%] will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/tsukuyomi.png"
          alt=""
          fill
          className="object-cover object-center opacity-20"
          sizes="120vw"
          quality={75}
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-void/80" />
      <div className="absolute inset-0 bg-radial-vignette-dark" aria-hidden="true" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-8 py-32"
      >
        <SectionLabel text="08 — TSUKUYOMI" dim />

        <div className="mt-12 space-y-6 max-w-xl">
          <p className="text-[clamp(3rem,10vw,8rem)] font-serif-jp text-blood/30 leading-none" lang="ja">
            月読
          </p>

          <h2 className="text-[clamp(2rem,5vw,5rem)] font-sans-jp font-black leading-none tracking-[-0.02em] text-warm-white uppercase">
            TSUKUYOMI
          </h2>

          <p className="text-[0.7rem] tracking-[0.5em] text-white/25 uppercase font-light">
            THE WORLD WITHIN THE MIND
          </p>

          <div className="pt-6 border-t border-white/5">
            <p className="text-[0.8rem] leading-[2] text-white/25 font-light">
              Within the Tsukuyomi, time is the illusion.
              A single second becomes three days of torment.
              The mind is the prison. Itachi, the warden.
            </p>
          </div>

          {/* Time distortion visual */}
          <div className="flex items-center gap-8 pt-4">
            <div className="text-[0.65rem] tracking-[0.4em] text-blood/30 uppercase font-light">
              1 second
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-blood/20 to-transparent" />
            <div className="text-[0.65rem] tracking-[0.4em] text-white/20 uppercase font-light">
              72 hours
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
