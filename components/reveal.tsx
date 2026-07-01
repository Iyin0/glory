"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { y: 18, filter: "blur(2px)" }}
      animate={reduceMotion ? undefined : { y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: reduceMotion ? undefined : "transform, filter" }}
    >
      {children}
    </motion.div>
  );
}
