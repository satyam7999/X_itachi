"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import NavigationItem, { MenuItemData } from "./NavigationItem";

export const spatialMenuItems: MenuItemData[] = [
  { num: "01", label: "STORY", kanji: "物語", id: "story", image: "/anime/itachi/itachi-story.png", angle: -90 }, // Top
  { num: "02", label: "SHARINGAN", kanji: "写輪眼", id: "sharingan", image: "/anime/sharingan/sharingan-eye.png", angle: -30 }, // Top Right
  { num: "03", label: "MANGEKYO", kanji: "万華鏡", id: "mangekyo", image: "/anime/mangekyo/mangekyo-eye.png", angle: 30 }, // Bottom Right
  { num: "04", label: "ARTS", kanji: "禁断の芸術", id: "amaterasu", image: "/anime/amaterasu/black-flames.png", angle: 90 }, // Bottom
  { num: "05", label: "AKATSUKI", kanji: "暁", id: "akatsuki", image: "/anime/akatsuki/itachi.png", angle: 150 }, // Bottom Left
  { num: "06", label: "SUSANOO", kanji: "須佐能乎", id: "susanoo", image: "/anime/susanoo/susanoo-giant.png", angle: 210 }, // Top Left
];

interface NavigationOrbitProps {
  onHoverStart: (item: MenuItemData) => void;
  onHoverEnd: () => void;
  onSelect: (id: string, element: HTMLElement) => void;
  isHovered: boolean;
}

export default function NavigationOrbit({
  onHoverStart,
  onHoverEnd,
  onSelect,
  isHovered,
}: NavigationOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  // Very slow continuous floating orbit animation around eye
  useEffect(() => {
    if (!orbitRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    tweenRef.current = gsap.to(orbitRef.current, {
      rotation: 360,
      duration: 120, // 120 seconds per full orbit
      repeat: -1,
      ease: "none",
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  // Slow down orbit when hovering an item
  useEffect(() => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: isHovered ? 0.1 : 1,
        duration: 0.5,
      });
    }
  }, [isHovered]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
    >
      {/* Orbiting Container */}
      <div
        ref={orbitRef}
        className="relative w-[85vw] h-[85vw] max-w-[700px] max-h-[700px] md:w-[650px] md:h-[650px] rounded-full flex items-center justify-center pointer-events-none will-change-transform"
      >
        {spatialMenuItems.map((item) => {
          // Calculate polar coordinates around radius (R ~ 300px)
          const radius = 280; // Distance from center
          const rad = (item.angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          return (
            <div
              key={item.id}
              className="absolute pointer-events-auto"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Counter-rotate text so labels remain upright while orbit rotates */}
              <div className="counter-rotate">
                <NavigationItem
                  item={item}
                  onHoverStart={onHoverStart}
                  onHoverEnd={onHoverEnd}
                  onSelect={onSelect}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
