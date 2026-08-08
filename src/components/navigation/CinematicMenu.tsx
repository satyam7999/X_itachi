"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import SharinganEyeControl, { SharinganEyeRefHandle } from "./SharinganEyeControl";
import NavigationOrbit, { spatialMenuItems } from "./NavigationOrbit";
import NavigationArtwork from "./NavigationArtwork";
import { MenuItemData } from "./NavigationItem";
import { animateMenuOpen, animateMenuClose } from "@/lib/animations/menuOpen";
import { animateSectionSelectTransition } from "@/lib/animations/menuTransition";

interface CinematicMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (id: string) => void;
}

export default function CinematicMenu({
  isOpen,
  onClose,
  onSelectSection,
}: CinematicMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const distortionOverlayRef = useRef<HTMLDivElement>(null);
  const flashOverlayRef = useRef<HTMLDivElement>(null);
  const eyeHandleRef = useRef<SharinganEyeRefHandle>(null);

  const [activeArtwork, setActiveArtwork] = useState<string | null>(null);
  const [isHoveringItem, setIsHoveringItem] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Keyboard Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isTransitioning) {
        handleCloseMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isTransitioning]);

  // Master GSAP open / close timeline execution
  useEffect(() => {
    const container = containerRef.current;
    const eyeEl = eyeHandleRef.current?.getElement();
    if (!container || !eyeEl) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIsTransitioning(false);

      const orbitItems = Array.from(
        container.querySelectorAll<HTMLElement>(".counter-rotate button")
      );

      animateMenuOpen(
        container,
        eyeEl,
        orbitItems,
        distortionOverlayRef.current
      );
    } else {
      document.body.style.overflow = "";
      setActiveArtwork(null);
      setIsHoveringItem(false);
    }
  }, [isOpen]);

  const handleCloseMenu = () => {
    const container = containerRef.current;
    const eyeEl = eyeHandleRef.current?.getElement();
    if (!container || !eyeEl) return;

    const orbitItems = Array.from(
      container.querySelectorAll<HTMLElement>(".counter-rotate button")
    );

    animateMenuClose(container, eyeEl, orbitItems, onClose);
  };

  // Hover item artwork swap & eye slow down
  const handleHoverStart = (item: MenuItemData) => {
    setActiveArtwork(item.image);
    setIsHoveringItem(true);
  };

  const handleHoverEnd = () => {
    setActiveArtwork(null);
    setIsHoveringItem(false);
  };

  // Selecting a section -> Zoom-through-pupil transition
  const handleSelectItem = (id: string, element: HTMLElement) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const eyeEl = eyeHandleRef.current?.getElement() || null;

    animateSectionSelectTransition(
      element,
      eyeEl,
      flashOverlayRef.current,
      () => {
        // Midpoint: Scroll page to section behind dark flash
        onSelectSection(id);
      },
      () => {
        // Complete: Reset state and close menu portal
        document.body.style.overflow = "";
        setIsTransitioning(false);
        onClose();
      }
    );
  };

  // Red Ember Particles Canvas on Menu Open
  useEffect(() => {
    if (!isOpen) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.7 + 0.2,
      speedX: (Math.random() - 0.5) * 0.6,
      speedY: -(Math.random() * 0.8 + 0.2),
    }));

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < -10) {
          p.x = Math.random() * width;
          p.y = height + 10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#FF1A1A";
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#FF1A1A";
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[600] bg-[#030303]/90 backdrop-blur-xl flex items-center justify-center select-none overflow-hidden hidden"
      aria-label="Spatial Sharingan Navigation Portal"
      role="dialog"
      aria-modal="true"
    >
      {/* Background Dark Character Artwork Preview Swap */}
      <NavigationArtwork imagePath={activeArtwork} />

      {/* Red Ember Particles Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 pointer-events-none z-5 opacity-60"
      />

      {/* Screen Distortion Pulse Overlay */}
      <div
        ref={distortionOverlayRef}
        className="absolute inset-0 pointer-events-none z-10 opacity-0"
      />

      {/* Pupil Zoom Section Transition Flash Overlay */}
      <div
        ref={flashOverlayRef}
        className="absolute inset-0 pointer-events-none z-50 bg-[#D40000] opacity-0"
      />

      {/* Top Header Bar */}
      <div className="absolute top-8 left-8 right-8 z-40 flex items-center justify-between pointer-events-auto">
        <div className="flex flex-col">
          <span className="text-[10px] tracking-[0.5em] text-white font-bold uppercase">
            UCHIHA
          </span>
          <span className="text-[8px] tracking-[0.4em] text-sharingan-red font-light uppercase">
            SPATIAL SHARINGAN PORTAL
          </span>
        </div>

        <button
          onClick={handleCloseMenu}
          data-cursor="open"
          className="px-4 py-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-[10px] tracking-[0.4em] text-white/70 hover:text-white hover:border-sharingan-red transition-all duration-300 cursor-none uppercase"
        >
          × CLOSE
        </button>
      </div>

      {/* CENTER SPATIAL COMPOSITION */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Layer 1: Center Sharingan Eye Control */}
        <SharinganEyeControl
          ref={eyeHandleRef}
          isHoveredItem={isHoveringItem}
        />

        {/* Layer 2: Spatial Navigation Orbit (Desktop) */}
        <div className="hidden md:block">
          <NavigationOrbit
            onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd}
            onSelect={handleSelectItem}
            isHovered={isHoveringItem}
          />
        </div>

        {/* Layer 2 Mobile: Vertical List for Small Screens */}
        <div className="md:hidden absolute inset-x-6 bottom-16 z-40 flex flex-col items-center gap-4 bg-black/75 backdrop-blur-lg border border-white/10 p-6 rounded-lg">
          {spatialMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={(e) => handleSelectItem(item.id, e.currentTarget)}
              className="flex items-center gap-4 text-white text-lg font-sans-jp font-bold tracking-tight uppercase"
            >
              <span className="text-sharingan-red text-xs font-mono">{item.num}</span>
              <span>{item.label}</span>
              <span className="text-white/30 text-xs font-serif-jp">{item.kanji}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="absolute bottom-6 z-40 text-[9px] tracking-[0.4em] text-white/30 uppercase font-light pointer-events-none hidden md:block">
        PRESS ESC OR CLICK ITEM TO ENTER SECTION
      </div>
    </div>
  );
}
