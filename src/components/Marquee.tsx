import { profile } from "@/content/profile";

export function Marquee() {
  const items = [...profile.headlineStack, "Claude API", "Tailwind CSS", "Flask", "SQLite"];
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((s, i) => (
        <li key={s} className="flex items-center gap-10">
          <span className={`font-mono text-4xl font-extrabold tracking-tight sm:text-6xl ${i % 2 ? "text-outline" : "text-fg"}`}>
            {s}
          </span>
          <span aria-hidden className="text-2xl text-accent">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative -rotate-[1.5deg] border-y border-line bg-surface py-6">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
