"use client";

import { useEffect, useRef, useState } from "react";
import NavLogo from "./NavLogo";
import NavLinks, { NavItem } from "./NavLinks";
import SoundToggle from "./SoundToggle";
import MenuButton from "./MenuButton";
import SectionCounter from "./SectionCounter";
import ScrollProgress from "./ScrollProgress";
import CinematicMenu from "./CinematicMenu";
import { animateNavbarEntrance, animateNavbarScroll } from "@/lib/animations/navbarAnimations";

const navItems: NavItem[] = [
  { num: "01", label: "STORY", id: "story" },
  { num: "02", label: "SHARINGAN", id: "sharingan" },
  { num: "03", label: "MANGEKYO", id: "mangekyo" },
  { num: "04", label: "ARTS", id: "amaterasu" },
  { num: "05", label: "AKATSUKI", id: "akatsuki" },
  { num: "06", label: "SUSANOO", id: "susanoo" },
];

const sectionIdToNumMap: Record<string, string> = {
  hero: "01",
  story: "02",
  sharingan: "03",
  mangekyo: "04",
  amaterasu: "05",
  akatsuki: "06",
  susanoo: "07",
  final: "08",
};

export default function Navbar() {
  const navbarRef = useRef<HTMLElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const linksWrapperRef = useRef<HTMLDivElement>(null);
  const soundWrapperRef = useRef<HTMLDivElement>(null);
  const menuWrapperRef = useRef<HTMLDivElement>(null);

  const [activeSectionId, setActiveSectionId] = useState("hero");
  const [currentSectionNum, setCurrentSectionNum] = useState("01");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScrollY = useRef(0);

  // Entrance animation on mount
  useEffect(() => {
    const links = linksWrapperRef.current
      ? Array.from(linksWrapperRef.current.querySelectorAll<HTMLElement>("button"))
      : null;

    animateNavbarEntrance(
      logoWrapperRef.current,
      links,
      soundWrapperRef.current,
      menuWrapperRef.current
    );
  }, []);

  // Intelligent scroll hide / show & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsScrolled(currentScroll > 80);

      if (!navbarRef.current) return;

      if (currentScroll < 100) {
        animateNavbarScroll(navbarRef.current, false);
      } else if (currentScroll > lastScrollY.current + 8) {
        if (!menuOpen) {
          animateNavbarScroll(navbarRef.current, true);
        }
      } else if (currentScroll < lastScrollY.current - 8) {
        animateNavbarScroll(navbarRef.current, false);
      }

      lastScrollY.current = currentScroll;

      // Section tracking
      const sectionIds = ["hero", "story", "sharingan", "mangekyo", "amaterasu", "akatsuki", "susanoo", "final"];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSectionId(sectionIds[i]);
            setCurrentSectionNum(sectionIdToNumMap[sectionIds[i]] || "01");
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        ref={navbarRef}
        className={`fixed top-0 left-0 right-0 z-[500] flex justify-center transition-colors duration-500 will-change-transform ${
          isScrolled
            ? "bg-[#030303]/75 backdrop-blur-md border-b border-white/[0.06]"
            : "bg-[#030303]/20 backdrop-blur-sm"
        }`}
      >
        {/* Centered Max-Width Navbar Container */}
        <div className="w-full max-w-[1500px] h-[76px] md:h-[84px] px-6 md:px-12 flex items-center justify-between relative">
          {/* LEFT: Logo */}
          <div ref={logoWrapperRef} className="opacity-0">
            <NavLogo onClick={() => scrollToSection("hero")} />
          </div>

          {/* CENTER: Magnetic Navigation Links (Desktop) */}
          <div ref={linksWrapperRef} className="opacity-0">
            <NavLinks
              items={navItems}
              activeId={activeSectionId}
              onSelect={scrollToSection}
            />
          </div>

          {/* RIGHT: Controls (SectionCounter, SoundToggle, MenuButton) */}
          <div className="flex items-center gap-4 md:gap-6">
            <SectionCounter current={currentSectionNum} total="08" />

            <div ref={soundWrapperRef} className="opacity-0">
              <SoundToggle />
            </div>

            <div ref={menuWrapperRef} className="opacity-0">
              <MenuButton
                isOpen={menuOpen}
                onToggle={() => setMenuOpen(!menuOpen)}
              />
            </div>
          </div>

          {/* Bottom Edge 1px Red Scroll Progress Line */}
          <ScrollProgress />
        </div>
      </header>

      {/* Spatial Sharingan Navigation Portal ("THE EYE") */}
      <CinematicMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelectSection={scrollToSection}
      />
    </>
  );
}
