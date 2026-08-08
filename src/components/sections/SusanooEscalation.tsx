"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SusanooEscalation() {
  const containerRef = useRef<HTMLElement>(null);
  const susanooArtRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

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
          end: "+=160%",
          pin: true,
          scrub: 1,
        },
      });

      // 1. Dark silhouette -> Red aura -> Armor -> Full Susanoo
      tl.fromTo(
        susanooArtRef.current,
        { scale: 0.7, opacity: 0.15, filter: "brightness(0.2) blur(10px)" },
        {
          scale: 1.1,
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          duration: 2.5,
          ease: "power2.inOut",
        }
      )
      // 2. Reveal Minimal Typography
      .fromTo(
        textGroupRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1.0"
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="susanoo"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex items-center justify-center select-none"
      aria-label="Susanoo Giant Form Section"
    >
      {/* Background Red Light Aura */}
      <div className="absolute inset-0 bg-radial-red-glow opacity-60 pointer-events-none z-5" />

      {/* Gigantic Susanoo Artwork */}
      <div
        ref={susanooArtRef}
        className="absolute inset-0 z-10 opacity-20 will-change-transform flex items-center justify-center"
        data-cursor="view"
      >
        <Image
          src="/anime/susanoo/susanoo-giant.png"
          alt="Susanoo Ultimate Warrior Avatar"
          fill
          className="object-cover object-center filter contrast-125"
          sizes="100vw"
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]" />
      </div>

      {/* Foreground Minimal Text */}
      <div
        ref={textGroupRef}
        className="relative z-20 flex flex-col items-center text-center px-6 space-y-4 opacity-0 pointer-events-none"
      >
        <span className="text-[10px] tracking-[0.6em] text-sharingan-red font-semibold uppercase">
          07 — THE ULTIMATE DEFENSE & OFFENSE
        </span>

        <p className="text-[clamp(3rem,10vw,10rem)] font-serif-jp text-white/20 leading-none uppercase tracking-tight" lang="ja">
          須佐能乎
        </p>

        <h2 className="text-[clamp(3rem,11vw,11rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight -mt-8 text-glow-red">
          SUSANOO
        </h2>

        <p className="text-[1.1rem] tracking-[0.5em] text-sharingan-red uppercase font-semibold">
          THE FINAL WARRIOR FORM
        </p>

        <p className="text-[12px] leading-[2] text-white/50 font-light max-w-md pt-2">
          A colossal spectral warrior formed from the user&apos;s chakra. Wielding the Totsuka Blade of ethereal sealing and the Yata Mirror of absolute defense.
        </p>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette z-15 pointer-events-none" />
    </section>
  );
}
