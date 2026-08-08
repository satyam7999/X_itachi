import gsap from "gsap";

/**
 * Master GSAP timeline for activating the Spatial Sharingan Navigation
 */
export function animateMenuOpen(
  container: HTMLElement,
  eye: HTMLElement,
  orbitItems: HTMLElement[],
  distortionOverlay: HTMLElement | null,
  onComplete?: () => void
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const tl = gsap.timeline({ onComplete });

  // 1. Container display & screen darken
  tl.set(container, { display: "flex", opacity: 0 })
    .to(container, { opacity: 1, duration: 0.4, ease: "power2.out" });

  if (prefersReducedMotion) {
    tl.set(eye, { scale: 1, opacity: 1 });
    tl.set(orbitItems, { opacity: 1, scale: 1 });
    return tl;
  }

  // 2. Tiny red point expands into Sharingan iris (0.8–1.2s)
  tl.fromTo(
    eye,
    { scale: 0.05, opacity: 0, rotation: -90, filter: "brightness(2) contrast(1.5)" },
    { scale: 1, opacity: 1, rotation: 0, filter: "brightness(1) contrast(1)", duration: 1.0, ease: "power3.out" },
    "-=0.2"
  );

  // 3. Screen distortion pulse (200ms)
  if (distortionOverlay) {
    tl.fromTo(
      distortionOverlay,
      { opacity: 0.8, backdropFilter: "blur(12px)" },
      { opacity: 0, backdropFilter: "blur(0px)", duration: 0.3, ease: "power2.out" },
      "-=0.7"
    );
  }

  // 4. Spatial Orbit Navigation Items reveal
  tl.fromTo(
    orbitItems,
    { opacity: 0, scale: 0.7, y: 30, filter: "blur(6px)" },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.7,
      stagger: 0.06,
      ease: "power2.out",
    },
    "-=0.6"
  );

  return tl;
}

/**
 * Reverse animation to close the menu
 */
export function animateMenuClose(
  container: HTMLElement,
  eye: HTMLElement,
  orbitItems: HTMLElement[],
  onComplete?: () => void
) {
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(container, { display: "none" });
      onComplete?.();
    },
  });

  tl.to(orbitItems, { opacity: 0, scale: 0.8, y: -20, duration: 0.3, ease: "power2.in" })
    .to(eye, { scale: 0.05, opacity: 0, duration: 0.4, ease: "power3.in" }, "-=0.15")
    .to(container, { opacity: 0, duration: 0.3, ease: "power2.in" }, "-=0.2");

  return tl;
}
