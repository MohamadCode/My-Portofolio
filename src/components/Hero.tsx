"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/content/profile";
import { GlyphSphere } from "./GlyphSphere";

const ROLES = ["AI Engineer", "Full Stack Developer", "Final-year CS Student at PMAU"];

function JeddahTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Riyadh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{now ?? "--:--:--"} AST</span>;
}

function RoleTyper() {
  const [text, setText] = useState(ROLES[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let role = 0;
    let i = ROLES[0].length;
    let deleting = true;
    let id: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = ROLES[role];
      if (deleting) {
        i--;
        setText(word.slice(0, i));
        if (i === 0) {
          deleting = false;
          role = (role + 1) % ROLES.length;
        }
        id = setTimeout(step, 35);
      } else {
        const next = ROLES[role];
        i++;
        setText(next.slice(0, i));
        if (i === next.length) {
          deleting = true;
          id = setTimeout(step, 2400);
        } else id = setTimeout(step, 70);
      }
    };
    id = setTimeout(step, 3200);
    return () => clearTimeout(id);
  }, []);
  return (
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-soft sm:text-sm">
      <span className="text-accent">&gt;</span> {text}
      <span className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-accent animate-blink" />
      <span className="sr-only">{ROLES.join(", ")}</span>
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const els = q("[data-reveal], [data-split]");
      if (prefersReducedMotion()) {
        gsap.set(els, { visibility: "visible" });
        return;
      }
      gsap.set(els, { visibility: "visible" });

      const name = SplitText.create(q("[data-split]"), { type: "lines,chars", mask: "lines" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(q("[data-sphere]"), { autoAlpha: 0, scale: 0.85, duration: 2.2 }, 0)
        .from(name.chars, { yPercent: 115, duration: 1.2, stagger: 0.035 }, 0.15)
        .from(q("[data-reveal]"), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.6);

      // Name drifts apart and the sphere sinks as you scroll away.
      gsap.to(q("[data-name-a]"), {
        xPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(q("[data-name-b]"), {
        xPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(q("[data-sphere]"), {
        yPercent: 25,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-hero
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-24 md:px-10 md:pt-28"
    >
      {/* thin circle ornaments */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full border border-line" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-[-220px] size-[420px] rounded-full border border-line" />
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div
        data-sphere
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[44%] h-[min(92vw,760px)] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-60 md:left-[64%] md:opacity-100"
      >
        <div className="absolute inset-[18%] rounded-full bg-accent/10 blur-3xl" />
        <GlyphSphere />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col">
        <div className="flex items-start justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]">
          <p data-reveal className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-accent animate-pulse-dot" />
            Open to AI / software engineering internships
          </p>
          <p data-reveal className="hidden text-right leading-relaxed sm:block">
            {profile.location}
            <br />
            <JeddahTime />
          </p>
        </div>

        <h1 className="mt-auto pt-16 font-mono font-extrabold uppercase leading-[0.86] tracking-[-0.04em]">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden data-name-a className="block">
            <span data-split className="block text-[clamp(3.4rem,13.5vw,12.5rem)]">
              {profile.firstName}
            </span>
          </span>
          <span aria-hidden data-name-b className="block md:pl-[18%]">
            <span data-split className="block text-[clamp(3.4rem,13.5vw,12.5rem)] text-accent">
              {profile.lastName}
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p data-reveal className="font-mono text-lg font-semibold leading-snug sm:text-2xl">
              {profile.headline}.
            </p>
            <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-fg-soft">
              {profile.bio}
            </p>
          </div>

          <div className="flex flex-col gap-5 md:col-span-6 md:items-end lg:col-span-7">
            <div data-reveal>
              <RoleTyper />
            </div>
            <div data-reveal className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-on-accent transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-accent-soft"
              >
                See the work
                <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
              >
                Get in touch
              </a>
            </div>
            <ul data-reveal className="flex flex-wrap gap-2 md:justify-end" aria-label="Profiles">
              {[
                { label: "GitHub", href: profile.github },
                { label: "LinkedIn", href: profile.linkedin },
                { label: "Email", href: `mailto:${profile.email}` },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-muted transition-colors duration-200 hover:border-line-strong hover:text-fg"
                  >
                    {s.label}
                    <svg aria-hidden width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        data-reveal
        aria-hidden
        className="relative mx-auto mt-10 hidden flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-accent" />
        </span>
      </div>
    </section>
  );
}
