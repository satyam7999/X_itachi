"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ItachiArtwork from "./ItachiArtwork";

export default function ItachiHero() {
  const heroRef = useRef<HTMLElement>(null);
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  const bgTitleRef = useRef<HTMLHeadingElement>(null);
  const fgTitleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (darkOverlayRef.current) darkOverlayRef.current.style.opacity = "0";
      if (bgTitleRef.current) bgTitleRef.current.style.opacity = "0.12";
      if (fgTitleRef.current) fgTitleRef.current.style.opacity = "1";
      if (subtitleRef.current) subtitleRef.current.style.opacity = "1";
      if (metaRef.current) metaRef.current.style.opacity = "1";
      return;
    }

    const tl = gsap.timeline({ delay: 0.1 });

    // Stage 1 & 2: Dark overlay fades gradually
    tl.to(darkOverlayRef.current, {
      opacity: 0.15,
      duration: 1.8,
      ease: "power2.inOut",
    });

    // Stage 5 & 6: Background Japanese title (behind character) fades in
    tl.fromTo(
      bgTitleRef.current,
      { opacity: 0, scale: 0.9, filter: "blur(12px)" },
      { opacity: 0.15, scale: 1, filter: "blur(0px)", duration: 1.6, ease: "power3.out" },
      "-=1.0"
    );

    // Stage 7 & 8: Foreground headline (in front of character)
    tl.fromTo(
      fgTitleRef.current,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4, ease: "power3.out" },
      "-=1.2"
    );

    // Subtitle & quotes
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" },
      "-=0.8"
    );

    // Metadata details
    tl.fromTo(
      metaRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );

    // Complete reveal of darkness overlay
    tl.to(darkOverlayRef.current, { opacity: 0, duration: 0.8 }, "-=0.8");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-screen min-h-[750px] bg-[#030303] overflow-hidden flex items-center justify-center select-none"
    >
      {/* Dark entrance overlay */}
      <div
        ref={darkOverlayRef}
        className="absolute inset-0 bg-[#030303] z-[50] pointer-events-none"
      />

      {/* BACKGROUND TYPOGRAPHY (z-index 5 - behind Itachi artwork) */}
      <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none">
        <h1
          ref={bgTitleRef}
          className="text-[clamp(6rem,22vw,22rem)] font-serif-jp text-white opacity-0 leading-none tracking-tighter"
          lang="ja"
        >
          うちは
        </h1>
      </div>

      {/* CENTER ITACHI ARTWORK (z-index 10) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <ItachiArtwork />
      </div>

      {/* FOREGROUND TYPOGRAPHY & HEADLINE (z-index 20 - in front of Itachi) */}
      <div className="relative z-20 max-w-7xl w-full px-6 md:px-12 flex flex-col items-start justify-between h-full py-28 pointer-events-none">
        {/* Top meta */}
        <div ref={metaRef} className="flex items-center justify-between w-full opacity-0">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] tracking-[0.5em] text-white/50 uppercase font-light">
              UCHIHA CLAN ARCHIVE
            </span>
            <span className="text-[8px] tracking-[0.4em] text-sharingan-red uppercase font-light">
              ANBU / AKATSUKI / MANGEKYO
            </span>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-sharingan-red animate-ping" />
            <span className="text-[8.5px] tracking-[0.4em] text-white/40 uppercase">
              LIVE EYE TRACE ACTIVE
            </span>
          </div>
        </div>

        {/* Hero headline center/bottom */}
        <div className="flex flex-col items-start gap-4 max-w-3xl mt-auto">
          <h1
            ref={fgTitleRef}
            className="text-[clamp(3.5rem,10vw,9.5rem)] font-sans-jp font-black text-white leading-[0.88] tracking-tight uppercase opacity-0"
          >
            ITACHI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sharingan-red via-hot-red to-white text-glow-red">
              UCHIHA
            </span>
          </h1>

          <div ref={subtitleRef} className="flex flex-col items-start gap-3 opacity-0">
            <p className="text-[clamp(0.75rem,1.8vw,1.1rem)] tracking-[0.35em] text-white/80 uppercase font-light">
              THE MAN WHO CHOSE THE SHADOW
            </p>
            <p className="text-[12px] leading-relaxed text-white/40 font-light max-w-lg">
              &quot;He protected Konohagakure from the darkness, bearing the guilt of a traitor to keep the peace.&quot;
            </p>
          </div>
        </div>

        {/* Bottom vertical side labels & scroll indicator */}
        <div className="flex items-center justify-between w-full mt-6 pt-4 border-t border-white/5 text-[9px] tracking-[0.4em] text-white/30 font-light uppercase">
          <span>01 / 08 — INTRODUCTION</span>
          <div className="flex items-center gap-2">
            <span className="w-8 h-[1px] bg-sharingan-red/60" />
            <span className="text-white/60">SCROLL TO ENTER THE SHADOW</span>
          </div>
        </div>
      </div>
    </section>
  );
}
