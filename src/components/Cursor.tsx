"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// A dot that tracks the pointer exactly, plus a ring that trails it and
// grows over anything interactive. Fine pointers only.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !dot.current || !ring.current) return;

    document.documentElement.classList.add("has-cursor");
    const d = dot.current;
    const r = ring.current;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      gsap.to([d, r], { opacity: 1, duration: 0.2, overwrite: "auto" });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const hot = (e.target as Element | null)?.closest("a, button, [data-cursor]");
      gsap.to(r, {
        scale: hot ? 1.9 : 1,
        borderColor: hot ? "rgba(242,181,68,0.9)" : "rgba(255,255,255,0.35)",
        duration: 0.3,
        overwrite: "auto",
      });
      gsap.to(d, { scale: hot ? 0 : 1, duration: 0.2, overwrite: "auto" });
    };
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.2 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden size-9 opacity-0 rounded-full border border-white/35 [@media(pointer:fine)]:block"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden size-1.5 opacity-0 rounded-full bg-accent [@media(pointer:fine)]:block"
      />
    </>
  );
}
