"use client";

import { useEffect, useRef } from "react";
import { createMagneticEffect } from "@/lib/animations/cursor";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  cursorType?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  cursorType = "explore",
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const cleanup = createMagneticEffect(ref.current, strength);
    return cleanup;
  }, [strength]);

  const Tag = href ? "a" : "div";

  return (
    <div ref={ref} className="inline-block">
      <Tag
        href={href}
        onClick={onClick}
        data-cursor={cursorType}
        role={href ? undefined : "button"}
        tabIndex={0}
        className={`inline-flex items-center justify-center cursor-none ${className}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onClick?.();
          }
        }}
      >
        {children}
      </Tag>
    </div>
  );
}
