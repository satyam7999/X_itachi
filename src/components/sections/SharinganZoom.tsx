"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SharinganZoom() {
  const containerRef = useRef<HTMLElement>(null);
  const zoomTargetRef = useRef<HTMLDivElement>(null);
  const eyeArtRef = useRef<HTMLDivElement>(null);
  const flashOverlayRef = useRef<HTMLDivElement>(null);
  const revealedFaceRef = useRef<HTMLDivElement>(null);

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
          end: "+=200%",
          pin: true,
          scrub: 1,
        },
      });

      // 1. Rotate Sharingan and scale camera zoom into pupil
      tl.to(eyeArtRef.current, {
        rotation: 360,
        scale: 14,
        ease: "power2.in",
        duration: 3,
      })

      // 2. Full screen black & red flash
      .to(flashOverlayRef.current, {
        opacity: 1,
        backgroundColor: "#FF1A1A",
        duration: 0.2,
      })
      .to(flashOverlayRef.current, {
        backgroundColor: "#030303",
        duration: 0.3,
      })

      // 3. Reveal Itachi Face close-up
      .to(revealedFaceRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.5,
        ease: "power3.out",
      })

      // Fade out flash overlay
      .to(flashOverlayRef.current, {
        opacity: 0,
        duration: 0.4,
      }, "-=1.0");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="sharingan"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex items-center justify-center select-none"
      aria-label="Sharingan Camera Zoom Transition"
    >
      {/* Zoom Container */}
      <div ref={zoomTargetRef} className="relative w-full h-full flex items-center justify-center">
        {/* HUGE Sharingan artwork occupying viewport */}
        <div
          ref={eyeArtRef}
          className="relative w-[85vw] h-[85vw] max-w-[800px] max-h-[800px] rounded-full overflow-hidden shadow-[0_0_120px_rgba(212,0,0,0.6)] will-change-transform z-10"
        >
          <Image
            src="/anime/sharingan/sharingan-eye.png"
            alt="Sharingan Eye — High Resolution Ocular Artwork"
            fill
            className="object-cover object-center"
            sizes="85vw"
            quality={95}
          />
        </div>

        {/* Ambient red rays around eye */}
        <div className="absolute inset-0 bg-radial-red-glow pointer-events-none z-5" />

        {/* TextOverlay over eye before zoom */}
        <div className="absolute z-20 text-center pointer-events-none">
          <span className="text-[10px] tracking-[0.6em] text-sharingan-red font-semibold uppercase block mb-3">
            03 — THE OCULAR ART
          </span>
          <h2 className="text-[clamp(3rem,9vw,9rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight text-glow-red">
            SHARINGAN
          </h2>
          <p className="text-[1.1rem] font-serif-jp text-white/60 tracking-widest mt-2">
            写輪眼 — 洞察の眼
          </p>
        </div>

        {/* Flash Overlay */}
        <div
          ref={flashOverlayRef}
          className="absolute inset-0 z-30 bg-[#030303] opacity-0 pointer-events-none"
        />

        {/* Revealed Itachi Face close-up after pupil entry */}
        <div
          ref={revealedFaceRef}
          className="absolute inset-0 z-40 flex items-center justify-center opacity-0 scale-110 filter blur-lg pointer-events-none"
        >
          <Image
            src="/anime/itachi/itachi-portrait.png"
            alt="Itachi Uchiha Revealed Face"
            fill
            className="object-cover object-center filter brightness-110 contrast-110"
            sizes="100vw"
            quality={95}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/60" />
          <div className="absolute bottom-16 text-center z-50">
            <span className="text-[9px] tracking-[0.5em] text-sharingan-red font-semibold uppercase block mb-2">
              VISION PENETRATED
            </span>
            <h3 className="text-[clamp(2rem,5vw,5rem)] font-sans-jp font-black text-white uppercase tracking-tight">
              INSIDE THE EYE OF PERCEPTION
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
