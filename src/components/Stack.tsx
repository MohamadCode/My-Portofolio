import { skills } from "@/content/profile";

export function Stack() {
  const count = skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">04</span> / Skills
        </p>
        <div className="mt-3 flex items-end justify-between gap-6 border-b border-line pb-8">
          <h2 id="stack-title" data-split="chars" className="font-mono text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            Stack
          </h2>
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{count} skills</p>
        </div>

        <ul data-reveal="stagger" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((g, i) => (
            <li
              key={g.group}
              className={`group rounded-2xl border border-line bg-surface p-6 transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-surface-2 ${
                i < 3 ? "lg:col-span-2" : i < 5 ? "lg:col-span-3" : "lg:col-span-3"
              }`}
            >
              <h3 className="flex items-baseline gap-2.5 font-mono text-lg font-bold">
                <span className="text-xs font-normal text-accent">0{i + 1}</span>
                {g.group}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3 py-1.5 text-sm text-fg-soft transition-[transform,color,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
