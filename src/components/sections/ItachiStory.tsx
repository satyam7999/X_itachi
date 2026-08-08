"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ItachiStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !sectionRef.current) return;

      // Character image moves forward/sideways on scroll
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 0.85, x: 60, filter: "brightness(0.6)" },
          {
            scale: 1.15,
            x: -20,
            filter: "brightness(1)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      }

      // Text staggering reveal
      if (textGroupRef.current) {
        gsap.fromTo(
          textGroupRef.current.children,
          { opacity: 0, y: 50, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textGroupRef.current,
              start: "top 75%",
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
      id="story"
      className="relative min-h-screen bg-[#030303] py-32 px-6 md:px-12 overflow-hidden flex items-center"
      aria-label="The Story of Itachi"
    >
      {/* Background Japanese watermark */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 text-[clamp(8rem,25vw,25rem)] font-serif-jp text-white/[0.02] pointer-events-none select-none">
        影
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left Column — Text Story (Cols 1-7) */}
        <div ref={textGroupRef} className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-sharingan-red" />
            <span className="text-[9px] tracking-[0.5em] text-sharingan-red uppercase font-semibold">
              02 — THE STORY OF ITACHI
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,7vw,6.5rem)] font-sans-jp font-black text-white leading-[0.9] tracking-tight uppercase">
            THE SHADOW OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sharingan-red to-white">
              THE LEAF
            </span>
          </h2>

          <p className="text-[1.2rem] font-serif-jp text-white/50 tracking-wider">
            うちはイタチ — 木ノ葉の陰に生きた男
          </p>

          <div className="space-y-6 max-w-xl text-[0.85rem] leading-[2] text-white/50 font-light pt-4 border-t border-white/10">
            <p>
              To protect the village of Konoha and his younger brother Sasuke, Itachi slaughtered his entire clan under secret orders from the Village Elders, accepting the tragic mantle of a traitor.
            </p>
            <p>
              He infiltrated the Akatsuki as a double agent, enduring hatred, solitude, and terminal illness, ensuring his life ended at Sasuke&apos;s hands to grant him hero status.
            </p>
          </div>

          {/* Key attributes */}
          <div className="grid grid-cols-3 gap-6 pt-6 max-w-md">
            {[
              { label: "CLAN", val: "UCHIHA" },
              { label: "RANK", val: "ANBU CAPTAIN" },
              { label: "WILL", val: "FIRE & SHADOW" },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-sharingan-red/40 pl-4">
                <span className="text-[8px] tracking-[0.4em] text-white/30 uppercase block mb-1">
                  {stat.label}
                </span>
                <span className="text-[11px] tracking-[0.2em] text-white font-semibold uppercase">
                  {stat.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column — Character Artwork (Cols 8-12) */}
        <div className="lg:col-span-5 relative h-[70vh] min-h-[500px] w-full">
          <div
            ref={imageRef}
            className="relative w-full h-full rounded-sm overflow-hidden shadow-[0_0_60px_rgba(139,0,0,0.3)] will-change-transform"
            data-cursor="view"
          >
            <Image
              src="/anime/itachi/itachi-story.png"
              alt="Itachi Uchiha — Full height character artwork"
              fill
              className="object-cover object-top filter contrast-[1.05]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
