import { useCallback, useEffect, useRef, useState } from "react";
import { useSwipeHint, SwipeHint } from "./SwipeHint.jsx";

// Mobile breakpoint: card slider 2-ta item-e-o (desktop e 2-ta static thake)
function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 768px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
}

// 2 ba kom item hole: shob card ekshathe, kono arrow / slide nei.
// 3 ba beshi hole: horizontal slider, sob shomoy. Arrow nei. Cursor drag, trackpad, ba swipe diye scroll hoy.
// Middle-er card clear thake, paasher card halka dim hoy.
export default function CardCarousel({ items, renderItem, className = "" }) {
  // 3 ba tar beshi hole sob sময় slider (1st pic er moto); 2 ba kom hole static row
  const isMobile = useIsMobile();
  const isSlider = items.length >= 3 || (items.length === 2 && isMobile);
  // Load e: 3+ hole 2nd card middle-e; 2 hole 1st card middle-e (2nd card dan-e)
  const startIndex = items.length >= 3 ? 1 : 0;
  const trackRef = useRef(null);
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ down: false, moved: false, startX: 0, startScroll: 0, justDragged: false });
  // Swipe hint: side scroll thakle-i dekhay
  // Mobile-e shudhu Skills page-er hint thakbe; ei carousel-er (Projects/Achievements/Testimonials/Design) hint mobile-e off
  const { hint, dismiss: dismissHint } = useSwipeHint(wrapRef, {
    enabled: isSlider && !isMobile,
    canScroll: () => {
      const t = trackRef.current;
      return !!t && t.scrollWidth > t.clientWidth + 4;
    },
  });

  // Kon card middle-e ache, shetai active
  const nearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    Array.from(track.children).forEach((el, i) => {
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  }, []);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    const el = track?.children[i];
    if (!track || !el) return;
    track.scrollTo({
      left: el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    if (!isSlider) return;
    const track = trackRef.current;
    let raf = 0;
    const update = () => setActive(nearestIndex());
    const onScroll = () => {
      // Card nijer horizontal swipe hole hint bondho
      dismissHint();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    // Load e 2nd card middle-e thake, tai duipashe card-i full dekha jay
    if (track.children.length > startIndex) {
      const el = track.children[startIndex];
      track.scrollLeft = el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2;
    }
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isSlider, nearestIndex, items.length, startIndex, dismissHint]);

  // Mouse drag: cursor diye slide scroll (touch / trackpad native scroll-e chole)
  const onPointerDown = (e) => {
    dismissHint();
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = {
      down: true,
      moved: false,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      justDragged: false,
    };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < 5) return;
      d.moved = true;
      setDragging(true);
    }
    trackRef.current.scrollLeft = d.startScroll - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (!d.moved) return;
    d.justDragged = true;
    setDragging(false);
    // drag sesh hole nearest card-e snap
    requestAnimationFrame(() => goTo(nearestIndex()));
  };
  // Drag korar pore card-e click pore na
  const onClickCapture = (e) => {
    if (drag.current.justDragged) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.justDragged = false;
    }
  };

  if (!isSlider) {
    return (
      <div className={`car-wrap is-static ${className} reveal`}>
        <div className="car-static">
          {items.map((item, i) => (
            <div className="car-item is-center" key={i}>
              {renderItem(item, i)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={`car-wrap is-slider ${className} reveal`}>
      <div
        ref={trackRef}
        className={`car-slider${dragging ? " is-dragging" : ""}`}
        data-lenis-prevent
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={onClickCapture}
      >
        {items.map((item, i) => (
          <div className={`car-item${i === active ? " is-center" : ""}`} key={i}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      <div className="car-dots">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`car-dot${i === active ? " is-active" : ""}`}
            onClick={() => {
              dismissHint();
              goTo(i);
            }}
            aria-label={`Card ${i + 1}`}
          />
        ))}
      </div>

      <SwipeHint hint={hint} />
    </div>
  );
}
