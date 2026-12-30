import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BASE, roles, socialLinks, heroIntro } from "../data.js";

// ---------- Intro animation (page load / refresh) ----------
// Sequence:
//  1. wait   : font + photo load hoy, kichu dekhay na
//  2. zoom   : pura hero samner dike boro hoye dhire dhire fade hoy (smooth)
//  3. hide   : content lukiye jay
//  4. reveal : "Hi, I'm" -> naam (outline) -> role/text/buttons -> photo (niche theke uthe) -> social
const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  visible: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const containerLate = {
  hidden: {},
  visible: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.45 } },
};
const fadeIn = {
  hidden: { opacity: 0, transition: { duration: 0 } },
  visible: { opacity: 1, transition: { duration: 0 } },
  show: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};
const nameIn = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
  show: { opacity: 1, y: 0, transition: { duration: 1.0, ease: EASE, delay: 0.1 } },
};
const photoRise = {
  hidden: { opacity: 0, y: 120, scale: 0.7, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: EASE, delay: 0.8 } },
};
const socialIn = {
  hidden: { opacity: 0, x: 24, transition: { duration: 0 } },
  visible: { opacity: 1, x: 0, transition: { duration: 0 } },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut", delay: 1.3 } },
};
// Pura hero group: samner dike boro hoye fade (zoom)
const heroZoom = {
  rest: { scale: 1, opacity: 1, transition: { duration: 0 } },
  zoom: { scale: 2.4, opacity: 0, transition: { duration: 1.1, ease: [0.45, 0, 0.25, 1] } },
};

// Font + photo ready na hoa porjonto reveal hobe na. Max 1.5s wait kore.
function useAssetsReady(photoSrc, timeout = 1500) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const finish = () => alive && setReady(true);
    const timer = setTimeout(finish, timeout);

    const img = new Image();
    img.src = photoSrc;
    const photo = img.decode
      ? img.decode().catch(() => {})
      : new Promise((res) => {
          img.onload = img.onerror = res;
        });

    const fonts = document.fonts
      ? Promise.all(
          ["400", "500", "600", "800"].map((w) => document.fonts.load(`${w} 1em Poppins`))
        ).catch(() => {})
      : Promise.resolve();

    Promise.all([photo, fonts]).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(finish));
    });

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [photoSrc, timeout]);

  return ready;
}

// Typewriter: shudhu eta re-render hoy
function Typewriter({ active }) {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!active) return;
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && text === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      }, 400);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            isDeleting
              ? current.substring(0, text.length - 1)
              : current.substring(0, text.length + 1)
          ),
        isDeleting ? 55 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [active, text, isDeleting, roleIndex]);

  return (
    <>
      <span className="hx-typed">{text}</span>
      <span className="hx-cursor">|</span>
    </>
  );
}

function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const [hideScroll, setHideScroll] = useState(false);
  const [phase, setPhase] = useState("wait"); // wait -> zoom -> hide -> reveal
  const ready = useAssetsReady(`${BASE}me_cutout.webp`);

  // Mount-er shathe-i zoom shuru
  useEffect(() => {
    if (phase === "wait") setPhase("zoom");
  }, [phase]);

  // Zoom sheshe hide, asset ready hole reveal (smooth gap)
  useEffect(() => {
    if (phase !== "hide" || !ready) return;
    const t = setTimeout(() => setPhase("reveal"), 120);
    return () => clearTimeout(t);
  }, [phase, ready]);

  const onHeroAnimDone = () => setPhase((p) => (p === "zoom" ? "hide" : p));

  const childState = { wait: "hidden", zoom: "visible", hide: "hidden", reveal: "show" }[phase];
  const innerState = phase === "zoom" ? "zoom" : "rest";

  const maxScale = typeof window !== "undefined" && window.innerWidth < 900 ? 2 : 2.4;
  const zoomVariants = { ...heroZoom, zoom: { ...heroZoom.zoom, scale: maxScale } };

  // Scroll korle scroll-down hide
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 120;
      setHideScroll(past);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="hx-stack-wrap">
      <section className="hx-hero" id="home">
        <motion.div
          className="hx-inner"
          variants={zoomVariants}
          initial="rest"
          animate={innerState}
          onAnimationComplete={onHeroAnimDone}
        >
          {/* Upor-bam: welcome badge (green online dot) */}
          <motion.div className="hx-top" variants={container} initial="hidden" animate={childState}>
            <motion.span className="hx-tag" variants={fadeIn}>
              <span className="hx-dot" aria-hidden="true"></span>
              Welcome to my portfolio
            </motion.span>
          </motion.div>

          {/* Naam block: "Hi, I'm" naam-er shuru-r x-e thakbe, tarpor boro naam */}
          <div className="hx-name-wrap">
            <motion.div className="hx-name-block" variants={nameIn} initial="hidden" animate={childState}>
              <motion.p className="hx-greet" variants={fadeIn}>Hi, I'm</motion.p>
              <h1 className="hx-name">
                <span className="hx-name-outline">Alif</span>{" "}
                <span className="hx-name-solid">Mahmud Talha</span>
              </h1>
            </motion.div>
          </div>

          {/* Bam-niche: role, paragraph, buttons */}
          <motion.div className="hx-left" variants={containerLate} initial="hidden" animate={childState}>
            <motion.p className="hx-role" variants={fadeIn}>
              I am a <Typewriter active={phase === "reveal"} />
            </motion.p>
            <motion.p className="hx-text" variants={fadeIn}>{heroIntro}</motion.p>
            <motion.div className="hx-actions" variants={fadeIn}>
              <a href="#projects" className="hx-btn hx-btn-primary">
                View my work <i className="fa-solid fa-arrow-right"></i>
              </a>
              <a
                href={`${BASE}My_CV.pdf`}
                download="Alif_Mahmud_Talha_CV.pdf"
                className="hx-btn hx-btn-ghost"
              >
                <i className="fa-solid fa-file-arrow-down"></i> Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Photo: naam-er samne, niche theke uthe ashe */}
          <motion.div className="hx-right" variants={photoRise} initial="hidden" animate={childState}>
            <div className="hx-deco"></div>
            <div className="hx-photo">
              {!imgFailed && (
                <img
                  src={`${BASE}me_cutout.webp`}
                  alt="Alif Mahmud Talha"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
          </motion.div>

          {/* Dan-niche: social, icon + naam, niche niche */}
          <motion.div className="hx-social" variants={socialIn} initial="hidden" animate={childState}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hx-social-pill" aria-label={s.label}>
                <span className="hx-social-icon">
                  <i className={s.icon}></i>
                </span>
                <span>{s.label}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Down: reveal-er por sobsomoy thakbe, CSS diye infinite fade in/out */}
        <motion.a
          href="#about"
          className={`hx-scroll${hideScroll ? " is-hidden" : ""}`}
          aria-label="Scroll down to About"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "reveal" && !hideScroll ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hx-scroll-inner hx-scroll-loop">
            <span className="hx-mouse">
              <span className="hx-wheel"></span>
            </span>
            <span className="hx-scroll-text">Scroll Down</span>
          </span>
        </motion.a>
      </section>
    </div>
  );
}

export default Hero;
