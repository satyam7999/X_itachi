interface SectionLabelProps {
  text: string;
  orientation?: "horizontal" | "vertical";
  position?: "left" | "right";
  className?: string;
  dim?: boolean;
}

export default function SectionLabel({
  text,
  orientation = "horizontal",
  position = "left",
  className = "",
  dim = false,
}: SectionLabelProps) {
  if (orientation === "vertical") {
    return (
      <div
        className={`
          text-[8px] tracking-[0.4em] uppercase font-light
          ${dim ? "text-white/20" : "text-white/40"}
          ${position === "right" ? "rotate-90" : "-rotate-90"}
          select-none whitespace-nowrap
          ${className}
        `}
      >
        {text}
      </div>
    );
  }

  return (
    <div
      className={`
        text-[9px] tracking-[0.5em] uppercase font-light
        ${dim ? "text-white/20" : "text-white/40"}
        select-none
        ${className}
      `}
    >
      {text}
    </div>
  );
}
