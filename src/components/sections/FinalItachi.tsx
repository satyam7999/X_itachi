"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quoteText = "PEOPLE LIVE THEIR LIVES BOUND BY WHAT THEY ACCEPT AS CORRECT. THAT IS HOW THEY DEFINE REALITY.";

export default function FinalItachi() {
  const containerRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const eyeZoomRef = useRef<HTMLDivElement>(null);
  const endOverlayRef = useRef<HTMLDivElement>(null);
  const [showArchive, setShowArchive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !containerRef.current) return;

      const words = wordsRef.current?.querySelectorAll(".quote-word");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 1,
        },
      });

      // 1. Portrait fades from darkness
      tl.fromTo(
        portraitRef.current,
        { opacity: 0, scale: 0.95, filter: "brightness(0.2)" },
        { opacity: 1, scale: 1, filter: "brightness(1)", duration: 1.5, ease: "power2.out" }
      );

      // 2. Word-by-word quote reveal
      if (words && words.length) {
        tl.fromTo(
          words,
          { opacity: 0.1, y: 15 },
          { opacity: 1, y: 0, duration: 2, stagger: 0.1, ease: "power2.out" }
        );
      }

      // 3. Zoom into glowing eye -> Red flash -> Black screen
      tl.to(eyeZoomRef.current, {
        scale: 18,
        duration: 2.5,
        ease: "power3.in",
      })
      .to(endOverlayRef.current, {
        opacity: 1,
        backgroundColor: "#D40000",
        duration: 0.3,
      })
      .to(endOverlayRef.current, {
        backgroundColor: "#030303",
        duration: 0.6,
        onComplete: () => setShowArchive(true),
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="final"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex items-center justify-center select-none"
      aria-label="Final Itachi Quote & Archive Entrance"
    >
      {/* End Overlay for Red & Black Screen */}
      <div
        ref={endOverlayRef}
        className="absolute inset-0 z-50 bg-[#030303] opacity-0 flex flex-col items-center justify-center text-center px-6 space-y-6 pointer-events-none"
      >
        <span className="text-[11px] tracking-[0.6em] text-sharingan-red font-semibold uppercase">
          うちはイタチ
        </span>
        <h2 className="text-[clamp(3rem,9vw,9rem)] font-sans-jp font-black text-white leading-none uppercase tracking-tight">
          ITACHI UCHIHA
        </h2>
        <p className="text-[1rem] tracking-[0.5em] text-white/50 uppercase font-light">
          THE END
        </p>

        {showArchive && (
          <div className="pt-8 pointer-events-auto">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-cursor="open"
              className="px-10 py-5 rounded-full border border-sharingan-red bg-sharingan-red/20 text-white text-[11px] tracking-[0.5em] font-bold uppercase hover:bg-sharingan-red hover:shadow-[0_0_50px_#D40000] transition-all duration-500 cursor-none"
            >
              ENTER THE ARCHIVE
            </button>
          </div>
        )}
      </div>

      {/* Half-Face Itachi Portrait */}
      <div
        ref={portraitRef}
        className="absolute inset-0 z-10 opacity-0 will-change-transform flex items-center justify-center"
      >
        <Image
          src="/anime/itachi/itachi-portrait.png"
          alt="Itachi Uchiha Final Close-Up"
          fill
          className="object-cover object-center filter brightness-90 contrast-110"
          sizes="100vw"
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80" />
      </div>

      {/* Zooming Eye Center Point */}
      <div
        ref={eyeZoomRef}
        className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-sharingan-red/80 z-20 pointer-events-none will-change-transform shadow-[0_0_50px_#D40000]"
      />

      {/* Quote Overlay */}
      <div className="relative z-30 max-w-4xl px-6 text-center space-y-8">
        <span className="text-[9px] tracking-[0.5em] text-sharingan-red font-semibold uppercase block">
          08 — THE FINAL TESTAMENT
        </span>

        {/* Word-by-word animated quote */}
        <div
          ref={wordsRef}
          className="text-[clamp(1.5rem,4.5vw,3.5rem)] font-sans-jp font-bold text-white leading-tight uppercase tracking-tight flex flex-wrap justify-center gap-x-3 gap-y-1"
        >
          {quoteText.split(" ").map((word, i) => (
            <span key={i} className="quote-word inline-block">
              {word}
            </span>
          ))}
        </div>

        <p className="text-[12px] tracking-[0.4em] text-white/40 font-light uppercase">
          — ITACHI UCHIHA
        </p>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette z-25 pointer-events-none" />
    </section>
  );
}
