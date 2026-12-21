"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// One place for the scroll reveals used across the page:
//   data-reveal            fade up when it enters the viewport
//   data-reveal="stagger"  fade up each direct child in turn
//   data-split="lines"     split a heading into masked lines and slide them up
//   data-split="chars"     same, per character
//   data-parallax="0.2"    drift a decorative layer while scrolling
// Elements inside [data-hero] are handled by the hero's own timeline.
export function Reveals() {
  useGSAP(() => {
    const all = gsap.utils.toArray<HTMLElement>(
      "[data-reveal]:not([data-hero] *), [data-split]:not([data-hero] *)",
    );

    if (prefersReducedMotion()) {
      gsap.set(all, { visibility: "visible" });
      return;
    }

    gsap.utils.toArray<HTMLElement>("[data-split]:not([data-hero] *)").forEach((el) => {
      const type = el.dataset.split === "chars" ? "chars" : "lines";
      const split = SplitText.create(el, {
        type: type === "chars" ? "lines,chars" : "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: "visible" });
          return gsap.from(type === "chars" ? self.chars : self.lines, {
            yPercent: 110,
            duration: type === "chars" ? 0.9 : 1,
            ease: "expo.out",
            stagger: type === "chars" ? 0.025 : 0.09,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        },
      });
      return split;
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-hero] *)").forEach((el) => {
      const stagger = el.dataset.reveal === "stagger";
      const targets = stagger ? Array.from(el.children) : el;
      gsap.set(el, { visibility: "visible" });
      gsap.from(targets, {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: stagger ? 0.07 : 0,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = parseFloat(el.dataset.parallax || "0.2");
      gsap.to(el, {
        yPercent: amount * -100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Fonts change line breaks; recalc trigger positions once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
