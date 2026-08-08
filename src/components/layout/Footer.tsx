export default function Footer() {
  return (
    <footer
      className="relative z-10 bg-void border-t border-white/5 py-12 px-8"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] tracking-[0.5em] text-white/40 uppercase font-light">
            UCHIHA
          </span>
          <span className="text-[8px] tracking-[0.4em] text-blood/50 uppercase font-light">
            THE FORBIDDEN ARTS
          </span>
        </div>

        {/* Center */}
        <p className="text-[9px] tracking-[0.4em] text-white/20 uppercase font-light text-center">
          THE EYES NEVER FORGET.
        </p>

        {/* Right — markers */}
        <div className="flex items-center gap-3">
          {["01", "02", "03", "04", "05"].map((n) => (
            <span
              key={n}
              className="text-[8px] tracking-[0.2em] text-white/15 font-light tabular-nums"
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-[8px] tracking-[0.3em] text-white/15 uppercase font-light">
          © 2026 UCHIHA ARCHIVE
        </span>
        <span className="text-[8px] tracking-[0.3em] text-white/10 uppercase font-light">
          うちは — 禁断の芸術
        </span>
      </div>
    </footer>
  );
}
