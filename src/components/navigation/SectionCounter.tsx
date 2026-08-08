"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface SectionCounterProps {
  current: string;
  total?: string;
}

export default function SectionCounter({ current, total = "08" }: SectionCounterProps) {
  const numRef = useRef<HTMLSpanElement>(null);
  const prevRef = useRef(current);

  useEffect(() => {
    if (prevRef.current !== current && numRef.current) {
      prevRef.current = current;
      gsap.fromTo(
        numRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [current]);

  return (
    <div className="hidden md:flex items-center gap-1.5 text-[9px] tracking-[0.3em] font-mono text-white/40 select-none">
      <span ref={numRef} className="text-sharingan-red font-bold tabular-nums inline-block">
        {current}
      </span>
      <span>/</span>
      <span className="tabular-nums">{total}</span>
    </div>
  );
}
