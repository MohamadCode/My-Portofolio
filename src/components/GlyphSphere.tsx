"use client";

import { useEffect, useRef } from "react";

// A slowly turning sphere of characters: Arabic letters mixed with
// Latin and code symbols. Every so often a few glyphs swap script,
// a quiet nod to "AI that speaks Arabic". Pointer tilts the sphere.
// Hovering over it pushes the glyphs away from the cursor and lights
// them up, and moving across it spins the sphere in that direction.
// With reduced motion it stays still until you point at it.
const ARABIC = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("");
const LATIN = "abcdefghijklmnopqrstuvwxyz{}<>/=;01".split("");

type P = { x: number; y: number; z: number; g: string; ar: boolean; hot: number };

export function GlyphSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const N = small ? 340 : 620;

    // Fibonacci sphere for an even spread
    const pts: P[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const ar = Math.random() < 0.5;
      pts.push({
        x: Math.cos(t) * r,
        y,
        z: Math.sin(t) * r,
        ar,
        g: ar ? ARABIC[(Math.random() * ARABIC.length) | 0] : LATIN[(Math.random() * LATIN.length) | 0],
        hot: 0,
      });
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rotY = 0;
    let tiltX = -0.25;
    let targetTiltX = -0.25;
    let targetTiltY = 0;
    let tiltY = 0;
    // Pointer in canvas space, whether it is over the sphere, and the
    // spin it has picked up from being swept across.
    let mx = -9999;
    let my = -9999;
    let over = false;
    let hover = 0; // eased 0..1
    let spin = 0; // extra radians per second around Y
    let lift = 0; // extra radians per second around X
    let tiltOff = 0;
    let lastX = 0;
    let lastY = 0;
    let haveLast = false;
    const onMove = (e: PointerEvent) => {
      if (!reduced) {
        targetTiltY = (e.clientX / window.innerWidth - 0.5) * 0.9;
        targetTiltX = -0.25 + (e.clientY / window.innerHeight - 0.5) * 0.6;
      }

      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      const R = Math.min(rect.width, rect.height) * 0.42;
      over = Math.hypot(mx - rect.width / 2, my - rect.height / 2) < R * 1.1;

      if (haveLast && over) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        spin = Math.max(-6, Math.min(6, spin + dx * 0.012));
        lift = Math.max(-3, Math.min(3, lift + dy * 0.006));
      }
      lastX = e.clientX;
      lastY = e.clientY;
      haveLast = true;
      if (over) start();
    };
    const onLeave = () => {
      over = false;
      haveLast = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    // Canvas can't resolve CSS variables in ctx.font, so read the real
    // family names once.
    const cs = getComputedStyle(document.documentElement);
    const arabicFamily = cs.getPropertyValue("--font-plex-arabic").trim() || "sans-serif";
    const monoFamily = cs.getPropertyValue("--font-jetbrains").trim() || "monospace";

    // Glyph colours follow the theme.
    let glyphRgb = "242 241 238";
    let hotRgb = "242 181 68";
    const readColors = () => {
      const st = getComputedStyle(document.documentElement);
      glyphRgb = st.getPropertyValue("--glyph-rgb").trim() || glyphRgb;
      hotRgb = st.getPropertyValue("--glyph-hot-rgb").trim() || hotRgb;
      if (reduced) start();
    };
    const themeObs = new MutationObserver(readColors);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let raf = 0;
    let running = false;
    let visible = true;
    let last = performance.now();
    let swapClock = 0;

    const draw = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      // Sweeping across the sphere throws it into a spin that slowly
      // settles back to the idle turn.
      const settle = Math.exp(-dt * (reduced ? 3 : 1.6));
      spin *= settle;
      lift *= settle;
      rotY += dt * ((reduced ? 0 : 0.12) + spin);
      tiltOff = Math.max(-0.9, Math.min(0.9, (tiltOff + lift * dt) * Math.exp(-dt * 0.8)));
      hover += ((over ? 1 : 0) - hover) * Math.min(1, dt * 6);
      tiltX += (targetTiltX + tiltOff - tiltX) * 0.04;
      tiltY += (targetTiltY - tiltY) * 0.04;

      swapClock += dt;
      if (!reduced && swapClock > 0.12) {
        swapClock = 0;
        for (let k = 0; k < 3; k++) {
          const p = pts[(Math.random() * N) | 0];
          p.ar = !p.ar;
          p.g = p.ar ? ARABIC[(Math.random() * ARABIC.length) | 0] : LATIN[(Math.random() * LATIN.length) | 0];
          p.hot = 1;
        }
      }

      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.42 * (1 + hover * 0.04);
      const reach = Math.min(w, h) * 0.22; // radius of the cursor's push
      const cx = w / 2;
      const cy = h / 2;
      const ry = rotY + tiltY;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 back, 1 front
        const persp = 0.75 + depth * 0.45;
        let sx = cx + x1 * R * persp;
        let sy = cy + y2 * R * persp;
        let size = (7 + depth * 9) * (small ? 0.85 : 1);

        // Front glyphs near the cursor are pushed outward and glow.
        let near = 0;
        if (hover > 0.01 && depth > 0.35) {
          const ddx = sx - mx;
          const ddy = sy - my;
          const d = Math.hypot(ddx, ddy);
          if (d < reach) {
            near = (1 - d / reach) ** 2 * hover * depth;
            const push = near * reach * 0.45;
            const inv = d > 0.5 ? 1 / d : 0;
            sx += ddx * inv * push;
            sy += ddy * inv * push;
            size *= 1 + near * 0.7;
          }
        }

        if (p.hot > 0) p.hot = Math.max(0, p.hot - dt * 0.9);
        const a = 0.08 + depth * 0.62;
        const heat = Math.max(p.hot, near * 1.4);
        if (heat > 0.02) {
          ctx.fillStyle = `rgb(${hotRgb} / ${Math.min(1, a + heat * 0.5)})`;
        } else {
          ctx.fillStyle = `rgb(${glyphRgb} / ${a * 0.75})`;
        }
        ctx.font = `${p.ar ? 500 : 400} ${size.toFixed(1)}px ${p.ar ? arabicFamily : monoFamily}`;
        ctx.fillText(p.g, sx, sy);
      }

      // With reduced motion, stop drawing once the sphere has settled.
      const busy = !reduced || over || hover > 0.005 || Math.abs(spin) > 0.002 || Math.abs(tiltOff) > 0.002 || Math.abs(targetTiltX + tiltOff - tiltX) > 0.002;
      if (visible && !document.hidden && busy) raf = requestAnimationFrame(draw);
      else running = false;
    };

    function start() {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
      } else start();
    };
    document.addEventListener("visibilitychange", onVis);

    readColors();
    start();

    return () => {
      themeObs.disconnect();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} />;
}
