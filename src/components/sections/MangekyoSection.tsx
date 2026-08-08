"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function MangekyoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const titleLeftRef = useRef<HTMLSpanElement>(null);
  const titleRightRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!sectionRef.current) return;

      // SVG rotation on scroll
      if (svgRef.current && !prefersReducedMotion) {
        gsap.to(svgRef.current, {
          rotation: 360,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 4,
          },
        });
      }

      // Image reveal
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { opacity: 0, scale: 1.1 },
          {
            opacity: 1, scale: 1,
            duration: prefersReducedMotion ? 0 : 1.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Title — opposite directions
      if (titleLeftRef.current && !prefersReducedMotion) {
        gsap.fromTo(titleLeftRef.current,
          { opacity: 0, x: -100 },
          {
            opacity: 1, x: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      }
      if (titleRightRef.current && !prefersReducedMotion) {
        gsap.fromTo(titleRightRef.current,
          { opacity: 0, x: 100 },
          {
            opacity: 1, x: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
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
      id="mangekyo"
      className="relative min-h-screen bg-void py-32 px-8 overflow-hidden"
      aria-label="Mangekyo Sharingan"
    >
      {/* Background image */}
      <div
        ref={imageRef}
        className="absolute inset-0 opacity-0"
        aria-hidden="true"
      >
        <Image
          src="/images/mangekyo.png"
          alt=""
          fill
          className="object-cover object-center opacity-25"
          sizes="100vw"
          quality={80}
        />
        <div className="absolute inset-0 bg-void/75" />
      </div>

      {/* Animated SVG Mangekyo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          ref={svgRef}
          width="70vw"
          height="70vw"
          viewBox="0 0 300 300"
          className="opacity-[0.08] max-w-[700px]"
          aria-hidden="true"
        >
          <circle cx="150" cy="150" r="140" fill="none" stroke="#8b0000" strokeWidth="0.5" />
          <circle cx="150" cy="150" r="100" fill="none" stroke="#8b0000" strokeWidth="0.3" strokeDasharray="12 6" />
          {/* Mangekyo blades */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle}, 150, 150)`}>
              <path
                d="M150 150 Q175 100 150 50 Q125 100 150 150"
                fill="#8b0000"
                opacity="0.7"
              />
            </g>
          ))}
          <circle cx="150" cy="150" r="30" fill="#1a0000" />
          <circle cx="150" cy="150" r="15" fill="#8b0000" opacity="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center">
        <SectionLabel text="05 — MANGEKYO SHARINGAN" dim />

        {/* Giant title - split from both sides */}
        <div className="mt-12 overflow-hidden">
          <h2 className="text-[clamp(2.5rem,7vw,8rem)] font-sans-jp font-black leading-[0.85] tracking-[-0.03em] text-warm-white uppercase">
            <span ref={titleLeftRef} className="block opacity-0">
              MANGEKYO
            </span>
            <span ref={titleRightRef} className="block text-blood opacity-0">
              SHARINGAN
            </span>
          </h2>
        </div>

        {/* Japanese annotations */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl">
          {[
            { jp: "万華鏡", en: "Kaleidoscope", note: "Derived from grief" },
            { jp: "写輪眼", en: "Sharingan", note: "Evolved form" },
            { jp: "業火", en: "Black Flame", note: "Amaterasu" },
          ].map((item) => (
            <div key={item.jp} className="group">
              <div className="text-[1.4rem] font-serif-jp text-blood/40 mb-1 group-hover:text-blood/70 transition-colors duration-500">
                {item.jp}
              </div>
              <div className="text-[8px] tracking-[0.4em] text-white/25 uppercase mb-1">
                {item.en}
              </div>
              <div className="text-[0.65rem] text-white/15 font-light">
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
