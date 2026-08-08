"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroEyes from "./HeroEyes";
import HeroMeta from "./HeroMeta";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Show the meta top-right that starts opacity-0
    const metaTopRight = document.getElementById("hero-meta-top-right");

    if (prefersReducedMotion) {
      if (overlayRef.current) overlayRef.current.style.opacity = "0";
      if (headlineRef.current) headlineRef.current.style.opacity = "1";
      if (subRef.current) subRef.current.style.opacity = "1";
      if (metaRef.current) metaRef.current.style.opacity = "1";
      if (metaTopRight) metaTopRight.style.opacity = "1";
      return;
    }

    const tl = gsap.timeline({ delay: 0.2 });

    // Overlay fades from darkness
    tl.to(overlayRef.current, {
      opacity: 0,
      duration: 2.0,
      ease: "power2.inOut",
    }, 1.0);

    // Headline
    tl.fromTo(headlineRef.current,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.6, ease: "power3.out" },
      2.0
    );

    // Sub text
    tl.fromTo(subRef.current,
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      2.8
    );

    // Meta
    tl.fromTo(metaRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.0, ease: "power2.out" },
      3.2
    );

    // Top right meta
    if (metaTopRight) {
      tl.fromTo(metaTopRight,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        3.4
      );
    }

    // Scroll parallax
    if (sectionRef.current) {
      gsap.to(headlineRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen min-h-screen overflow-hidden bg-void"
      aria-label="Hero — Sharingan"
    >
      {/* Eyes layer */}
      <HeroEyes />

      {/* Dark initial overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 bg-void pointer-events-none"
        aria-hidden="true"
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-10 bg-radial-vignette pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero copy */}
      <div
        ref={metaRef}
        className="relative z-20 h-full flex flex-col items-center justify-center px-8 text-center"
      >
        <div className="flex flex-col items-center gap-6">
          {/* Japanese headline */}
          <h1
            ref={headlineRef}
            className="hero-headline font-serif-jp text-[clamp(4rem,12vw,10rem)] leading-[0.85] text-warm-white tracking-[-0.02em] opacity-0"
            lang="ja"
          >
            見つめ
            <span className="text-blood">返せ</span>
          </h1>

          {/* English subtitle */}
          <p
            ref={subRef}
            className="text-[clamp(0.65rem,1.5vw,0.9rem)] tracking-[0.3em] text-white/40 uppercase font-light max-w-sm opacity-0"
          >
            Wherever you move, it follows.
          </p>

          {/* Thin divider */}
          <div className="w-px h-16 bg-white/10 mt-4" />
        </div>
      </div>

      {/* Meta side labels */}
      <HeroMeta />

      {/* Scanlines overlay */}
      <div className="absolute inset-0 z-[5] scanlines pointer-events-none opacity-[0.03]" aria-hidden="true" />
    </section>
  );
}
