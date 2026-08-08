import gsap from "gsap";

/**
 * Cursor tracking with GSAP quickTo
 */
export function createCursorTracker(
  dot: HTMLElement,
  ring: HTMLElement,
  label: HTMLElement
) {
  const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });
  const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });
  const labelX = gsap.quickTo(label, "x", { duration: 0.5, ease: "power3.out" });
  const labelY = gsap.quickTo(label, "y", { duration: 0.5, ease: "power3.out" });

  return {
    move: (x: number, y: number) => {
      dotX(x);
      dotY(y);
      ringX(x);
      ringY(y);
      labelX(x);
      labelY(y);
    },
    expand: (text?: string) => {
      gsap.to(ring, { scale: 2.5, duration: 0.4, ease: "power2.out" });
      if (text) {
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });
        label.textContent = text;
      }
    },
    contract: () => {
      gsap.to(ring, { scale: 1, duration: 0.4, ease: "power2.out" });
      gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power2.in" });
    },
    hide: () => {
      gsap.to([dot, ring, label], { opacity: 0, duration: 0.3 });
    },
    show: () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    },
  };
}

/**
 * Magnetic element effect
 */
export function createMagneticEffect(
  element: HTMLElement,
  strength: number = 0.3
) {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    gsap.to(element, { x: deltaX, y: deltaY, duration: 0.6, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(element, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
  };

  element.addEventListener("mousemove", handleMouseMove);
  element.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    element.removeEventListener("mousemove", handleMouseMove);
    element.removeEventListener("mouseleave", handleMouseLeave);
  };
}
