"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/content/profile";

// The main tools, set around a turning cylinder. Scrolling spins it
// faster; hovering stops it.
const ITEMS = [...profile.headlineStack, "Claude API", "Tailwind CSS", "Flask", "SQLite"];

export function StackDrum() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ring.current) return;
      const spin = gsap.to(ring.current, { rotationY: "-=360", duration: 36, ease: "none", repeat: -1 });

      let boost = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          boost = 1 + Math.min(6, Math.abs(self.getVelocity()) / 300);
          gsap.to(spin, { timeScale: boost, duration: 0.2, overwrite: true });
          gsap.to(spin, { timeScale: 1, duration: 1.2, delay: 0.2, ease: "power2.out" });
        },
      });

      const el = root.current!;
      const stop = () => gsap.to(spin, { timeScale: 0, duration: 0.6, overwrite: true });
      const go = () => gsap.to(spin, { timeScale: 1, duration: 0.8, overwrite: true });
      el.addEventListener("pointerenter", stop);
      el.addEventListener("pointerleave", go);
      return () => {
        el.removeEventListener("pointerenter", stop);
        el.removeEventListener("pointerleave", go);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Tools I use most" className="relative overflow-hidden border-y border-line bg-surface">
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-60" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-2 px-5 py-10 md:flex-row md:gap-10 md:px-10 md:py-6">
        <div className="shrink-0 text-center md:w-56 md:text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">●</span> Daily stack
          </p>
          <p className="mt-2 text-sm text-fg-soft">The tools behind most of what I build.</p>
        </div>

        <div className="drum relative h-48 w-full md:flex-1 [--n:10] [--r:250px] [--w:150px] md:h-60 md:[--r:360px] md:[--w:210px]">
          <div aria-hidden className="absolute left-1/2 top-1/2 h-24 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute left-1/2 top-[34%] [transform:rotateX(-8deg)] [transform-style:preserve-3d] md:top-[30%]">
            <ul ref={ring} className="drum-ring relative">
              {ITEMS.map((item, i) => (
                <li
                  key={item}
                  style={{ ["--i" as string]: i }}
                  className="drum-item absolute left-0 top-0 grid h-16 w-[var(--w)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-line-strong bg-bg/80 px-3 [transform:rotateY(calc(var(--i)*360deg/var(--n)))_translateZ(var(--r))] md:h-20"
                >
                  <span className={`font-mono text-lg font-extrabold tracking-tight md:text-2xl ${i % 3 === 1 ? "text-accent" : "text-fg"}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
