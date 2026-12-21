"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Screenshot } from "@/content/profile";

// A small browser-frame gallery: shots cross-fade on their own, the
// thumbnails pick one, and clicking the frame opens it full size.
export function Screens({ shots, name }: { shots: Screenshot[]; name: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only cycle while the gallery is on screen.
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (frame.current) io.observe(frame.current);
    const id = setInterval(() => visible && setI((n) => (n + 1) % shots.length), 3800);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [paused, shots.length]);

  const open = () => dialog.current?.showModal();
  const close = useCallback(() => dialog.current?.close(), []);
  const step = (d: number) => setI((n) => (n + d + shots.length) % shots.length);

  return (
    <div
      ref={frame}
      className="flex min-h-0 flex-1 flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={open}
        aria-label={`Open ${name} screenshot: ${shots[i].label}`}
        className="group/frame relative flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-xl border border-line bg-surface-3 text-left"
      >
        <span aria-hidden className="flex h-6 items-center gap-1.5 border-b border-line bg-surface-2 px-3">
          <span className="size-2 rounded-full bg-fg/20" />
          <span className="size-2 rounded-full bg-fg/20" />
          <span className="size-2 rounded-full bg-fg/20" />
          <span className="ml-2 font-mono text-[10px] text-muted">{shots[i].label}</span>
        </span>
        <span className="relative block aspect-[16/10] w-full overflow-hidden pin:aspect-auto pin:flex-1">
          {shots.map((s, n) => (
            <Image
              key={s.src}
              src={s.src}
              alt={n === i ? s.alt : ""}
              aria-hidden={n !== i}
              width={s.width}
              height={s.height}
              sizes="(min-width: 1024px) 960px, 92vw"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-expo group-hover/frame:scale-[1.03] ${
                n === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover/frame:opacity-100">
            Click to enlarge
          </span>
        </span>
      </button>

      <div className="mt-3 flex gap-2" role="group" aria-label={`${name} screenshots`}>
        {shots.map((s, n) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show ${s.label}`}
            aria-pressed={n === i}
            className={`relative h-11 flex-1 overflow-hidden rounded-md border transition-[border-color,opacity] duration-300 ${
              n === i ? "border-[var(--hue-fg)] opacity-100" : "border-line opacity-55 hover:opacity-90"
            }`}
          >
            <Image src={s.src} alt="" width={160} height={100} sizes="80px" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={`${name} screenshots`}
        className="m-auto max-h-[92vh] w-[min(1280px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black">
          <Image src={shots[i].src} alt={shots[i].alt} width={shots[i].width} height={shots[i].height} sizes="94vw" className="h-auto max-h-[80vh] w-full object-contain" />
          <figcaption className="flex items-center justify-between gap-4 px-5 py-3 text-sm text-white/80">
            <span>
              <span className="font-mono text-xs text-white/50">
                {i + 1} / {shots.length}
              </span>{" "}
              {name}: {shots[i].label}
            </span>
            <span className="flex gap-2">
              <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white hover:text-black" aria-label="Previous screenshot">
                ←
              </button>
              <button type="button" onClick={() => step(1)} className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white hover:text-black" aria-label="Next screenshot">
                →
              </button>
              <button type="button" onClick={close} className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white hover:text-black">
                Close
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </div>
  );
}
