"use client";

import { useRef } from "react";
import gsap from "gsap";

interface MenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function MenuButton({ isOpen, onToggle }: MenuButtonProps) {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    if (isOpen) return;
    if (line1Ref.current) {
      gsap.to(line1Ref.current, { x: 3, backgroundColor: "#D40000", duration: 0.25 });
    }
    if (line2Ref.current) {
      gsap.to(line2Ref.current, { x: -3, backgroundColor: "#D40000", duration: 0.25 });
    }
  };

  const handleMouseLeave = () => {
    if (isOpen) return;
    if (line1Ref.current) {
      gsap.to(line1Ref.current, { x: 0, backgroundColor: "rgba(255,255,255,0.7)", duration: 0.3 });
    }
    if (line2Ref.current) {
      gsap.to(line2Ref.current, { x: 0, backgroundColor: "rgba(255,255,255,0.7)", duration: 0.3 });
    }
  };

  return (
    <button
      onClick={onToggle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor
      aria-label={isOpen ? "Close fullscreen menu" : "Open fullscreen menu"}
      className="group flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-sharingan-red/60 hover:bg-black/60 transition-all duration-300 cursor-none select-none focus:outline-none"
    >
      <span className="text-[10px] tracking-[0.3em] font-semibold text-white/80 group-hover:text-white uppercase transition-colors">
        {isOpen ? "CLOSE" : "MENU"}
      </span>

      {/* Two thin horizontal lines */}
      <div className="flex flex-col justify-between w-4 h-2.5 relative">
        <span
          ref={line1Ref}
          className={`w-full h-[1.5px] bg-white/70 transition-transform duration-300 ${
            isOpen ? "rotate-45 translate-y-[4.5px] bg-sharingan-red" : ""
          }`}
        />
        <span
          ref={line2Ref}
          className={`w-full h-[1.5px] bg-white/70 transition-transform duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[4.5px] bg-sharingan-red" : ""
          }`}
        />
      </div>
    </button>
  );
}
