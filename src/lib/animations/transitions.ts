import gsap from "gsap";

/**
 * Cinematic vertical wipe transition
 * Covers → reveals new content
 */
export function createWipeTransition(options: {
  color?: string;
  duration?: number;
  onMidpoint?: () => void;
  onComplete?: () => void;
}) {
  const { color = "#0a0000", duration = 1.2, onMidpoint, onComplete } = options;

  const wipe = document.createElement("div");
  wipe.style.cssText = `
    position: fixed;
    inset: 0;
    background: ${color};
    z-index: 9999;
    pointer-events: none;
    transform: scaleY(0);
    transform-origin: bottom;
  `;
  document.body.appendChild(wipe);

  const tl = gsap.timeline({
    onComplete: () => {
      wipe.remove();
      onComplete?.();
    },
  });

  tl.to(wipe, {
    scaleY: 1,
    duration: duration / 2,
    ease: "power3.inOut",
    onComplete: onMidpoint,
  }).to(wipe, {
    scaleY: 0,
    transformOrigin: "top",
    duration: duration / 2,
    ease: "power3.inOut",
  });

  return tl;
}

/**
 * Preloader exit animation
 */
export function createPreloaderExit(
  preloader: HTMLElement,
  onComplete?: () => void
) {
  const tl = gsap.timeline({ onComplete });

  // Split screen — two panels slide apart
  const leftPanel = preloader.querySelector<HTMLElement>(".preloader-left");
  const rightPanel = preloader.querySelector<HTMLElement>(".preloader-right");

  if (leftPanel && rightPanel) {
    tl.to(leftPanel, {
      xPercent: -100,
      duration: 1.2,
      ease: "power3.inOut",
    }).to(
      rightPanel,
      {
        xPercent: 100,
        duration: 1.2,
        ease: "power3.inOut",
      },
      "<"
    );
  } else {
    tl.to(preloader, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
    });
  }

  tl.set(preloader, { display: "none" });

  return tl;
}
