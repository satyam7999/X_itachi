"use client";

import { useRef } from "react";
import gsap from "gsap";

interface NavLogoProps {
  onClick?: () => void;
}

export default function NavLogo({ onClick }: NavLogoProps) {
  const symbolRef = useRef<SVGSVGElement>(null);
  const subtextRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    if (symbolRef.current) {
      gsap.to(symbolRef.current, {
        rotation: 20,
        scale: 1.15,
        duration: 0.4,
        ease: "power2.out",
      });
    }
    if (subtextRef.current) {
      gsap.to(subtextRef.current, {
        x: 6,
        color: "#D40000",
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (symbolRef.current) {
      gsap.to(symbolRef.current, {
        rotation: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    }
    if (subtextRef.current) {
      gsap.to(subtextRef.current, {
        x: 0,
        color: "rgba(212, 0, 0, 0.7)",
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor
      aria-label="Uchiha Archive Logo"
      className="flex items-center gap-3 cursor-none select-none text-left focus:outline-none group"
    >
      {/* Small elegant Uchiha symbol */}
      <svg
        ref={symbolRef}
        width="20"
        height="20"
        viewBox="0 0 100 100"
        className="flex-shrink-0 transition-transform"
      >
        <circle cx="50" cy="50" r="44" fill="none" stroke="#D40000" strokeWidth="4" />
        <circle cx="50" cy="50" r="14" fill="#D40000" />
        {[0, 120, 240].map((angle) => (
          <g key={angle} transform={`rotate(${angle}, 50, 50)`}>
            <circle cx="50" cy="24" r="6" fill="#D40000" />
          </g>
        ))}
      </svg>

      {/* Typography */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[11px] tracking-[0.45em] text-white font-bold uppercase leading-none group-hover:text-white transition-colors duration-300">
          UCHIHA
        </span>
        <span
          ref={subtextRef}
          className="text-[7.5px] tracking-[0.35em] text-sharingan-red/70 font-light uppercase leading-none will-change-transform"
        >
          THE FORBIDDEN ARTS
        </span>
      </div>
    </button>
  );
}
