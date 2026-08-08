import gsap from "gsap";

/**
 * Navbar entrance timeline sequence on initial page load
 */
export function animateNavbarEntrance(
  logo: HTMLElement | null,
  links: HTMLElement[] | null,
  sound: HTMLElement | null,
  menu: HTMLElement | null
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    if (logo) gsap.set(logo, { opacity: 1 });
    if (links) gsap.set(links, { opacity: 1 });
    if (sound) gsap.set(sound, { opacity: 1 });
    if (menu) gsap.set(menu, { opacity: 1 });
    return;
  }

  const tl = gsap.timeline({ delay: 0.3 });

  // 300ms: Logo appears
  if (logo) {
    tl.fromTo(
      logo,
      { opacity: 0, x: -15 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
      0.3
    );
  }

  // 500ms: Navigation links appear
  if (links && links.length) {
    tl.fromTo(
      links,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08 },
      0.5
    );
  }

  // 700ms: Sound button appears
  if (sound) {
    tl.fromTo(
      sound,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
      0.7
    );
  }

  // 850ms: Menu button appears
  if (menu) {
    tl.fromTo(
      menu,
      { opacity: 0, x: 15 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
      0.85
    );
  }

  return tl;
}

/**
 * Intelligent scroll hide / show animation
 */
export function animateNavbarScroll(
  navbar: HTMLElement,
  hide: boolean,
  instant = false
) {
  if (instant) {
    gsap.set(navbar, { yPercent: hide ? -100 : 0 });
    return;
  }

  gsap.to(navbar, {
    yPercent: hide ? -100 : 0,
    duration: 0.6,
    ease: "power3.out",
    overwrite: "auto",
  });
}
