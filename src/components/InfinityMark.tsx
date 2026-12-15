"use client";
import { motion, useReducedMotion } from "motion/react";

const d = "M100 60c-22-28-48-40-70-30C8 40 8 80 30 90c22 10 48-2 70-30s48-40 70-30c22 10 22 50 0 60-22 10-48-2-70-30z";

export default function InfinityMark({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
      <motion.path d={d} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, ease: "easeInOut" }} />
    </svg>
  );
}
