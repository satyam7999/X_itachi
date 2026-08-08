"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ("ontouchstart" in window) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
    const labelX = gsap.quickTo(label, "x", { duration: 0.45, ease: "power3.out" });
    const labelY = gsap.quickTo(label, "y", { duration: 0.45, ease: "power3.out" });

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      labelX(e.clientX);
      labelY(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest(
        '[data-cursor], a, button, [role="button"]'
      ) as HTMLElement | null;

      if (!interactiveEl) {
        gsap.to(ring, { scale: 1, borderColor: "rgba(212, 0, 0, 0.4)", duration: 0.3 });
        gsap.to(label, { opacity: 0, scale: 0.7, duration: 0.2 });
        return;
      }

      const cursorState = interactiveEl.dataset.cursor;
      if (cursorState === "view") {
        gsap.to(ring, { scale: 2.8, backgroundColor: "rgba(139, 0, 0, 0.3)", borderColor: "#D40000", duration: 0.3 });
        label.textContent = "VIEW";
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.25 });
      } else if (cursorState === "enter") {
        gsap.to(ring, { scale: 2.8, backgroundColor: "rgba(212, 0, 0, 0.35)", borderColor: "#FF1A1A", duration: 0.3 });
        label.textContent = "ENTER";
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.25 });
      } else if (cursorState === "open") {
        gsap.to(ring, { scale: 2.8, backgroundColor: "rgba(36, 0, 6, 0.5)", borderColor: "#FF1A1A", duration: 0.3 });
        label.textContent = "OPEN";
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.25 });
      } else {
        gsap.to(ring, { scale: 1.8, borderColor: "#D40000", duration: 0.3 });
        gsap.to(label, { opacity: 0, scale: 0.7, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-hot-red pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#FF1A1A]"
        aria-hidden="true"
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-sharingan-red/40 pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300"
        aria-hidden="true"
      />
      {/* Contextual label */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 text-[8px] tracking-[0.3em] font-semibold text-white pointer-events-none z-[99997] -translate-x-1/2 -translate-y-1/2 opacity-0 select-none uppercase"
        aria-hidden="true"
      />
    </>
  );
}
