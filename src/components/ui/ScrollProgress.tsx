"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;

    gsap.to(lineRef.current, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  }, []);

  return (
    <div
      className="fixed right-4 top-0 w-px h-screen z-[200] bg-white/5"
      aria-hidden="true"
    >
      <div
        ref={lineRef}
        className="absolute top-0 left-0 w-full bg-blood/60 origin-top scale-y-0"
        style={{ height: "100%" }}
      />
    </div>
  );
}
