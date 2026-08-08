"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const symbolRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Animate counter
    const counter = { value: 0 };
    gsap.to(counter, {
      value: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        setCount(Math.round(counter.value));
      },
    });

    // Progress bar
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        duration: 2.4,
        ease: "power2.inOut",
        transformOrigin: "left center",
      });
    }

    const exitDuration = prefersReducedMotion ? 0.3 : 1.4;
    const delay = prefersReducedMotion ? 0.5 : 2.6;

    // Symbol pulse
    if (symbolRef.current && !prefersReducedMotion) {
      gsap.to(symbolRef.current, {
        rotation: 30,
        scale: 1.1,
        duration: 0.6,
        ease: "power2.out",
        delay: 2.0,
      });
    }

    // Text fade
    if (textRef.current && !prefersReducedMotion) {
      gsap.to(textRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.4,
        ease: "power2.in",
        delay: 2.1,
      });
    }

    // Exit: split screen
    const exitTimer = setTimeout(() => {
      if (!leftRef.current || !rightRef.current) {
        gsap.to(preloaderRef.current, {
          opacity: 0,
          duration: exitDuration,
          ease: "power2.inOut",
          onComplete,
        });
        return;
      }

      const tl = gsap.timeline({ onComplete });
      tl.to(leftRef.current, {
        xPercent: -100,
        duration: exitDuration,
        ease: "power3.inOut",
      }).to(
        rightRef.current,
        {
          xPercent: 100,
          duration: exitDuration,
          ease: "power3.inOut",
        },
        "<"
      );
    }, delay * 1000);

    return () => clearTimeout(exitTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-void flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Left Panel */}
      <div
        ref={leftRef}
        className="preloader-left absolute inset-y-0 left-0 w-1/2 bg-void"
      />
      {/* Right Panel */}
      <div
        ref={rightRef}
        className="preloader-right absolute inset-y-0 right-0 w-1/2 bg-void"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Uchiha Crest Symbol */}
        <svg
          ref={symbolRef}
          width="60"
          height="60"
          viewBox="0 0 100 100"
          className="opacity-80"
          aria-label="Uchiha Crest"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#8b0000"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="8" fill="#8b0000" />
          {/* Tomoe - three curved comma shapes */}
          {[0, 120, 240].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const px = 50 + 22 * Math.sin(rad);
            const py = 50 - 22 * Math.cos(rad);
            return (
              <g key={angle} transform={`rotate(${angle}, 50, 50)`}>
                <circle cx="50" cy="28" r="5" fill="#8b0000" />
                <path
                  d="M50 28 Q60 38 50 45 Q40 38 50 28"
                  fill="#8b0000"
                  opacity="0.7"
                />
              </g>
            );
          })}
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="#8b0000"
            strokeWidth="0.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Text */}
        <div ref={textRef} className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.5em] text-white/40 uppercase font-light">
            UCHIHA
          </span>
          <span className="text-[8px] tracking-[0.6em] text-blood/60 uppercase font-light">
            THE FORBIDDEN ARTS
          </span>
        </div>

        {/* Progress */}
        <div ref={progressRef} className="flex flex-col items-center gap-3">
          <div className="w-[120px] h-px bg-white/10 relative overflow-hidden">
            <div
              ref={progressBarRef}
              className="absolute inset-y-0 left-0 w-full bg-blood/80 origin-left scale-x-0"
            />
          </div>
          <span className="text-[9px] tracking-[0.4em] text-white/20 tabular-nums font-light">
            {String(count).padStart(3, "0")}
          </span>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
    </div>
  );
}
