// Generated visuals for each project card. Abstract on purpose: they
// hint at what the product does without showing invented data.

function MurshidArt() {
  // a week timetable that never clashes, and an advisor chat
  const blocks = [
    [0, 0, 2], [1, 1, 1], [2, 0, 1], [3, 2, 2], [4, 1, 2],
    [0, 3, 1], [2, 2, 2], [1, 3, 1], [3, 0, 1], [4, 4, 1],
  ];
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <g transform="translate(24 28)">
        {Array.from({ length: 5 }).map((_, c) =>
          Array.from({ length: 5 }).map((_, r) => (
            <rect key={`${c}-${r}`} x={c * 42} y={r * 36} width="38" height="32" rx="5" fill="none" stroke="rgb(255 255 255 / 0.08)" />
          )),
        )}
        {blocks.map(([c, r, s], i) => (
          <rect
            key={i}
            x={c * 42 + 2}
            y={r * 36 + 2}
            width="34"
            height={s * 36 - 8}
            rx="4"
            fill="hsl(150 55% 55% / 0.22)"
            stroke="hsl(150 60% 60% / 0.6)"
            className="art-pop"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </g>
      <g transform="translate(262 40)">
        <rect width="118" height="34" rx="12" fill="rgb(255 255 255 / 0.06)" />
        <rect x="12" y="11" width="70" height="4" rx="2" fill="rgb(255 255 255 / 0.35)" />
        <rect x="12" y="20" width="48" height="4" rx="2" fill="rgb(255 255 255 / 0.2)" />
        <rect x="22" y="46" width="96" height="30" rx="12" fill="hsl(150 55% 55% / 0.25)" />
        <rect x="34" y="56" width="62" height="4" rx="2" fill="hsl(150 70% 75% / 0.8)" />
        <rect x="46" y="64" width="40" height="4" rx="2" fill="hsl(150 70% 75% / 0.5)" />
        <circle cx="59" cy="140" r="38" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="8" />
        <circle cx="59" cy="140" r="38" fill="none" stroke="hsl(150 60% 60%)" strokeWidth="8" strokeDasharray="239" strokeDashoffset="160" strokeLinecap="round" transform="rotate(-90 59 140)" className="art-dash" />
      </g>
    </svg>
  );
}

function ExploreArt() {
  // scattered city points joined by a route that draws itself
  const nodes: [number, number][] = [
    [60, 170], [120, 110], [176, 140], [214, 70], [270, 112], [330, 64], [350, 160], [250, 190],
  ];
  const route = "M60 170 C 90 120, 110 110, 120 110 S 160 150, 176 140 S 200 60, 214 70 S 250 120, 270 112 S 320 60, 330 64";
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      {Array.from({ length: 14 }).map((_, r) =>
        Array.from({ length: 24 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={14 + c * 16} cy={14 + r * 16} r="1" fill="rgb(255 255 255 / 0.09)" />
        )),
      )}
      <path d={route} fill="none" stroke="hsl(32 90% 60% / 0.25)" strokeWidth="10" strokeLinecap="round" />
      <path d={route} fill="none" stroke="hsl(32 95% 62%)" strokeWidth="2" strokeLinecap="round" strokeDasharray="420" className="art-route" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="hsl(32 90% 60% / 0.12)" className="art-ping" style={{ animationDelay: `${i * 0.3}s` }} />
          <circle cx={x} cy={y} r="3.5" fill={i < 6 ? "hsl(32 95% 65%)" : "rgb(255 255 255 / 0.4)"} />
        </g>
      ))}
    </svg>
  );
}

function MraqibArt() {
  // an alert engine: signal bars and a pulse raised before things go wrong
  const bars = [34, 52, 44, 70, 58, 88, 64, 96, 80, 110];
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <g transform="translate(30 200)">
        {bars.map((b, i) => (
          <rect key={i} x={i * 22} y={-b} width="14" height={b} rx="3" fill={i > 6 ? "hsl(265 70% 68% / 0.75)" : "rgb(255 255 255 / 0.14)"} className="art-grow" style={{ animationDelay: `${i * 0.08}s` }} />
        ))}
        <line x1="-6" x2="226" y1="-80" y2="-80" stroke="hsl(265 70% 72% / 0.6)" strokeDasharray="4 5" />
      </g>
      <g transform="translate(320 104)">
        {[0, 1, 2].map((i) => (
          <circle key={i} r="20" fill="none" stroke="hsl(265 70% 72%)" className="art-ring" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}
        <circle r="18" fill="hsl(265 70% 60% / 0.3)" stroke="hsl(265 70% 72%)" />
        <path d="M0 -8 V3 M0 8 v0.5" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ProjectArt({ slug }: { slug: string }) {
  if (slug === "murshid") return <MurshidArt />;
  if (slug === "explore-saudi") return <ExploreArt />;
  return <MraqibArt />;
}
