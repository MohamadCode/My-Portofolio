"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/content/profile";

// The main tools, set around a turning cylinder. It drifts on its own;
// pointing at its left or right side turns it that way, faster the
// further out you point. Scrolling gives it a push too. With reduced
// motion it holds still and only moves while you point at it.
const ITEMS = [...profile.headlineStack, "Claude API", "Tailwind CSS", "Flask", "SQLite"];

export function StackDrum() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ring.current || !stage.current) return;
      const calm = prefersReducedMotion();
      const setRot = gsap.quickSetter(ring.current, "rotationY", "deg");
      const IDLE = calm ? 0 : -10; // degrees per second when left alone
      const MAX = calm ? 60 : 120; // fastest turn while steering

      let angle = 0;
      let speed = IDLE;
      let target = IDLE;
      let kick = 0; // extra speed from scrolling

      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          if (calm) return;
          kick = Math.max(-60, Math.min(60, self.getVelocity() / -25));
        },
      });

      const el = stage.current;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        // -1 at the left edge, 1 at the right. A small dead zone in the
        // middle lets the front item settle so it can be read.
        const t = ((e.clientX - r.left) / r.width) * 2 - 1;
        const dead = 0.12;
        const m = Math.abs(t) < dead ? 0 : (Math.abs(t) - dead) / (1 - dead);
        target = Math.sign(t) * m * m * MAX;
      };
      const onLeave = () => (target = IDLE);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      const tick = (_t: number, deltaMs: number) => {
        const dt = Math.min(64, deltaMs) / 1000;
        speed += (target - speed) * Math.min(1, dt * 3);
        kick *= Math.exp(-dt * 2.5);
        angle += (speed + kick) * dt;
        setRot(angle);
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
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
          <p aria-hidden className="mt-3 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted [@media(hover:hover)]:md:block">← Point left or right →</p>
        </div>

        <div ref={stage} className="drum relative h-48 w-full md:flex-1 [--n:10] [--r:250px] [--w:150px] md:h-60 md:[--r:360px] md:[--w:210px]">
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
