"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface NavItem {
  num: string;
  label: string;
  id: string;
}

interface NavLinksProps {
  items: NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

export default function NavLinks({ items, activeId, onSelect }: NavLinksProps) {
  const linkRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if ("ontouchstart" in window) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Set up subtle magnetic movement per link
    linkRefs.current.forEach((el) => {
      if (!el) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power2.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power2.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (e.clientX - centerX) * 0.15; // Subtle 2-4px offset
        const dy = (e.clientY - centerY) * 0.15;
        xTo(dx);
        yTo(dy);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);
    });
  }, [items]);

  const handleMouseEnter = (index: number) => {
    const el = linkRefs.current[index];
    if (!el) return;
    const textSpan = el.querySelector<HTMLElement>(".nav-text");
    const underline = el.querySelector<HTMLElement>(".nav-underline");

    if (textSpan) {
      gsap.to(textSpan, {
        y: -2,
        letterSpacing: "0.22em",
        color: "#ffffff",
        duration: 0.25,
        ease: "power2.out",
      });
    }
    if (underline) {
      gsap.to(underline, {
        scaleX: 1,
        duration: 0.25,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = (index: number, isActive: boolean) => {
    const el = linkRefs.current[index];
    if (!el) return;
    const textSpan = el.querySelector<HTMLElement>(".nav-text");
    const underline = el.querySelector<HTMLElement>(".nav-underline");

    if (textSpan) {
      gsap.to(textSpan, {
        y: 0,
        letterSpacing: "0.18em",
        color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.45)",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (underline && !isActive) {
      gsap.to(underline, {
        scaleX: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    }
  };

  return (
    <div className="hidden lg:flex items-center gap-8 md:gap-10">
      {items.map((item, index) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            ref={(el) => { linkRefs.current[index] = el; }}
            onClick={() => onSelect(item.id)}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index, isActive)}
            data-cursor
            aria-label={`Navigate to section ${item.label}`}
            className="relative py-2 flex items-center gap-2 cursor-none select-none focus:outline-none group will-change-transform"
          >
            {/* Number indicator */}
            <span
              className={`text-[8.5px] font-mono tracking-[0.2em] transition-colors duration-300 ${
                isActive ? "text-sharingan-red font-semibold" : "text-white/25"
              }`}
            >
              {item.num}
            </span>

            {/* Nav text */}
            <span
              className={`nav-text text-[10px] uppercase font-medium tracking-[0.18em] transition-colors duration-300 ${
                isActive ? "text-white font-semibold" : "text-white/45"
              }`}
            >
              {item.label}
            </span>

            {/* Underline indicator */}
            <span
              className={`nav-underline absolute bottom-0 left-0 right-0 h-[1.5px] bg-sharingan-red shadow-[0_0_8px_#D40000] origin-left transition-transform duration-300 ${
                isActive ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
