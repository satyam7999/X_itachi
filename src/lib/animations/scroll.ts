import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Parallax scroll effect for hero elements
 */
export function createHeroParallax(
  elements: {
    eyes?: HTMLElement | null;
    bg?: HTMLElement | null;
    text?: HTMLElement | null;
  },
  container: HTMLElement
) {
  if (elements.eyes) {
    gsap.to(elements.eyes, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  }

  if (elements.bg) {
    gsap.to(elements.bg, {
      yPercent: -8,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 2,
      },
    });
  }

  if (elements.text) {
    gsap.to(elements.text, {
      yPercent: 25,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }
}

/**
 * Fade in section on scroll
 */
export function createScrollReveal(
  element: HTMLElement | Element,
  options: {
    start?: string;
    y?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
  } = {}
) {
  const { start = "top 85%", y = 50, duration = 1.2, delay = 0 } = options;

  return gsap.fromTo(
    element,
    { opacity: 0, y, filter: "blur(4px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Clip-path image reveal
 */
export function createImageReveal(element: HTMLElement | Element, start = "top 80%") {
  return gsap.fromTo(
    element,
    { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08, opacity: 0 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      opacity: 1,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Sharingan rotation on scroll
 */
export function createSharinganRotation(element: HTMLElement, container: HTMLElement) {
  return gsap.to(element, {
    rotation: 180,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: 3,
    },
  });
}

/**
 * Scale approach effect (Susanoo)
 */
export function createScaleApproach(element: HTMLElement, container: HTMLElement) {
  return gsap.fromTo(
    element,
    { scale: 0.7, opacity: 0.3 },
    {
      scale: 1.1,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
      },
    }
  );
}
