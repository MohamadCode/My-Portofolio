"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-3xl" />
      <div aria-hidden data-parallax="0.3" className="pointer-events-none absolute -left-40 top-10 size-[520px] rounded-full border border-line" />

      <div className="relative mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">05</span> / Contact
        </p>
        <h2 id="contact-title" data-split="chars" className="mt-6 font-mono text-[clamp(3.2rem,12vw,11rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
          Let&apos;s talk<span className="text-accent">.</span>
        </h2>
        <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-soft">
          Hiring for an AI engineering or software engineering internship in Saudi Arabia? Send me an email. I read every one.
        </p>

        <div data-reveal className="mt-12 flex flex-col gap-4 border-y border-line py-8 md:flex-row md:items-center md:justify-between">
          <a
            href={`mailto:${profile.email}`}
            className="group break-all font-mono text-2xl font-bold tracking-tight transition-colors hover:text-accent sm:text-4xl"
          >
            {profile.email}
            <span className="block h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo group-hover:scale-x-100" />
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line-strong px-5 py-3 text-sm transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg md:self-auto"
          >
            {copied ? "Copied" : "Copy email"}
            <span aria-live="polite" className="sr-only">
              {copied ? "Email copied to clipboard" : ""}
            </span>
          </button>
        </div>

        <ul data-reveal="stagger" className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { label: "GitHub", value: "MohamadCode", href: profile.github },
            { label: "LinkedIn", value: "mohammed-manla", href: profile.linkedin },
            { label: "Location", value: profile.location, href: null },
          ].map((l) => (
            <li key={l.label}>
              {l.href ? (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent"
                >
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{l.label}</span>
                    <span className="mt-1 block">{l.value}</span>
                  </span>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              ) : (
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{l.label}</span>
                  <span className="mt-1 block">{l.value}</span>
                </div>
              )}
            </li>
          ))}
        </ul>

        <footer className="mt-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              {profile.name} · {profile.location}
            </p>
            <nav aria-label="Profiles">
              <ul className="flex flex-wrap gap-x-9 gap-y-3">
                {[
                  { label: "LinkedIn", href: profile.linkedin },
                  { label: "GitHub", href: profile.github },
                  { label: "Email", href: `mailto:${profile.email}` },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group relative inline-block py-1 text-lg font-medium text-muted transition-colors duration-300 hover:text-fg"
                    >
                      {l.label}
                      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-accent transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>Built with Next.js, Tailwind and GSAP</span>
            <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-fg">
              Back to top
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
