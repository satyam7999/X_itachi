import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero entrance timeline
 */
export function createHeroEntrance(
  elements: {
    overlay?: HTMLElement | null;
    eyes?: HTMLElement | null;
    headline?: HTMLElement | null;
    subtext?: HTMLElement | null;
    meta?: HTMLElement | null;
    nav?: HTMLElement | null;
    sideLabels?: HTMLElement[] | null;
  },
  onComplete?: () => void
) {
  const tl = gsap.timeline({ onComplete });

  // Start from darkness
  if (elements.overlay) {
    tl.set(elements.overlay, { opacity: 1 });
  }

  // Eyes glow in
  if (elements.eyes) {
    tl.fromTo(
      elements.eyes,
      { opacity: 0, scale: 1.05, filter: "brightness(0)" },
      {
        opacity: 1,
        scale: 1,
        filter: "brightness(1)",
        duration: 2.4,
        ease: "power2.out",
      },
      0.5
    );
  }

  // Overlay fades
  if (elements.overlay) {
    tl.to(
      elements.overlay,
      { opacity: 0, duration: 1.8, ease: "power2.inOut" },
      1.2
    );
  }

  // Headline enters
  if (elements.headline) {
    tl.fromTo(
      elements.headline,
      { opacity: 0, y: 40, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4, ease: "power3.out" },
      2.2
    );
  }

  // Sub text
  if (elements.subtext) {
    tl.fromTo(
      elements.subtext,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      2.8
    );
  }

  // Meta elements
  if (elements.meta) {
    tl.fromTo(
      elements.meta,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" },
      3.0
    );
  }

  // Nav
  if (elements.nav) {
    tl.fromTo(
      elements.nav,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      3.2
    );
  }

  // Side labels
  if (elements.sideLabels?.length) {
    tl.fromTo(
      elements.sideLabels,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.1 },
      3.4
    );
  }

  return tl;
}
