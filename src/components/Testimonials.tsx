"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

type Item = { quote: string; name: string; role: string };
const DURATION = 7000;

export default function Testimonials({ title, items, labels }: { title: string; items: Item[]; labels: { prev: string; next: string } }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => setI((v) => (v + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(id);
  }, [i, paused, go]);

  const it = items[i];
  return (
    <section className="relative overflow-hidden bg-ink text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Image src="/img/testimonials-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
      <div className="container-x relative grid gap-12 py-28 lg:grid-cols-[1fr_2fr] lg:py-36">
        <div className="flex flex-col justify-between">
          <h2 className="text-4xl font-light leading-tight sm:text-5xl">{title}</h2>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={labels.prev}
              className="grid size-14 place-items-center rounded-full border border-white/30 transition hover:border-white hover:bg-white hover:text-ink">←</button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next}
              className="grid size-14 place-items-center rounded-full border border-white/30 transition hover:border-white hover:bg-white hover:text-ink">→</button>
            <span className="ml-4 text-sm tabular-nums text-white/60">0{i + 1} / 0{items.length}</span>
          </div>
        </div>

        <div aria-live="polite">
          <svg width="56" height="44" viewBox="0 0 56 44" className="text-mist" aria-hidden="true"><path fill="currentColor" d="M0 44V26C0 11 8 2 22 0l2 6C15 9 11 15 11 22h11v22H0zm32 0V26C32 11 40 2 54 0l2 6c-9 3-13 9-13 16h11v22H32z" /></svg>
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <blockquote className="mt-8 text-3xl font-light leading-snug sm:text-4xl lg:text-5xl">{it.quote}</blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-mist text-sm font-medium text-ink">
                  {it.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span><span className="block text-lg">{it.name}</span><span className="text-white/60">{it.role}</span></span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-12 flex gap-2">
            {items.map((_, k) => (
              <button key={k} type="button" onClick={() => setI(k)} aria-label={`${k + 1}`} className="h-0.5 flex-1 overflow-hidden bg-white/20">
                {k === i && <motion.span key={`${i}-${paused}`} className="block h-full origin-left bg-white"
                  initial={{ scaleX: 0 }} animate={{ scaleX: paused ? 0.0001 : 1 }} transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }} />}
                {k < i && <span className="block h-full bg-white/60" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
