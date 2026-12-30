import { useEffect, useRef } from "react";
import * as THREE from "three";

// Device onujayi quality: touch / durbol CPU-te halka, nahole sundor
function pickQuality() {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const weak = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4;
  return touch || weak ? "low" : "high";
}

// Isometric cube-er dheu (wave): cube-gulo othe-poṭe, upor-e purple->cyan alo.
// 1 InstancedMesh + 1 Points = 2 draw call. Screen-er baire thamey jay.
export default function WaveBackground() {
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

    const COLS = high ? 34 : 20;
    const ROWS = high ? 22 : 13;
    const S = 1.0; // cube-er size
    const GAP = 0.12;
    const AMP = high ? 1.8 : 1.5;
    const COUNT = COLS * ROWS;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, high ? 1.5 : 1));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0116, 18, 40);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 16, 30);
    camera.lookAt(0, -1, 0);

    const group = new THREE.Group();
    group.rotation.y = Math.PI / 4; // isometric-er moto
    scene.add(group);

    // Cube: bottom-e origin (upor-e othe)
    const geo = new THREE.BoxGeometry(S - GAP, 1, S - GAP);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    const cubes = new THREE.InstancedMesh(geo, mat, COUNT);
    cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    cubes.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3);
    group.add(cubes);

    // Colour ramp: deep purple -> bright violet -> cyan top
    const cDeep = new THREE.Color("#060e2e");
    const cMid = new THREE.Color("#4d6cff");
    const cTop = new THREE.Color("#9ff0ff");
    const tmp = new THREE.Color();

    // Floating particle
    const DUST = high ? 220 : 110;
    const dustPos = new Float32Array(DUST * 3);
    const dustVel = new Float32Array(DUST);
    for (let i = 0; i < DUST; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 40;
      dustPos[i * 3 + 1] = Math.random() * 12 - 2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 30;
      dustVel[i] = 0.02 + Math.random() * 0.06;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xd8c8ff,
        size: 0.06,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(dust);

    const m4 = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const scl = new THREE.Vector3();
    const quat = new THREE.Quaternion();

    // Ekta frame-e cube-gulor height + colour update
    const update = (t) => {
      let i = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = (c - COLS / 2) * S;
          const z = (r - ROWS / 2) * S;
          // Dui-dik-er wave: dhire-dhire upore-niche
          const w =
            Math.sin(c * 0.32 + t * 1.1) * 0.5 +
            Math.cos(r * 0.4 - t * 0.8) * 0.5 +
            Math.sin((c + r) * 0.18 + t * 0.6) * 0.35;
          const h = Math.max(0.15, (w + 1.2) * AMP * 0.5);

          pos.set(x, 0, z);
          scl.set(1, h, 1);
          m4.compose(pos, quat, scl);
          cubes.setMatrixAt(i, m4);

          // Height onujayi colour
          const k = Math.min(1, (h / (AMP * 1.4)) * 1.15);
          if (k < 0.5) tmp.copy(cDeep).lerp(cMid, k * 2);
          else tmp.copy(cMid).lerp(cTop, (k - 0.5) * 2 * 0.6);
          cubes.setColorAt(i, tmp);
          i++;
        }
      }
      cubes.instanceMatrix.needsUpdate = true;
      cubes.instanceColor.needsUpdate = true;
    };

    // Resize
    const fit = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    fit();
    let running = false;
    const ro = new ResizeObserver(() => {
      fit();
      if (!running) renderer.render(scene, camera);
    });
    ro.observe(host);

    // Pointer parallax
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onPointer = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // Adaptive quality
    const samples = [];
    const adapt = (dt) => {
      samples.push(dt);
      if (samples.length < 90) return;
      const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
      samples.length = 0;
      if (avg > 0.024) {
        if (renderer.getPixelRatio() > 1) renderer.setPixelRatio(1);
        else if (dust.visible) dust.visible = false;
      }
    };

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let visible = true;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;

      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      camera.position.x = cx * 2.2;
      camera.position.y = 16 - cy * 1.5;
      camera.lookAt(0, -1, 0);
      group.rotation.y = Math.PI / 4 + cx * 0.06;

      const sy = Math.min(window.scrollY || 0, 4000);
      group.position.y = -sy * 0.0008;

      update(time);

      const pa = dust.geometry.attributes.position.array;
      for (let i = 0; i < DUST; i++) {
        let y = pa[i * 3 + 1] + dustVel[i] * dt;
        if (y > 10) y = -2;
        pa[i * 3 + 1] = y;
      }
      dust.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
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

    if (reduce) {
      update(0);
      renderer.render(scene, camera);
    } else {
      update(0);
      start();
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      geo.dispose();
      mat.dispose();
      dustGeo.dispose();
      dust.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="dome-sticky" ref={hostRef} aria-hidden="true" />;
}
