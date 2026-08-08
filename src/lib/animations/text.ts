import gsap from "gsap";

/**
 * Text reveal with clip-path (line by line)
 */
export function revealText(
  element: HTMLElement,
  options: {
    duration?: number;
    stagger?: number;
    y?: number;
    delay?: number;
  } = {}
) {
  const { duration = 1.0, stagger = 0.06, y = 100, delay = 0 } = options;

  // Wrap each line's content
  const lines = element.querySelectorAll<HTMLElement>(".line-inner, [data-line]");

  if (lines.length === 0) {
    // Fallback: animate element directly
    return gsap.fromTo(
      element,
      { opacity: 0, y: 30, clipPath: "inset(100% 0% 0% 0%)" },
      {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration,
        delay,
        ease: "power3.out",
      }
    );
  }

  return gsap.fromTo(
    lines,
    { y, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
    {
      y: 0,
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration,
      ease: "power3.out",
      stagger,
      delay,
    }
  );
}

/**
 * Character stagger reveal
 */
export function revealChars(chars: HTMLElement[], delay = 0) {
  return gsap.fromTo(
    chars,
    { opacity: 0, y: 40, rotationX: -90 },
    {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.03,
      delay,
    }
  );
}

/**
 * Letter spacing expand on reveal
 */
export function revealWithSpacing(element: HTMLElement, delay = 0) {
  return gsap.fromTo(
    element,
    { opacity: 0, letterSpacing: "0.5em" },
    {
      opacity: 1,
      letterSpacing: "0.15em",
      duration: 1.2,
      ease: "power2.out",
      delay,
    }
  );
}
