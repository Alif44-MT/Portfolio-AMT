import { useEffect, useState } from "react";
import { visibleNavLinks } from "../data.js";
import { getLenis } from "../lib/smoothScroll.js";
import ThemeToggle from "./ThemeToggle.jsx";
const BASE = import.meta.env.BASE_URL;

// Logo click: sobsomoy 1st page (hero) e niye jabe
function goHome(e) {
  e.preventDefault();
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
  if (window.location.hash) history.replaceState(null, "", window.location.pathname);
}

// Logo / nav click er por scroll-er sathe active link o thik thakbe (scroll listener update korbe)

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false); // mobile menu

  useEffect(() => {
    // rAF diye throttle: scroll e protibar layout read kora hoy na, ek frame e max ekbar
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 60);

      // Konta section e ache, shei link ta active hobe
      // offsetTop parent-er sathe mile bhul hoy (dome-zone), tai viewport-er position dekhi
      let current = "";
      document.querySelectorAll("section[id]").forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 120) current = sec.id;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
      {/* href "#home" chilo: Lenis anchors oikhane ekta scroll override kore About-e thamiye dito.
          Tai hash chhara href; goHome ei click-e shudhu top-e niye jay */}
      <a href={BASE} className="nav-brand" aria-label="Home" onClick={goHome}>
        <img src={`${BASE}logo.png`} alt="Alif logo" width="44" height="44" />
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label="Menu"
        onClick={() => setOpen((o) => !o)}
      >
        <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true"></i>
      </button>
      <div className="nav-links" id="site-menu">
        {visibleNavLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={active === link.id ? "nav-link active" : "nav-link"}
            onClick={() => {
              setActive(link.id);
              setOpen(false);
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
      <ThemeToggle />
    </nav>
  );
}

export default Navbar;
