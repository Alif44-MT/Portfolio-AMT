import { useEffect, useRef } from "react";

// Sob piche-r animated background.
// Performance: cursor spotlight ta shudhu transform diye move kore (GPU), ar cursor thamle rAF loop bondho hoye jay.
function Background() {
  const spotRef = useRef(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let raf = 0;

    const apply = () => {
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const tick = () => {
      // Lerp: cursor er pichone smooth ghuray, jhatka nay
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      apply();
      raf = Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    apply();
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg-animated" aria-hidden="true">
      <span className="blob blob-1"></span>
      <span className="blob blob-2"></span>
      <span className="blob blob-3"></span>
      <span className="bg-spot" ref={spotRef}></span>
      <span className="bg-floor"></span>
    </div>
  );
}

export default Background;
