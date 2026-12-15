"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";

type Step = { title: string; text: string };
const imgs = ["/img/descubrimiento.webp", "/img/estrategia.webp", "/img/photo-32.webp", "/img/evaluacion.webp", "/img/how-it-works.webp"];

// Sección "Cómo trabajamos": imagen fija que cambia según el paso activo y línea de progreso ligada al scroll.
export default function ProcessScroll({ title, steps }: { title: string; steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section className="bg-fog">
      <div ref={ref} className="grid lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <div className="sticky top-0 h-screen overflow-hidden">
            <AnimatePresence mode="sync">
              <motion.div key={active} className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                <Image src={imgs[active]} alt="" fill sizes="50vw" className="object-cover grayscale-[35%]" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <span className="text-7xl font-light tabular-nums">0{active + 1}</span>
              <span className="ml-2 text-white/50">/ 0{steps.length}</span>
            </div>
          </div>
        </div>

        <div className="px-5 py-24 sm:px-12 lg:px-20 lg:py-[20vh]">
          <h2 className="text-4xl font-light sm:text-6xl">{title}</h2>
          <div className="relative mt-16 pl-10">
            <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-ink/15" />
            <motion.span style={{ scaleY: progress }} className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-ink" />
            <ol className="space-y-[18vh]">
              {steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className={`absolute -left-10 top-2 size-2.5 -translate-x-1/2 rounded-full border transition-all duration-500 ${i <= active ? "scale-125 border-ink bg-ink" : "border-ink/30 bg-fog"}`} />
                  <div className={`transition-all duration-500 ${i === active ? "opacity-100" : "opacity-35"}`}>
                    <span className="text-sm tabular-nums text-slate">0{i + 1}</span>
                    <h3 className="mt-2 text-3xl font-light sm:text-4xl">{s.title}</h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/75">{s.text}</p>
                    <div className="relative mt-8 aspect-video overflow-hidden lg:hidden">
                      <Image src={imgs[i]} alt="" fill sizes="100vw" className="object-cover" />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
