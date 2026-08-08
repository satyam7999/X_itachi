"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { createCursorTracker } from "@/lib/animations/cursor";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trackerRef = useRef<ReturnType<typeof createCursorTracker> | null>(null);

  useEffect(() => {
    // Only on non-touch desktop
    if ("ontouchstart" in window) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (!dotRef.current || !ringRef.current || !labelRef.current) return;

    trackerRef.current = createCursorTracker(
      dotRef.current,
      ringRef.current,
      labelRef.current
    );

    // Hide default cursor
    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      trackerRef.current?.show();
      trackerRef.current?.move(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      trackerRef.current?.hide();
    };

    // Interactive element hover detection
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest(
        '[data-cursor], a, button, [role="button"]'
      ) as HTMLElement | null;

      if (!interactiveEl) {
        trackerRef.current?.contract();
        return;
      }

      const cursorType = interactiveEl.dataset.cursor;
      if (cursorType === "view") {
        trackerRef.current?.expand("VIEW");
      } else if (cursorType === "enter") {
        trackerRef.current?.expand("ENTER");
      } else if (cursorType === "explore") {
        trackerRef.current?.expand("EXPLORE");
      } else {
        trackerRef.current?.expand();
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleElementHover);

    return () => {
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleElementHover);
    };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-blood rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        aria-hidden="true"
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-blood/60 pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity"
        aria-hidden="true"
      />
      {/* Label */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 text-[8px] tracking-[0.3em] text-white/80 pointer-events-none z-[99997] translate-x-4 translate-y-4 opacity-0 font-light uppercase"
        aria-hidden="true"
      />
    </>
  );
}
