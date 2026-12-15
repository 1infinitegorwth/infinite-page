"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Cinta de texto gigante que se desplaza con el scroll en sentidos opuestos.
export default function BigMarquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  const line = [...items, ...items, ...items];
  const Row = ({ x, outline }: { x: typeof x1; outline?: boolean }) => (
    <motion.div style={{ x }} className="flex whitespace-nowrap">
      {line.map((t, i) => (
        <span key={i} className={`px-6 text-6xl font-light tracking-tight sm:text-8xl lg:text-[9rem] ${outline ? "text-transparent [-webkit-text-stroke:1px_var(--color-mist)]" : "text-white"}`}>
          {t}<span className="px-6 text-mist">∞</span>
        </span>
      ))}
    </motion.div>
  );
  return (
    <section ref={ref} aria-hidden="true" className="overflow-hidden bg-ink py-20">
      <Row x={x1} />
      <Row x={x2} outline />
    </section>
  );
}
