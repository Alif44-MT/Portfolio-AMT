import { useEffect, useRef, useState } from "react";
import { skillIcons, skillGroups, skillMedia, technicalSkills, professionalSkills } from "../data.js";
import TiltCard from "./TiltCard.jsx";
import { useSwipeHint, SwipeHint } from "./SwipeHint.jsx";

// Icon load na hole first letter dekhabe
function SkillIcon({ icon }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`skill-icon-item${icon.tile ? ` tile-${icon.tile}` : ""}`} title={icon.label}>
      {failed ? (
        <span style={{ fontSize: "1.8rem", color: "#8a9bff" }}>{icon.label[0]}</span>
      ) : (
        <img
          src={icon.src}
          alt={icon.label}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

// Ekta skill card: tag-er upor cursor nile card-er pichone oi tech-er chobi/icon fade-in hoy
function SkillBox({ group }) {
  const [hover, setHover] = useState({ name: null, on: false });
  const media = hover.name ? skillMedia[hover.name] : null;

  return (
    <TiltCard className="skill-box" max={8}>
      <div className={`skill-box-bg${hover.on && media ? " is-on" : ""}`} aria-hidden="true">
        {media && (
          <div key={hover.name} className="skill-box-media">
            {media.src && (
              <img
                src={media.src}
                alt=""
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
            {media.icon && <i className={media.icon} style={{ color: media.glow }}></i>}
          </div>
        )}
      </div>

      <div className="skill-box-content">
        <h3>{group.title}</h3>
        <div className="skill-tags">
          {group.items.map((item) => (
            <span
              className="tag"
              key={item}
              onMouseEnter={() => setHover({ name: item, on: true })}
              onMouseLeave={() => setHover((h) => ({ ...h, on: false }))}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

// Chevron icon (inline SVG, kono library lage na)
// Slide 2: Technical Skills — animated bars
function TechBars({ active }) {
  return (
    <div className="tech-panel">
      <h3 className="panel-title">Technical Skills</h3>
      <div className="bar-list">
        {technicalSkills.map((s, i) => {
          const m = skillMedia[s.name] || {};
          return (
            <div className="bar-row" key={s.name} style={{ "--d": `${0.2 + i * 0.12}s` }}>
              <div className="bar-head">
                <span className="bar-name">
                  {m.src && <img src={m.src} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />}
                  {s.name}
                </span>
                <span className="bar-val">{active ? s.value : 0}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: active ? `${s.value}%` : "0%", "--glow": m.glow || "#8a9bff" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Slide 3: Professional Skills — animated rings
function RingStats({ active }) {
  const R = 46;
  const C = 2 * Math.PI * R;
  return (
    <div className="ring-panel">
      <h3 className="panel-title">Professional Skills</h3>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a45b8" />
            <stop offset="100%" stopColor="#c5cff0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="ring-grid">
        {professionalSkills.map((s, i) => (
          <div className="ring-item" key={s.name} style={{ "--d": `${0.25 + i * 0.15}s` }}>
            <div className="ring-wrap">
              <svg viewBox="0 0 120 120" className="ring-svg">
                <circle cx="60" cy="60" r={R} className="ring-bg" />
                <circle
                  cx="60"
                  cy="60"
                  r={R}
                  className="ring-fg"
                  strokeDasharray={C}
                  strokeDashoffset={active ? C * (1 - s.value / 100) : C}
                />
              </svg>
              <span className="ring-val">{active ? s.value : 0}%</span>
            </div>
            <span className="ring-name">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Carousel: 3 slide, dots, swipe / cursor drag diye slide, loop (arrow nei)
function SkillsCarousel() {
  const SLIDES = 3;
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const wheelAt = useRef(0);
  const wrapRef = useRef(null);
  // Swipe hint: 3 slide ache, tai side scroll ache dhore nei
  const { hint, dismiss: dismissHint } = useSwipeHint(wrapRef, { enabled: true });

  const go = (to) => setIndex(((to % SLIDES) + SLIDES) % SLIDES);
  // Slide change (swipe / dot / wheel) hole hint bondho
  useEffect(() => {
    dismissHint();
  }, [index, dismissHint]);

  // Puro width er upore drag / horizontal scroll kaj korbe (side-er faka jaygayo)
  const onWheel = (e) => {
    const raw = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if (Math.abs(raw) < 12) return;
    const now = Date.now();
    if (now - wheelAt.current < 600) return;
    wheelAt.current = now;
    setIndex((i) => (raw > 0 ? (i + 1) % SLIDES : (i - 1 + SLIDES) % SLIDES));
  };

  return (
    <div
      ref={wrapRef}
      className="skills-carousel reveal"
      onPointerDown={(e) => {
        if (e.button === 0) start.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (start.current == null) return;
        const dx = e.clientX - start.current;
        start.current = null;
        if (dx > 50) setIndex((i) => (i - 1 + SLIDES) % SLIDES);
        else if (dx < -50) setIndex((i) => (i + 1) % SLIDES);
      }}
      onPointerCancel={() => (start.current = null)}
      onPointerLeave={() => (start.current = null)}
      onWheel={onWheel}
    >
      <div className="car-viewport">
        <div className="car-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          <div className="sk-slide">
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <SkillBox key={group.title} group={group} />
              ))}
            </div>
          </div>
          <div className="sk-slide">
            <TechBars active={index === 1} />
          </div>
          <div className="sk-slide">
            <RingStats active={index === 2} />
          </div>
        </div>
      </div>

      <div className="car-dots">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            type="button"
            className={`car-dot${i === index ? " is-active" : ""}`}
            onClick={() => {
              dismissHint();
              go(i);
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <SwipeHint hint={hint} />
    </div>
  );
}

function Skills() {
  // Seamless loop er jonyo duplicate kora
  const track = [...skillIcons, ...skillIcons];

  return (
    <section className="skills section-gap" id="skills">
      <div className="sec-head"><span className="sec-eyebrow">03 · Toolkit</span><h2 className="sec-title">Skills</h2></div>

      <div className="skills-icons-track reveal">
        <div className="skills-icons-inner">
          {track.map((icon, i) => (
            <SkillIcon key={`${icon.label}-${i}`} icon={icon} />
          ))}
        </div>
      </div>

      <SkillsCarousel />
    </section>
  );
}

export default Skills;
