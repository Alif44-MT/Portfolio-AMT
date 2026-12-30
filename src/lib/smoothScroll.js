import Lenis from "lenis";

// Lenis smooth scroll: mouse wheel / trackpad e inertia, ar #section link e o smooth.
// Reduced-motion setting thakle skip kora hoy (native scroll thakbe).
// Lenis on/off. Laggy lagle false kore dile native scroll e fallback korbe.
export const ENABLE_LENIS = true;

let instance = null;

export function getLenis() {
  return instance;
}

export function startSmoothScroll() {
  if (!ENABLE_LENIS || instance) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  instance = new Lenis({
    lerp: 0.1, // chhoto mane beshi gorano / soft feel
    smoothWheel: true,
    anchors: true, // <a href="#projects"> click-o smooth
  });

  let raf = 0;
  const loop = (time) => {
    instance.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    instance.destroy();
    instance = null;
  };
}
