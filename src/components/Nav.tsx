"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "record", label: "Record" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > lastY + 2);
      if (y < lastY - 2) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-expo ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled || open
          ? "border-b border-line bg-bg/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-[72px] md:px-10"
      >
        <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
          <span className="grid size-9 place-items-center rounded-lg bg-accent font-mono text-[13px] font-bold text-on-accent transition-transform duration-300 group-hover:-rotate-6">
            MM
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-medium">{profile.name}</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              AI software engineer
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`group relative flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                  active === l.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                {l.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-expo ${
                    active === l.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-fg sm:block"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-accent-soft sm:flex"
          >
            Email me
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-fg transition-transform duration-300 ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-fg transition-transform duration-300 ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg/95 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li key={l.id} className="border-b border-line">
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 py-4 font-mono text-2xl font-semibold"
              >
                <span className="text-xs text-accent">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent">
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-sm">
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
