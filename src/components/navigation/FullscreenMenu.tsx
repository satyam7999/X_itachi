"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

interface MenuCategory {
  num: string;
  label: string;
  kanji: string;
  id: string;
  image: string;
}

const menuCategories: MenuCategory[] = [
  { num: "01", label: "STORY", kanji: "物語", id: "story", image: "/anime/itachi/itachi-story.png" },
  { num: "02", label: "SHARINGAN", kanji: "写輪眼", id: "sharingan", image: "/anime/sharingan/sharingan-eye.png" },
  { num: "03", label: "MANGEKYO", kanji: "万華鏡", id: "mangekyo", image: "/anime/mangekyo/mangekyo-eye.png" },
  { num: "04", label: "FORBIDDEN ARTS", kanji: "禁断の芸術", id: "amaterasu", image: "/anime/amaterasu/black-flames.png" },
  { num: "05", label: "AKATSUKI", kanji: "暁", id: "akatsuki", image: "/anime/akatsuki/itachi.png" },
  { num: "06", label: "SUSANOO", kanji: "須佐能乎", id: "susanoo", image: "/anime/susanoo/susanoo-giant.png" },
  { num: "07", label: "ARCHIVE", kanji: "アーカイブ", id: "final", image: "/anime/itachi/itachi-portrait.png" },
];

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export default function FullscreenMenu({ isOpen, onClose, onSelect }: FullscreenMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const bgArtRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!overlayRef.current) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();

      tl.set(overlayRef.current, { display: "flex", opacity: 0 })
        .to(overlayRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" });

      if (itemsRef.current) {
        tl.fromTo(
          itemsRef.current.children,
          { opacity: 0, y: 40, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, stagger: 0.08, ease: "power3.out" },
          "-=0.3"
        );
      }
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          if (overlayRef.current) {
            overlayRef.current.style.display = "none";
          }
          setActiveImage(null);
        },
      });
    }
  }, [isOpen]);

  const handleItemHover = (imagePath: string) => {
    setActiveImage(imagePath);
    if (bgArtRef.current) {
      gsap.fromTo(
        bgArtRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 0.35, duration: 0.5, ease: "power2.out" }
      );
    }
  };

  const handleItemLeave = () => {
    setActiveImage(null);
  };

  const handleItemClick = (id: string) => {
    onSelect(id);
    onClose();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[600] bg-[#030303] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden hidden"
      aria-label="Fullscreen Navigation Overlay"
      role="dialog"
      aria-modal="true"
    >
      {/* Background Hover Character Artwork */}
      {activeImage && (
        <div
          ref={bgArtRef}
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden will-change-transform"
        >
          <Image
            src={activeImage}
            alt="Character Background Art"
            fill
            className="object-cover object-center filter brightness-75 contrast-125 saturate-125"
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/70 to-[#030303]/90" />
          <div className="absolute inset-0 bg-radial-red-glow opacity-50" />
        </div>
      )}

      {/* Atmospheric Red Aura Glow */}
      <div className="absolute inset-0 bg-radial-red-glow opacity-30 pointer-events-none z-5" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between w-full border-b border-white/10 pb-6">
        <div className="flex flex-col">
          <span className="text-[11px] tracking-[0.5em] text-white font-bold uppercase">
            UCHIHA
          </span>
          <span className="text-[8px] tracking-[0.4em] text-sharingan-red uppercase font-light">
            THE FORBIDDEN ARTS ARCHIVE
          </span>
        </div>

        <button
          onClick={onClose}
          data-cursor="open"
          className="text-[10px] tracking-[0.4em] text-white/60 hover:text-white uppercase transition-colors py-2 px-4 border border-white/10 rounded-full bg-black/40 backdrop-blur-md cursor-none"
        >
          × CLOSE
        </button>
      </div>

      {/* Center Large Typography Menu Items */}
      <div
        ref={itemsRef}
        className="relative z-10 flex flex-col gap-3 my-auto max-w-4xl py-6"
      >
        {menuCategories.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            onMouseEnter={() => handleItemHover(item.image)}
            onMouseLeave={handleItemLeave}
            data-cursor="enter"
            className="group flex items-baseline justify-between text-left py-2 border-b border-white/5 hover:border-sharingan-red/60 transition-all duration-300 cursor-none"
          >
            <div className="flex items-baseline gap-6">
              <span className="text-[12px] font-mono tracking-[0.3em] text-sharingan-red font-semibold">
                {item.num}
              </span>
              <h2 className="text-[clamp(2.2rem,5.5vw,5rem)] font-sans-jp font-black text-white/80 uppercase tracking-tight group-hover:text-white group-hover:translate-x-3 transition-all duration-300">
                {item.label}
              </h2>
            </div>

            <span className="text-[1.4rem] font-serif-jp text-white/20 group-hover:text-sharingan-red transition-colors duration-300">
              {item.kanji}
            </span>
          </button>
        ))}
      </div>

      {/* Bottom Footer Metadata */}
      <div className="relative z-10 flex items-center justify-between w-full border-t border-white/10 pt-6 text-[9px] tracking-[0.4em] text-white/40 font-light uppercase">
        <span>© 2026 UCHIHA ARCHIVE</span>
        <span className="hidden md:inline">うちはイタチ — 禁断の芸術</span>
        <span>01 — 08 NAVIGATION</span>
      </div>
    </div>
  );
}
