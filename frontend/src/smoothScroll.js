import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

// Starts smooth wheel scrolling; returns the function that stops it.
// Visitors who ask for reduced motion keep normal scrolling.
export const startSmoothScroll = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, allowNestedScroll: true });
  return () => {
    lenis.destroy();
    lenis = null;
  };
};

const easeOut = (t) => 1 - (1 - t) ** 4;

const scrollToY = (top) => {
  if (lenis) lenis.scrollTo(top, { duration: 1.2, easing: easeOut });
  else window.scrollTo({ top, behavior: 'auto' });
};

export const scrollToTop = () => scrollToY(0);

// Stops below the fixed navbar.
export const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;
  const navbar = document.querySelector('.navbar');
  const top = section.getBoundingClientRect().top + window.scrollY - (navbar?.offsetHeight ?? 72);
  scrollToY(Math.max(0, top));
};
