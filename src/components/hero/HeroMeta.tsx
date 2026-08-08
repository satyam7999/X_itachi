import SectionLabel from "@/components/ui/SectionLabel";

export default function HeroMeta() {
  return (
    <>
      {/* Left vertical label */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-20 hidden md:flex">
        <div className="w-px h-16 bg-white/10" />
        <SectionLabel
          text="KATON / SHARINGAN"
          orientation="vertical"
          position="left"
          dim
        />
        <div className="w-px h-16 bg-white/10" />
      </div>

      {/* Right vertical label */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-20 hidden md:flex">
        <div className="w-px h-8 bg-white/10" />
        <SectionLabel
          text="SCROLL TO ENTER"
          orientation="vertical"
          position="right"
          dim
        />
        <div className="w-px h-24 bg-white/10" />
      </div>

      {/* Bottom counter */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.4em] text-white/20 font-light">
          01 / 05
        </span>
        <div className="w-px h-12 bg-white/10 animate-pulse" />
      </div>

      {/* Top-right metadata */}
      <div className="absolute top-6 right-8 z-20 flex flex-col items-end gap-1 opacity-0" id="hero-meta-top-right">
        <SectionLabel text="MANGEKYO" />
        <SectionLabel text="LIVE TRACE" dim />
      </div>
    </>
  );
}
