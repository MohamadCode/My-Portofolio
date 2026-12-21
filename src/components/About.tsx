import { education, profile } from "@/content/profile";

const flow = [
  { k: "Request", v: "Arabic or English, typed the way people talk" },
  { k: "LLM", v: "Reads it, picks the right tool, explains the result" },
  { k: "Tested code", v: "Does the math: scores, timetables, prices" },
  { k: "Checked reply", v: "Shown only when it matches what the code returned" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div aria-hidden data-parallax="0.25" className="pointer-events-none absolute -right-32 top-24 size-[420px] rounded-full border border-line" />
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">02</span> / About me
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" data-split="lines" className="font-mono text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Hello, I&apos;m {profile.firstName}. I build apps where an LLM does the talking and tested code does the math.
            </h2>
            <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-soft">
              {profile.lookingFor[1]} Right now I&apos;m looking for AI engineering or software engineering internships in Saudi Arabia.
            </p>
          </div>

          <div data-reveal="stagger" className="grid gap-4 self-end sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Education</p>
              <p className="mt-3 font-medium">{education.degree}</p>
              <p className="mt-1 text-sm text-fg-soft">{education.school}</p>
              <p className="mt-1 text-xs text-muted">{education.formerly}</p>
              <p className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 font-mono text-xs">
                <span className="text-accent">{education.status}</span>
                <span className="text-muted">Graduating {education.expectedGraduation}</span>
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Based in</p>
              <p className="mt-3 font-medium">{profile.location}</p>
              <p className="mt-1 text-sm text-fg-soft">I speak Arabic and English.</p>
            </div>
          </div>
        </div>

        {/* how I build */}
        <div className="mt-24">
          <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">How I build with AI</p>
          <ol data-reveal="stagger" className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((f, i) => (
              <li key={f.k} className="group relative bg-bg p-6 transition-colors duration-300 hover:bg-surface">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="mt-6 font-mono text-xl font-bold">{f.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.v}</p>
                {i < flow.length - 1 && (
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute right-5 top-6 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
