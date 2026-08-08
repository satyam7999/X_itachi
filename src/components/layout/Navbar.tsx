"use client";

import SectionLabel from "@/components/ui/SectionLabel";

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[500] px-8 py-6 flex items-center justify-between mix-blend-normal"
      aria-label="Main navigation"
      id="main-nav"
    >
      {/* Logo */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[10px] tracking-[0.5em] text-white/70 uppercase font-light leading-none">
          UCHIHA
        </span>
        <span className="text-[8px] tracking-[0.4em] text-blood/80 uppercase font-light leading-none">
          THE FORBIDDEN ARTS
        </span>
      </div>

      {/* Center — section markers */}
      <div className="hidden lg:flex items-center gap-6">
        {["ORIGIN", "SHARINGAN", "ARTS", "LEGACY"].map((item) => (
          <button
            key={item}
            data-cursor
            className="text-[8px] tracking-[0.4em] text-white/25 uppercase font-light hover:text-white/60 transition-colors duration-500 cursor-none"
            aria-label={item}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <SectionLabel text="MANGEKYO / LIVE" dim />
        <div className="w-1 h-1 rounded-full bg-blood/60 animate-pulse" />
      </div>
    </nav>
  );
}
