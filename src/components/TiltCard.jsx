import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

// 3D tilt card: cursor jodike jabe card sedike hele porbe + halka glare + smooth lift.
// Use: <TiltCard className="project-card" max={8}>...</TiltCard>
//   max  = maximum tilt angle (deg). Boro card e kom dao (2-4), choto card e beshi (6-10).
//   lift = hover e koto px upore uthbe (button er moto halka).
//
// Smooth rakhar jonyo:
//  - shob kichu spring (overshoot nai, damping beshi), transform/opacity shara kichu animate hoy na
//  - card er rect hover shuru hoyar somoy ekbar mapa hoy (tilt hoye gele rect bodle jay, tai live mapa hoy na)
//  - glare ta ekta composited layer, shudhu transform diye cursor er pichone ghure (repaint nai)
const TILT_SPRING = { stiffness: 140, damping: 22, mass: 0.6 };
const LIFT_SPRING = { stiffness: 170, damping: 26, mass: 0.6 };
const GLARE_SIZE = 360;

function TiltCard({ as = "div", className = "", max = 8, lift = 6, glare = true, children, ...rest }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const ref = useRef(null);
  const box = useRef({ left: 0, top: 0, w: 1, h: 1, sx: 0, sy: 0 });
  const hovering = useRef(false);

  // cursor position inside card (0..1)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, TILT_SPRING);
  const sy = useSpring(py, TILT_SPRING);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);

  const y = useSpring(0, LIFT_SPRING);

  // glare = ekta boro soft gradient, card er bhitore cursor er pichone ghure
  const gx = useSpring(useMotionValue(0), { stiffness: 160, damping: 24, mass: 0.5 });
  const gy = useSpring(useMotionValue(0), { stiffness: 160, damping: 24, mass: 0.5 });
  const glareOpacity = useSpring(0, { stiffness: 120, damping: 24 });
  const gxT = useTransform(gx, (v) => v - GLARE_SIZE / 2);
  const gyT = useTransform(gy, (v) => v - GLARE_SIZE / 2);

  const measure = () => {
    const r = ref.current.getBoundingClientRect();
    box.current = { left: r.left, top: r.top, w: r.width, h: r.height, sx: window.scrollX, sy: window.scrollY };
  };

  // hover cholar somoy scroll korle rect thik rakhte
  useEffect(() => {
    const onScroll = () => {
      if (!hovering.current) return;
      const b = box.current;
      b.left -= window.scrollX - b.sx;
      b.top -= window.scrollY - b.sy;
      b.sx = window.scrollX;
      b.sy = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onEnter = (e) => {
    if (reduce || e.pointerType === "touch") return;
    hovering.current = true;
    measure();
    y.set(-lift);
    glareOpacity.set(1);
  };
  const onMove = (e) => {
    if (!hovering.current) return;
    const b = box.current;
    const x = e.clientX - b.left;
    const yy = e.clientY - b.top;
    px.set(Math.min(1, Math.max(0, x / b.w)));
    py.set(Math.min(1, Math.max(0, yy / b.h)));
    gx.set(x);
    gy.set(yy);
  };
  const onLeave = () => {
    hovering.current = false;
    px.set(0.5);
    py.set(0.5);
    y.set(0);
    glareOpacity.set(0);
  };

  return (
    <Comp
      ref={ref}
      className={`tilt-card ${className}`}
      style={reduce ? undefined : { rotateX, rotateY, y, transformPerspective: 1000 }}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
      {glare && !reduce && (
        <span className="tilt-glare-clip" aria-hidden="true">
          <motion.span className="tilt-glare" style={{ x: gxT, y: gyT, opacity: glareOpacity }} />
        </span>
      )}
    </Comp>
  );
}

export default TiltCard;
