"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { akatsukiMembers } from "@/data/akatsukiData";

gsap.registerPlugin(ScrollTrigger);

export default function AkatsukiGallery() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !containerRef.current || !trackRef.current) return;

      const totalWidth = trackRef.current.scrollWidth - window.innerWidth;

      gsap.to(trackRef.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="akatsuki"
      className="relative w-full h-screen bg-[#030303] overflow-hidden flex flex-col justify-center select-none"
      aria-label="Akatsuki Character Gallery"
    >
      {/* Header Overlay */}
      <div className="absolute top-10 left-6 md:left-12 z-30 flex flex-col gap-1 pointer-events-none">
        <span className="text-[10px] tracking-[0.5em] text-sharingan-red font-semibold uppercase">
          06 — THE CRIMSON CLOAK
        </span>
        <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] font-sans-jp font-black text-white uppercase tracking-tight">
          AKATSUKI ARCHIVE
        </h2>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="flex items-center gap-8 md:gap-16 pl-6 md:pl-12 pr-24 h-[75vh] w-max pt-16"
      >
        {akatsukiMembers.map((member) => (
          <div
            key={member.id}
            data-cursor="enter"
            className="group relative w-[75vw] max-w-[550px] md:w-[480px] h-full flex-shrink-0 bg-[#050505] border border-white/10 rounded-sm overflow-hidden transition-all duration-500 hover:border-sharingan-red/60 hover:shadow-[0_0_50px_rgba(212,0,0,0.3)] cursor-none"
          >
            {/* Panel Artwork */}
            <div className="relative w-full h-[68%] overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-90 contrast-110"
                sizes="(max-width: 768px) 75vw, 480px"
                quality={85}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              
              {/* Ring Kanji badge */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full border border-sharingan-red/40 bg-black/60 backdrop-blur-md flex items-center justify-center text-sharingan-red font-serif-jp text-lg font-bold">
                {member.ringKanji}
              </div>
            </div>

            {/* Panel Info */}
            <div className="p-6 flex flex-col justify-between h-[32%] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-[0.4em] text-sharingan-red uppercase font-semibold">
                  {member.number} / 07 — {member.role}
                </span>
                <span className="text-[12px] font-serif-jp text-white/40">
                  {member.kanji}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-sans-jp font-black text-white uppercase tracking-tight group-hover:text-sharingan-red transition-colors duration-300">
                {member.name}
              </h3>

              <p className="text-[11px] leading-relaxed text-white/40 font-light line-clamp-2">
                {member.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Horizontal Drag Indicator */}
      <div className="absolute bottom-6 right-12 z-30 flex items-center gap-3 text-[9px] tracking-[0.4em] text-white/30 uppercase font-light pointer-events-none">
        <span>SCROLL HORIZONTALLY</span>
        <span className="w-8 h-[1px] bg-sharingan-red" />
      </div>
    </section>
  );
}
