"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MangekyoSplit() {
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const midLineRef = useRef<HTMLDivElement>(null);
  const mangekyoArtRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !containerRef.current) return;

      // Rotate Mangekyo eye pattern
      if (mangekyoArtRef.current) {
        gsap.to(mangekyoArtRef.current, {
          rotation: -360,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      }

      // Pinned timeline where left & right sides collide
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
        },
      });

      // Split sides collapse together towards center line
      tl.to(leftColRef.current, {
        xPercent: 20,
        duration: 2,
        ease: "power2.inOut",
      })
      .to(
        rightColRef.current,
        {
          xPercent: -20,
          duration: 2,
          ease: "power2.inOut",
        },
        "<"
      )
      .to(midLineRef.current, {
        scaleY: 2.5,
        backgroundColor: "#FF1A1A",
        boxShadow: "0 0 40px #FF1A1A",
        duration: 1.5,
      }, "<")
      // Collision Flash
      .to(flashRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power4.in",
      })
      .to(flashRef.current, {
        opacity: 0,
        duration: 0.6,
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="mangekyo"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex items-center justify-center select-none"
      aria-label="Mangekyo Sharingan Split Screen"
    >
      {/* Collision Flash Overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 z-50 bg-[#FF1A1A] opacity-0 pointer-events-none"
      />

      {/* Center Dividing Red Line */}
      <div
        ref={midLineRef}
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-sharingan-red/80 z-30 shadow-[0_0_20px_#D40000] origin-center"
      />

      {/* Split Grid */}
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 relative z-10">
        {/* LEFT COLUMN: Itachi Close-up Portrait */}
        <div
          ref={leftColRef}
          className="relative w-full h-full flex flex-col justify-between p-8 md:p-16 border-r border-white/5 bg-[#050505] will-change-transform overflow-hidden"
          data-cursor="view"
        >
          <Image
            src="/anime/itachi/itachi-portrait.png"
            alt="Itachi Uchiha Profile"
            fill
            className="object-cover object-center opacity-85 filter brightness-90 contrast-110"
            sizes="50vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/60" />

          {/* Top Label */}
          <div className="relative z-20">
            <span className="text-[9px] tracking-[0.5em] text-sharingan-red font-semibold uppercase block mb-1">
              04 — EVOLVED EYE
            </span>
            <span className="text-[8px] tracking-[0.4em] text-white/40 uppercase">
              AWAKENED THROUGH GRIEF
            </span>
          </div>

          {/* Bottom Headline */}
          <div className="relative z-20 space-y-2">
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight">
              ITACHI <br />
              <span className="text-sharingan-red">UCHIHA</span>
            </h2>
            <p className="text-[11px] tracking-[0.3em] text-white/50 font-light">
              うちはイタチ — 万華鏡写輪眼
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Rotating Mangekyo Artwork */}
        <div
          ref={rightColRef}
          className="relative w-full h-full flex flex-col justify-between p-8 md:p-16 bg-[#030303] will-change-transform overflow-hidden"
          data-cursor="view"
        >
          {/* Rotating Mangekyo Image */}
          <div
            ref={mangekyoArtRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[550px] max-h-[550px] rounded-full overflow-hidden shadow-[0_0_100px_rgba(212,0,0,0.5)] opacity-90 will-change-transform"
          >
            <Image
              src="/anime/mangekyo/mangekyo-eye.png"
              alt="Itachi Mangekyo Sharingan Pattern"
              fill
              className="object-cover object-center"
              sizes="50vw"
              quality={90}
            />
          </div>

          <div className="absolute inset-0 bg-radial-red-glow pointer-events-none" />

          {/* Top Label */}
          <div className="relative z-20 text-right">
            <span className="text-[9px] tracking-[0.5em] text-sharingan-red font-semibold uppercase block mb-1">
              VISUAL JUTSU
            </span>
            <span className="text-[8px] tracking-[0.4em] text-white/40 uppercase">
              EYE OF PERCEPTION
            </span>
          </div>

          {/* Technical Annotations Overlay */}
          <div className="relative z-20 text-right space-y-2">
            <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight">
              MANGEKYO <br />
              <span className="text-sharingan-red">SHARINGAN</span>
            </h2>
            <div className="flex items-center justify-end gap-6 pt-2 text-[9px] tracking-[0.3em] text-white/40 uppercase">
              <span>TSUKUYOMI</span>
              <span className="text-sharingan-red">•</span>
              <span>AMATERASU</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
