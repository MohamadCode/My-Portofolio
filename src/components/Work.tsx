"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { profile, projects, type Project, type Link } from "@/content/profile";
import { ProjectArt } from "./ProjectArt";
import { Screens } from "./Screens";

function LinkPill({ link, primary }: { link: Link; primary?: boolean }) {
  if (!link.href) {
    return (
      <span
        title="Link not added yet"
        className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-strong px-5 py-3 font-mono text-xs text-muted"
      >
        [{link.label.toLowerCase()} link]
      </span>
    );
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 ${
        primary
          ? "bg-fg text-bg hover:bg-accent"
          : "border border-line-strong text-fg hover:border-fg"
      }`}
    >
      {link.label}
      <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  );
}

function ProjectCard({ p, index, total }: { p: Project; index: number; total: number }) {
  return (
    <article
      data-card
      style={{ ["--hue" as string]: p.hue }}
      className="hue-scope group relative flex w-full shrink-0 flex-col overflow-hidden rounded-[28px] border border-line bg-surface pin:h-[min(calc(100svh-200px),760px)] pin:w-[min(1120px,84vw)] lg:flex-row"
      aria-labelledby={`${p.slug}-title`}
    >
      {/* hue wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 -top-1/3 size-[70%] rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
        style={{ background: "radial-gradient(circle, var(--hue-wash), transparent 65%)" }}
      />

      {/* left: story */}
      <div className="relative flex flex-col p-6 sm:p-9 lg:w-[52%] lg:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-6xl font-extrabold leading-none tracking-tighter text-fg/10 sm:text-7xl">
            0{index + 1}
          </span>
          {p.result ? (
            <span className="rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "var(--hue-line)", color: "var(--hue-fg)" }}>
              Hackathon finalist
            </span>
          ) : p.context ? (
            <span className="rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "var(--hue-line)", color: "var(--hue-fg)" }}>
              Senior project
            </span>
          ) : (
            <span className="rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "var(--hue-line)", color: "var(--hue-fg)" }}>
              Hackathon
            </span>
          )}
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{p.tagline}</p>
        <h3 id={`${p.slug}-title`} className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-4xl font-extrabold tracking-tight sm:text-5xl">{p.name}</span>
          {p.arabicName && (
            <span lang="ar" dir="rtl" className="font-arabic text-2xl font-medium sm:text-3xl" style={{ color: "var(--hue-fg)" }}>
              {p.arabicName}
            </span>
          )}
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-fg-soft">{p.what}</p>

        {p.result && (
          <p className="mt-4 border-l-2 pl-3 text-sm leading-relaxed text-fg" style={{ borderColor: "var(--hue-fg)" }}>
            {p.result}
          </p>
        )}
        {p.context && <p className="mt-4 text-sm leading-relaxed text-muted">{p.context}</p>}

        <div className="mt-auto pt-6">
          <p className="text-xs leading-relaxed text-muted">{p.team}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkPill link={p.demo} primary />
            <LinkPill link={p.repo} />
          </div>
        </div>
      </div>

      {/* right: how it works */}
      <div className="relative flex flex-col border-t border-line bg-surface-2/60 p-6 sm:p-9 lg:w-[48%] lg:border-l lg:border-t-0 lg:p-10">
        <div data-art className="relative -mx-2 aspect-[5/3] max-h-[200px] w-[calc(100%+1rem)] overflow-hidden rounded-2xl border border-line bg-[#0b0b0d] pin:max-h-[30%]">
          <ProjectArt slug={p.slug} />
          {p.arabicName && (
            <span lang="ar" aria-hidden className="absolute bottom-2 right-3 font-arabic text-xs text-white/30">
              {p.arabicName}
            </span>
          )}
        </div>

        {p.ai && (
          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--hue-fg)" }}>
              How the AI is used
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-soft">{p.ai}</p>
          </div>
        )}

        <div className="mt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">My role</p>
          <p className="mt-2 text-sm leading-relaxed text-fg-soft">{p.role}</p>
        </div>

        {p.facts && (
          <ul className="mt-5 grid gap-x-4 gap-y-1.5 text-[13px] text-fg-soft sm:grid-cols-2">
            {p.facts.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden style={{ color: "var(--hue-fg)" }}>/</span>
                {f}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Tech stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <span className="sr-only">
        Project {index + 1} of {total}
      </span>
    </article>
  );
}

function ScreensSlide({ p }: { p: Project }) {
  if (!p.screenshots?.length) return null;
  return (
    <section
      data-card
      aria-label={`${p.name} screenshots`}
      style={{ ["--hue" as string]: p.hue }}
      className="hue-scope screens-slide relative flex w-full shrink-0 flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-5 sm:p-6 pin:h-[min(calc(100svh-200px),760px)]"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span style={{ color: "var(--hue-fg)" }}>{p.name}</span> / Screenshots
        </p>
        <p className="hidden font-mono text-[10px] text-muted sm:block">From the project repo</p>
      </div>
      <Screens shots={p.screenshots} name={p.name} />
    </section>
  );
}

export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and slide the cards sideways as you scroll.
      mm.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", t);
        const projectCards = gsap.utils.toArray<HTMLElement>("article[data-card]", t);
        const distance = () => t.scrollWidth - window.innerWidth;

        const slide = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate(self) {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
              if (counter.current) {
                // Which project is in view: count the project cards whose left
                // edge has passed the middle of the screen.
                const mid = window.innerWidth / 2;
                const passed = projectCards.filter((c) => c.getBoundingClientRect().left < mid).length;
                const n = Math.max(1, passed);
                counter.current.textContent = String(n).padStart(2, "0");
              }
            },
          },
        });

        // Each card eases in from a slight tilt and scale as it arrives.
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.9, rotate: 1.5, opacity: 0.55 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: slide,
                start: "left right",
                end: "left 35%",
                scrub: true,
              },
            },
          );
          const art = card.querySelector("[data-art] svg");
          if (art) {
            gsap.fromTo(
              art,
              { xPercent: 12 },
              {
                xPercent: -12,
                ease: "none",
                scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
              },
            );
          }
        });
      });

      // Small screens: cards stack, and each slides in from the side.
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px), (prefers-reduced-motion: no-preference) and (max-height: 759px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-card]", track.current).forEach((card, i) => {
          gsap.from(card, {
            x: i % 2 ? -60 : 60,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="relative overflow-hidden py-24 pin:flex pin:h-svh pin:flex-col pin:py-0"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 md:px-10 pin:pt-20">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">01</span> / Selected work
          </p>
          <h2 id="work-title" className="mt-3 font-mono text-5xl font-extrabold tracking-tight sm:text-6xl">
            Projects
          </h2>
        </div>
        <div className="hidden items-center gap-4 font-mono text-xs text-muted pin:flex" aria-hidden>
          <span ref={counter} className="text-fg">01</span>
          <span className="relative h-px w-40 bg-line">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </span>
          <span>0{projects.length}</span>
        </div>
      </div>

      <div className="pin:flex pin:flex-1 pin:items-center">
        <div
          ref={track}
          className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-6 px-5 md:px-10 pin:mx-0 pin:mt-0 pin:w-max pin:max-w-none pin:flex-row pin:gap-10 pin:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] pin:pr-[8vw]"
        >
          {projects.map((p, i) => (
            <Fragment key={p.slug}>
              <ProjectCard p={p} index={i} total={projects.length} />
              <ScreensSlide p={p} />
            </Fragment>
          ))}

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-card
            className="group relative flex min-h-56 shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-dashed border-line-strong p-8 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-on-accent pin:h-[min(calc(100svh-200px),760px)] pin:w-[min(420px,30vw)]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">More on GitHub</span>
            <span className="font-mono text-4xl font-extrabold leading-[1.05] tracking-tight lg:text-5xl">
              See all my code
              <svg aria-hidden width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mt-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
            <span className="font-mono text-xs opacity-70">github.com/MohamadCode</span>
          </a>
        </div>
      </div>

      <p className="mx-auto mt-6 hidden w-full max-w-[1400px] px-10 pb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted pin:block" aria-hidden>
        Keep scrolling to slide through
      </p>
    </section>
  );
}
