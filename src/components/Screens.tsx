"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Screenshot } from "@/content/profile";

// A row of small screenshots set on a gently curved wall. Hovering one
// turns it to face you; clicking opens it full size.
export function Screens({ shots, name }: { shots: Screenshot[]; name: string }) {
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const openAt = (n: number) => {
    setI(n);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = (d: number) => setI((n) => (n + d + shots.length) % shots.length);
  const last = Math.max(1, shots.length - 1);

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Screens <span aria-hidden>·</span> click to enlarge
      </p>
      <ul className="screens-wall mt-3 grid grid-cols-3 gap-2 sm:gap-3" style={{ ["--cols" as string]: shots.length }}>
        {shots.map((s, n) => (
          <li key={s.src} style={{ ["--t" as string]: n / last - 0.5 }} className="screens-item">
            <button
              type="button"
              onClick={() => openAt(n)}
              aria-label={`Open ${name} screenshot: ${s.label}`}
              className="screens-thumb group/thumb relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface-3"
            >
              <Image
                src={s.src}
                alt=""
                width={s.width}
                height={s.height}
                sizes="(min-width: 1024px) 200px, 33vw"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pb-1.5 pt-4 text-left font-mono text-[10px] text-white opacity-0 transition-opacity duration-300 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100">
                {s.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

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
          <Image
            src={shots[i].src}
            alt={shots[i].alt}
            width={shots[i].width}
            height={shots[i].height}
            sizes="94vw"
            className="h-auto max-h-[80vh] w-full object-contain"
          />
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
