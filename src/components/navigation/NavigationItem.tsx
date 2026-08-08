"use client";

import { useRef } from "react";
import gsap from "gsap";

export interface MenuItemData {
  num: string;
  label: string;
  kanji: string;
  id: string;
  image: string;
  angle: number; // Angle in degrees for spatial positioning around circle
}

interface NavigationItemProps {
  item: MenuItemData;
  onHoverStart: (item: MenuItemData) => void;
  onHoverEnd: () => void;
  onSelect: (id: string, element: HTMLElement) => void;
}

export default function NavigationItem({
  item,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: NavigationItemProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const kanjiRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    onHoverStart(item);
    if (textRef.current) {
      gsap.to(textRef.current, {
        scale: 1.12,
        y: -3,
        color: "#ffffff",
        textShadow: "0 0 20px #FF1A1A",
        duration: 0.25,
        ease: "power2.out",
      });
    }
    if (kanjiRef.current) {
      gsap.to(kanjiRef.current, {
        opacity: 1,
        y: 0,
        color: "#D40000",
        duration: 0.25,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    if (textRef.current) {
      gsap.to(textRef.current, {
        scale: 1,
        y: 0,
        color: "rgba(255, 255, 255, 0.75)",
        textShadow: "0 0 0px transparent",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (kanjiRef.current) {
      gsap.to(kanjiRef.current, {
        opacity: 0.4,
        y: 3,
        color: "rgba(255, 255, 255, 0.3)",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleClick = () => {
    if (buttonRef.current) {
      onSelect(item.id, buttonRef.current);
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor="enter"
      aria-label={`Navigate to ${item.label}`}
      className="group relative flex flex-col items-center justify-center p-3 cursor-none select-none focus:outline-none transition-all duration-300 will-change-transform"
    >
      {/* Number */}
      <span className="text-[9px] font-mono tracking-[0.3em] text-sharingan-red font-semibold uppercase mb-1">
        {item.num}
      </span>

      {/* Main English Label */}
      <h3
        ref={textRef}
        className="text-[clamp(1.1rem,2.2vw,1.8rem)] font-sans-jp font-black tracking-tight uppercase text-white/75 transition-colors leading-none"
      >
        {item.label}
      </h3>

      {/* Japanese Kanji Label */}
      <span
        ref={kanjiRef}
        className="text-[11px] font-serif-jp text-white/30 tracking-widest mt-1 opacity-40 translate-y-1 transition-all"
      >
        {item.kanji}
      </span>
    </button>
  );
}
