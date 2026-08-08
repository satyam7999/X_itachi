"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import { techniques } from "@/data/techniques";

gsap.registerPlugin(ScrollTrigger);

export default function ForbiddenArts() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: prefersReducedMotion ? 0 : 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      rowsRef.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(row,
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0,
            duration: prefersReducedMotion ? 0 : 1.0,
            ease: "power2.out",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleRowEnter = (index: number) => {
    setActiveIndex(index);
    const row = rowsRef.current[index];
    if (!row) return;
    gsap.to(row, { paddingLeft: "2rem", duration: 0.4, ease: "power2.out" });
    gsap.to(row.querySelector(".row-line"), {
      scaleX: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleRowLeave = (index: number) => {
    setActiveIndex(null);
    const row = rowsRef.current[index];
    if (!row) return;
    gsap.to(row, { paddingLeft: "0rem", duration: 0.5, ease: "power2.inOut" });
    gsap.to(row.querySelector(".row-line"), {
      scaleX: 0,
      duration: 0.4,
      ease: "power2.in",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="forbidden-arts"
      className="relative min-h-screen bg-void py-32 px-8 overflow-hidden"
      aria-label="The Forbidden Arts"
    >
      {/* Thin divider line */}
      <div className="absolute top-0 left-8 right-8 h-px bg-white/5" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <SectionLabel text="06 — FORBIDDEN ARTS" dim />
            <h2
              ref={titleRef}
              className="text-[clamp(2.5rem,7vw,7rem)] font-sans-jp font-black leading-[0.85] tracking-[-0.02em] text-warm-white uppercase opacity-0"
            >
              THE<br />
              <span className="text-blood">FORBIDDEN</span><br />
              ARTS
            </h2>
          </div>
          <p className="text-[0.7rem] tracking-[0.3em] text-white/20 uppercase font-light max-w-[200px] text-right hidden md:block">
            禁断の芸術
          </p>
        </div>

        {/* Technique rows */}
        <div className="space-y-0">
          {techniques.map((technique, i) => (
            <div
              key={technique.id}
              ref={(el) => { rowsRef.current[i] = el; }}
              className="group relative border-t border-white/5 py-8 flex items-center justify-between cursor-none opacity-0 overflow-hidden transition-colors duration-500"
              style={{ backgroundColor: activeIndex === i ? technique.color : "transparent" }}
              onMouseEnter={() => handleRowEnter(i)}
              onMouseLeave={() => handleRowLeave(i)}
              data-cursor="enter"
              role="button"
              tabIndex={0}
              aria-label={`${technique.name} — ${technique.japanese}`}
            >
              {/* Red accent line (scales in on hover) */}
              <div
                className="row-line absolute left-0 top-0 bottom-0 w-0.5 bg-blood scale-x-0 origin-top"
              />

              {/* Hover image */}
              {activeIndex === i && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <Image
                    src={technique.image}
                    alt=""
                    fill
                    className="object-cover object-center opacity-10"
                    sizes="100vw"
                    aria-hidden="true"
                  />
                </div>
              )}

              {/* Number */}
              <span className="text-[0.7rem] tracking-[0.4em] text-white/20 font-light tabular-nums flex-shrink-0 w-12">
                {technique.number}
              </span>

              {/* Name */}
              <div className="flex-1 flex items-center gap-8 ml-8">
                <h3 className="text-[clamp(1.4rem,3.5vw,3rem)] font-sans-jp font-black tracking-[-0.02em] text-warm-white uppercase group-hover:text-blood transition-colors duration-500">
                  {technique.name}
                </h3>
                <span className="text-[1.2rem] font-serif-jp text-blood/40 group-hover:text-blood/80 transition-colors duration-500 hidden md:block">
                  {technique.japanese}
                </span>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 text-white/10 group-hover:text-blood/60 transition-colors duration-500 text-[0.7rem] tracking-[0.3em] hidden md:block">
                →
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 mt-0" />
      </div>
    </section>
  );
}
