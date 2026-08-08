"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const symbolRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counter = { value: 0 };
    gsap.to(counter, {
      value: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        setCount(Math.round(counter.value));
      },
    });

    if (symbolRef.current) {
      gsap.to(symbolRef.current, {
        rotation: 45,
        scale: 1.15,
        duration: 0.8,
        ease: "power3.out",
        delay: 2.1,
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.5,
        ease: "power2.in",
        delay: 2.2,
      });
    }

    const timer = setTimeout(() => {
      if (!leftPanelRef.current || !rightPanelRef.current) {
        onComplete();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (preloaderRef.current) {
            preloaderRef.current.style.display = "none";
          }
          onComplete();
        },
      });

      tl.to(leftPanelRef.current, {
        xPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
      }).to(
        rightPanelRef.current,
        {
          xPercent: 100,
          duration: 1.2,
          ease: "power4.inOut",
        },
        "<"
      );
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[99999] bg-void flex items-center justify-center overflow-hidden"
    >
      {/* Left split panel */}
      <div
        ref={leftPanelRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#030303] border-r border-white/5"
      />
      {/* Right split panel */}
      <div
        ref={rightPanelRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#030303] border-l border-white/5"
      />

      {/* Center symbol & loading details */}
      <div className="relative z-10 flex flex-col items-center gap-8 text-center px-4">
        {/* SVG Sharingan / Uchiha Crest */}
        <svg
          ref={symbolRef}
          width="70"
          height="70"
          viewBox="0 0 100 100"
          className="opacity-90"
        >
          <circle cx="50" cy="50" r="46" fill="none" stroke="#8B0000" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="32" fill="none" stroke="#D40000" strokeWidth="0.5" strokeDasharray="6 3" />
          <circle cx="50" cy="50" r="10" fill="#D40000" />
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle}, 50, 50)`}>
              <circle cx="50" cy="26" r="5" fill="#D40000" />
              <path d="M50 26 Q60 36 50 43 Q40 36 50 26" fill="#D40000" opacity="0.8" />
            </g>
          ))}
        </svg>

        <div ref={textRef} className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.6em] text-white/80 uppercase font-light">
            UCHIHA
          </span>
          <span className="text-[8px] tracking-[0.5em] text-sharingan-red uppercase font-light">
            THE FORBIDDEN ARTS
          </span>
        </div>

        {/* Counter */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-sharingan-red origin-left transition-all duration-100"
              style={{ width: `${count}%` }}
            />
          </div>
          <span className="text-[10px] tracking-[0.4em] text-white/30 tabular-nums font-mono">
            {String(count).padStart(3, "0")} %
          </span>
        </div>
      </div>
    </div>
  );
}
