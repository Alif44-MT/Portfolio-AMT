import { useState } from "react";
import { holdPerf, releasePerf } from "../lib/perf.js";

// Dark / light switch. Choice browser-e (localStorage) thake, na thakle dark.
// localStorage na thakle ba block thakle-o site thik chalbe (try/catch).
const KEY = "theme";

function readTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function writeTheme(next) {
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(KEY, next);
  } catch (e) {
    /* storage nai, shudhu ei page-e thakbe */
  }
}

// Switch click er jaygay theke circle kore pura page badle jay (View Transitions API).
// Support na thakle, ba reduced-motion hole, shudhu instant switch.
function applyTheme(next, origin) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    writeTheme(next);
    return;
  }
  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  holdPerf(1400); // switch-er shomoy WebGL render pause
  const transition = document.startViewTransition(() => writeTheme(next));
  transition.finished.finally(() => releasePerf());
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {});
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readTheme);

  const choose = (next, e) => {
    if (next === theme) return;
    const rect = e.currentTarget.getBoundingClientRect();
    applyTheme(next, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    setTheme(next);
  };

  return (
    <div className="theme-switch" role="radiogroup" aria-label="Colour theme">
      <button
        type="button"
        role="radio"
        aria-checked={theme === "dark"}
        aria-label="Dark mode"
        title="Dark mode"
        onClick={(e) => choose("dark", e)}
      >
        <MoonIcon />
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={theme === "light"}
        aria-label="Light mode"
        title="Light mode"
        onClick={(e) => choose("light", e)}
      >
        <SunIcon />
      </button>
    </div>
  );
}
