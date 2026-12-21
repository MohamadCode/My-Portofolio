import { certifications, education, honors } from "@/content/profile";

type Row = { when: string; what: string; detail: string; kind: string };

export function Record() {
  const rows: Row[] = [
    ...honors.map((h) => ({ when: h.date, what: h.title, detail: h.detail, kind: "Honor" })),
    ...certifications.map((c) => ({ when: c.date, what: c.title, detail: c.issuer, kind: "Certificate" })),
    {
      when: "Feb to Dec 2026",
      what: "Senior Project I and II",
      detail: "Explore Saudi, supervised by Dr. Hamed Alsufyani",
      kind: "Education",
    },
    {
      when: education.expectedGraduation,
      what: education.degree,
      detail: education.school,
      kind: "Education",
    },
  ];

  return (
    <section id="record" aria-labelledby="record-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">03</span> / Track record
        </p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 id="record-title" data-split="chars" className="font-mono text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            Record
          </h2>
          <p data-reveal className="hidden max-w-xs text-right text-sm text-muted sm:block">
            Honors, certificates and education.
          </p>
        </div>
      </div>

      <ul data-reveal="stagger" className="mx-auto mt-12 max-w-[1400px] border-t border-line">
        {rows.map((r) => (
          <li
            key={r.what}
            className="group relative grid grid-cols-1 gap-1 border-b border-line px-5 py-6 transition-colors duration-300 hover:bg-fg hover:text-bg md:grid-cols-12 md:items-center md:gap-6 md:px-10"
          >
            <span className="font-mono text-xs text-muted transition-colors group-hover:text-bg/60 md:col-span-2">{r.when}</span>
            <span className="text-lg font-medium md:col-span-5 md:text-xl">{r.what}</span>
            <span className="font-mono text-sm text-fg-soft transition-colors group-hover:text-bg/80 md:col-span-4">{r.detail}</span>
            <span className="hidden justify-self-end rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors group-hover:border-bg/30 group-hover:text-bg/70 md:col-span-1 md:block">
              {r.kind}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
