"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type HoverCardProps = {
  children: ReactNode;
  className?: string;
};

export function HoverCard({ children, className }: HoverCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className={className}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.article>
  );
}
