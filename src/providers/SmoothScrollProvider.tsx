"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    async function initLenis() {
      try {
        const { default: Lenis } = await import("lenis");

        const lenis = new Lenis({
          duration: 1.4,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical" as const,
          smoothWheel: true,
        });

        lenisRef.current = lenis;

        lenis.on("scroll", ScrollTrigger.update);

        const gsapTicker = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(gsapTicker);
        gsap.ticker.lagSmoothing(0);

        lenisRef.current._gsapTicker = gsapTicker;
      } catch (err) {
        console.error("Lenis init failed:", err);
      }
    }

    initLenis();

    return () => {
      if (lenisRef.current) {
        if (lenisRef.current._gsapTicker) {
          gsap.ticker.remove(lenisRef.current._gsapTicker);
        }
        lenisRef.current.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
