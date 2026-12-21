import { courseProjects } from "@/content/profile";

export function CourseWork() {
  const items = courseProjects.filter((c) => c.include);
  return (
    <section aria-labelledby="course-title" className="px-5 pb-8 pt-24 md:px-10 lg:pt-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between gap-6">
          <h2 id="course-title" data-split="lines" className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">
            Smaller projects
          </h2>
          <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Course work</p>
        </div>
        <ul data-reveal="stagger" className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((c) => (
            <li
              key={c.code}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:border-line-strong"
            >
              <div aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                <span className="rounded-full border border-line px-2.5 py-1">{c.code}</span>
                <span>{c.stack}</span>
              </div>
              <h3 className="mt-8 flex items-baseline gap-3 font-mono text-xl font-bold">
                {c.name}
                {c.arabicName && (
                  <span lang="ar" dir="rtl" className="font-arabic text-base font-medium text-accent">
                    {c.arabicName}
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-soft">{c.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
