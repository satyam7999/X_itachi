"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AmaterasuFlame() {
  const containerRef = useRef<HTMLElement>(null);
  const emberRef = useRef<HTMLDivElement>(null);
  const flameLayerRef = useRef<HTMLDivElement>(null);
  const bgArtRef = useRef<HTMLDivElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !containerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 1,
        },
      });

      // Stage 1: Small ember grows
      tl.fromTo(
        emberRef.current,
        { scale: 0.2, opacity: 0.4 },
        { scale: 1.5, opacity: 1, duration: 1, ease: "power2.out" }
      )
      // Stage 2: Flame layer expands to cover background
      .to(flameLayerRef.current, {
        scale: 1.8,
        opacity: 0.85,
        duration: 2,
        ease: "power2.inOut",
      }, "<")
      .to(bgArtRef.current, {
        scale: 1.1,
        filter: "brightness(1) contrast(1.2)",
        duration: 2,
      }, "<")
      // Stage 3: Massive typography reveals
      .fromTo(
        titleGroupRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power3.out" }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="amaterasu"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex items-center justify-center select-none"
      aria-label="Amaterasu Black Flames Section"
    >
      {/* Background Black Flames Artwork */}
      <div
        ref={bgArtRef}
        className="absolute inset-0 z-10 opacity-60 filter brightness-75 contrast-125 will-change-transform"
      >
        <Image
          src="/anime/amaterasu/black-flames.png"
          alt="Amaterasu Black Flames"
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]" />
      </div>

      {/* Layer 2: Ethereal Flame Glow Layer */}
      <div
        ref={flameLayerRef}
        className="absolute w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full bg-radial-red-glow opacity-30 pointer-events-none z-15 will-change-transform"
      />

      {/* Layer 3: Central Ember Core */}
      <div
        ref={emberRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-hot-red shadow-[0_0_80px_#FF1A1A] z-20 pointer-events-none will-change-transform opacity-60"
      />

      {/* Foreground Content */}
      <div
        ref={titleGroupRef}
        className="relative z-30 flex flex-col items-center text-center px-6 max-w-4xl space-y-6 opacity-0 pointer-events-none"
      >
        <span className="text-[10px] tracking-[0.6em] text-sharingan-red font-semibold uppercase">
          05 — THE UNEXTINGUISHABLE FIRE
        </span>

        {/* Japanese Kanji Kanji watermark */}
        <p className="text-[clamp(4rem,14vw,14rem)] font-serif-jp text-transparent bg-clip-text bg-gradient-to-b from-white/90 via-sharingan-red to-black leading-none uppercase tracking-tight text-glow-red">
          天照
        </p>

        <h2 className="text-[clamp(2.5rem,8vw,7.5rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight -mt-8">
          AMATERASU
        </h2>

        <p className="text-[1rem] tracking-[0.4em] text-sharingan-red uppercase font-semibold">
          &quot;THE FLAME THAT NEVER DIES&quot;
        </p>

        <p className="text-[12px] leading-[2] text-white/60 font-light max-w-lg">
          Ignited at the focal point of the Mangekyō&apos;s gaze. Black fire that burns for seven days and seven nights, consuming even ordinary flames until nothing remains but ash.
        </p>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette z-25 pointer-events-none" />
    </section>
  );
}
