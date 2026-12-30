import { useCallback, useEffect, useRef, useState } from "react";
import swipeHandUrl from "../assets/swipe-hand.png";

// Swipe hint (loop): side-scroll ache emn section screen-e ashle hint 5 bar chole
// (fade-in -> blink -> fade-out, tarpor ektu pause). Section theke bere gele ar abar ashle abar 5 bar shuru hoy.
// User swipe / dot click / slide change korle sathe sathe bondho.
const HINT_SHOW_MS = 4500; // 5 bar blink (0.9s x 5) - CSS-er sathe mil ache
const HINT_FADE_MS = 500;
const HINT_PAUSE_MS = 1500;
const HINT_MAX = 5;
const ENTER_RATIO = 0.4;

// wrapRef: section-er root element. canScroll(): side scroll ache kina.
export function useSwipeHint(wrapRef, { enabled = true, canScroll = () => true } = {}) {
  const [hint, setHint] = useState("idle"); // idle | show | out
  const canScrollRef = useRef(canScroll);
  canScrollRef.current = canScroll;
  const leftRef = useRef(0); // ei entry-te aro koybar dekhano baki
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    if (!enabled) return undefined;
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    let inView = false;

    const later = (fn, ms) => {
      timersRef.current.push(setTimeout(fn, ms));
    };
    const playOnce = () => {
      if (leftRef.current <= 0) {
        setHint("idle");
        return;
      }
      leftRef.current -= 1;
      setHint("show");
      later(() => setHint("out"), HINT_SHOW_MS);
      later(() => {
        setHint("idle");
        later(playOnce, HINT_PAUSE_MS);
      }, HINT_SHOW_MS + HINT_FADE_MS);
    };
    const stop = () => {
      leftRef.current = 0;
      clearTimers();
      setHint("idle");
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= ENTER_RATIO;
        if (visible && !inView) {
          inView = true;
          if (!canScrollRef.current()) return;
          clearTimers();
          leftRef.current = HINT_MAX;
          playOnce();
        } else if (!visible && inView) {
          inView = false;
          stop();
        }
      },
      { threshold: [0, ENTER_RATIO] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [enabled, wrapRef]);

  const dismiss = useCallback(() => {
    leftRef.current = 0;
    clearTimers();
    setHint("idle");
  }, []);

  return { hint, dismiss };
}

export function SwipeHint({ hint }) {
  if (hint === "idle") return null;
  return (
    <div className={`swipe-hint${hint === "out" ? " is-out" : ""}`} aria-hidden="true">
      <span className="swipe-hint-inner">
        <span className="swipe-hint-disc">
          <span className="swipe-hint-glyph" style={{ "--swipe-hand": `url(${swipeHandUrl})` }} />
          <span className="swipe-hint-text">Slide Left</span>
        </span>
      </span>
    </div>
  );
}
