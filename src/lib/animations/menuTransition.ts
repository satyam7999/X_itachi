import gsap from "gsap";

/**
 * Zoom-through-pupil section transition timeline
 */
export function animateSectionSelectTransition(
  selectedItem: HTMLElement | null,
  eye: HTMLElement | null,
  flashOverlay: HTMLElement | null,
  onMidpoint: () => void,
  onComplete: () => void
) {
  const tl = gsap.timeline({
    onComplete,
  });

  // 1. Selected item expands
  if (selectedItem) {
    tl.to(selectedItem, {
      scale: 1.35,
      color: "#FF1A1A",
      duration: 0.3,
      ease: "power2.out",
    });
  }

  // 2. Sharingan rotates faster & zooms deep into pupil (scale 18)
  if (eye) {
    tl.to(
      eye,
      {
        rotation: "+=360",
        scale: 18,
        duration: 0.9,
        ease: "power3.in",
      },
      "-=0.1"
    );
  }

  // 3. Screen turns red then black as pupil fills viewport
  if (flashOverlay) {
    tl.to(
      flashOverlay,
      {
        opacity: 1,
        backgroundColor: "#D40000",
        duration: 0.25,
        ease: "power2.in",
        onComplete: onMidpoint,
      },
      "-=0.4"
    ).to(flashOverlay, {
      backgroundColor: "#030303",
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  return tl;
}
