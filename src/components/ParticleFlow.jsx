import { useEffect, useRef } from "react";
import * as THREE from "three";
import { perf } from "../lib/perf.js";

// Scroll-driven particle morph: Experience -> Contact. Shape gulo GPU-te morph hoy.
// Shape order: 0 = flow stream, 1 = lissajous loops, 2 = ring lattice, 3 = soft cloud
const SECTION_SHAPES = {
  experience: 0,
  skills: 1,
  projects: 2,
  design: 3,
  achievements: 1,
  testimonials: 3,
  contact: 2,
};
const SECTION_ORDER = ["experience", "skills", "projects", "design", "achievements", "testimonials", "contact"];

function pickQuality() {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const weak = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4;
  return touch || weak ? "low" : "high";
}

// Seeded random (stable shape every load)
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function gauss(r) {
  return Math.sqrt(-2 * Math.log(Math.max(r(), 1e-6))) * Math.cos(2 * Math.PI * r());
}

// Ekta shape-er positions (N x 3)
function buildShape(kind, N) {
  const out = new Float32Array(N * 3);
  const r = rng(1337 + kind * 97);
  for (let i = 0; i < N; i++) {
    let x = 0, y = 0, z = 0;
    if (kind === 0) {
      // Flow stream: video-r moto, screen jure tirchho (upor-dan theke niche-bam) sroter dhara
      const t = r();
      x = -9.5 + 19 * t;
      const center = Math.sin(x * 0.45 + 0.4) * 1.5 + Math.sin(x * 0.17) * 0.6 + x * 0.22;
      const thick = 0.35 + 0.7 * Math.abs(Math.sin(x * 0.25 + 1.2));
      y = center + gauss(r) * thick * 0.55;
      z = (r() - 0.5) * 2.4;
    } else if (kind === 1) {
      // 3D loops: video-r moto ghurano, pechano 3D jal (Lissajous knot)
      const k = Math.floor(r() * 5);
      const t = r() * Math.PI * 2;
      const d = k * 0.35;
      x = 6.2 * Math.sin(2 * t + d) * (0.94 + 0.04 * k);
      y = 3.0 * Math.sin(3 * t + d * 0.5);
      z = 2.6 * Math.cos(5 * t + d);
      x += gauss(r) * 0.08;
      y += gauss(r) * 0.08;
      z += gauss(r) * 0.08;
    } else if (kind === 2) {
      // Ring lattice: ghono-dhomkano ellipse-gulo
      const ring = Math.floor(r() * 9);
      const R = 0.5 + ring * 0.32;
      const th = r() * Math.PI * 2;
      x = Math.cos(th) * R * 1.9;
      y = Math.sin(th) * R * 0.95;
      x += gauss(r) * 0.05;
      y += gauss(r) * 0.05;
      z = Math.sin(th * 3 + ring) * 0.35;
    } else {
      // Ring shell: video-r intro-er moto ghono ring / orb
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      const R = 3.1 + gauss(r) * 0.35;
      x = R * Math.sin(ph) * Math.cos(th) * 1.25;
      y = R * Math.sin(ph) * Math.sin(th) * 0.95;
      z = R * Math.cos(ph) * 0.6;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

export default function ParticleFlow() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "default" });
    } catch (e) {
      return;
    }

    const quality = pickQuality();
    const high = quality === "high";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = high ? 22000 : 8000;

    // Dark palette (light palette applyTheme-e hobe)
    const DARK_ACCENT = "#8a9bff";

    // Pixel ratio: phone-e 2x porjonto (clear dekhay). Choto phone-e-o blur hoy na.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const CAM_Z = 12;
    camera.position.set(0, 0, CAM_Z);

    // Shapes (4 ta, prottek-ta N x 3)
    const shapes = [0, 1, 2, 3].map((k) => buildShape(k, N));
    const geo = new THREE.BufferGeometry();
    const dummy = new Float32Array(N * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(dummy, 3));
    geo.setAttribute("aP0", new THREE.BufferAttribute(shapes[0], 3));
    geo.setAttribute("aP1", new THREE.BufferAttribute(shapes[1], 3));
    geo.setAttribute("aP2", new THREE.BufferAttribute(shapes[2], 3));
    geo.setAttribute("aP3", new THREE.BufferAttribute(shapes[3], 3));

    const rnd = new Float32Array(N * 4);
    const rr = rng(4242);
    for (let i = 0; i < N * 4; i++) rnd[i] = rr();
    geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 4));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFrom: { value: 0 },
        uTo: { value: 0 },
        uMorph: { value: 0 },
        uMouse: { value: new THREE.Vector2(999, 999) },
        uPR: { value: renderer.getPixelRatio() },
        uSize: { value: high ? 4.2 : 3.6 },
        uScale: { value: 1 },
        uAccent: { value: new THREE.Vector3() },
        uInk: { value: new THREE.Vector3() },
        uAlpha: { value: 1 },
        uMotion: { value: reduce ? 0 : 1 },
      },
      vertexShader: `
        attribute vec3 aP0; attribute vec3 aP1; attribute vec3 aP2; attribute vec3 aP3;
        attribute vec4 aRand;
        uniform float uTime, uFrom, uTo, uMorph, uPR, uSize, uScale, uMotion;
        uniform vec2 uMouse;
        varying float vAcc; varying float vAlpha;
        vec3 pick(float k){
          if (k < 0.5) return aP0;
          if (k < 1.5) return aP1;
          if (k < 2.5) return aP2;
          return aP3;
        }
        void main(){
          vec3 a = pick(uFrom);
          vec3 b = pick(uTo);
          float m = smoothstep(0.0, 1.0, uMorph);
          vec3 p = mix(a, b, m) * uScale;

          // Organic motion (sin-based noise)
          float t = uTime * 0.6;
          vec3 drift = vec3(
            sin(t + aRand.x * 6.2831 + p.y * 0.6),
            cos(t * 0.9 + aRand.y * 6.2831 + p.x * 0.5),
            sin(t * 0.7 + aRand.z * 6.2831)
          );
          p += drift * 0.16 * uMotion;

          // Flowing wave (dhara-r moto dhheu)
          p.y += sin(p.x * 0.7 - uTime * 1.5 + aRand.x * 2.0) * 0.22 * uMotion;

          // Dhire ghurano (loops / ring)
          // Ektu dule dule ghuray (poro-puri ghurey na), tai stream beshir bhag horizontal thake
          float ang = sin(uTime * 0.09) * 0.4 * uMotion;
          float ca = cos(ang), sa = sin(ang);
          p.xy = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y);

          // Cursor repulsion (wider, soft)
          vec2 d = p.xy - uMouse;
          float dist = length(d);
          float push = exp(-dist * dist * 0.7) * 0.9;
          p.xy += normalize(d + vec2(1e-4)) * push * uMotion;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float depth = clamp(-mv.z, 1.0, 30.0);
          gl_PointSize = uSize * uPR * (0.55 + aRand.x * 0.9) * (14.0 / depth);
          vAcc = step(0.955, aRand.w);
          vAlpha = (0.35 + 0.65 * aRand.y) * clamp(1.6 - push, 0.45, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uAccent, uInk;
        uniform float uAlpha;
        varying float vAcc; varying float vAlpha;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.0, d);
          vec3 col = mix(uInk, uAccent * 1.15, vAcc);
          gl_FragColor = vec4(col, a * vAlpha * uAlpha);
        }`,
      transparent: true,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Theme onujayi colour: dark e ice-white/accent, light e clean indigo-navy.
    // Toggle korle MutationObserver diye live update hoy.
    const applyTheme = () => {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      const ink = new THREE.Color(light ? "#2a3c93" : "#edf1fc");
      const acc = new THREE.Color(light ? "#5a6fe3" : DARK_ACCENT);
      mat.uniforms.uInk.value.set(ink.r, ink.g, ink.b);
      mat.uniforms.uAccent.value.set(acc.r, acc.g, acc.b);
      mat.uniforms.uAlpha.value = light ? 0.85 : 1;
    };
    applyTheme();
    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Section tops cache (zone-er bhetor)
    const zone = host.closest(".dome-zone");
    let tops = [];
    const measure = () => {
      tops = SECTION_ORDER.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };

    // Resize
    const fit = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Choto screen-e shape-tu komay
      mat.uniforms.uScale.value = Math.min(1.2, camera.aspect / 1.35);
      measure();
    };
    fit();
    const ro = new ResizeObserver(() => {
      fit();
      if (!running) render(0);
    });
    ro.observe(host);
    window.addEventListener("resize", measure);

    // Mouse (NDC -> plane approx)
    const mouse = new THREE.Vector2(999, 999);
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAM_Z;
      mouse.set(nx * halfH * camera.aspect, ny * halfH);
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    // Scroll -> section index + morph
    let curFrom = 0;
    let curTo = 0;
    let curMorph = 0;
    const updateMorph = () => {
      const centre = window.scrollY + window.innerHeight * 0.55;
      let idx = 0;
      for (let i = 0; i < tops.length; i++) if (centre >= tops[i]) idx = i;
      const next = Math.min(idx + 1, tops.length - 1);
      const span = Math.max(1, (tops[next] || 0) - (tops[idx] || 0));
      const f = Math.min(1, Math.max(0, (centre - (tops[idx] || 0)) / span));
      const fromK = SECTION_SHAPES[SECTION_ORDER[idx]];
      const toK = SECTION_SHAPES[SECTION_ORDER[next]];
      // Ek section-e thaka (hold), sheshe morph
      let m = next === idx ? 0 : Math.min(1, Math.max(0, (f - 0.5) / 0.5));
      m = m * m * m * (m * (m * 6 - 15) + 10); // smootherstep: morph soft
      curFrom = fromK;
      curTo = toK;
      curMorph = m;
      mat.uniforms.uFrom.value = curFrom;
      mat.uniforms.uTo.value = curTo;
      mat.uniforms.uMorph.value = curMorph;
    };

    // Adaptive: frame slow hole particle sonkha kome jabe
    let drawN = N;
    const samples = [];
    const adapt = (dt) => {
      samples.push(dt);
      if (samples.length < 90) return;
      const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
      samples.length = 0;
      if (avg > 0.024) {
        if (renderer.getPixelRatio() > 1.5) renderer.setPixelRatio(1.5);
        else if (drawN > N * 0.5) {
          drawN = Math.round(drawN * 0.75);
          geo.setDrawRange(0, drawN);
        }
      }
    };

    let time = 0;
    const render = (dt) => {
      time += dt;
      mat.uniforms.uTime.value = time;
      mat.uniforms.uMouse.value.lerp(mouse, 0.2);
      updateMorph();
      renderer.render(scene, camera);
    };

    let running = false;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let half = false;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Theme switch-er shomoy render pause; scroll-er shomoy half-rate
      if (perf.busy) return;
      if (perf.scrolling) {
        half = !half;
        if (half) return;
        render(dt);
        return; // scroll-er shomoy adapt() kore na (dt ulte jay)
      }
      render(dt);
      adapt(dt);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    if (reduce) render(0);
    else start();

    return () => {
      stop();
      io.disconnect();
      themeObs.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="ripple-sticky" ref={hostRef} aria-hidden="true" />;
}
