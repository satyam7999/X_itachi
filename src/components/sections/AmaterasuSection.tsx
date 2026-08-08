"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function AmaterasuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const emberRef = useRef<HTMLDivElement>(null);
  const flameRef = useRef<HTMLDivElement>(null);
  const titleJpRef = useRef<HTMLParagraphElement>(null);
  const titleEnRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!sectionRef.current) return;

      if (!prefersReducedMotion) {
        // Ember grows on scroll
        if (emberRef.current) {
          gsap.fromTo(emberRef.current,
            { scale: 0.1, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "center center",
                scrub: 1.5,
              },
            }
          );
        }

        // Flame expands
        if (flameRef.current) {
          gsap.fromTo(flameRef.current,
            { scale: 0.5, opacity: 0 },
            {
              scale: 1.4,
              opacity: 0.6,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "center bottom",
                end: "bottom top",
                scrub: 2,
              },
            }
          );
        }
      }

      // Text reveals
      const textEls = [titleJpRef.current, titleEnRef.current, subRef.current];
      textEls.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: prefersReducedMotion ? 0 : 1.4,
            ease: "power3.out",
            delay: i * 0.2,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="amaterasu"
      className="relative min-h-screen bg-void overflow-hidden flex flex-col items-center justify-center py-32 px-8"
      aria-label="Amaterasu — The Black Flame"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/amaterasu.png"
          alt=""
          fill
          className="object-cover object-center opacity-20"
          sizes="100vw"
          quality={80}
        />
        <div className="absolute inset-0 bg-void/75" />
      </div>

      {/* Ember — small red glow */}
      <div
        ref={emberRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-blood shadow-[0_0_40px_20px_rgba(139,0,0,0.4)] will-change-transform"
        aria-hidden="true"
      />

      {/* Flame glow */}
      <div
        ref={flameRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-blood/8 blur-[150px] will-change-transform opacity-0"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <SectionLabel text="07 — AMATERASU" dim />

        <p
          ref={titleJpRef}
          className="text-[clamp(4rem,16vw,16rem)] font-serif-jp text-blood/20 leading-none select-none opacity-0"
          lang="ja"
          aria-hidden="true"
        >
          天照
        </p>

        <h2
          ref={titleEnRef}
          className="text-[clamp(2.5rem,8vw,9rem)] font-sans-jp font-black leading-none tracking-[-0.02em] text-warm-white uppercase -mt-8 opacity-0"
        >
          AMATERASU
        </h2>

        <p
          ref={subRef}
          className="text-[0.7rem] tracking-[0.5em] text-blood/60 uppercase font-light mt-2 opacity-0"
        >
          THE UNEXTINGUISHABLE FLAME
        </p>

        <div className="max-w-sm mt-6">
          <p className="text-[0.75rem] leading-loose text-white/20 font-light">
            Black flames conjured at the focal point of the Mangekyō&apos;s
            gaze. They do not extinguish — not by wind, water, or time.
            Seven days and seven nights, they burn.
          </p>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none z-5" />
    </section>
  );
}
