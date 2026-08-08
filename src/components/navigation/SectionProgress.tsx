"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", num: "01" },
  { id: "story", num: "02" },
  { id: "sharingan", num: "03" },
  { id: "mangekyo", num: "04" },
  { id: "amaterasu", num: "05" },
  { id: "akatsuki", num: "06" },
  { id: "susanoo", num: "07" },
  { id: "final", num: "08" },
];

export default function SectionProgress() {
  const [activeSection, setActiveSection] = useState("01");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const pct = Math.min(1, Math.max(0, currentScroll / totalHeight));
      setProgress(pct);

      // Determine active section
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(sections[i].num);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[400] hidden lg:flex flex-col items-center gap-4 select-none pointer-events-none"
      aria-label="Section progress"
    >
      <div className="flex flex-col items-center gap-3">
        {sections.map((sec) => (
          <span
            key={sec.id}
            className={`text-[9px] tracking-[0.3em] font-light transition-all duration-500 tabular-nums ${
              activeSection === sec.num
                ? "text-sharingan-red font-semibold scale-110"
                : "text-white/20"
            }`}
          >
            {sec.num}
          </span>
        ))}
      </div>

      {/* Progress vertical bar */}
      <div className="w-[1.5px] h-24 bg-white/10 relative overflow-hidden rounded-full mt-2">
        <div
          className="absolute top-0 left-0 w-full bg-sharingan-red origin-top transition-transform duration-100 ease-out"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
        />
      </div>
    </aside>
  );
}
