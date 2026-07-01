"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type MotionCardProps = {
  children: ReactNode;
  className?: string;
};

export function MotionCard({ children, className = "" }: MotionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type AnimatedPanelProps = {
  children: ReactNode;
  className?: string;
};

export function AnimatedPanel({ children, className = "" }: AnimatedPanelProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.aside>
  );
}

type StatusCellProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function StatusCell({ children, className = "", delay = 0 }: StatusCellProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
      transition={{ duration: 3.8, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

type ScanlineProps = {
  className?: string;
};

export function Scanline({ className = "" }: ScanlineProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      initial={{ y: "-100%", opacity: 0 }}
      animate={{ y: ["-100%", "28rem"], opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 4.6,
        repeat: Infinity,
        ease: [0.45, 0, 0.22, 1],
        times: [0, 0.12, 0.84, 1],
      }}
    />
  );
}

type MeterFillProps = {
  delay?: number;
};

export function MeterFill({ delay = 0 }: MeterFillProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="h-full rounded-full bg-[#29c7b8]"
      animate={reduceMotion ? undefined : { scaleX: [0.52, 1, 0.52] }}
      transition={{ duration: 5.2, repeat: Infinity, delay, ease: "easeInOut" }}
      style={{ originX: 0 }}
    />
  );
}

type EvidenceTickerProps = {
  items: string[];
};

export function EvidenceTicker({ items }: EvidenceTickerProps) {
  const reduceMotion = useReducedMotion();
  const loop = [...items, ...items];

  return (
    <div className="evidence-marquee">
      <motion.div
        className="flex w-max gap-3 px-5"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((point, index) => (
          <span
            key={`${point}-${index}`}
            className="font-mono inline-flex rounded-md border border-black/10 bg-white px-3 py-2 text-[0.68rem] font-extrabold uppercase text-[#064b47]"
          >
            {point}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

type YearsExperienceProps = {
  startYear: number;
  suffix?: string;
};

export function YearsExperience({
  startYear,
  suffix = "+ years experience",
}: YearsExperienceProps) {
  const years = Math.max(0, new Date().getFullYear() - startYear);

  return <>{years}{suffix}</>;
}
