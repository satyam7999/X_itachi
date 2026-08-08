"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function EyeTracker() {
  const eyeContainerRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if ("ontouchstart" in window) return;
    const iris = irisRef.current;
    const glow = glowRef.current;
    if (!iris || !glow) return;

    const xTo = gsap.quickTo(iris, "x", { duration: 1.2, ease: "power2.out" });
    const yTo = gsap.quickTo(iris, "y", { duration: 1.2, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const nx = (clientX / innerWidth - 0.5) * 2;
      const ny = (clientY / innerHeight - 0.5) * 2;

      xTo(nx * 22);
      yTo(ny * 14);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleClick = () => {
    setPulse(true);
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 2.2,
        opacity: 0.9,
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
    setTimeout(() => setPulse(false), 300);
  };

  return (
    <div
      ref={eyeContainerRef}
      onClick={handleClick}
      data-cursor="view"
      className={`relative w-full h-full cursor-none transition-transform duration-300 ${
        pulse ? "scale-[1.02] filter brightness-125 saturate-150" : ""
      }`}
    >
      {/* Background glow */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-sharingan-red/20 blur-[90px] pointer-events-none will-change-transform transition-opacity duration-500"
      />

      {/* Iris Artwork */}
      <div
        ref={irisRef}
        className="relative w-full h-full flex items-center justify-center will-change-transform"
      >
        <Image
          src="/anime/sharingan/sharingan-eye.png"
          alt="Itachi Sharingan Ocular Power"
          fill
          className="object-cover object-center rounded-full shadow-[0_0_80px_rgba(212,0,0,0.5)]"
          priority
          sizes="600px"
        />
        {/* Light Reflection overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
