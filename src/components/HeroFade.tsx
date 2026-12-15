"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Al hacer scroll el contenido del hero se aleja y se desvanece (parallax).
export default function HeroFade({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  return <motion.div ref={ref} style={{ y, opacity, scale }} className={className}>{children}</motion.div>;
}
