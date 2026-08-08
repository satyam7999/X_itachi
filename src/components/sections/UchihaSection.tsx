"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function UchihaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const dur = prefersReducedMotion ? 0 : 1.4;

      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, x: -60 },
          {
            opacity: 1, x: 0,
            duration: dur,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
          {
            opacity: 1, clipPath: "inset(0% 0% 0% 0%)",
            duration: dur + 0.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(contentRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: dur,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 80%",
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
      id="the-uchiha"
      className="relative min-h-screen bg-void py-32 px-8 overflow-hidden"
      aria-label="The Uchiha Clan"
    >
      {/* Thin red vertical accent */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blood/40 to-transparent" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center min-h-[80vh]">
        {/* Left — text */}
        <div className="space-y-12">
          <SectionLabel text="03 — ORIGIN" dim />

          <h2
            ref={titleRef}
            className="text-[clamp(3rem,8vw,7rem)] font-sans-jp font-black leading-[0.85] tracking-[-0.03em] text-warm-white uppercase opacity-0"
          >
            THE<br />
            <span className="text-blood">UCHIHA</span>
          </h2>

          <div
            ref={contentRef}
            className="space-y-8"
          >
            {[
              { label: "ORIGIN", text: "Born from the elder son of the Sage of Six Paths. Bearers of the Sharingan — an ocular power activated through intense emotion." },
              { label: "CLAN", text: "Once the most formidable clan in Konohagakure. Their power was both their identity and their downfall." },
              { label: "LEGACY", text: "A tragedy born from love. The massacre that forged Itachi into the most complex shinobi in history." },
            ].map((item) => (
              <div key={item.label} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 pt-1">
                  <div className="w-px h-12 bg-blood/40 group-hover:bg-blood/80 transition-colors duration-500" />
                </div>
                <div>
                  <span className="text-[8px] tracking-[0.5em] text-blood/60 uppercase font-light block mb-2">
                    {item.label}
                  </span>
                  <p className="text-[0.8rem] leading-loose text-white/35 font-light">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image */}
        <div
          ref={imageRef}
          className="relative aspect-[3/4] overflow-hidden opacity-0"
          data-cursor="view"
        >
          <Image
            src="/images/itachi-portrait.png"
            alt="Itachi Uchiha — The Prodigal Son"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={85}
          />
          {/* Color overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-void/30 via-transparent to-void/30" />

          {/* Caption */}
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[8px] tracking-[0.4em] text-white/20 uppercase font-light">
              ITACHI UCHIHA — うちはイタチ
            </span>
          </div>
        </div>
      </div>

      {/* Japanese watermark */}
      <div className="absolute bottom-12 right-8 text-[clamp(3rem,8vw,8rem)] font-serif-jp text-white/[0.02] leading-none select-none pointer-events-none" aria-hidden="true">
        うちは
      </div>
    </section>
  );
}
